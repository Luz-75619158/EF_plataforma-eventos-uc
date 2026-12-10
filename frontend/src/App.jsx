import { Box, Container, Paper, Typography } from "@mui/material";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fa",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={2} sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
          <EventAvailableIcon color="primary" sx={{ fontSize: 56, mb: 1 }} />
          <Typography variant="h4" component="h1" gutterBottom fontWeight={700}>
            Eventos Universitarios UC
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Frontend inicializado con React, Vite y Material UI.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default App;
