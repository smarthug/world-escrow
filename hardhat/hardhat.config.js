require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const {
  SEPOLIA_RPC_URL,
  PRIVATE_KEY,
  ETHERSCAN_API_KEY,
  WORLDCHAIN_TESTNET_RPC_URL,
  WORLDCHAIN_TESTNET_CHAIN_ID,
} = process.env;

/** @type import("hardhat/config").HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.23",
    settings: {
      optimizer: { enabled: true, runs: 200 }
    }
  },
  networks: {
    hardhat: {},
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    sepolia: {
      url: SEPOLIA_RPC_URL || "",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
    worldchainTestnet: {
      url: WORLDCHAIN_TESTNET_RPC_URL || "https://worldchain-sepolia.g.alchemy.com/public",
      chainId: WORLDCHAIN_TESTNET_CHAIN_ID ? Number(WORLDCHAIN_TESTNET_CHAIN_ID) : 4801,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    }
  },
  etherscan: {
    apiKey: ETHERSCAN_API_KEY || ""
  }
};
