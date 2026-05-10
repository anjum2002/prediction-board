// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./Oracle.sol";
import "./RewardPool.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract PredictionMarket is ReentrancyGuard {
    Oracle public immutable oracle;
    RewardPool public immutable rewardPool;

    enum Outcome { PENDING, YES, NO, CANCELED }

    struct Market {
        uint256 id;
        string question;
        string category;
        uint256 deadline;
        uint256 totalYesStake;
        uint256 totalNoStake;
        Outcome outcome;
        bool resolved;
    }

    mapping(uint256 => Market) public markets;
    uint256 public marketCount;

    mapping(uint256 => mapping(address => uint256)) public yesStakes;
    mapping(uint256 => mapping(address => uint256)) public noStakes;
    mapping(uint256 => mapping(address => bool)) public hasClaimed;

    event MarketCreated(uint256 indexed id, string question, string category, uint256 deadline);
    event Staked(uint256 indexed marketId, address indexed user, bool isYes, uint256 amount);
    event MarketResolved(uint256 indexed id, Outcome outcome);
    event RewardClaimed(uint256 indexed marketId, address indexed user, uint256 amount);

    constructor(address _oracleAddress, address _rewardPoolAddress) {
        oracle = Oracle(_oracleAddress);
        rewardPool = RewardPool(_rewardPoolAddress);
    }

    function createMarket(string memory _question, string memory _category, uint256 _deadline) external {
        require(oracle.isOracle(msg.sender), "Only oracle can create");
        require(_deadline > block.timestamp, "Deadline must be future");
        
        marketCount++;
        markets[marketCount] = Market({
            id: marketCount,
            question: _question,
            category: _category,
            deadline: _deadline,
            totalYesStake: 0,
            totalNoStake: 0,
            outcome: Outcome.PENDING,
            resolved: false
        });

        emit MarketCreated(marketCount, _question, _category, _deadline);
    }

    function stake(uint256 _marketId, bool _isYes) external payable nonReentrant {
        Market storage market = markets[_marketId];
        require(market.id == _marketId, "Market does not exist");
        require(block.timestamp < market.deadline, "Market deadline passed");
        require(msg.value > 0, "Stake must be > 0");

        if (_isYes) {
            yesStakes[_marketId][msg.sender] += msg.value;
            market.totalYesStake += msg.value;
        } else {
            noStakes[_marketId][msg.sender] += msg.value;
            market.totalNoStake += msg.value;
        }

        emit Staked(_marketId, msg.sender, _isYes, msg.value);
    }

    function resolveMarket(uint256 _marketId, Outcome _outcome) external {
        require(oracle.isOracle(msg.sender), "Only oracle can resolve");
        Market storage market = markets[_marketId];
        require(market.id == _marketId, "Invalid market");
        require(block.timestamp >= market.deadline, "Deadline not passed");
        require(!market.resolved, "Already resolved");
        require(_outcome == Outcome.YES || _outcome == Outcome.NO || _outcome == Outcome.CANCELED, "Invalid outcome");

        market.outcome = _outcome;
        market.resolved = true;

        emit MarketResolved(_marketId, _outcome);
    }

    function claimReward(uint256 _marketId) external nonReentrant {
        Market storage market = markets[_marketId];
        require(market.resolved, "Not resolved yet");
        require(!hasClaimed[_marketId][msg.sender], "Already claimed");

        uint256 userYesStake = yesStakes[_marketId][msg.sender];
        uint256 userNoStake = noStakes[_marketId][msg.sender];
        require(userYesStake > 0 || userNoStake > 0, "No stake");

        uint256 payout = 0;
        uint256 fee = 0;

        if (market.outcome == Outcome.CANCELED) {
            payout = userYesStake + userNoStake;
        } else if (market.outcome == Outcome.YES && userYesStake > 0) {
            (payout, fee) = rewardPool.calculatePayout(market.totalYesStake, market.totalNoStake, userYesStake);
        } else if (market.outcome == Outcome.NO && userNoStake > 0) {
           (payout, fee) = rewardPool.calculatePayout(market.totalNoStake, market.totalYesStake, userNoStake);
        } else {
            revert("Lost bet or no eligible stake");
        }

        require(payout > 0, "No payout");
        hasClaimed[_marketId][msg.sender] = true;

        if (fee > 0) {
            (bool successFee, ) = address(rewardPool).call{value: fee}("");
            require(successFee, "Fee transfer failed");
            rewardPool.recordFee(fee);
        }

        (bool success, ) = msg.sender.call{value: payout}("");
        require(success, "Transfer failed");

        emit RewardClaimed(_marketId, msg.sender, payout);
    }
}
