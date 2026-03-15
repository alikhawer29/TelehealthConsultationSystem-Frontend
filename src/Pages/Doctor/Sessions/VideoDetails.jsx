import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import { useAuth } from "../../../Hooks/useAuth";
import { dateFormat, getFullName } from "../../../Utils/helper";
import { viewSessions } from "../../../Services/User/Doctor/Sessions";
import { images } from "../../../Assets";

const VideoDetails = () => {
  const { id } = useParams(); // Fetching the ID from URL params
  const { user } = useAuth();

  // Fetch slot details using React Query
  const {
    data: sessionData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["videoDetails", id],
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
              View {sessionData?.sessionType} Session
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
          <div className="col-lg-12 mb-3">
            <img src={images.videoImg} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoDetails;
