import React, { useState, useEffect } from 'react';
import { Button, Card, TextField, Typography, Container, Box } from '@mui/material';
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
        <Container maxWidth="sm" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
            <Card sx={{ width: '100%', padding: 2 }}>
                <Typography variant="h5" align="center" gutterBottom>Create Escrow Trade</Typography>
                <Box sx={{ marginBottom: 2 }}>
                    <Typography><strong>Seller Address:</strong> {sellerAddress}</Typography>
                    <Typography><strong>NFT Contract Address:</strong> {nftContractAddress}</Typography>
                    <Typography><strong>NFT Token ID:</strong> {nftTokenId}</Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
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
                    <Button variant="contained" color="primary" onClick={handleCreateTrade}>
                        Create Trade
                    </Button>
                </Box>
            </Card>
        </Container>
    );
};

export default EscrowCreatePage;