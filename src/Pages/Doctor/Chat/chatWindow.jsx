// ChatWindow.js
import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import ScrollToBottom from "react-scroll-to-bottom";
import { useAuth } from "../../../Hooks/useAuth";
import { images } from "../../../Assets";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import "./style.css";

const ChatWindow = ({
  messages,
  onSendMessage,
  selectedUser,
  isOpen,
  appointmentId,
  selectedImage,
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [newMessage, setNewMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage);
      setNewMessage("");
    }
  };

  // Function to render different message types
  const renderMessageContent = (msg) => {
    switch (msg.type) {
      case "text":
        return <p>{msg.message?.text}</p>;
      case "info":
        if (msg.message?.msglist) {
          return msg.message.msglist.map((item, i) => (
            <div key={i}>
              {item.msg && <p>{item.msg}</p>}
              {item.department && <p>Selected Department: {item.department}</p>}
            </div>
          ));
        }
        if (msg.message?.message) {
          return <p>{msg.message.message}</p>;
        }
        return <p>System message</p>;
      default:
        return <p>Unsupported message type</p>;
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <img src={selectedImage} alt="user avatar" className="user-avatar" />
        <div className="user-info">
          <strong>{selectedUser}</strong>
          <p>
            {appointmentId > 0 ? `Appointment ID: ${appointmentId}` : "Online"}
          </p>
        </div>
        {appointmentId > 0 ? (
          <CustomButton
            variant="btnBlueBG"
            className="px-3"
            text="Booking"
            pendingText="Submitting..."
            type="button"
            onClick={() => navigate(`/appointment-logs/${appointmentId}`)}
          />
        ) : (
          ""
        )}
      </div>
      <ScrollToBottom className="messages">
        {messages?.map((msg, index) => (
          <div
            key={index}
            className={`message ${
              msg.sender?.type === "visitor" ? "received" : "sent"
            }`}
          >
            <img
              src={
                msg.sender?.type !== "visitor" ? images.avatar : images.avatar
              }
              alt="avatar"
              className="message-avatar"
            />
            <div className="message-content">
              {renderMessageContent(msg)}
              <span className="time">
                {new Date(parseInt(msg.time)).toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </ScrollToBottom>
      {isOpen ? (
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
      ) : (
        <div className="text-muted mt-2">This chat has been disabled</div>
      )}
    </div>
  );
};

export default ChatWindow;
