import React, { useState, useEffect } from "react";
import { Box, TextField, Button, MenuItem } from "@mui/material";
import API from "../api/api";
import { toast } from "react-toastify";

export default function TaskForm({ onTaskUpdated, editTask, setEditTask }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "PENDING",
    priority: "MEDIUM",
    dueDate: "",
  });

  useEffect(() => {
    if (editTask) setTask(editTask);
  }, [editTask]);

  const handleChange = (e) => setTask({ ...task, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editTask) {
        await API.put(`/tasks/${editTask.id}`, task);
        toast.success("Task updated");
        setEditTask(null);
      } else {
        await API.post("/tasks", task);
        toast.success("Task added");
      }
      setTask({ title: "", description: "", status: "PENDING", priority: "MEDIUM", dueDate: "" });
      onTaskUpdated();
    } catch {
      toast.error("Error saving task");
    }
  };

  return (
    <Box component="form" sx={{ display: "flex", gap: 2, marginBottom: 2 }} onSubmit={handleSubmit}>
      <TextField label="Title" name="title" value={task.title} onChange={handleChange} required />
      <TextField label="Description" name="description" value={task.description} onChange={handleChange} />
      <TextField select name="status" value={task.status} onChange={handleChange}>
        <MenuItem value="PENDING">Pending</MenuItem>
        <MenuItem value="COMPLETED">Completed</MenuItem>
      </TextField>
      <TextField select name="priority" value={task.priority} onChange={handleChange}>
        <MenuItem value="LOW">Low</MenuItem>
        <MenuItem value="MEDIUM">Medium</MenuItem>
        <MenuItem value="HIGH">High</MenuItem>
      </TextField>
      <TextField type="date" name="dueDate" value={task.dueDate || ""} onChange={handleChange} InputLabelProps={{ shrink: true }} />
      <Button type="submit" variant="contained">{editTask ? "Update" : "Add"}</Button>
    </Box>
  );
}
