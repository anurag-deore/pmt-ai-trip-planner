export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const validateMinLength = (value: string, minLength: number): boolean => {
  return value.length >= minLength;
};

export const validateMaxLength = (value: string, maxLength: number): boolean => {
  return value.length <= maxLength;
};

export const validateDateRange = (startDate: string, endDate: string): boolean => {
  if (!startDate || !endDate) return true; // Optional dates
  const start = new Date(startDate);
  const end = new Date(endDate);
  return start < end;
};

export const validateFutureDate = (date: string): boolean => {
  const inputDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time to start of day
  return inputDate >= today;
};

export const validateTripForm = (data: {
  destination: string;
  startDate?: string;
  endDate?: string;
}): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  if (!validateRequired(data.destination)) {
    errors.destination = 'Destination is required';
  }

  if (data.startDate && data.endDate) {
    if (!validateDateRange(data.startDate, data.endDate)) {
      errors.endDate = 'End date must be after start date';
    }
  }

  if (data.startDate && !validateFutureDate(data.startDate)) {
    errors.startDate = 'Start date must be in the future';
  }

  if (data.endDate && !validateFutureDate(data.endDate)) {
    errors.endDate = 'End date must be in the future';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
