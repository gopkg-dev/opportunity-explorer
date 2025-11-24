const PLUGIN_NAME = 'ANZ';

// Define log levels for better control
export enum LogLevel {
    INFO = 'INFO',
    SUCCESS = 'SUCCESS',
    WARNING = 'WARNING',
    ERROR = 'ERROR',
    VERBOSE = 'VERBOSE'
}

// Define log icons
const LOG_ICONS = {
    [LogLevel.INFO]: '⚪',
    [LogLevel.SUCCESS]: '🟢',
    [LogLevel.WARNING]: '🟡',
    [LogLevel.ERROR]: '🔴',
    [LogLevel.VERBOSE]: '📝'
} as const;

// Create a type-safe logging function
type LogFunction = (...args: any[]) => void;

// Memoize prefix creation for better performance
const createPrefix = (level: LogLevel): string => {
    const icon = LOG_ICONS[level];
    return `[${PLUGIN_NAME}] ${icon} ${level.padEnd(9)} |`;
};

// Cache prefixes for better performance
const prefixCache = new Map<LogLevel, string>();

const getPrefix = (level: LogLevel): string => {
    if (!prefixCache.has(level)) {
        prefixCache.set(level, createPrefix(level));
    }
    return prefixCache.get(level)!;
};

// Create optimized debug log function
const createLogger = (level: LogLevel, logFn: LogFunction = console.log): LogFunction => {
    const prefix = getPrefix(level);
    return (...args: any[]) => logFn(prefix, ...args);
};

// Export type-safe logging functions
export const aLog = createLogger(LogLevel.VERBOSE);
export const sLog = createLogger(LogLevel.SUCCESS);
export const eLog = createLogger(LogLevel.ERROR, console.error);
export const iLog = createLogger(LogLevel.INFO);
export const wLog = createLogger(LogLevel.WARNING, console.warn);

// Optimized table logging with type safety
export interface TableOptions {
    properties?: string[];
    title?: string;
}

export const vTable = <T extends Record<string, any>>(
    data: T[],
    options: TableOptions = {}
): void => {
    const { properties, title } = options;
    
    if (title) {
        console.group(title);
    }
    
    console.table(data, properties);
    
    if (title) {
        console.groupEnd();
    }
};
