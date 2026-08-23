import { useState, useEffect } from "react";

import { createChatRoom } from "../../services/ChatService";
import Contact from "./Contact";
import UserLayout from "../layouts/UserLayout";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function AllUsers({
  users = [],
  chatRooms = [],
  setChatRooms,
  onlineUsersId,
  currentUser,
  changeChat,
}) {
  const [selectedChat, setSelectedChat] = useState();
  const [nonContacts, setNonContacts] = useState([]);
  const [contactIds, setContactIds] = useState([]);

  // Get IDs of users who already have a chat room
  useEffect(() => {
    if (!currentUser) return;

    const rooms = Array.isArray(chatRooms) ? chatRooms : [];

    const Ids = rooms.map((chatRoom) => {
      return chatRoom.members.find(
        (member) => member !== currentUser.uid
      );
    });

    setContactIds(Ids);
  }, [chatRooms, currentUser]);

  // Find users who are not already contacts
  useEffect(() => {
    if (!currentUser) return;

    const allUsers = Array.isArray(users) ? users : [];

    setNonContacts(
      allUsers.filter(
        (user) =>
          user.uid !== currentUser.uid &&
          !contactIds.includes(user.uid)
      )
    );
  }, [contactIds, users, currentUser]);

  const changeCurrentChat = (index, chat) => {
    setSelectedChat(index);
    changeChat(chat);
  };

  const handleNewChatRoom = async (user) => {
    try {
      const members = {
        senderId: currentUser.uid,
        receiverId: user.uid,
      };

      const res = await createChatRoom(members);

      if (!res || !res._id) {
        console.error("Invalid chat room response:", res);
        return;
      }

      setChatRooms((prev) => {
        const rooms = Array.isArray(prev) ? prev : [];

        const alreadyExists = rooms.some(
          (room) => room._id === res._id
        );

        return alreadyExists ? rooms : [...rooms, res];
      });

      changeChat(res);
    } catch (error) {
      console.error("Error creating chat room:", error);
    }
  };

  const safeChatRooms = Array.isArray(chatRooms) ? chatRooms : [];

  return (
    <>
      <ul className="overflow-auto h-[30rem]">
        <h2 className="my-2 mb-2 ml-2 text-gray-900 dark:text-white">
          Chats
        </h2>

        <li>
          {safeChatRooms.map((chatRoom, index) => (
            <div
              key={chatRoom._id || index}
              className={classNames(
                index === selectedChat
                  ? "bg-gray-100 dark:bg-gray-700"
                  : "transition duration-150 ease-in-out cursor-pointer bg-white border-b border-gray-200 hover:bg-gray-100 dark:bg-gray-900 dark:border-gray-700 dark:hover:bg-gray-700",
                "flex items-center px-3 py-2 text-sm"
              )}
              onClick={() =>
                changeCurrentChat(index, chatRoom)
              }
            >
              <Contact
                chatRoom={chatRoom}
                onlineUsersId={onlineUsersId}
                currentUser={currentUser}
              />
            </div>
          ))}
        </li>

        <h2 className="my-2 mb-2 ml-2 text-gray-900 dark:text-white">
          Other Users
        </h2>

        <li>
          {nonContacts.map((nonContact, index) => (
            <div
              key={nonContact.uid || index}
              className="flex items-center px-3 py-2 text-sm bg-white border-b border-gray-200 hover:bg-gray-100 dark:bg-gray-900 dark:border-gray-700 dark:hover:bg-gray-700 cursor-pointer"
              onClick={() => handleNewChatRoom(nonContact)}
            >
              <UserLayout
                user={nonContact}
                onlineUsersId={onlineUsersId}
              />
            </div>
          ))}
        </li>
      </ul>
    </>
  );
}