// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract Oracle is Ownable {
    mapping(address => bool) public isOracle;

    event OracleAdded(address indexed oracle);
    event OracleRemoved(address indexed oracle);

    constructor() Ownable(msg.sender) {
        isOracle[msg.sender] = true;
        emit OracleAdded(msg.sender);
    }

    modifier onlyOracle() {
        require(isOracle[msg.sender], "Not an oracle");
        _;
    }

    function addOracle(address _oracle) external onlyOwner {
        isOracle[_oracle] = true;
        emit OracleAdded(_oracle);
    }

    function removeOracle(address _oracle) external onlyOwner {
        isOracle[_oracle] = false;
        emit OracleRemoved(_oracle);
    }
}
