import ChatRoom from "../models/ChatRoom.js";
export const createChatRoom = async (req, res) => {
  try {
    const { senderId, receiverId } = req.body;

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
    res.status(200).json(chatRoom);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

export const getChatRoomOfUsers = async (req, res) => {
  try {
    const chatRoom = await ChatRoom.find({
      members: { $all: [req.params.firstUserId, req.params.secondUserId] },
    });
    res.status(200).json(chatRoom);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};
