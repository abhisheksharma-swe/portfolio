type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  timestamp: string;
  message: string;
  data?: Record<string, any>;
}

class Logger {
  private isDev = process.env.NODE_ENV === 'development';

  private formatLog(level: LogLevel, message: string, data?: Record<string, any>): LogEntry {
    return {
      level,
      timestamp: new Date().toISOString(),
      message,
      data,
    };
  }

  private output(entry: LogEntry) {
    if (this.isDev) {
      // Development: human-readable console output
      const color = this.getColorCode(entry.level);
      console.log(
        `${color}[${entry.level.toUpperCase()}]${'\x1b[0m'} ${entry.timestamp} - ${entry.message}`,
        entry.data ? entry.data : ''
      );
    } else {
      // Production: structured JSON logging
      console.log(JSON.stringify(entry));
    }
  }

  private getColorCode(level: LogLevel): string {
    const colors: Record<LogLevel, string> = {
      debug: '\x1b[36m',    // cyan
      info: '\x1b[32m',     // green
      warn: '\x1b[33m',     // yellow
      error: '\x1b[31m',    // red
    };
    return colors[level] ?? '';
  }

  debug(message: string, data?: Record<string, any>) {
    if (this.isDev) {
      this.output(this.formatLog('debug', message, data));
    }
  }

  info(message: string, data?: Record<string, any>) {
    this.output(this.formatLog('info', message, data));
  }

  warn(message: string | Record<string, any>, data?: Record<string, any>) {
    const msg = typeof message === 'string' ? message : message.message || 'Warning';
    const mergedData = typeof message === 'string' ? data : message;
    this.output(this.formatLog('warn', msg, mergedData));
  }

  error(message: string | Record<string, any>, data?: Record<string, any>) {
    const msg = typeof message === 'string' ? message : message.message || 'Error';
    const mergedData = typeof message === 'string' ? data : message;
    this.output(this.formatLog('error', msg, mergedData));
  }
}

export const logger = new Logger();
