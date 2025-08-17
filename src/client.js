import React, { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { CacheProvider } from "@emotion/react";
import { ThemeProvider, CssBaseline } from "@mui/material";

import App from "./App.jsx";
import theme from "./theme";
import createEmotionCache from "./createEmotionCache";

const cache = createEmotionCache();

hydrateRoot(
  document.getElementById("root"),
  <StrictMode>
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </CacheProvider>
  </StrictMode>
);
