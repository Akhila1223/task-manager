const express = require("express");
const upload = require("../config/multerConfig");

const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  viewFile,
  downloadFile,
} = require("../controllers/task.controller");

const router = express.Router();

router.get("/", getTasks);
router.post("/", upload.single("file"), createTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);
router.get("/:id/file", viewFile);
router.get("/:id/download", downloadFile);

module.exports = router;