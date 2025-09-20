const fs = require(fs);
const path = require(path);
const hre = require(hardhat);

async function main() {
  const Contract = await hre.ethers.getContractFactory(MultiTradeEscrowForERC1155);
  const contract = await Contract.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  console.log(Deployed
