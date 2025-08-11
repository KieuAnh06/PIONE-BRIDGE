const hre = require("hardhat");
const { chainConfig } = require("../../config");

async function main() {
    const [deployer] = await hre.ethers.getSigners();
    console.log("Deploying with account:", deployer.address);

    const BridgeCore = await hre.ethers.getContractFactory("BridgeCore");
    const bridge = await BridgeCore.deploy();
    await bridge.deployed();
    console.log("BridgeCore deployed to:", bridge.address);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
