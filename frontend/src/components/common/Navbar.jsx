import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import EventIcon from "@mui/icons-material/Event";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";

const navItems = [
  { label: "Eventos", path: "/", icon: <EventIcon /> },
  { label: "Nuevo Evento", path: "/events/new", icon: <AddCircleOutlineIcon /> },
  { label: "Participantes", path: "/participants", icon: <PeopleIcon /> },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleDrawer = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <>
      <AppBar position="sticky" elevation={1}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <IconButton
              color="inherit"
              aria-label="Abrir menú de navegación"
              edge="start"
              onClick={handleToggleDrawer}
              sx={{ mr: 1.5, display: { md: "none" } }}
            >
              <MenuIcon />
            </IconButton>

            <SchoolIcon sx={{ mr: 1 }} />
            <Typography
              variant="h6"
              component={NavLink}
              to="/"
              sx={{
                flexGrow: 1,
                color: "inherit",
                textDecoration: "none",
                fontWeight: 700,
                letterSpacing: 0.3,
              }}
            >
              Eventos Académicos UC
            </Typography>

            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  end={item.path === "/"}
                  startIcon={item.icon}
                  color="inherit"
                  sx={{
                    px: 2,
                    borderRadius: 2,
                    "&.active": {
                      bgcolor: "rgba(255, 255, 255, 0.18)",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleToggleDrawer}
        sx={{ display: { md: "none" } }}
      >
        <Box sx={{ width: 250 }} role="presentation" onClick={handleToggleDrawer}>
          <Box sx={{ p: 2, bgcolor: "primary.main", color: "primary.contrastText" }}>
            <Typography variant="subtitle1" fontWeight={700}>
              Eventos Académicos UC
            </Typography>
          </Box>
          <List>
            {navItems.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton component={NavLink} to={item.path} end={item.path === "/"}>
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}

export default Navbar;
