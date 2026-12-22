/** UK registrations hold 2 to 7 letters and digits, including private plates. */
export const isRegistration = (value: string) => {
  const plate = value.replace(/\s+/g, "");
  return /^[A-Z0-9]{2,7}$/i.test(plate) && /[A-Z]/i.test(plate) && /\d/.test(plate);
};

const FIRST_YEAR = 1995;

export const yearOptions = (): string[] => {
  const now = new Date().getFullYear();
  return Array.from({ length: now - FIRST_YEAR + 1 }, (_, i) => String(now - i));
};
