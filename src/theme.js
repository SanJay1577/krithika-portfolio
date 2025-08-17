import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0B5ED7" }, // professional blue
    secondary: { main: "#6C63FF" }, // violet accent
    background: { default: "#F7F9FC", paper: "#FFFFFF" },
    text: { primary: "#101828", secondary: "#475467" },
  },
  typography: {
    fontFamily: "Inter, Roboto, Arial, sans-serif",
    h1: { fontSize: "3rem", fontWeight: 800, letterSpacing: "-0.02em" },
    h2: { fontSize: "2.25rem", fontWeight: 700 },
    h3: { fontSize: "1.5rem", fontWeight: 700 },
    body1: { fontSize: "1rem" },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiContainer: { defaultProps: { maxWidth: "lg" } },
    MuiCard: { styleOverrides: { root: { borderRadius: 20 } } },
  },
});

export default theme;
