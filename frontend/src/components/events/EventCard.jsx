import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PersonIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { CATEGORY_COLORS } from "../../constants/eventCategories";

function EventCard({ event, onDelete }) {
  const chipColor = CATEGORY_COLORS[event.category] || "default";

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ mb: 1.5 }}>
          <Chip
            label={event.category}
            color={chipColor}
            size="small"
            sx={{ fontWeight: 600 }}
          />
        </Box>

        <Typography variant="h6" component="h2" gutterBottom sx={{ lineHeight: 1.3 }}>
          {event.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {event.description}
        </Typography>

        <Stack spacing={0.8} sx={{ color: "text.secondary" }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <CalendarTodayIcon fontSize="small" color="action" />
            <Typography variant="body2">{event.date}</Typography>
            <AccessTimeIcon fontSize="small" color="action" sx={{ ml: 1 }} />
            <Typography variant="body2">{event.time}</Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <LocationOnIcon fontSize="small" color="action" />
            <Typography variant="body2" noWrap title={event.location}>
              {event.location}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <PersonIcon fontSize="small" color="action" />
            <Typography variant="body2" noWrap>
              {event.speaker}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <GroupIcon fontSize="small" color="action" />
            <Typography variant="body2">Capacidad: {event.capacity} cupos</Typography>
          </Stack>
        </Stack>
      </CardContent>

      <Divider />

      <CardActions sx={{ px: 2, py: 1.2, justifyContent: "space-between" }}>
        <Button
          size="small"
          component={Link}
          to={`/events/${event.id}`}
          startIcon={<VisibilityIcon />}
        >
          Detalle / Inscritos
        </Button>

        <Box>
          <Tooltip title="Editar evento">
            <IconButton
              size="small"
              color="primary"
              component={Link}
              to={`/events/${event.id}/edit`}
              aria-label={`Editar ${event.title}`}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Eliminar evento">
            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(event)}
              aria-label={`Eliminar ${event.title}`}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </CardActions>
    </Card>
  );
}

export default EventCard;
