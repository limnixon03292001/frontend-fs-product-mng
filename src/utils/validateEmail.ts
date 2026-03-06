export const validateEmail = (value: string) => {
  // Simple regex for basic email format
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(value);
};
