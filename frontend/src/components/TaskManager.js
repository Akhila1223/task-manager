import { useState } from "react";
import {
  Box,
  Fab,
  Typography,
  Alert,
  Button,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import TaskTable from "./TaskTable";
import TaskModal from "./TaskModal";
import { LoadingIndicator } from "./LoadingIndicator";

import { useTasks, useTaskManager } from "../hooks";

import {
  deleteTask,
  markTaskAsDone,
  viewFile,
  downloadFile,
} from "../services";

export const TaskManager = () => {
  const { tasks, loading, error, refreshTasks } = useTasks();

  const [actionError, setActionError] = useState("");

  const {
    taskData,
    file,
    isEditing,
    open,
    error: formError,
    saving,
    handleAddClick,
    handleEditClick,
    handleClose,
    handleSave,
    handleFileChange,
    setTaskData,
  } = useTaskManager();

  const handleMarkAsDone = async (taskId) => {
    try {
      setActionError("");
      await markTaskAsDone(taskId);
      await refreshTasks();
    } catch (err) {
      setActionError(
        err.response?.data?.error || "Failed to update task"
      );
    }
  };

  const handleDelete = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      setActionError("");
      await deleteTask(taskId);
      await refreshTasks();
    } catch (err) {
      setActionError(
        err.response?.data?.error || "Failed to delete task"
      );
    }
  };

  const handleChange = (field, value) => {
    setTaskData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Box sx={{ p: 3, pb: 10 }}>
      {actionError && (
        <Alert
          severity="error"
          onClose={() => setActionError("")}
          sx={{ mb: 2 }}
        >
          {actionError}
        </Alert>
      )}

      {loading ? (
        <LoadingIndicator />
      ) : error ? (
        <Box>
          <Alert severity="error">{error}</Alert>

          <Button onClick={refreshTasks} sx={{ mt: 2 }}>
            Retry
          </Button>
        </Box>
      ) : tasks.length > 0 ? (
        <TaskTable
          tasks={tasks}
          onMarkAsDone={handleMarkAsDone}
          onViewFile={viewFile}
          onDownloadFile={downloadFile}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      ) : (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="70vh"
        >
          <Typography variant="h4">
            No tasks found!
          </Typography>
        </Box>
      )}

      <TaskModal
        open={open}
        handleClose={handleClose}
        taskData={taskData}
        handleChange={handleChange}
        handleSave={() => handleSave(refreshTasks)}
        handleFileChange={handleFileChange}
        file={file}
        isEditing={isEditing}
        error={formError}
        saving={saving}
      />

      <Fab
        aria-label="Add task"
        color="primary"
        onClick={handleAddClick}
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
        }}
      >
        <AddIcon />
      </Fab>
    </Box>
  );
};