// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC1155/IERC1155.sol";
import "@openzeppelin/contracts/token/ERC1155/utils/ERC1155Holder.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract MultiTradeEscrowForERC1155 is ReentrancyGuard, ERC1155Holder {
    using SafeERC20 for IERC20;
    address public agent;

    struct Trade {
        address buyer;
        address seller;
        uint256 price; // Amount of ERC20 tokens
        IERC1155 nftContract;
        uint256 nftTokenId;
        uint256 nftAmount;
        bool buyerConfirmed;
        bool sellerConfirmed;
        State currentState;
        address paymentToken; // ERC20 token used for payment (WLD or USDC)
    }

    enum State { AWAITING_PAYMENT, AWAITING_NFT_DEPOSIT, AWAITING_CONFIRMATION, COMPLETE, REFUNDED }

    // Mapping to store multiple trades with a unique ID for each trade
    mapping(uint256 => Trade) public trades;
    uint256 public tradeCounter;

    // Allowed payment tokens
    address public wldToken;   // Worldcoin (ERC20)
    address public usdcToken;  // World USDC (ERC20)

    // Events for off-chain indexing and auditability
    event PaymentTokensSet(address indexed wldToken, address indexed usdcToken);
    event TradeCreated(
        uint256 indexed tradeId,
        address indexed buyer,
        address indexed seller,
        address nftContract,
        uint256 nftTokenId,
        uint256 nftAmount,
        uint256 price,
        address paymentToken
    );
    event PaymentDeposited(uint256 indexed tradeId, address indexed buyer, uint256 price, address indexed paymentToken);
    event NFTDeposited(uint256 indexed tradeId, address indexed seller, address nftContract, uint256 nftTokenId, uint256 nftAmount);
    event TradeConfirmed(uint256 indexed tradeId, address indexed by);
    event TradeFinalized(uint256 indexed tradeId);
    event TradeRefunded(uint256 indexed tradeId);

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

    function setPaymentTokens(address _wldToken, address _usdcToken) external onlyAgent {
        require(_wldToken != address(0) && _usdcToken != address(0), "Invalid token address");
        wldToken = _wldToken;
        usdcToken = _usdcToken;
        emit PaymentTokensSet(_wldToken, _usdcToken);
    }

    // Create a new trade and return the trade ID
    function createTrade(
        address _buyer,
        address _seller,
        uint256 _price,
        address _nftContract,
        uint256 _nftTokenId,
        uint256 _nftAmount,
        address _paymentToken
    ) public onlyAgent returns (uint256) {
        tradeCounter++;
        require(_buyer != address(0) && _seller != address(0), "Invalid party");
        require(_nftContract != address(0), "Invalid NFT");
        require(_nftAmount > 0 && _price > 0, "Invalid amount/price");
        require(_paymentToken == wldToken || _paymentToken == usdcToken, "Unsupported token");
        trades[tradeCounter] = Trade({
            buyer: _buyer,
            seller: _seller,
            price: _price,
            nftContract: IERC1155(_nftContract),
            nftTokenId: _nftTokenId,
            nftAmount: _nftAmount,
            buyerConfirmed: false,
            sellerConfirmed: false,
            currentState: State.AWAITING_PAYMENT,
            paymentToken: _paymentToken
        });

        emit TradeCreated(tradeCounter, _buyer, _seller, _nftContract, _nftTokenId, _nftAmount, _price, _paymentToken);
        return tradeCounter;
    }

    // Buyer deposits ERC20 payment for a specific trade
    function depositPayment(uint256 _tradeId) public onlyBuyer(_tradeId) inState(_tradeId, State.AWAITING_PAYMENT) nonReentrant {
        Trade storage t = trades[_tradeId];
        require(t.paymentToken != address(0), "Token not set");
        // No native ETH supported for payment path
        IERC20(t.paymentToken).safeTransferFrom(msg.sender, address(this), t.price);
        t.currentState = State.AWAITING_NFT_DEPOSIT;
        emit PaymentDeposited(_tradeId, msg.sender, t.price, t.paymentToken);
    }

    // Seller deposits NFT for a specific trade
    function depositNFT(uint256 _tradeId) public onlySeller(_tradeId) inState(_tradeId, State.AWAITING_NFT_DEPOSIT) nonReentrant {
        Trade storage t = trades[_tradeId];
        t.nftContract.safeTransferFrom(t.seller, address(this), t.nftTokenId, t.nftAmount, "");
        t.currentState = State.AWAITING_CONFIRMATION;
        emit NFTDeposited(_tradeId, msg.sender, address(t.nftContract), t.nftTokenId, t.nftAmount);
    }

    // Buyer confirms the trade
    function confirmByBuyer(uint256 _tradeId) public onlyBuyer(_tradeId) inState(_tradeId, State.AWAITING_CONFIRMATION) {
        trades[_tradeId].buyerConfirmed = true;
        emit TradeConfirmed(_tradeId, msg.sender);
        finalizeTrade(_tradeId);
    }

    // Seller confirms the trade
    function confirmBySeller(uint256 _tradeId) public onlySeller(_tradeId) inState(_tradeId, State.AWAITING_CONFIRMATION) {
        trades[_tradeId].sellerConfirmed = true;
        emit TradeConfirmed(_tradeId, msg.sender);
        finalizeTrade(_tradeId);
    }

    // Finalize the trade if both parties have confirmed
    function finalizeTrade(uint256 _tradeId) internal nonReentrant {
        Trade storage t = trades[_tradeId];
        if (t.buyerConfirmed && t.sellerConfirmed) {
            // Transfer ERC20 payment to seller
            IERC20(t.paymentToken).safeTransfer(t.seller, t.price);
            // Transfer NFT to buyer
            t.nftContract.safeTransferFrom(address(this), t.buyer, t.nftTokenId, t.nftAmount, "");
            t.currentState = State.COMPLETE;
            emit TradeFinalized(_tradeId);
        }
    }

    // Agent can refund buyer in case of a dispute
    function refundBuyer(uint256 _tradeId) public onlyAgent inState(_tradeId, State.AWAITING_CONFIRMATION) nonReentrant {
        Trade storage t = trades[_tradeId];
        IERC20(t.paymentToken).safeTransfer(t.buyer, t.price);
        t.nftContract.safeTransferFrom(address(this), t.seller, t.nftTokenId, t.nftAmount, "");
        t.currentState = State.REFUNDED;
        emit TradeRefunded(_tradeId);
    }

}
