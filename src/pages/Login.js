import React, { useState, useContext, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Avatar
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { AuthContext } from "../context/AuthContext";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// You can replace this URL with your own image
const BACKGROUND_URL = "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1350&q=80";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const { setToken } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    setForm({ username: "", password: "" });
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      setToken(res.data.token);
      toast.success("Login successful");
      navigate("/tasks");
    } catch {
      toast.error("Invalid credentials");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, sans-serif",
        backgroundImage: `url(${BACKGROUND_URL})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          borderRadius: 3,
          width: "100%",
          maxWidth: 380,
          textAlign: "center",
          backdropFilter: "blur(10px)", // Adds blur for better contrast
          backgroundColor: "rgba(255, 255, 255, 0.85)", // Semi-transparent background
        }}
      >
        <Avatar
          sx={{
            m: "auto",
            bgcolor: "primary.main",
            width: 56,
            height: 56,
          }}
        >
          <LockOutlinedIcon fontSize="large" />
        </Avatar>

        <Typography variant="h5" fontWeight={600} sx={{ mt: 2 }}>
          Welcome Back
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Login to manage your tasks efficiently
        </Typography>

        <Box
          component="form"
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          onSubmit={handleSubmit}
          autoComplete="off"
        >
          <TextField
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            fullWidth
            autoComplete="new-username"
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            fullWidth
            autoComplete="new-password"
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{ borderRadius: 2, fontWeight: 600 }}
          >
            Login
          </Button>
        </Box>

        <Typography
          variant="body2"
          sx={{ mt: 2, color: "text.secondary" }}
        >
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={{
              color: "#2563eb",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Register here
          </span>
        </Typography>
      </Paper>
    </Box>
  );
}
