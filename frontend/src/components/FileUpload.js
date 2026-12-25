import { useRef } from "react";
import { Button, IconButton, Box } from "@mui/material";
import UploadIcon from "@mui/icons-material/Upload";
import DeleteIcon from "@mui/icons-material/Delete";

export const FileUpload = ({ file, handleFileChange }) => {
  const inputRef = useRef(null);

  const handleRemoveFile = () => {
    inputRef.current.value = "";
    handleFileChange({ target: { files: [] } });
  };

  return (
    <Box display="flex" alignItems="center" gap={1} mt={2}>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      <Button
        variant="contained"
        startIcon={<UploadIcon />}
        onClick={() => inputRef.current.click()}
      >
        {file ? file.name : "Upload PDF"}
      </Button>

      {file && (
        <IconButton
          onClick={handleRemoveFile}
          aria-label="Remove file"
        >
          <DeleteIcon color="error" />
        </IconButton>
      )}
    </Box>
  );
};