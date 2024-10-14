import React, { useState, useEffect } from 'react';
import { Button, Card, CardContent, Typography, Container, Box } from '@mui/material';
import { createPublicClient, createWalletClient, custom } from 'viem';
import { mainnet } from 'viem/chains';

const SellerEscrowTradePage = () => {
    const [tradeId, setTradeId] = useState('');
    const [tradeDetails, setTradeDetails] = useState(null);
    const [publicClient, setPublicClient] = useState(null);
    const [walletClient, setWalletClient] = useState(null);
    const [contract, setContract] = useState(null);

    useEffect(() => {
        if (typeof window.ethereum !== 'undefined') {
            const publicClientInstance = createPublicClient({
                chain: mainnet,
                transport: custom(window.ethereum),
            });
            setPublicClient(publicClientInstance);

            const walletClientInstance = createWalletClient({
                chain: mainnet,
                transport: custom(window.ethereum),
            });
            setWalletClient(walletClientInstance);

            const contractAddress = "YOUR_CONTRACT_ADDRESS_HERE";
            const abi = [
                // Paste the ABI JSON here from the compiled contract
            ];

            const contractInstance = {
                address: contractAddress,
                abi: abi,
            };
            setContract(contractInstance);
        } else {
            console.log('Please install MetaMask!');
        }
    }, []);

    const handleGetTradeDetails = async () => {
        try {
            const trade = await publicClient.readContract({
                ...contract,
                functionName: 'trades',
                args: [tradeId],
            });
            setTradeDetails(trade);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDepositNFT = async () => {
        try {
            const accounts = await walletClient.getAddresses();
            await walletClient.writeContract({
                ...contract,
                functionName: 'depositNFT',
                args: [tradeId],
                account: accounts[0],
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleConfirmBySeller = async () => {
        try {
            const accounts = await walletClient.getAddresses();
            await walletClient.writeContract({
                ...contract,
                functionName: 'confirmBySeller',
                args: [tradeId],
                account: accounts[0],
            });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
            <Card sx={{ width: '100%', padding: 2, display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
                <Box sx={{ flex: 1, padding: 2 }}>
                    <Typography variant="h6" align="center">Seller - YOU</Typography>
                    <Box
                        sx={{
                            border: '2px solid #ccc',
                            borderRadius: '10px',
                            height: '200px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: 2,
                            width: '100%'
                        }}
                    >
                        <Typography variant="body1">No Item</Typography>
                    </Box>

                    <Button variant="contained" color="warning" onClick={handleDepositNFT} sx={{ marginBottom: 1, width: '100%' }}>
                        Deposit NFT
                    </Button>
                    <Button variant="contained" color="secondary" onClick={handleConfirmBySeller} sx={{ width: '100%' }}>
                        Confirm by Seller
                    </Button>

                </Box>
                {/* <Box sx={{ flex: 1, padding: 2, textAlign: 'center' }}>
                    <Button variant="contained" color="primary" onClick={handleGetTradeDetails} sx={{ marginBottom: 2, width: '100%' }}>
                        Get Trade Details
                    </Button>
                    {tradeDetails && (
                        <div>
                            <Typography><strong>Price:</strong> {publicClient.utils.formatUnits(tradeDetails.price, 'ether')} ETH</Typography>
                            <Typography><strong>Token ID:</strong> {tradeDetails.nftTokenId}</Typography>
                            <Typography><strong>Token Amount:</strong> {tradeDetails.nftAmount}</Typography>
                            <Typography><strong>Current State:</strong> {tradeDetails.currentState}</Typography>
                            <Typography><strong>Buyer Deposited:</strong> {tradeDetails.buyerConfirmed ? 'Yes' : 'No'}</Typography>
                            <Typography><strong>Buyer Confirmed:</strong> {tradeDetails.buyerConfirmed ? 'Yes' : 'No'}</Typography>
                        </div>
                    )}
                </Box> */}
                <Box sx={{ flex: 1, padding: 2 }}>
                    <Typography variant="h6" align="center">Buyer</Typography>
                    <Box
                        sx={{
                            border: '2px solid #ccc',
                            borderRadius: '10px',
                            height: '200px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: 2,
                            width: '100%'
                        }}
                    >
                        {tradeDetails && tradeDetails.nftTokenId ? (
                            <Typography variant="body1">Item: {tradeDetails.nftTokenId}</Typography>
                        ) : (
                            <Typography variant="body1">No Item</Typography>
                        )}
                    </Box>
                    <Button variant="contained" color="warning" onClick={handleDepositNFT} sx={{ marginBottom: 1, width: '100%' }}>
                        Deposit Payment
                    </Button>
                    <Button variant="contained" color="secondary" onClick={handleConfirmBySeller} sx={{ width: '100%' }}>
                        Confirm by Buyer
                    </Button>
                </Box>
            </Card>
        </Container>
    );
};

export default SellerEscrowTradePage;