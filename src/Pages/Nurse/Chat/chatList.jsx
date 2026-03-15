// ChatList.js
import React, { useState } from "react";
import { Form, ListGroup } from "react-bootstrap";
import { images } from "../../../Assets";

const ChatList = ({ chats, onChatClick }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredChats = chats.filter((chat) =>
    chat.user_name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const formatChatType = (chatType) => {
    const mapping = {
      admin_doctor: "admin",
      user_doctor: "user",
    };
    return mapping[chatType] || chatType; // Return mapped value or original if not found
  };
  return (
    <>
      <div className="chat-list-container">
        <ListGroup className="chat-list">
          <Form.Control
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-3"
          />
          {filteredChats?.map((chat) => (
            <ListGroup.Item
              key={chat.id}
              action
              className="chat-item"
              onClick={() => onChatClick(chat.id)}
            >
              <div className="chat-profile">
                <img src={images.avatar} alt="avatar" className="chat-avatar" />
                <div className="chat-info">
                  <strong>{chat.user_name}</strong>
                  <p className="last-message">{chat.last_message}</p>
                </div>
              </div>
              <div className="chat-meta">
                <span className="chat-time">
                  {new Date(chat.updated_at).toLocaleString()}
                </span>
                {/* {chat.unread_count > 0 && (
                  <Badge pill bg="success" className="unread-badge">
                    {chat.unread_count}
                  </Badge>
                )} */}
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </div>
    </>
  );
};

export default ChatList;
