const { User } = require("../../models/ModelRegistry");
const pushQueue = require("./pushQueue");
const admin = require("./firebase");

const DB_BATCH_SIZE = Number(process.env.PUSH_DB_BATCH_SIZE || 1000);
const FCM_BATCH_SIZE = 500;
const INVALID_TOKEN_CODES = new Set([
  "messaging/invalid-registration-token",
  "messaging/registration-token-not-registered",
]);

let workerStarted = false;

const chunkArray = (arr, size) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

const fetchUsersWithToken = async (lastId) => {
  return User.fetchPushUsers(lastId, DB_BATCH_SIZE);
};

const clearInvalidTokens = async (fcmIds) => {
  if (!fcmIds.length) return 0;

  const uniqueFcmIds = [...new Set(fcmIds)];
  const tokenChunks = chunkArray(uniqueFcmIds, 1000);
  let totalUpdated = 0;

  for (const chunk of tokenChunks) {
    const updatedCount = await User.clearFcmTokens(chunk);
    totalUpdated += updatedCount;
  }

  return totalUpdated;
};

const processBroadcastJob = async (job) => {
  const { title, body, data = {} } = job.data;
  let lastId = 0;
  let totalProcessed = 0;
  let totalSuccess = 0;
  let totalFailure = 0;
  const invalidFcmIds = [];

  while (true) {
    const users = await fetchUsersWithToken(lastId);
    if (!users.length) break;

    lastId = users[users.length - 1].id;
    const tokens = [...new Set(users.map((user) => user.fcm_id).filter(Boolean))];
    const batches = chunkArray(tokens, FCM_BATCH_SIZE);

    for (const tokenBatch of batches) {
      const response = await admin.messaging().sendEachForMulticast({
        notification: { title, body },
        data,
        tokens: tokenBatch,
      });

      totalProcessed += tokenBatch.length;
      totalSuccess += response.successCount;
      totalFailure += response.failureCount;

      response.responses.forEach((item, index) => {
        if (!item.success && INVALID_TOKEN_CODES.has(item.error?.code)) {
          invalidFcmIds.push(tokenBatch[index]);
        }
      });
    }

    await job.progress({ processed: totalProcessed });
  }

  const cleanedTokenCount = await clearInvalidTokens(invalidFcmIds);
  await job.progress(100);

  return {
    totalProcessed,
    totalSuccess,
    totalFailure,
    cleanedTokenCount,
  };
};

const startPushWorker = () => {
  if (workerStarted) return;

  pushQueue.process(
    Number(process.env.PUSH_QUEUE_CONCURRENCY || 1),
    async (job) => {
      return processBroadcastJob(job);
    }
  );

  pushQueue.on("completed", (job, result) => {
    console.log("[PushWorker] Job completed:", job.id, result);
  });

  pushQueue.on("failed", (job, err) => {
    console.error("[PushWorker] Job failed:", job?.id, err.message);
  });

  workerStarted = true;
  console.log("[PushWorker] Started");
};

module.exports = {
  startPushWorker,
};
