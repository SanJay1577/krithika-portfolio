import React from "react";
import {
  Container,
  Typography,
  Grid,
  Avatar,
  Paper,
  Stack,
} from "@mui/material";

export default function About() {
  return (
    <Container id="about" sx={{ py: 10 }}>
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={4}>
          <Stack alignItems="center">
            <Avatar
              src="/static/images/profile.jpg"
              alt="Krithika"
              sx={{ width: 180, height: 180 }}
            />
          </Stack>
        </Grid>
        <Grid item xs={12} md={8}>
          <Typography variant="h2" gutterBottom>
            About Me
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            I'm Krithika, a UI/UX designer focused on crafting accessible,
            human‑centered interfaces. I love turning complex problems into
            intuitive flows and scalable design systems.
          </Typography>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              bgcolor: "background.default",
              border: "1px solid #EEF2F6",
            }}
          >
            <Typography variant="body2">
              Tools: Figma, FigJam, Adobe XD, Illustrator • Methods:
              Wireframing, Prototyping, Usability Testing, Design Systems
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
