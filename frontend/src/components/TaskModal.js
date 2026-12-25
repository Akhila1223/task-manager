import {
  Modal,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import { FileUpload } from "./FileUpload";
import { formatDateForInput } from "../utils";

const TaskModal = ({
  open,
  handleClose,
  taskData,
  handleChange,
  handleSave,
  handleFileChange,
  file,
  isEditing,
  error,
  saving,
}) => {
  return (
    <Modal open={open} onClose={saving ? undefined : handleClose}>
      <Box
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          handleSave();
        }}
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "90%",
          maxWidth: 400,
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: 2,
          p: 4,
          boxSizing: "border-box",
        }}
      >
        <Typography variant="h6">
          {isEditing ? "Edit Task" : "Add Task"}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        <TextField
          label="Title"
          fullWidth
          required
          margin="normal"
          value={taskData.title || ""}
          onChange={(e) =>
            handleChange("title", e.target.value)
          }
        />

        <TextField
          label="Description"
          fullWidth
          required
          multiline
          rows={3}
          margin="normal"
          value={taskData.description || ""}
          onChange={(e) =>
            handleChange("description", e.target.value)
          }
        />

        <TextField
          label="Deadline"
          type="date"
          fullWidth
          required
          margin="normal"
          InputLabelProps={{ shrink: true }}
          value={formatDateForInput(taskData.deadline)}
          onChange={(e) =>
            handleChange("deadline", e.target.value)
          }
        />

        {!isEditing && (
          <FileUpload
            file={file}
            handleFileChange={handleFileChange}
          />
        )}

        <Box
          display="flex"
          justifyContent="space-between"
          marginTop={3}
        >
          <Button
            onClick={handleClose}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={saving}
          >
            {saving ? (
              <CircularProgress size={22} />
            ) : isEditing ? (
              "Update"
            ) : (
              "Save"
            )}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default TaskModal;