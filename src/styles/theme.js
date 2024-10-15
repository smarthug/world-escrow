import { createTheme } from "@mui/material";

// export const theme = createTheme({
//     palette: {
//         primary: {
//             // main: "#46a100",
//         },
//         secondary: {
//             // main: "#f8ff82",
//         },
//     },
// });

// export const theme = createTheme({
//     palette: {
//         primary: {
//             main: "#2d572c",  // 신뢰감과 자연스러움을 주는 깊은 초록색
//         },
//         secondary: {
//             main: "#e5c07b",  // 고급스러움과 활력을 주는 황금색 톤
//         },
//     },
// });
export const theme = createTheme({
    palette: {
        primary: {
            main: "#2d572c",  // 신뢰감과 자연스러움을 주는 깊은 초록색
        },
        secondary: {
            main: "#e5c07b",  // 고급스러움과 활력을 주는 황금색 톤
        },
        info: {
            main: "#2196f3",  // 정보 전달에 적합한 파란색
        },
        error: {
            main: "#f44336",  // 경고 및 오류에 적합한 빨간색
        },
        warning: {
            main: "#ff9800",  // 주의 사항을 강조하는 주황색
        },
        success: {
            main: "#4caf50",  // 성공을 나타내는 녹색
        },
        gradient: {
            primary: "linear-gradient(45deg, rgba(69, 244, 191, 1) 0%, rgba(70, 234, 150, 50%) 50%, rgba(69, 244, 191, 0.8) 100%)",
            secondary: "linear-gradient(45deg, rgba(229, 192, 123, 1) 0%, rgba(244, 214, 182, 0.8) 100%)",
            info: "linear-gradient(45deg, rgba(33, 150, 243, 1) 0%, rgba(144, 202, 249, 0.8) 100%)",
            error: "linear-gradient(45deg, rgba(244, 67, 54, 1) 0%, rgba(255, 138, 128, 0.8) 100%)",
            warning: "linear-gradient(45deg, rgba(255, 152, 0, 1) 0%, rgba(255, 183, 77, 0.8) 100%)",
            success: "linear-gradient(45deg, rgba(76, 175, 80, 1) 0%, rgba(165, 214, 167, 0.8) 100%)",
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    color: "white",
                    '&.MuiButton-outlined': {
                        background: "none",
                        borderColor: "#2d572c",
                        color: "#2d572c",
                    },
                    '&.MuiButton-containedPrimary': {
                        background: "linear-gradient(45deg, rgba(69, 244, 191, 1) 0%, rgba(70, 234, 150, 1) 50%, rgba(69, 244, 191, 0.8) 100%)",
                        color: "white",
                    },
                    '&.MuiButton-containedSecondary': {
                        background: "linear-gradient(45deg, rgba(229, 192, 123, 1) 0%, rgba(244, 214, 182, 0.8) 100%)",
                        color: "white",
                    },
                    '&.MuiButton-containedInfo': {
                        background: "linear-gradient(45deg, rgba(33, 150, 243, 1) 0%, rgba(144, 202, 249, 0.8) 100%)",
                        color: "white",
                    },
                    '&.MuiButton-containedError': {
                        background: "linear-gradient(45deg, rgba(244, 67, 54, 1) 0%, rgba(255, 138, 128, 0.8) 100%)",
                        color: "white",
                    },
                    '&.MuiButton-containedWarning': {
                        background: "linear-gradient(45deg, rgba(255, 152, 0, 1) 0%, rgba(255, 183, 77, 0.8) 100%)",
                        color: "white",
                    },
                    '&.MuiButton-containedSuccess': {
                        background: "linear-gradient(45deg, rgba(76, 175, 80, 1) 0%, rgba(165, 214, 167, 0.8) 100%)",
                        color: "white",
                    },
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    background: "linear-gradient(90deg, rgba(69, 244, 191, 1) 0%, rgba(70, 234, 150, 1) 50%, rgba(69, 244, 191, 0.8) 100%)",
                },
            },
        },
        MuiBottomNavigation: {
            styleOverrides: {
                root: {
                    backgroundColor: "#ffffff",  // 배경색은 흰색
                    '& .Mui-selected': {
                        color: "linear-gradient(90deg, rgba(69, 244, 191, 1) 0%, rgba(229, 192, 123, 1) 50%, rgba(70, 234, 150, 0.8) 100%)",  // 하이라이트 아이콘 색상 변경
                    },
                },
            },
        },
    },
});