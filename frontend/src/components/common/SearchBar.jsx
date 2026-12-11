import {
  Box,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

function SearchBar({
  searchTerm,
  onSearchChange,
  placeholder = "Buscar...",
  category = "",
  onCategoryChange,
  categories = [],
}) {
  return (
    <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
        }}
      >
        <TextField
          fullWidth
          size="small"
          label="Buscar"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
            endAdornment: searchTerm ? (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  aria-label="Limpiar búsqueda"
                  onClick={() => onSearchChange("")}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null,
          }}
        />

        {categories.length > 0 && onCategoryChange && (
          <TextField
            select
            size="small"
            label="Categoría"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            sx={{ minWidth: { xs: "100%", sm: 220 } }}
          >
            <MenuItem value="Todas">Todas las categorías</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>
        )}
      </Box>
    </Paper>
  );
}

export default SearchBar;
