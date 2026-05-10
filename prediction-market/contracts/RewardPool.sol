// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract RewardPool is Ownable {
    uint256 public feePercentage = 2; // 2% fee
    uint256 public collectedFees;

    event FeeCollected(uint256 amount);
    event FeesWithdrawn(address indexed to, uint256 amount);

    constructor() Ownable(msg.sender) {}

    receive() external payable {}

    function updateFeePercentage(uint256 _newFee) external onlyOwner {
        require(_newFee <= 10, "Fee too high");
        feePercentage = _newFee;
    }

    function calculatePayout(uint256 totalWinnerStake, uint256 totalLoserStake, uint256 userStake) public view returns (uint256 payout, uint256 fee) {
        if (totalWinnerStake == 0) return (0, 0);

        // User's share of the losing pool
        uint256 userShare = (userStake * totalLoserStake) / totalWinnerStake;
        
        fee = (userShare * feePercentage) / 100;
        payout = userStake + userShare - fee;
    }

    function recordFee(uint256 amount) external {
        collectedFees += amount;
        emit FeeCollected(amount);
    }

    function withdrawFees(address payable to) external onlyOwner {
        uint256 amount = collectedFees;
        collectedFees = 0;
        to.transfer(amount);
        emit FeesWithdrawn(to, amount);
    }
}
