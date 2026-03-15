import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import socket from "../../../../socket.js";
import { useAuth } from "../../../Hooks/useAuth";
import {
  createChat,
  createMessage,
  getChatListing,
  viewChat,
} from "../../../Services/User/Nurse/Chat";
import ChatList from "./chatList.jsx";
import ChatWindow from "./chatWindow.jsx";
import CustomButton from "../../../Components/CustomButton/index.jsx";
import { usePageTitle } from "../../../Utils/helper.jsx";

const Chat = () => {
  usePageTitle("chat");

  const [chats, setChats] = useState([]);
  const [isOpen, setIsOpen] = useState(true);

  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null); // New state for selected user
  const { user } = useAuth();

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const chatData = await getChatListing();
        setChats(chatData.data);
      } catch (error) {
      }
    };

    fetchChats();

    socket.on("message", (message) => {
      // Update messages state when a new message is received
      setMessages((prevMessages) => [...prevMessages, message]);

      // Find the chat and update the last message in the sidebar
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === message.chat_id // Use chat_id from the received message
            ? {
              ...chat,
              last_message: message.message,
              updated_at: new Date().toISOString(),
            } // Update the last message and timestamp
            : chat
        )
      );
    });

    return () => {
      socket.off("message");
    };
  }, []);

  const handleChatClick = async (chatId, forceOpen = null) => {
    setActiveChat(chatId);

    const selected = chats.find((chat) => chat.id === chatId);
    setIsOpen(forceOpen !== null ? forceOpen : selected?.is_booking_open);
    setSelectedUser(selected?.user_name || "Admin");

    // Emit the joinChat event
    socket.emit("joinChat", chatId);

    try {
      const chatDetails = await viewChat(chatId);

      const messages =
        chatDetails?.data?.length > 0 ? chatDetails?.data[0]?.messages : [];
      setMessages(messages);
    } catch (error) {
    }
  };

  const handleSendMessage = async (message) => {
    const newMessage = {
      chat_id: activeChat,
      message: message,
      sender_id: user?.id, // Add the sender's ID here
      created_at: new Date().toISOString(),
    };

    try {
      await createMessage(newMessage);
      // Emit the message to the server
      socket.emit("sendMessage", newMessage);

      // Update the last message in the sidebar
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === activeChat
            ? {
              ...chat,
              last_message: message,
              updated_at: new Date().toISOString(),
            } // Update the last message and timestamp
            : chat
        )
      );
    } catch (error) {
    }
  };

  const initiateAdminChat = async () => {
    try {
      const newMessage = {
        chat_type: "admin",
      };
      await createChat(newMessage);

      const chatData = await getChatListing();
      setChats(chatData.data);

      // Optional: auto-select the newly created admin chat
      const adminChat = chatData.data.find(
        (chat) => chat.chat_type === "nurse_admin"
      );
      if (adminChat) {
        handleChatClick(adminChat.id, true);
      }
    } catch (error) {
    }
  };
  return (
    <>
      <section className="py-sm-5 py-4">
        <Container fluid>
          <CustomButton
            variant="btnBlueBG"
            className="px-5"
            text="Admin Chat"
            pendingText="Submitting..."
            type="button"
            onClick={initiateAdminChat}
          />

          <div className="chat-container mt-3">
            <ChatList chats={chats} onChatClick={handleChatClick} />
            {activeChat && (
              <ChatWindow
                isOpen={isOpen}
                messages={messages}
                onSendMessage={handleSendMessage}
                selectedUser={selectedUser}
              />
            )}
          </div>
        </Container>
      </section>
    </>
  );
};

export default Chat;
