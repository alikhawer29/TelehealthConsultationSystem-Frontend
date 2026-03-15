import React, { useState } from "react";
import { Form, ListGroup, Nav } from "react-bootstrap";
import { images } from "../../../Assets";

const ChatList = ({ chats, onChatClick }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("general");

  // Convert raw JSON format to expected display format
  const transformedChats = chats.map((chat) => {
    return {
      id: chat.id,
      type: chat.type === "chat" ? "general" : chat.type, // map "chat" -> "general"
      user_name: chat.visitor?.name || "Unknown",
      user_file: chat.owner?.image_key
        ? `https://chat-image-url.com/${chat.owner.image_key}`
        : null,
      last_message: chat.last_message_info?.message?.message || "No message",
      updated_at: chat.last_modified_time,
    };
  });

  // Filter based on tab and search
  const filteredChats = transformedChats.filter((chat) => {
    return (
      chat.type === activeTab &&
      chat.user_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <>
      <div className="chat-list-container">
        {/* <Nav
          variant="tabs"
          activeKey={activeTab}
          onSelect={(key) => setActiveTab(key)}
          className="mb-3"
        >
          <Nav.Item>
            <Nav.Link eventKey="general">General</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="session">Session</Nav.Link>
          </Nav.Item>
        </Nav> */}

        <ListGroup className="chat-list">
          <Form.Control
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-3"
          />
          {filteredChats.map((chat) => (
            <ListGroup.Item
              key={chat.id}
              action
              className="chat-item"
              onClick={() => onChatClick(chat.id)}
            >
              <div className="chat-profile">
                <img
                  src={chat.user_file || images.avatar}
                  alt="avatar"
                  className="chat-avatar"
                />
                <div className="chat-info">
                  <strong>{chat.user_name}</strong>
                  <p className="last-message">{chat.last_message}</p>
                </div>
              </div>
              <div className="chat-meta">
                <span className="chat-time">
                  {new Date(Number(chat.updated_at)).toLocaleString()}
                </span>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </div>
    </>
  );
};

export default ChatList;
