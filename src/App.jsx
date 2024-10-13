

import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { styled } from "@mui/system";
import { Suspense, useEffect } from "react";
import { theme } from "./styles/theme";

import { Outlet } from "react-router-dom";

import DrawerAppBar from "./components/mui/DrawerAppBar";
import BottomNav from "./components/mui/BottomNav";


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
    <div>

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
    </div>

  );
}

export default App;
