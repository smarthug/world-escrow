import React, { useState, useEffect } from 'react';
import { Button, Card, TextField, Typography, Container, Box, Grid, Paper } from '@mui/material';
import { createPublicClient, createWalletClient, custom } from 'viem';
import { mainnet } from 'viem/chains';

const EscrowCreatePage = () => {
    const [buyerAddress, setBuyerAddress] = useState('');
    const [price, setPrice] = useState('');
    const [nftAmount, setNftAmount] = useState('');
    const [walletClient, setWalletClient] = useState(null);
    const [contract, setContract] = useState(null);

    const sellerAddress = "0xSELLER_ADDRESS_HERE";
    const nftContractAddress = "0xNFT_CONTRACT_ADDRESS_HERE";
    const nftTokenId = "NFT_TOKEN_ID_HERE";

    useEffect(() => {
        if (typeof window.ethereum !== 'undefined') {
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

    const handleCreateTrade = async () => {
        try {
            const accounts = await walletClient.getAddresses();
            await walletClient.writeContract({
                ...contract,
                functionName: 'createTrade',
                args: [
                    buyerAddress,
                    sellerAddress,
                    price,
                    nftContractAddress,
                    nftTokenId,
                    nftAmount,
                ],
                account: accounts[0],
            });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Container maxWidth="md" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Paper elevation={6} sx={{ padding: 0, width: '100%' }}>
                <Box sx={{ padding: 2, backgroundColor: '#f9f9f9' }}>
                    <Typography variant="h5" align="center" gutterBottom>Create Escrow Trade</Typography>
                    <Grid container spacing={3} sx={{ marginBottom: 2 }}>
                        <Grid item xs={12} md={4}>
                            <Box sx={{ padding: 2, border: '1px solid #ccc', borderRadius: '10px', backgroundColor: '#f9f9f9' }}>
                                <Typography variant="subtitle1"><strong>Seller Address:</strong></Typography>
                                <Typography variant="body2">{sellerAddress}</Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Box sx={{ padding: 2, border: '1px solid #ccc', borderRadius: '10px', backgroundColor: '#f9f9f9' }}>
                                <Typography variant="subtitle1"><strong>NFT Contract Address:</strong></Typography>
                                <Typography variant="body2">{nftContractAddress}</Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Box sx={{ padding: 2, border: '1px solid #ccc', borderRadius: '10px', backgroundColor: '#f9f9f9' }}>
                                <Typography variant="subtitle1"><strong>NFT Token ID:</strong></Typography>
                                <Typography variant="body2">{nftTokenId}</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <TextField
                            fullWidth
                            label="Buyer Address"
                            variant="outlined"
                            value={buyerAddress}
                            onChange={(e) => setBuyerAddress(e.target.value)}
                        />
                        <TextField
                            fullWidth
                            label="Price (in Wei)"
                            variant="outlined"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                        <TextField
                            fullWidth
                            label="NFT Amount"
                            variant="outlined"
                            value={nftAmount}
                            onChange={(e) => setNftAmount(e.target.value)}
                        />
                        <Button variant="contained" color="primary" onClick={handleCreateTrade} sx={{ padding: 1.5, fontSize: '1rem' }}>
                            Create Trade
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
};

export default EscrowCreatePage;