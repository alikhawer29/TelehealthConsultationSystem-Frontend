import React from "react";
import { Link, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import { useQuery } from "@tanstack/react-query";
import {
  viewRecording,
  viewChatById,
} from "../../../Services/User/Doctor/SessionsRecording";
import { dateFormat, formatDate, timeFormat } from "../../../Utils/helper";
import { useAuth } from "../../../Hooks/useAuth";

const ChatSession = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: recordingData, isSuccess: recordingSuccess } = useQuery({
    queryKey: ["sessionRecording", id],
    queryFn: () => viewRecording(id),
    refetchOnWindowFocus: false,
  });

  const {
    data: chatData,
    isLoading: chatLoading,
    isSuccess: chatSuccess,
  } = useQuery({
    queryKey: ["chatData"],
    queryFn: () => viewChatById(),
  });
  return (
    <div className="dashCard mb-4">
      {/* Header Section */}
      <div className="mb-4">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="mainTitle mb-0">
              <BackButton />
              View {recordingData?.sessionType} Session
            </h2>
          </div>
        </div>
      </div>

      {/* Main Card Section */}
      <div className="dashCardMain dashCardMain p-4">
        <div className="row mb-3 align-items-center">
          <div className="col-lg-4 mb-3">
            <h4 className="secondaryLabel">User Name</h4>
            <p className="secondaryText">{recordingData?.userName}</p>
          </div>
          <div className="col-lg-4 mb-3">
            <h4 className="secondaryLabel">Booking ID</h4>
            <p className="secondaryText">
              <Link to="#" className="text-black">
                {recordingData?.bookingID}
              </Link>
            </p>
          </div>
          <div className="col-lg-4 mb-3">
            <h4 className="secondaryLabel">Appointment Date </h4>
            <p className="secondaryText">
              {dateFormat(recordingData?.appointmentDate)}
            </p>
          </div>
        </div>

        {/* {chatLoading && <p>Loading chat...</p>} */}

        {/* {chatSuccess && (
                    <> */}
        <div className="row">
          <div className="col-md-12">
            <div className="chatMessages">
              {chatData?.messages.map((msg) => {
                const myMessage = msg.sender_id === user.id;
                return (
                  <div
                    key={msg.id}
                    className={`message ${myMessage ? "right" : "left"}`}
                  >
                    <div className="bubble">
                      <div className="userInfo">
                        {myMessage ? (
                          <div className="d-flex gap-3 align-items-center justify-content-between">
                            <div className="d-flex gap-3 align-items-center">
                              <img src={msg.sender.file} alt="" />
                              <strong>{msg.sender.name}</strong>{" "}
                            </div>
                            <div className="d-flex">
                              {/* <span className="time">{dateFormat(msg.created_at)}</span> */}
                              {/* <span className="time">{humanReadable(msg.created_at)}</span> */}
                              <span className="time">
                                {formatDate(
                                  msg.created_at,
                                  "DD/MM/YYYY - HH:MM"
                                )}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <>
                            {/* <span className="time">{dateFormat(msg.created_at)}</span>{" "}
                                                <strong>{msg.sender.name}</strong> */}

                            <div className="d-flex gap-3 align-items-center justify-content-between">
                              <div className="d-flex gap-3 align-items-center">
                                <img src={msg.sender.file} alt="" />
                                <strong>{msg.sender.name}</strong>{" "}
                              </div>
                              <div className="d-flex">
                                {/* <span className="time">{dateFormat(msg.created_at)}</span> */}
                                <span className="time">
                                  {timeFormat(
                                    JSON.stringify(
                                      new Date(
                                        msg.created_at
                                      ).toLocaleDateString()
                                    )
                                  )}
                                </span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                      <p>{msg.message}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="chatDisabled text-center mt-4 p-3 border rounded">
              This chat has been disabled
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatSession;
