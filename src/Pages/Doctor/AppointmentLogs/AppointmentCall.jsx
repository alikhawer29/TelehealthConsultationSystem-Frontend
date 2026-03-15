import "react-loading-skeleton/dist/skeleton.css";
import BackButton from "../../../Components/BackButton";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  startOrCancelBooking,
  viewAppointment,
} from "../../../Services/User/Doctor/Appointment";
import { showErrorToast } from "../../../Utils/helper";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import WebexMeeting from "../../../Components/WebexMeeting/WebexMeeting";
import withModal from "../../../HOC/withModal";

const AppointmentCall = ({ showModal }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const fromTab = location.state?.activeStatus || null;

  const [meetingId, setMeetingId] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [meetingType, setMeetingType] = useState("");
  const [newMeetingId, setNewMeetingId] = useState("");

  const {
    data: appointments,
    isLoading: isAppointmentLoading,
    isError: isAppointmentError,
    error: errorAppointment,
  } = useQuery({
    queryKey: ["appointmentDetails", id],
    queryFn: () => viewAppointment(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useEffect(() => {
    if (appointments) {
      // Use the actual meetingId instead of sipAddress
      // The meetingId should be the ID returned from meeting creation
      setMeetingId(appointments?.sipAddress || ""); // This should be the actual meeting ID
      setMeetingType(
        appointments?.session_type === "call" ? "voice" : "video" || ""
      );
      setAccessToken(appointments?.bookable?.webex_token?.access_token || "");

      setNewMeetingId(appointments?.meetingId || ""); // This should be the actual meeting ID
    }
  }, [appointments]);

  useEffect(() => {
    if (isAppointmentError) {
      showErrorToast(errorAppointment);
    }
  }, [isAppointmentError, errorAppointment]);

  const goBack = () => {
    navigate("/appointment-logs", { state: { activeStatus: fromTab } });
  };

  // Function for ending the booking
  const handleMeetingEnd = () => {
    setMeetingId("");
    setAccessToken("");
    startOrCancelBookingMutation.mutate({
      id,
      data: { reason: "" },
      status: "end",
    });
  };

  const startOrCancelBookingMutation = useMutation({
    mutationFn: ({ id, data, status }) =>
      startOrCancelBooking(id, data, status),

    onSuccess: (res, variables) => {
      const { id } = variables;
      showModal(
        "Your booking has been ended successfully.",
        null,
        true,
        "/appointment-logs"
      );
    },

    onError: (error) => {
      showErrorToast(error);
    },
  });

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton onClick={goBack} />
        Session Meeting
      </h2>

      {isAppointmentLoading ? (
        <p>Loading appointment details...</p>
      ) : meetingId && accessToken ? (
        <div style={{ padding: 20 }}>
          <WebexMeeting
            callType={meetingType}
            meetingId={meetingId}
            sipAddress={appointments?.sipAddress}
            patientName={appointments?.user}
            newMeetingId={newMeetingId}
            accessToken={accessToken}
            isHost={true}
            onMeetingEnd={handleMeetingEnd}
            onMeetingJoined={() => {}}
          />
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default withModal(AppointmentCall);
