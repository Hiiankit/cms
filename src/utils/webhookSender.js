const axios = require("axios");

exports.sendArtifactWebhook = async (artifact) => {
  try {
    await axios.post(
      process.env.WEBHOOK_URL,
      {
        id: artifact._id,
        title: artifact.title,
        createdAt: artifact.createdAt,
      },
    );

    console.log("✅ Webhook sent successfully");
  } catch (err) {
    console.log("❌ Webhook failed:", err.message);
  }
};
