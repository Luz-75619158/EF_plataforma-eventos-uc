import { Box, Container, Typography } from "@mui/material";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      <Navbar />
      <Container maxWidth="lg" component="main" sx={{ flexGrow: 1, py: 4 }}>
        {children}
      </Container>
      <Box
        component="footer"
        sx={{
          py: 2,
          textAlign: "center",
          borderTop: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Ingeniería Web — Plataforma de Gestión de Eventos Universitarios (UC)
        </Typography>
      </Box>
    </Box>
  );
}

export default Layout;
