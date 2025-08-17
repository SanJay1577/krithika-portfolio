import React from "react";
import { AppBar, Toolbar, Typography, Button, Stack } from "@mui/material";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
];

export default function Navbar() {
  const handleNav = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: "1px solid #EEF2F6" }}
    >
      <Toolbar sx={{ py: 1.5 }}>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 800 }}>
          Krithika
        </Typography>
        <Stack direction="row" spacing={1}>
          {sections.map((s) => (
            <Button
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => handleNav(e, s.id)}
            >
              {s.label}
            </Button>
          ))}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
