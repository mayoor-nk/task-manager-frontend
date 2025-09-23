import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Box className="container" sx={{ textAlign: "center" }}>
      <Typography variant="h3" gutterBottom>
        Welcome to Task Manager
      </Typography>
      <Typography variant="h6" gutterBottom>
        Manage your tasks efficiently with modern UI and advanced features
      </Typography>
      <Box sx={{ marginTop: 4 }}>
        <Button variant="contained" component={Link} to="/login" sx={{ marginRight: 2 }}>
          Login
        </Button>
        <Button variant="outlined" component={Link} to="/register">
          Register
        </Button>
      </Box>
    </Box>
  );
}
