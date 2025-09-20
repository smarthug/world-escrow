// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC1155/IERC1155.sol";

contract MultiTradeEscrowForERC1155 {
    address public agent;

    struct Trade {
        address buyer;
        address seller;
        uint256 price; // Amount of ETH or tokens
        IERC1155 nftContract;
        uint256 nftTokenId;
        uint256 nftAmount;
        bool buyerConfirmed;
        bool sellerConfirmed;
        State currentState;
    }

    enum State { AWAITING_PAYMENT, AWAITING_NFT_DEPOSIT, AWAITING_CONFIRMATION, COMPLETE, REFUNDED }

    // Mapping to store multiple trades with a unique ID for each trade
    mapping(uint256 => Trade) public trades;
    uint256 public tradeCounter;

    modifier onlyBuyer(uint256 _tradeId) {
        require(msg.sender == trades[_tradeId].buyer, "Only buyer can call this function");
        _;
    }

    modifier onlySeller(uint256 _tradeId) {
        require(msg.sender == trades[_tradeId].seller, "Only seller can call this function");
        _;
    }

    modifier onlyAgent() {
        require(msg.sender == agent, "Only agent can call this function");
        _;
    }

    modifier inState(uint256 _tradeId, State expectedState) {
        require(trades[_tradeId].currentState == expectedState, "Invalid state");
        _;
    }

    constructor() {
        agent = msg.sender;
        tradeCounter = 0;
    }

    // Create a new trade and return the trade ID
    function createTrade(
        address _buyer,
        address _seller,
        uint256 _price,
        address _nftContract,
        uint256 _nftTokenId,
        uint256 _nftAmount
    ) public onlyAgent returns (uint256) {
        tradeCounter++;
        trades[tradeCounter] = Trade({
            buyer: _buyer,
            seller: _seller,
            price: _price,
            nftContract: IERC1155(_nftContract),
            nftTokenId: _nftTokenId,
            nftAmount: _nftAmount,
            buyerConfirmed: false,
            sellerConfirmed: false,
            currentState: State.AWAITING_PAYMENT
        });

        return tradeCounter;
    }

    // Buyer deposits payment for a specific trade
    function depositPayment(uint256 _tradeId) public payable onlyBuyer(_tradeId) inState(_tradeId, State.AWAITING_PAYMENT) {
        require(msg.value == trades[_tradeId].price, "Incorrect payment amount");
        trades[_tradeId].currentState = State.AWAITING_NFT_DEPOSIT;
    }

    // Seller deposits NFT for a specific trade
    function depositNFT(uint256 _tradeId) public onlySeller(_tradeId) inState(_tradeId, State.AWAITING_NFT_DEPOSIT) {
        trades[_tradeId].nftContract.safeTransferFrom(trades[_tradeId].seller, address(this), trades[_tradeId].nftTokenId, trades[_tradeId].nftAmount, "");
        trades[_tradeId].currentState = State.AWAITING_CONFIRMATION;
    }

    // Buyer confirms the trade
    function confirmByBuyer(uint256 _tradeId) public onlyBuyer(_tradeId) inState(_tradeId, State.AWAITING_CONFIRMATION) {
        trades[_tradeId].buyerConfirmed = true;
        finalizeTrade(_tradeId);
    }

    // Seller confirms the trade
    function confirmBySeller(uint256 _tradeId) public onlySeller(_tradeId) inState(_tradeId, State.AWAITING_CONFIRMATION) {
        trades[_tradeId].sellerConfirmed = true;
        finalizeTrade(_tradeId);
    }

    // Finalize the trade if both parties have confirmed
    function finalizeTrade(uint256 _tradeId) internal {
        if (trades[_tradeId].buyerConfirmed && trades[_tradeId].sellerConfirmed) {
            // Transfer payment to seller
            payable(trades[_tradeId].seller).transfer(trades[_tradeId].price);

            // Transfer NFT to buyer
            trades[_tradeId].nftContract.safeTransferFrom(address(this), trades[_tradeId].buyer, trades[_tradeId].nftTokenId, trades[_tradeId].nftAmount, "");

            trades[_tradeId].currentState = State.COMPLETE;
        }
    }

    // Agent can refund buyer in case of a dispute
    function refundBuyer(uint256 _tradeId) public onlyAgent inState(_tradeId, State.AWAITING_CONFIRMATION) {
        payable(trades[_tradeId].buyer).transfer(trades[_tradeId].price);
        trades[_tradeId].nftContract.safeTransferFrom(address(this), trades[_tradeId].seller, trades[_tradeId].nftTokenId, trades[_tradeId].nftAmount, "");
        trades[_tradeId].currentState = State.REFUNDED;
    }

    // Required function to handle ERC1155 tokens being transferred to this contract
    function onERC1155Received(
        address,
        address,
        uint256,
        uint256,
        bytes memory
    ) public pure returns (bytes4) {
        return this.onERC1155Received.selector;
    }

    // Required function to handle batch ERC1155 tokens being transferred
    function onERC1155BatchReceived(
        address,
        address,
        uint256[] memory,
        uint256[] memory,
        bytes memory
    ) public pure returns (bytes4) {
        return this.onERC1155BatchReceived.selector;
    }
}
