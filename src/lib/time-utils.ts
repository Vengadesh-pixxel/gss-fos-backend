// Helper function to calculate the difference in seconds between two dates
export function calculateTimeDifference(startDate: Date, endDate: Date) {
  return Math.floor((endDate.getTime() - startDate.getTime()) / 1000);
}

export function calculateTimeDifferenceWithPrecision(startDate: Date, endDate: Date) {
  return (endDate.getTime() - startDate.getTime()) / 1000;
}

// Helper function to format the time units into a readable string
export function formatTimeLeft(seconds: number) {

  const days = Math.floor(seconds / (24 * 3600));
  seconds %= 24 * 3600;
  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return [
    days > 0 ? `${days}d` : "",
    hours > 0 ? `${hours}hr` : "",
    minutes > 0 ? `${minutes}m` : "",
    remainingSeconds > 0 ? `${remainingSeconds}s` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function formatIsoDate(date: string) {
  return date.replace("T", "  ").split(".")?.[0].replace('Z', '');
}

// Function to get current time in UTC
export function getUTCTime() {
  const now = new Date();
  return formatIsoDate(now.toISOString());
}

// Function to get current time in PST
export function getPSTTime(): string {
  const utcDate = new Date();
  const pstOffset = -8 * 60; // PST is UTC-8
  const pstDate = new Date(utcDate.getTime() + pstOffset * 60000);
  return formatIsoDate(pstDate.toISOString());
}

// Function to get current time in IST
export function getISTTime(): string {
  const utcDate = new Date();
  const istOffset = 5.5 * 60; // IST is UTC+5:30
  const istDate = new Date(utcDate.getTime() + istOffset * 60000);
  return formatIsoDate(istDate.toISOString());
}

export function getUTCDate(timestamp?: string) {
  return timestamp ? new Date(timestamp) : new Date();
}

export function hoursToSeconds(hours: number): number {
  return hours * 3600;
}