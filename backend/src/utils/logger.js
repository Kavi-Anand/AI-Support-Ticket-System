// Simple structured logger utility for standardizing console logs

const getTimestamp = () => new Date().toISOString();

const logger = {
  info: (message) => {
    console.log(`[${getTimestamp()}] [INFO]: ${message}`);
  },
  warn: (message) => {
    console.warn(`[${getTimestamp()}] [WARN]: ${message}`);
  },
  error: (message) => {
    console.error(`[${getTimestamp()}] [ERROR]: ${message}`);
  }
};

export default logger;
