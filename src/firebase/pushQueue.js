const Queue = require("bull");

const pushQueue = new Queue("push-notification-queue", {
  redis: {
    host: process.env.REDIS_HOST || "127.0.0.1",
    port: Number(process.env.REDIS_PORT || 6379),
    password: process.env.REDIS_PASSWORD || undefined,
    db: Number(process.env.REDIS_DB || 0),
  },
  defaultJobOptions: {
    attempts: Number(process.env.PUSH_JOB_ATTEMPTS || 3),
    backoff: {
      type: "exponential",
      delay: Number(process.env.PUSH_JOB_BACKOFF_MS || 5000),
    },
    removeOnComplete: true,
    removeOnFail: false,
  },
});

module.exports = pushQueue;
