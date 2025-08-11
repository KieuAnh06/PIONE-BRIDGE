// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract BridgeCore is Ownable {
    event Locked(address indexed token, address indexed sender, uint256 amount, string targetChain, address targetAddress);
    event Unlocked(address indexed token, address indexed receiver, uint256 amount);

    mapping(bytes32 => bool) public processedTx;

    function lock(address token, uint256 amount, string memory targetChain, address targetAddress) external {
        IERC20(token).transferFrom(msg.sender, address(this), amount);
        emit Locked(token, msg.sender, amount, targetChain, targetAddress);
    }

    function unlock(address token, address receiver, uint256 amount, bytes32 txHash) external onlyOwner {
        require(!processedTx[txHash], "Already processed");
        processedTx[txHash] = true;
        IERC20(token).transfer(receiver, amount);
        emit Unlocked(token, receiver, amount);
    }
}
