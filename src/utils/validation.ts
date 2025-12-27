export const parseDateOnly = (dateString: string): Date | null => {
  // Check if it matches YYYY-MM-DD format
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  
  if (!dateRegex.test(dateString)) {
    return null;
  }

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return null;
  }

  // Round-trip check to ensure the date is valid (e.g., prevents 2023-02-31)
  const isoDate = date.toISOString().split('T')[0];
  
  if (isoDate !== dateString) {
    return null;
  }

  return date;
};
