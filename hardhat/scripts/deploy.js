const hre = require('hardhat');

async function main() {
  const Escrow = await hre.ethers.getContractFactory('MultiTradeEscrowForERC1155');
  const escrow = await Escrow.deploy();
  await escrow.waitForDeployment();
  const address = await escrow.getAddress();
  console.log('Escrow deployed to:', address);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
