const chats = require("../model/chatModel")

exports.createOrGetChat = async (req, res) => {
  try {
    const { senderId, receiverId } = req.body
    let chat = await chats.findOne({
      members: { $all: [senderId, receiverId] }
    })

    if (!chat) {
      chat = await chats.create({
        members: [senderId, receiverId]
      })
    }
    res.status(200).json(chat);
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}