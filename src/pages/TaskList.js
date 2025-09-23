import React, { useEffect, useState } from "react";
import API from "../api/api";
import { Box, Typography, Paper, IconButton, Chip, TextField, MenuItem, Button } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import TaskForm from "../components/TaskForm";
import { toast } from "react-toastify";

// Professional background image for task page
const BACKGROUND_URL = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1350&q=80";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch {
      toast.error("Error fetching tasks");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      toast.success("Task deleted");
      fetchTasks();
    } catch {
      toast.error("Error deleting task");
    }
  };

  const applyFilters = async () => {
    try {
      let res;
      if (filterStatus) res = await API.get(`/tasks/status/${filterStatus}`);
      else if (filterPriority) res = await API.get(`/tasks/priority/${filterPriority}`);
      else res = await API.get("/tasks");
      setTasks(res.data);
    } catch {
      toast.error("Error applying filter");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        fontFamily: "Segoe UI, sans-serif",
        backgroundImage: `url(${BACKGROUND_URL})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        p: 3,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 3,
          borderRadius: 3,
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        <Typography variant="h4" gutterBottom>
          My Tasks
        </Typography>

        {/* Task Form */}
        <TaskForm onTaskUpdated={fetchTasks} editTask={editTask} setEditTask={setEditTask} />

        {/* Filters */}
        <Paper
          elevation={2}
          sx={{
            p: 2,
            mb: 3,
            display: "flex",
            gap: 2,
            alignItems: "center",
            borderRadius: 2,
          }}
        >
          <TextField
            select
            label="Status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            size="small"
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="PENDING">Pending</MenuItem>
            <MenuItem value="COMPLETED">Completed</MenuItem>
          </TextField>
          <TextField
            select
            label="Priority"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            size="small"
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="LOW">Low</MenuItem>
            <MenuItem value="MEDIUM">Medium</MenuItem>
            <MenuItem value="HIGH">High</MenuItem>
          </TextField>
          <Button
            variant="contained"
            onClick={applyFilters}
            sx={{ borderRadius: 2, fontWeight: 600 }}
          >
            Apply
          </Button>
        </Paper>

        {/* Task List */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {tasks.map((task) => (
            <Paper
              key={task.id}
              sx={{
                p: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderRadius: 2,
                backdropFilter: "blur(5px)",
                backgroundColor: "rgba(255, 255, 255, 0.8)",
              }}
            >
              <Box>
                <Typography variant="h6">{task.title}</Typography>
                <Typography variant="body2">{task.description}</Typography>
                <Box sx={{ display: "flex", gap: 1, alignItems: "center", mt: 1 }}>
                  <Chip
                    label={task.status}
                    color={task.status === "COMPLETED" ? "success" : "warning"}
                    size="small"
                  />
                  <Chip label={task.priority} color="info" size="small" />
                  {task.dueDate && (
                    <Typography variant="caption" sx={{ ml: 1 }}>
                      Due: {task.dueDate}
                    </Typography>
                  )}
                </Box>
              </Box>
              <Box>
                <IconButton onClick={() => setEditTask(task)}>
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => deleteTask(task.id)}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Paper>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}
