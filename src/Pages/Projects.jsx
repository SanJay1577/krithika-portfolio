import React from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  CardActionArea,
} from "@mui/material";

const projects = [
  {
    title: "E‑commerce Redesign",
    desc: "Improved conversion with simplified navigation & checkout.",
    img: "/static/images/project1.jpg",
    tags: ["UX", "UI", "Design System"],
  },
  {
    title: "Mobile Banking App",
    desc: "Frictionless onboarding and quick bill payments.",
    img: "/static/images/project2.jpg",
    tags: ["Research", "Prototyping"],
  },
  {
    title: "Portfolio Website",
    desc: "Responsive, SSR, and accessible portfolio template.",
    img: "/static/images/project3.jpg",
    tags: ["Frontend", "MUI"],
  },
];

export default function Projects() {
  return (
    <Container id="projects" sx={{ py: 10 }}>
      <Typography variant="h2" gutterBottom>
        Projects
      </Typography>
      <Grid container spacing={3}>
        {projects.map((p, i) => (
          <Grid key={i} item xs={12} sm={6} md={4}>
            <Card sx={{ height: "100%" }}>
              <CardActionArea href="#contact">
                <CardMedia
                  component="img"
                  image={p.img}
                  height="180"
                  alt={p.title}
                />
                <CardContent>
                  <Typography variant="h3" sx={{ fontSize: 20, mb: 1 }}>
                    {p.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    {p.desc}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
                    {p.tags.map((t) => (
                      <Chip key={t} label={t} size="small" />
                    ))}
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
