import React from "react";
import { Link, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import { useQuery } from "@tanstack/react-query";
import { dateFormat, getFullName } from "../../../Utils/helper";
import { viewSessions } from "../../../Services/User/Doctor/Sessions";
import { useAuth } from "../../../Hooks/useAuth";

const DoctorSlotDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  // Fetch slot details using React Query
  const {
    data: sessionData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["chatDetails", id],
    queryFn: () => viewSessions(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div className="dashCard mb-4">
      {/* Header Section */}
      <div className="mb-4">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="mainTitle mb-0">
              <BackButton />
              View {sessionData?.session_type} Session
            </h2>
          </div>
        </div>
      </div>

      {/* Main Card Section */}
      <div className="dashCardMain dashCardMain p-4">
        <div className="row mb-3 align-items-center">
          <div className="col-lg-4 mb-3">
            <h4 className="secondaryLabel">User Name</h4>
            <p className="secondaryText">{getFullName(sessionData?.user)}</p>
          </div>
          <div className="col-lg-4 mb-3">
            <h4 className="secondaryLabel">Booking ID</h4>
            <p className="secondaryText">
              <Link
                to={`/appointment-logs/${sessionData?.id}`}
                className="text-black"
              >
                #{sessionData?.booking_id}
              </Link>
            </p>
          </div>
          <div className="col-lg-4 mb-3">
            <h4 className="secondaryLabel">Appointment Date </h4>
            <p className="secondaryText">
              {dateFormat(sessionData?.appointment_date)}
            </p>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="chatMessages">
              {sessionData?.chats?.messages.map((msg) => {
                const myMessage = msg.sender_id == user.id;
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
                              <img src={msg.sender.file?.file_url} alt="" />
                              <strong>{getFullName(msg.sender)}</strong>{" "}
                            </div>
                            <div className="d-flex">
                              <span className="time">
                                {dateFormat(msg.created_at)}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="d-flex gap-3 align-items-center justify-content-between">
                              <div className="d-flex gap-3 align-items-center">
                                <img src={msg.sender.file?.file_url} alt="" />
                                <strong>{getFullName(msg.sender)}</strong>{" "}
                              </div>
                              <div className="d-flex">
                                <span className="time">
                                  {dateFormat(msg.created_at)}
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

export default DoctorSlotDetails;
