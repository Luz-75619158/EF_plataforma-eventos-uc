import { Navigate, Route, Routes } from "react-router-dom";
import { Paper, Typography } from "@mui/material";
import Layout from "./components/common/Layout";

function SectionPlaceholder({ title, description }) {
  return (
    <Paper sx={{ p: 4, borderRadius: 3 }}>
      <Typography variant="h5" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body1" color="text.secondary">
        {description}
      </Typography>
    </Paper>
  );
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={
            <SectionPlaceholder
              title="Gestión de Eventos Universitarios"
              description="Aquí se mostrará el catálogo, búsqueda y gestión de eventos."
            />
          }
        />
        <Route
          path="/events/new"
          element={
            <SectionPlaceholder
              title="Registrar Nuevo Evento"
              description="Aquí irá el formulario para crear un evento académico."
            />
          }
        />
        <Route
          path="/events/:id"
          element={
            <SectionPlaceholder
              title="Detalle del Evento e Inscritos"
              description="Aquí se mostrará el detalle del evento y sus participantes inscritos."
            />
          }
        />
        <Route
          path="/events/:id/edit"
          element={
            <SectionPlaceholder
              title="Editar Evento"
              description="Aquí irá el formulario para actualizar un evento."
            />
          }
        />
        <Route
          path="/participants"
          element={
            <SectionPlaceholder
              title="Gestión de Participantes"
              description="Aquí se registrarán y consultarán los participantes."
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
