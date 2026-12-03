export function getFormattedTimestamp(timestamp?: unknown): string {
  if (typeof timestamp === "string") {
    return timestamp;
  } else if (timestamp instanceof Date) {
    return timestamp.toISOString();
  }

  return "";
}

export function getFormattedLogMessage(message?: unknown): string {
  if (typeof message === "string") {
    return message;
  }

  return "";
}
