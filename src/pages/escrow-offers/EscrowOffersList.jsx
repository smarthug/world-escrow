import React from 'react';
import { Box, Card, CardContent, Typography,Grid, Button, LinearProgress } from '@mui/material';
// import Grid from '@mui/material/Grid2';

// Sample data for escrow requests
const escrowRequests = [
  {
    id: 1,
    sender: 'User123',
    amount: '$100',
    date: '2024-10-14',
    item: 'Sword of Power',
    contractAddress: '0x123...abc',
    walletAddress: '0xABC123...789',
    trustScore: 85, // Trust score out of 100
    tokenId: '12345',
  },
  {
    id: 2,
    sender: 'User456',
    amount: '$200',
    date: '2024-10-13',
    item: 'Shield of Valor',
    contractAddress: '0x456...def',
    walletAddress: '0xDEF456...012',
    trustScore: 70, // Trust score out of 100
    tokenId: '67890',
  },
  {
    id: 3,
    sender: 'User789',
    amount: '$150',
    date: '2024-10-15',
    item: 'Ring of Wisdom',
    contractAddress: '0x789...ghi',
    walletAddress: '0xGHI789...345',
    trustScore: 90, // Trust score out of 100
    tokenId: '11223',
  },
  {
    id: 4,
    sender: 'User321',
    amount: '$50',
    date: '2024-10-12',
    item: 'Amulet of Strength',
    contractAddress: '0x321...jkl',
    walletAddress: '0xJKL321...678',
    trustScore: 65, // Trust score out of 100
    tokenId: '44556',
  },
  {
    id: 5,
    sender: 'User654',
    amount: '$300',
    date: '2024-10-11',
    item: 'Helmet of Courage',
    contractAddress: '0x654...mno',
    walletAddress: '0xMNO654...901',
    trustScore: 75, // Trust score out of 100
    tokenId: '77889',
  },
  {
    id: 6,
    sender: 'User987',
    amount: '$250',
    date: '2024-10-10',
    item: 'Boots of Swiftness',
    contractAddress: '0x987...pqr',
    walletAddress: '0xPQR987...234',
    trustScore: 80, // Trust score out of 100
    tokenId: '99001',
  },
  {
    id: 7,
    sender: 'User159',
    amount: '$400',
    date: '2024-10-09',
    item: 'Staff of Wisdom',
    contractAddress: '0x159...stu',
    walletAddress: '0xSTU159...567',
    trustScore: 95, // Trust score out of 100
    tokenId: '22334',
  },
  {
    id: 8,
    sender: 'User753',
    amount: '$120',
    date: '2024-10-08',
    item: 'Cape of Invisibility',
    contractAddress: '0x753...vwx',
    walletAddress: '0xVWX753...890',
    trustScore: 85, // Trust score out of 100
    tokenId: '55667',
  },
  {
    id: 9,
    sender: 'User852',
    amount: '$90',
    date: '2024-10-07',
    item: 'Gauntlets of Power',
    contractAddress: '0x852...yz',
    walletAddress: '0xYZ852...123',
    trustScore: 60, // Trust score out of 100
    tokenId: '88900',
  },
  {
    id: 10,
    sender: 'User951',
    amount: '$500',
    date: '2024-10-06',
    item: 'Belt of Vitality',
    contractAddress: '0x951...abc',
    walletAddress: '0xABC951...456',
    trustScore: 78, // Trust score out of 100
    tokenId: '33445',
  },
];

const EscrowRequests = () => {
  return (
    <Box p={2}>
      <Typography variant="h6" gutterBottom>
        Received Escrow Requests
      </Typography>
      <Grid container spacing={2}>
        {escrowRequests.map((request) => (
          <Grid item xs={12} key={request.id}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="textSecondary">
                  Date: {request.date} 12:00 PM
                </Typography>
                <Typography variant="subtitle1">
                  From: {request.sender} (Wallet: {request.walletAddress})
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Trust Score: {request.trustScore}%
                </Typography>
                <LinearProgress variant="determinate" value={request.trustScore} sx={{ mb: 2 }} />
                <Typography variant="body1">
                  Item: {request.item} (Token ID: {request.tokenId})
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Contract Address: {request.contractAddress}
                </Typography>
                <Typography variant="body1">Amount: {request.amount}</Typography>
                <Box mt={2} display="flex" justifyContent="space-between">
                  <Button variant="contained" color="primary">
                    Proceed
                  </Button>
                  <Button variant="outlined" color="error">
                    Reject
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default EscrowRequests;