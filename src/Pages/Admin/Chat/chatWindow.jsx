// ChatWindow.js
import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import ScrollToBottom from "react-scroll-to-bottom";
import { useAuth } from "../../../Hooks/useAuth";
import { images } from "../../../Assets";

const ChatWindow = ({ messages, onSendMessage, selectedUser }) => {
  const { user } = useAuth();
  const [newMessage, setNewMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage);
      setNewMessage("");
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <img
          src={selectedUser?.user_image || images.avatar}
          alt="user avatar"
          className="user-avatar"
        />
        <div className="user-info">
          <strong>{selectedUser?.user_name}</strong>
        </div>
      </div>
      <ScrollToBottom className="messages">
        {messages?.map((msg, index) => (
          <div
            key={index}
            className={`message ${
              msg.sender_id === user.id ? "sent" : "received"
            }`}
          >
            <div className="message-wrapper">
              <div className="message-content">
                <p>{msg.message}</p>
              </div>
              {/* <span className="time">{dateTimeFormat(msg?.created_at)}</span> */}
              <span className="time">
                {" "}
                {new Date(msg?.created_at).toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </ScrollToBottom>
      <Form onSubmit={handleSend} className="message-form">
        <Form.Control
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <Button variant="primary" type="submit">
          Send
        </Button>
      </Form>
    </div>
  );
};

export default ChatWindow;
