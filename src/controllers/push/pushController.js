const ApiResponse = require("../../utils/apiResponse");
const pushQueue = require("../../firebase/pushQueue");
const admin = require("../../firebase/firebase");
const { User } = require("../../../models/ModelRegistry");

const INVALID_TOKEN_CODES = new Set([
  "messaging/invalid-registration-token",
  "messaging/registration-token-not-registered",
]);

class PushController {
  static normalizeData(data) {
    const normalizedData =
      data && typeof data === "object" && !Array.isArray(data) ? data : {};

    return Object.entries(normalizedData).reduce((acc, [key, value]) => {
      acc[String(key)] = String(value);
      return acc;
    }, {});
  }

  static async broadcast(req, res) {
    try {
      const { title, body, data = {} } = req.body;

      if (!title || !body) {
        return ApiResponse.error(res, "title and body are required", 400);
      }

      const job = await pushQueue.add({
        title: String(title),
        body: String(body),
        data: PushController.normalizeData(data),
      });

      return ApiResponse.success(
        res,
        "Broadcast push queued successfully",
        { jobId: job.id },
        202
      );
    } catch (error) {
      return ApiResponse.error(res, "Failed to queue broadcast push", 500, error.message);
    }
  }

  static async sendToUser(req, res) {
    try {
      const { phone, title, body, data = {} } = req.body;

      if (!phone || !title || !body) {
        return ApiResponse.error(res, "phone, title and body are required", 400);
      }

      const user = await User.findPushUserByPhone(phone);

      if (!user) {
        return ApiResponse.error(res, "User not found", 404);
      }

      if (!user.fcm_id) {
        return ApiResponse.error(res, "User does not have an FCM id", 400);
      }

      try {
        const messageId = await admin.messaging().send({
          token: user.fcm_id,
          notification: {
            title: String(title),
            body: String(body),
          },
          data: PushController.normalizeData(data),
        });

        return ApiResponse.success(
          res,
          "Push sent successfully",
          {
            user_id: user.id,
            messageId,
          },
          200
        );
      } catch (sendError) {
        if (INVALID_TOKEN_CODES.has(sendError?.code)) {
          await User.clearFcmTokens([user.fcm_id]);
          return ApiResponse.error(
            res,
            "User FCM id is invalid and has been cleared",
            400,
            sendError.message
          );
        }

        throw sendError;
      }
    } catch (error) {
      return ApiResponse.error(res, "Failed to send push", 500, error.message);
    }
  }
}

module.exports = PushController;
