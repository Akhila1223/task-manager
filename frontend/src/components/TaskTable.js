import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  Chip,
  Paper,
} from "@mui/material";

import {
  Edit,
  Download,
  Delete,
  CheckCircle,
  Visibility,
} from "@mui/icons-material";

import { formatDate, getStatus } from "../utils";

const TaskTable = ({
  tasks,
  onMarkAsDone,
  onViewFile,
  onDownloadFile,
  onEdit,
  onDelete,
}) => {
  return (
    <TableContainer component={Paper} sx={{ mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            {[
              "Title",
              "Description",
              "Deadline",
              "Status",
              "Actions",
            ].map((heading) => (
              <TableCell
                key={heading}
                sx={{ fontWeight: "bold" }}
              >
                {heading}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task._id} hover>
              <TableCell sx={{ maxWidth: 200 }}>
                <Tooltip title={task.title}>
                  <span
                    style={{
                      display: "block",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {task.title}
                  </span>
                </Tooltip>
              </TableCell>

              <TableCell sx={{ maxWidth: 250 }}>
                <Tooltip title={task.description}>
                  <span
                    style={{
                      display: "block",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {task.description}
                  </span>
                </Tooltip>
              </TableCell>

              <TableCell>
                {formatDate(task.deadline)}
                <br />
                <code>
                  {getStatus(task.deadline, task.status)}
                </code>
              </TableCell>

              <TableCell>
                <Chip
                  label={task.status}
                  color={
                    task.status === "DONE"
                      ? "success"
                      : "warning"
                  }
                />
              </TableCell>

              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {task.status === "TODO" &&
                  getStatus(task.deadline, task.status) !==
                    "Failed" && (
                    <Tooltip title="Mark as Done">
                      <IconButton
                        aria-label="Mark as Done"
                        onClick={() => onMarkAsDone(task._id)}
                      >
                        <CheckCircle color="success" />
                      </IconButton>
                    </Tooltip>
                  )}

                {task.fileName && (
                  <>
                    <Tooltip title="View PDF">
                      <IconButton
                        aria-label="View PDF"
                        onClick={() => onViewFile(task._id)}
                      >
                        <Visibility color="primary" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Download PDF">
                      <IconButton
                        aria-label="Download PDF"
                        onClick={() => onDownloadFile(task._id)}
                      >
                        <Download color="primary" />
                      </IconButton>
                    </Tooltip>
                  </>
                )}

                <Tooltip title="Edit Task">
                  <IconButton
                    aria-label="Edit Task"
                    onClick={() => onEdit(task)}
                  >
                    <Edit color="secondary" />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Delete Task">
                  <IconButton
                    aria-label="Delete Task"
                    onClick={() => onDelete(task._id)}
                  >
                    <Delete color="error" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TaskTable;