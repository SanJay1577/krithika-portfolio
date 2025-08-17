import React from "react";
import { Typography, Box, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "background.paper",
        borderTop: "1px solid #EEF2F6",
        mt: 8,
        py: 3,
      }}
    >
      <Typography align="center" variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Krithika — UI/UX Designer. Built with React
        & MUI.
      </Typography>
      <Typography align="center" variant="caption" color="text.secondary">
        <Link href="#home" underline="hover">
          Back to top
        </Link>
      </Typography>
    </Box>
  );
}
