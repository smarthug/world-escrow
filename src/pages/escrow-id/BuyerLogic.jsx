import React, { useState, useEffect } from 'react';
import { Button, Card, CardContent, Typography, Container, Box, TextField } from '@mui/material';
import { createPublicClient, createWalletClient, custom } from 'viem';
import { mainnet } from 'viem/chains';

const BuyerEscrowTradePage = () => {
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

    const handleDepositPayment = async () => {
        try {
            const accounts = await walletClient.getAddresses();
            const price = tradeDetails.price;
            await walletClient.writeContract({
                ...contract,
                functionName: 'depositPayment',
                args: [tradeId],
                account: accounts[0],
                value: price,
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleConfirmByBuyer = async () => {
        try {
            const accounts = await walletClient.getAddresses();
            await walletClient.writeContract({
                ...contract,
                functionName: 'confirmByBuyer',
                args: [tradeId],
                account: accounts[0],
            });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <Card sx={{ width: '100%', padding: 2 }}>
                <CardContent>
                    <Typography variant="h4" align="center" gutterBottom>Buyer Escrow Trade Page</Typography>
                    <TextField
                        fullWidth
                        label="Trade ID"
                        variant="outlined"
                        value={tradeId}
                        onChange={(e) => setTradeId(e.target.value)}
                        margin="normal"
                    />
                    <Button variant="contained" color="primary" onClick={handleGetTradeDetails} sx={{ marginBottom: 2, width: '100%' }}>
                        Get Trade Details
                    </Button>
                    {tradeDetails && (
                        <Box sx={{ marginBottom: 2 }}>
                            <Typography><strong>Seller:</strong> {tradeDetails.seller}</Typography>
                            <Typography><strong>Price:</strong> {publicClient.utils.formatUnits(tradeDetails.price, 'ether')} ETH</Typography>
                            <Typography><strong>Token ID:</strong> {tradeDetails.nftTokenId}</Typography>
                            <Typography><strong>Token Amount:</strong> {tradeDetails.nftAmount}</Typography>
                            <Typography><strong>Current State:</strong> {tradeDetails.currentState}</Typography>
                        </Box>
                    )}
                    <Button variant="contained" color="success" onClick={handleDepositPayment} sx={{ marginBottom: 2, width: '100%' }}>
                        Deposit Payment
                    </Button>
                    <Button variant="contained" color="secondary" onClick={handleConfirmByBuyer} sx={{ width: '100%' }}>
                        Confirm by Buyer
                    </Button>
                </CardContent>
            </Card>
        </Container>
    );
};

export default BuyerEscrowTradePage;