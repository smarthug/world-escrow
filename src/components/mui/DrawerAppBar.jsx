import * as React from "react";
import {
  AppBar,
  Box,
  CssBaseline,
  Menu,
  MenuItem,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  Select
} from "@mui/material";
import { AccountCircle } from "@mui/icons-material";
import MenuIcon from "@mui/icons-material/Menu";
import { useMegicStore } from "../../utils/useMegicStore";

const games = [
  { id: 1, name: 'Game 1', contractAddress: '0x1234567890abcdef1234567890abcdef12345678' },
  { id: 2, name: 'Game 2', contractAddress: '0xabcd1234567890abcdef1234567890abcdef1234' },
  { id: 3, name: 'Game 3', contractAddress: '0x7890abcd1234567890abcdef1234567890abcdef' }
];

// 주소를 축약하는 유틸리티 함수
const shortenAddress = (address) => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

const drawerWidth = 240;
// const navItems = ['Home', 'About', 'Contact'];

export default function DrawerAppBar(props) {
  const megicPoints = useMegicStore((state) => state.megicPoints);

  // const megicPoints = useBalance();
  // console.log("megicPoints", megicPoints);

  // React.useEffect(() => {
  //   console.log("megicPoints", megicPoints);
  // }, [megicPoints]);

  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const [anchorEl, setAnchorEl] = React.useState(null);

  const isMenuOpen = Boolean(anchorEl);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  function handleListItemClick(event, index) {
    console.log(event.target.key);
    console.log(index);
    console.log("clicked");

    alert("wip");
  }

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        hello@baldrsafe.com
      </Typography>
      <Divider />
      <List>
        <ListItem onClick={handleListItemClick} key={"Recieved Offers"} disablePadding>
          <ListItemButton sx={{ textAlign: "center" }}>
            <ListItemText primary={"Recieved Offers"} />
          </ListItemButton>
        </ListItem>
        <ListItem onClick={handleListItemClick} key={"Sent Offers"} disablePadding>
          <ListItemButton sx={{ textAlign: "center" }}>
            <ListItemText primary={"Sent Offers"} />
          </ListItemButton>
        </ListItem>
        <ListItem onClick={handleListItemClick} key={"Rejected Offers"} disablePadding>
          <ListItemButton sx={{ textAlign: "center" }}>
            <ListItemText primary={"Rejected Offers"} />
          </ListItemButton>
        </ListItem>
        <ListItem onClick={handleListItemClick} key={"Spam Offers"} disablePadding>
          <ListItemButton sx={{ textAlign: "center" }}>
            <ListItemText primary={"Spam Offers"} />
          </ListItemButton>
        </ListItem>
        <Divider />
        <ListItem onClick={handleListItemClick} key={"Github"} disablePadding>
          <ListItemButton sx={{ textAlign: "center" }}>
            <ListItemText primary={"Github"} />
          </ListItemButton>
        </ListItem>
        <ListItem onClick={handleListItemClick} key={"discord"} disablePadding>
          <ListItemButton sx={{ textAlign: "center" }}>
            <ListItemText primary={"Discord"} />
          </ListItemButton>
        </ListItem>
        <ListItem onClick={handleListItemClick} key={"telegram"} disablePadding>
          <ListItemButton sx={{ textAlign: "center" }}>
            <ListItemText primary={"Telegram"} />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  const container =
    window !== undefined ? () => window().document.body : undefined;

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    // setMobileMoreAnchorEl(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
  };

  const menuId = "primary-search-account-menu";
  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      id={menuId}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      <MenuItem onClick={handleMenuClose}>
        <div>
          test
        </div>
      </MenuItem>

    </Menu>
  );

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0, // 소수점을 원하지 않으면 이 줄을 추가하세요.
    }).format(amount);
  };

  const UserMoneyDisplay = ({ amount }) => {
    return (
      <Typography variant="h5" component="span" sx={{ flexGrow: 1 }}>
        {formatCurrency(amount)}
      </Typography>
    );
  };

  const [selectedGame, setSelectedGame] = React.useState(games[0].id);

  const handleGameChange = (event) => {
    setSelectedGame(event.target.value);
    // 추가적인 로직: 예를 들어, 인벤토리 데이터를 게임에 맞게 업데이트하는 함수 호출
  };

   // 현재 선택된 게임의 컨트랙트 주소
   const currentGame = games.find(game => game.id === selectedGame);

  return (
    <>
      <CssBaseline />
      <AppBar
        component="nav"
      // sx={{ background: (theme) => theme.palette.gradient.main }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            // sx={{ mr: 2, display: { sm: "none" } }}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, display: { xs: "block", sm: "block" } }}
          >
            {/* MEGIC */}
          </Typography>
          {/* <Box sx={{ display: { xs: "none", sm: "block" } }}></Box> */}

          {/* <Box sx={{ flexGrow: 1 }} /> */}
          <Box sx={{ flexGrow: 1 }}>
            <Select
              value={selectedGame}
              onChange={handleGameChange}
              variant="outlined"
              sx={{ color: 'white', borderColor: 'white', '.MuiOutlinedInput-notchedOutline': { border: 0 }, marginRight: 1 }}
            >
              {games.map((game) => (
                <MenuItem key={game.id} value={game.id}>
                  {game.name} ({shortenAddress(game.contractAddress)})
                </MenuItem>
              ))}
            </Select>
          </Box>

          <Box sx={{ display: { xs: "flex", md: "flex" } }}>
            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-controls={menuId}
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              color="inherit"
            >
              <AccountCircle />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      {renderMenu}
      <nav>
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </>
  );
}
