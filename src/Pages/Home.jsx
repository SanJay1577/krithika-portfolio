import React from "react";
import { Container, Typography, Box, Button, Stack } from "@mui/material";

export default function Home() {
  return (
    <Box id="home" sx={{ bgcolor: "background.paper", pt: 10, pb: 8 }}>
      <Container>
        <Stack spacing={2}>
          <Typography
            variant="overline"
            color="secondary.main"
            sx={{ letterSpacing: 2 }}
          >
            UI/UX DESIGNER — INTERN
          </Typography>
          <Typography variant="h1">Hi, I'm Krithika.</Typography>
          <Typography variant="h3" color="text.secondary">
            I design clear, inclusive and delightful digital experiences.
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ mt: 2 }}
          >
            <Button variant="contained" size="large" href="#projects">
              View Projects
            </Button>
            <Button variant="outlined" size="large" href="#contact">
              Contact Me
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
