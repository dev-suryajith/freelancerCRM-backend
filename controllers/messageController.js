const messages = require("../model/messageModel");

exports.getMessagesByChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const msgs = await messages.find({ chatId }).sort({ createdAt: 1 })
    res.status(200).json(msgs)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}