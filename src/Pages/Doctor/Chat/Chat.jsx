import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import socket from "../../../../socket.js";
import { useAuth } from "../../../Hooks/useAuth";
import {
  createChat,
  createMessage,
  getChatListing,
  viewChat,
} from "../../../Services/User/Doctor/Chat";
import ChatList from "./chatList.jsx";
import ChatWindow from "./chatWindow.jsx";
import CustomButton from "../../../Components/CustomButton/index.jsx";
import { images } from "../../../Assets/index.jsx";

const Chat = () => {
  const [chats, setChats] = useState([]);
  const [appointmentId, setAppointmentId] = useState();

  const [isOpen, setIsOpen] = useState(true);
  const [activeChat, setActiveChat] = useState(null);
  const [senderChatId, setSenderChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null); // New state for selected user
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = useState(null); // New state for selected user

  // useEffect(() => {
  //   const fetchChats = async () => {
  //     try {
  //       const chatData = await getChatListing();
  //       setChats(chatData.data);
  //     } catch (error) {
  //       console.error("Error fetching chats:", error);
  //     }
  //   };

  //   fetchChats();

  //   socket.on("message", (message) => {
  //     // Update messages state when a new message is received
  //     setMessages((prevMessages) => [...prevMessages, message]);

  //     // Find the chat and update the last message in the sidebar
  //     setChats((prevChats) =>
  //       prevChats.map((chat) =>
  //         chat.id === message.chat_id // Use chat_id from the received message
  //           ? {
  //               ...chat,
  //               last_message: message.message,
  //               updated_at: new Date().toISOString(),
  //             } // Update the last message and timestamp
  //           : chat
  //       )
  //     );
  //   });

  //   return () => {
  //     socket.off("message");
  //   };
  // }, []);

  // useEffect(() => {
  //   let intervalId;
  //   let isMounted = true; // Flag to prevent state updates if component unmounts

  //   const fetchChats = async () => {
  //     try {
  //       const chatData = await getChatListing();
  //       if (isMounted) {
  //         setChats(chatData.data);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching chats:", error);
  //     }
  //   };

  //   // Initial fetch
  //   fetchChats();

  //   // Set up polling every 5 seconds
  //   intervalId = setInterval(fetchChats, 5000);

  //   // Socket event listener
  //   socket.on("message", (message) => {
  //     if (isMounted) {
  //       // Update messages state when a new message is received
  //       setMessages((prevMessages) => [...prevMessages, message]);

  //       // Find the chat and update the last message in the sidebar
  //       setChats((prevChats) =>
  //         prevChats.map((chat) =>
  //           chat.id === message.chat_id
  //             ? {
  //                 ...chat,
  //                 last_message: message.message,
  //                 updated_at: new Date().toISOString(),
  //               }
  //             : chat
  //         )
  //       );
  //     }
  //   });

  //   // Cleanup function
  //   return () => {
  //     isMounted = false; // Prevent state updates after unmount
  //     clearInterval(intervalId); // Clear the interval
  //     socket.off("message"); // Remove socket listener
  //   };
  // }, []); // Empty dependency array means this runs once on mount

  useEffect(() => {
    let intervalId;
    let isMounted = true;

    const fetchChats = async () => {
      try {
        const chatData = await getChatListing();
        if (isMounted) {
          setChats(chatData.data);
        }

        // if a chat is already active, also refresh its messages
        if (activeChat) {
          const chatDetails = await viewChat(activeChat);
          const messages =
            chatDetails?.data?.length > 0 ? chatDetails?.data : [];
          if (isMounted) {
            setMessages(messages);
          }
        }
      } catch (error) {
        console.error("Error fetching chats:", error);
      }
    };

    // initial fetch
    fetchChats();

    // poll every 5 seconds
    intervalId = setInterval(fetchChats, 3000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, [activeChat]); // rerun when activeChat changes

  const handleChatClick = async (chatId, forceOpen = null) => {
    setActiveChat(chatId);
    const selected = chats.find((chat) => chat.id === chatId);
    const senderId =
      selected?.last_message_info?.sender?.id ?? selected?.visitor?.user_id;
    setSenderChatId(senderId);

    // Determine if chat is open based on status (status_code 1 means active/open)
    // setIsOpen(true);
    setIsOpen(forceOpen !== null ? forceOpen : selected?.status_code === 1);

    // Set the selected user - use visitor name if available, otherwise attender/owner name
    setSelectedUser(
      selected?.visitor?.name ||
      selected?.attender?.name ||
      selected?.owner?.name ||
      "Admin"
    );

    //setIsOpen(forceOpen !== null ? forceOpen : selected?.is_booking_open);
    //setSelectedUser(selected?.user_name || "Admin");
    setSelectedImage(selected?.user_file || images.avatar);

    setAppointmentId(selected?.appointment_id);
    // Emit the joinChat event
    //socket.emit("joinChat", chatId);
    try {
      const chatDetails = await viewChat(chatId);
      //const messages = chatDetails?.data?.length > 0 ? chatDetails?.data[0]?.messages : [];
      const messages = chatDetails?.data?.length > 0 ? chatDetails?.data : [];
      setMessages(messages);
    } catch (error) {
      console.error("Error fetching chat details:", error);
    }
  };

  const handleSendMessage = async (message) => {
    const newMessage = {
      chat_id: activeChat,
      content: message,
      sender_id: senderChatId, // Add the sender's ID here
      is_operator: 1,
    };

    try {
      await createMessage(newMessage);
      await handleChatClick(activeChat);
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
      console.error("Error sending message:", error);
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
        (chat) => chat.chat_type === "admin_doctor"
      );
      if (adminChat) {
        handleChatClick(adminChat.id, true);
      }
    } catch (error) {
      console.error("Failed to initiate admin chat:", error);
    }
  };

  return (
    <>
      <section className="py-sm-5 py-4">
        <Container fluid>
          {/* <CustomButton
            variant="btnBlueBG"
            className="px-3"
            text="Admin Chat"
            pendingText="Submitting..."
            type="button"
            onClick={initiateAdminChat}
          /> */}
          {/*JSON.stringify(chats)*/}
          <div className="chat-container mt-3">
            <ChatList chats={chats} onChatClick={handleChatClick} />
            {/* isOpen */}
            {activeChat && (
              <ChatWindow
                isOpen={true}
                messages={messages}
                onSendMessage={handleSendMessage}
                selectedUser={selectedUser}
                selectedImage={selectedImage}
                appointmentId={appointmentId}
              />
            )}
          </div>
        </Container>
      </section>
    </>
  );
};

export default Chat;
