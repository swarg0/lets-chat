import ChatRoom from "../models/ChatRoom.js";

export const createChatRoom = async (req, res) => {
  try {
    const { senderId, receiverId } = req.body;

    if (!senderId || !receiverId) {
      return res.status(400).json({
        message: "senderId and receiverId are required",
      });
    }

    const existingChatRoom = await ChatRoom.findOne({
      members: {
        $all: [senderId, receiverId],
      },
    });

    // If chat room already exists, return it
    if (existingChatRoom) {
      return res.status(200).json(existingChatRoom);
    }

    // Create a new chat room
    const newChatRoom = new ChatRoom({
      members: [senderId, receiverId],
    });

    await newChatRoom.save();

    return res.status(201).json(newChatRoom);
  } catch (error) {
    console.error("Error creating chat room:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getChatRoomOfUser = async (req, res) => {
  try {
    const chatRoom = await ChatRoom.find({
      members: { $in: [req.params.userId] },
    });

    return res.status(200).json(chatRoom);
  } catch (error) {
    console.error("GET CHAT ROOMS ERROR:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getChatRoomOfUsers = async (req, res) => {
  try {
    const chatRoom = await ChatRoom.find({
      members: {
        $all: [
          req.params.firstUserId,
          req.params.secondUserId,
        ],
      },
    });

    return res.status(200).json(chatRoom);
  } catch (error) {
    console.error("GET CHAT ROOM OF USERS ERROR:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
};