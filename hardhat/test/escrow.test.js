const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MultiTradeEscrowForERC1155", function () {
  async function deployFixture() {
    const [agent, buyer, seller, other] = await ethers.getSigners();

    const USDCMock = await ethers.getContractFactory("USDCMock", agent);
    const WLDMock = await ethers.getContractFactory("WLDMock", agent);
    const ERC1155Mock = await ethers.getContractFactory("TestERC1155", agent);
    const Escrow = await ethers.getContractFactory(
      "MultiTradeEscrowForERC1155",
      agent
    );

    const usdc = await USDCMock.deploy();
    await usdc.waitForDeployment();
    const wld = await WLDMock.deploy();
    await wld.waitForDeployment();
    const nft = await ERC1155Mock.deploy();
    await nft.waitForDeployment();
    const escrow = await Escrow.deploy();
    await escrow.waitForDeployment();

    // configure allowed payment tokens
    await escrow.setPaymentTokens(await wld.getAddress(), await usdc.getAddress());

    return { agent, buyer, seller, other, usdc, wld, nft, escrow };
  }

  async function createAndCompleteTrade({
    escrow,
    buyer,
    seller,
    usdcLike,
    nft,
    paymentTokenAddress,
    price,
    tokenId = 1n,
    amount = 5n,
  }) {
    // Mint balances
    // Buyer gets ERC20
    await usdcLike.mint(buyer.address, price);
    // Seller gets ERC1155
    await nft.mint(seller.address, tokenId, amount);

    // Pre-compute trade id (counter + 1)
    const current = await escrow.tradeCounter();
    const expectedTradeId = current + 1n;

    // Create trade by agent
    await escrow.createTrade(
      buyer.address,
      seller.address,
      price,
      await nft.getAddress(),
      tokenId,
      amount,
      paymentTokenAddress
    );

    // Buyer approves and deposits payment
    await usdcLike.connect(buyer).approve(await escrow.getAddress(), price);
    await escrow.connect(buyer).depositPayment(expectedTradeId);

    // Seller approves ERC1155 and deposits NFT
    await nft.connect(seller).setApprovalForAll(await escrow.getAddress(), true);
    await escrow.connect(seller).depositNFT(expectedTradeId);

    // Both confirm
    await escrow.connect(buyer).confirmByBuyer(expectedTradeId);
    await escrow.connect(seller).confirmBySeller(expectedTradeId);

    return expectedTradeId;
  }

  it("completes a USDC payment for an ERC1155 trade", async function () {
    const { escrow, buyer, seller, usdc, nft } = await deployFixture();

    const price = ethers.parseUnits("100", 6); // 100 USDC
    const tradeId = await createAndCompleteTrade({
      escrow,
      buyer,
      seller,
      usdcLike: usdc,
      nft,
      paymentTokenAddress: await usdc.getAddress(),
      price,
    });

    // Assertions
    const state = await escrow.trades(tradeId);
    // State enum COMPLETE == 3
    expect(state.currentState).to.equal(3);
    // Seller received USDC
    expect(await usdc.balanceOf(seller.address)).to.equal(price);
    // Buyer received the NFT
    expect(await nft.balanceOf(buyer.address, 1)).to.equal(5);
  });

  it("completes a WLD payment for an ERC1155 trade", async function () {
    const { escrow, buyer, seller, wld, nft } = await deployFixture();

    const price = ethers.parseUnits("2", 18); // 2 WLD
    const tradeId = await createAndCompleteTrade({
      escrow,
      buyer,
      seller,
      usdcLike: wld,
      nft,
      paymentTokenAddress: await wld.getAddress(),
      price,
    });

    const state = await escrow.trades(tradeId);
    expect(state.currentState).to.equal(3);
    expect(await wld.balanceOf(seller.address)).to.equal(price);
    expect(await nft.balanceOf(buyer.address, 1)).to.equal(5);
  });

  it("allows agent to refund buyer before completion", async function () {
    const { escrow, buyer, seller, usdc, nft, agent } = await deployFixture();

    const price = ethers.parseUnits("50", 6);
    // Mint and create trade
    await usdc.mint(buyer.address, price);
    await nft.mint(seller.address, 1, 1);

    const tx = await escrow.createTrade(
      buyer.address,
      seller.address,
      price,
      await nft.getAddress(),
      1,
      1,
      await usdc.getAddress()
    );
    const receipt = await tx.wait();
    // tradeCounter incremented; fetch current trade id
    const tradeId = await escrow.tradeCounter();

    // Buyer deposits payment
    await usdc.connect(buyer).approve(await escrow.getAddress(), price);
    await escrow.connect(buyer).depositPayment(tradeId);

    // Seller deposits NFT
    await nft.connect(seller).setApprovalForAll(await escrow.getAddress(), true);
    await escrow.connect(seller).depositNFT(tradeId);

    // Agent refunds (state: AWAITING_CONFIRMATION)
    await escrow.connect(agent).refundBuyer(tradeId);

    const state = await escrow.trades(tradeId);
    expect(state.currentState).to.equal(4); // REFUNDED
    expect(await usdc.balanceOf(buyer.address)).to.equal(price);
    expect(await nft.balanceOf(seller.address, 1)).to.equal(1);
  });

  it("reverts when non-agent calls refundBuyer", async function () {
    const { escrow, buyer, seller, usdc, nft } = await deployFixture();

    const price = ethers.parseUnits("10", 6);
    await usdc.mint(buyer.address, price);
    await nft.mint(seller.address, 1, 1);

    await escrow.createTrade(
      buyer.address,
      seller.address,
      price,
      await nft.getAddress(),
      1,
      1,
      await usdc.getAddress()
    );
    const tradeId = await escrow.tradeCounter();

    await usdc.connect(buyer).approve(await escrow.getAddress(), price);
    await escrow.connect(buyer).depositPayment(tradeId);

    await nft.connect(seller).setApprovalForAll(await escrow.getAddress(), true);
    await escrow.connect(seller).depositNFT(tradeId);

    await expect(escrow.connect(buyer).refundBuyer(tradeId)).to.be.revertedWith("Only agent can call this function");
  });

  it("reverts depositNFT if called before payment", async function () {
    const { escrow, buyer, seller, usdc, nft } = await deployFixture();

    const price = ethers.parseUnits("5", 6);
    await nft.mint(seller.address, 1, 1);

    await escrow.createTrade(
      buyer.address,
      seller.address,
      price,
      await nft.getAddress(),
      1,
      1,
      await usdc.getAddress()
    );
    const tradeId = await escrow.tradeCounter();

    await nft.connect(seller).setApprovalForAll(await escrow.getAddress(), true);
    await expect(escrow.connect(seller).depositNFT(tradeId)).to.be.revertedWith("Invalid state");
  });
});


