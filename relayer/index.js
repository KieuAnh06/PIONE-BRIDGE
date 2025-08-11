require('dotenv').config();
const { ethers } = require("ethers");
const { chainConfig } = require("../config");

async function main() {
    const srcProvider = new ethers.providers.JsonRpcProvider(chainConfig.source.rpc);
    const dstProvider = new ethers.providers.JsonRpcProvider(chainConfig.destination.rpc);
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, dstProvider);

    const bridgeAbi = [
        "event Locked(address indexed token, address indexed sender, uint256 amount, string targetChain, address targetAddress)",
        "function unlock(address token, address receiver, uint256 amount, bytes32 txHash) external"
    ];

    const bridge = new ethers.Contract(chainConfig.source.bridgeAddress, bridgeAbi, srcProvider);

    bridge.on("Locked", async (token, sender, amount, targetChain, targetAddress, event) => {
        console.log("Locked event detected:", { token, sender, amount: amount.toString(), targetChain, targetAddress });

        const dstBridge = new ethers.Contract(chainConfig.destination.bridgeAddress, bridgeAbi, wallet);
        const tx = await dstBridge.unlock(token, targetAddress, amount, event.transactionHash);
        console.log("Unlock tx sent:", tx.hash);
    });
}

main();
