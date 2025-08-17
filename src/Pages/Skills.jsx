import React from "react";
import { Container, Typography, Chip, Stack, Paper } from "@mui/material";

const skills = [
  "User Research",
  "Wireframing",
  "Prototyping",
  "Design Systems",
  "Accessibility",
  "Figma",
  "Adobe XD",
];

export default function Skills() {
  return (
    <Container id="skills" sx={{ py: 10 }}>
      <Typography variant="h2" gutterBottom>
        Skills
      </Typography>
      <Paper elevation={0} sx={{ p: 2, border: "1px solid #EEF2F6" }}>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          {skills.map((s) => (
            <Chip key={s} label={s} color="secondary" variant="outlined" />
          ))}
        </Stack>
      </Paper>
    </Container>
  );
}
