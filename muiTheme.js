import { createTheme } from "@mui/material/styles";

// Bridges MUI's theming system to the same tokens used in tailwind.config.js
// so MUI primitives (Button, Rating, Chip) sit visually flush with the
// Tailwind-built layout around them.
const muiTheme = createTheme({
  palette: {
    background: { default: "#FAFAF7", paper: "#FFFFFF" },
    text: { primary: "#241A13", secondary: "#6B6459" },
    primary: { main: "#241A13", contrastText: "#FAFAF7" },
    secondary: { main: "#B08D57", contrastText: "#241A13" },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    button: { textTransform: "none", fontWeight: 600, letterSpacing: "0.01em" },
  },
  shape: { borderRadius: 999 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { boxShadow: "none" },
      },
    },
    MuiRating: {
      styleOverrides: {
        iconFilled: { color: "#B08D57" },
        iconEmpty: { color: "#E4DFD5" },
      },
    },
  },
});

export default muiTheme;
