import { useState } from "react";
import { createTask, updateTask } from "../services";

const initialTaskData = {
  title: "",
  description: "",
  deadline: "",
};

export const useTaskManager = () => {
  const [taskData, setTaskData] = useState(initialTaskData);
  const [file, setFile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleAddClick = () => {
    setTaskData(initialTaskData);
    setFile(null);
    setIsEditing(false);
    setError("");
    setOpen(true);
  };

  const handleEditClick = (task) => {
    setTaskData({ ...task });
    setFile(null);
    setIsEditing(true);
    setError("");
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setTaskData(initialTaskData);
    setFile(null);
    setError("");
    setIsEditing(false);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setError("");

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size should not exceed 5 MB");
      return;
    }

    setFile(selectedFile);
  };

  const handleSave = async (refreshTasks) => {
    const { title, description, deadline } = taskData;

    if (!title.trim() || !description.trim() || !deadline) {
      setError("Please fill in all required fields");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (isEditing) {
        await updateTask(taskData._id, {
          title,
          description,
          deadline,
        });
      } else {
        const formData = new FormData();

        formData.append("title", title);
        formData.append("description", description);
        formData.append("deadline", deadline);

        if (file) {
          formData.append("file", file);
        }

        await createTask(formData);
      }

      handleClose();
      await refreshTasks();
    } catch (err) {
      setError(
        err.response?.data?.error || "Failed to save task"
      );
    } finally {
      setSaving(false);
    }
  };

  return {
    taskData,
    setTaskData,
    file,
    isEditing,
    open,
    error,
    saving,
    handleAddClick,
    handleEditClick,
    handleClose,
    handleSave,
    handleFileChange,
  };
};