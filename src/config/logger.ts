import winston from "winston";

const logLevel = process.env.ENV === "production" ? "info" : "debug";

const formatConfig = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss:ms" }),
  winston.format.json(),
  winston.format.errors({ stack: true }),
  winston.format.colorize(),
  winston.format.metadata()
);

const transports: winston.transport[] = [
  new winston.transports.Console({
    level: logLevel,
    format: winston.format.combine(winston.format.colorize(), winston.format.simple()),
  }),
];

export const logger = winston.createLogger({
  level: process.env.ENV === "production" ? "info" : "debug",
  format: formatConfig,
  transports,
});
