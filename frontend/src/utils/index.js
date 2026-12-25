export const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-IN");
};

export const formatDateForInput = (date) => {
  if (!date) return "";

  const d = new Date(date);

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const getStatus = (deadline, status) => {
  const today = new Date();
  const deadlineDate = new Date(deadline);

  deadlineDate.setHours(23, 59, 59, 999);

  if (today <= deadlineDate) {
    return "In Progress";
  }

  return status === "DONE" ? "Achieved" : "Failed";
};