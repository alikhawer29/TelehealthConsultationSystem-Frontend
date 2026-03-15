import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import socket from "../../../../socket.js";
import { useAuth } from "../../../Hooks/useAuth";
import {
  createMessage,
  getChatListing,
  viewChat,
} from "../../../Services/Admin/Chat";
import ChatList from "./chatList.jsx";
import ChatWindow from "./chatWindow.jsx";
import "./index.css";

const Chat = () => {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null); // New state for selected user
  const { user } = useAuth();

  useEffect(() => {
    //GET ALL CHATS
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

  //SIDEBAR CHAT CLICK
  const handleChatClick = async (chatId) => {
    setActiveChat(chatId);

    //SELECTED CHAT
    const selected = chats.find((chat) => chat.id === chatId);
    const { user_name, user_image } = selected;
    setSelectedUser({ user_name, user_image } || null);

    // Emit the joinChat event
    socket.emit("joinChat", chatId);

    try {
      const chatDetails = await viewChat(chatId);
      const messages = chatDetails?.messages || [];
      setMessages(messages);
    } catch (error) {
    }
  };

  //SEND MESSAGE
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

  return (
    <>
      <section className="py-sm-5 py-4">
        <Container fluid>
          <div
            className="chat-container mt-3 d-flex bg-white rounded-3 shadow"
            style={{ height: "80vh" }}
          >
            <ChatList chats={chats} onChatClick={handleChatClick} />
            {activeChat && (
              <ChatWindow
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
