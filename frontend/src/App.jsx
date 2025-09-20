

import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { styled } from "@mui/system";
import { Suspense, useEffect } from "react";
import { theme } from "./styles/theme";

import { Outlet } from "react-router-dom";

import DrawerAppBar from "./components/mui/DrawerAppBar";
import BottomNav from "./components/mui/BottomNav";
import { DynamicContextProvider, DynamicWidget } from '@dynamic-labs/sdk-react-core';
import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";


const RootContainer = styled(Box)({
  // height: "100dvh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  // overflow: "hidden",
  padding: 0,
});

const ContentBox = styled(Box)({
  width: "100%",
  // height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  // overflow: "hidden",
  marginTop: "56px",
  // marginTop: "556px",
  marginBottom: "56px",

  // paddingTop: "956px",
});

function App() {
  useEffect(() => { }, []);
  return (
    <DynamicContextProvider
      settings={{
        environmentId: '9ebc2da2-5d7d-4c1e-85f8-6442ff43725c',
        walletConnectors: [EthereumWalletConnectors],
      }}>

      {/* <Suspense fallback={<div>Loading...</div>}> */}
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RootContainer>
          <DrawerAppBar />
          <ContentBox>
            {/* 여기에 콘텐츠를 추가하세요 */}
            <Outlet />
          </ContentBox>
          <BottomNav />

        </RootContainer>
      </ThemeProvider>
      {/* </Suspense> */}
    </DynamicContextProvider>
  );
}

export default App;
