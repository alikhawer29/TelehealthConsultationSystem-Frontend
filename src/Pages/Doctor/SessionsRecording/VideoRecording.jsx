import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import { useQuery } from "@tanstack/react-query";
import { viewRecording } from "../../../Services/User/Doctor/SessionsRecording";
import { images } from "../../../Assets";
import { dateFormat } from "../../../Utils/helper";

const VideoRecording = () => {
  const { id } = useParams(); // Fetching the ID from URL params
  const [profileData, setProfileData] = useState(null);

  // Fetch service details using React Query
  const {
    data: recordingData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["slotDetails", id],
    queryFn: () => viewRecording(id), // Call the viewRecording function to get the data
    refetchOnWindowFocus: false,
    retry: 1,
  });
  // Set profileData when recordingData changes
  useEffect(() => {
    if (recordingData) {
      setProfileData(recordingData);
    }
  }, [recordingData]);

  // Loading state
  if (isLoading) return <div>Loading...</div>;

  // Error handling
  if (isError) return <div>Error: {error.message}</div>;

  // If no data or Recording available
  if (!profileData || !profileData) {
    return <div>No available Recording data.</div>;
  }

  return (
    <div className="dashCard mb-4">
      {/* Header Section */}
      <div className="mb-4">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="mainTitle mb-0">
              <BackButton />
              View {profileData?.sessionType} Session
            </h2>
          </div>
        </div>
      </div>

      {/* Main Card Section */}
      <div className="dashCardMain dashCardMain p-4">
        <div className="row mb-3 align-items-center">
          <div className="col-lg-4 mb-3">
            <h4 className="secondaryLabel">User Name</h4>
            <p className="secondaryText">{profileData?.userName}</p>
          </div>
          <div className="col-lg-4 mb-3">
            <h4 className="secondaryLabel">Booking ID</h4>
            <p className="secondaryText">
              <Link to="#" className="text-black">
                {profileData?.bookingID}
              </Link>
            </p>
          </div>
          <div className="col-lg-4 mb-3">
            <h4 className="secondaryLabel">Appointment Date </h4>
            <p className="secondaryText">
              {dateFormat(profileData?.appointmentDate)}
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

export default VideoRecording;
