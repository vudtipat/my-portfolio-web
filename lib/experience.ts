// Krungsri Nimble start date — also drives the hero/about "years of experience" figures.
export const EXPERIENCE_START_DATE = "2021-08-16";

/** Full years elapsed since `startDateStr`, matching resume.html's calcYearsOfExperience. */
export function getYearsOfExperience(startDateStr: string, now: Date = new Date()): number {
  const start = new Date(startDateStr);
  let years = now.getFullYear() - start.getFullYear();
  const monthDiff = now.getMonth() - start.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < start.getDate())) {
    years--;
  }
  return Math.max(0, years);
}
