// ChatList.js
import React, { useState } from "react";
import { Form, ListGroup } from "react-bootstrap";
import { images } from "../../../Assets";
import { dateTimeFormat } from "../../../Utils/helper";

const ChatList = ({ chats, onChatClick }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChatId, setSelectedChatId] = useState(null);

  const filteredChats = chats.filter((chat) =>
    chat.user_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatChatType = (chatType) => {
    const mapping = {
      user_admin: "user",
      nurse_admin: "nurse",
      admin_physician: "physician",
      admin_doctor: "doctor",
      user_nurse: "nurse",
      user_doctor: "doctor",
      user_physician: "physician",
    };
    return mapping[chatType] || chatType; // Return mapped value or original if not found
  };
  return (
    <>
      <div className="chat-list-container p-2">
        <h3 className="mb-4 p-2">Chat</h3>
        <ListGroup className="chat-list">
          <Form.Control
            type="text"
            placeholder="Search here..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-3"
          />
          {filteredChats.length === 0 && (
            <>
              No chat Found
            </>
          )}

          {filteredChats?.map((chat) => (
            <ListGroup.Item
              key={chat.id}
              action
              onClick={() => {
                onChatClick(chat.id);
                setSelectedChatId(chat.id);
              }} className={`chat-item ${selectedChatId === chat.id ? "active-chat" : ""}`}

            >
              <div className="chat-profile w-100">
                <img
                  src={chat?.user_image || images.avatar}
                  alt="avatar"
                  className="chat-avatar"
                />
                <div className="chat-info text-capitalize w-100">
                  <div className="d-flex justify-content-between align-items-start">
                    <strong>
                      {chat.user_name} ({formatChatType(chat.chat_type)})
                    </strong>
                    <span className="chat-time">
                      {dateTimeFormat(chat.created_at)}
                    </span>
                  </div>
                  <p className="last-message truncate">{chat.last_message}</p>
                </div>
              </div>

            </ListGroup.Item>
          ))}
        </ListGroup>
      </div>
    </>
  );
};

export default ChatList;
