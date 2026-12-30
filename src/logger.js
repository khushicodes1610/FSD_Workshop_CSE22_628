export function formatLog(level, message, timestamp = new Date()) {
  const iso = timestamp instanceof Date ? timestamp.toISOString() : String(timestamp);
  return `[${iso}] [${String(level).toUpperCase()}] ${message}`;
}

export function createLogger(writer = console.log) {
  return {
    info: (msg) => writer(formatLog("info", msg)),
    warn: (msg) => writer(formatLog("warn", msg)),
    error: (msg) => writer(formatLog("error", msg)),
  };
}
