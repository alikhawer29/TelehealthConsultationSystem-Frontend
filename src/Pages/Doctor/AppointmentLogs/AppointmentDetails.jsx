import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import CustomInput from "../../../Components/CustomInput";
import CustomModal from "../../../Components/CustomModal";
import { messagesOptions } from "../../../Config/TableStatus";
import withModal from "../../../HOC/withModal";
import {
  addNotes,
  startOrCancelBooking,
  viewAppointment,
  addPrescription,
} from "../../../Services/User/Doctor/Appointment";

import {
  dateFormat,
  formatSessionType,
  getFullName,
  showErrorToast,
  timeFormat,
} from "../../../Utils/helper";

const NurseAppointmentDetails = ({ showModal }) => {
  const { id } = useParams();
  const [showMapModal, setShowMapModal] = useState(false);
  const [notesModal, setNotesModal] = useState(false);
  const [prescriptionModal, setPrescriptionModal] = useState(false);
  const [cancelBookingModal, setCancelBookingModal] = useState(false);
  const [showBookingStatus, setShowBookingStatus] = useState(false);
  const [sessionType, setSessionType] = useState("");

  const queryClient = useQueryClient();

  // Fetch appointmnt details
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

  if (isAppointmentError) {
    showErrorToast(errorAppointment);
  }

  //which type of session will be start (chat / video_call / call)
  useEffect(() => {
    const sessionMap = {
      chat: "start-chat",
      video_call: "start-session",
      call: "start-call",
    };

    if (appointments?.session_type) {
      setSessionType(sessionMap[appointments.session_type] || "");
    }
  }, [appointments]);

  // Notes Submit Function
  const handleNotesSubmit = (values) => {
    notesMutation.mutate({ id, data: { notes: values.notes } });
  };

  // Prescription Submit Function
  const handlePrescriptionSubmit = (values) => {
    prescriptionMutation.mutate({
      id,
      data: {
        medication: values.medication,
        dosage: values.dosage,
        doctor_id: values.doctor_id, //bookable_id,
        patient_id: values.patient_id, //user_id,
        appointment_id: values.appointment_id, //id,
        role: "doctor", //id,
        type: "prescription", //id,
      },
    });
  };

  //start-chat - start-session - start-call - cancel
  const handleStartBooking = () => {
    startOrCancelBookingMutation.mutate({
      id,
      data: { reason: "" },
      status: sessionType,
    });
  };

  //end booking
  const handleEndtBooking = () => {
    startOrCancelBookingMutation.mutate({
      id,
      data: { reason: "" },
      status: "end",
    });
  };

  const handleCancelBookingSubmit = (values) => {
    const messageToSubmit = values.savedMessages || values.message;
    // Check if message is provided
    if (!messageToSubmit) {
      alert("Please provide a message before submitting.");
      return;
    }
    setShowBookingStatus("cancel");
    // Perform mutation call
    startOrCancelBookingMutation.mutate({
      id,
      data: { reason: messageToSubmit },
      status: "cancel",
    });
  };

  const startOrCancelBookingMutation = useMutation({
    mutationFn: ({ id, data, status }) =>
      startOrCancelBooking(id, data, status),

    onSuccess: (res, variables) => {
      const { id } = variables;
      queryClient.invalidateQueries(["appointmentDetails", id]);
      setCancelBookingModal(false);
      switch (showBookingStatus) {
        case "cancel":
          showModal(
            "Your booking has been cancelled successfully.",
            null,
            true,
            "/appointment-logs"
          );
          break;

        case "start-chat":
          showModal(
            "Your booking has been started successfully.",
            null,
            true,
            "/chat"
          );
          break;

        case "start-session":
          navigate(`/appointment-logs/sessions-call/${id}`);
          break;
        case "start-call":
          navigate(`/appointment-logs/sessions-call/${id}`);
          break;

        default:
          break;
      }

      setShowBookingStatus(null);
    },

    onError: (error) => {
      showErrorToast(error);
    },
  });

  const prescriptionMutation = useMutation({
    mutationFn: ({ data }) => addPrescription(data),
    onSuccess: () => {
      queryClient.invalidateQueries(["appointmentDetails", id]);
      setPrescriptionModal(false);
      showModal("Prescription added successfully.", null, true);
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  const notesMutation = useMutation({
    mutationFn: ({ id, data }) => addNotes(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["appointmentDetails", id]);
      setNotesModal(false);
      // showModal("Notes added successfully.");
      showModal("Notes added successfully.", null, true);
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  const location = useLocation();
  const navigate = useNavigate();
  const fromTab = location.state?.fromTab || "scheduled";
  const goBack = () => {
    navigate("/appointment-logs", { state: { activeStatus: fromTab } });
  };

  return (
    <>
      <div className="dashCard mb-4">
        <h2 className="mainTitle text-uppercase">
          <BackButton onClick={goBack} />
          Appointment Details
        </h2>

        <div className="statsCard mt-4">
          {isAppointmentLoading ? (
            <>
              <Skeleton height={30} width={200} className="mb-2" />
              <Skeleton height={25} width={300} className="mb-2" />
              <Skeleton height={20} width={400} />
            </>
          ) : (
            <div className="d-flex gap-3 flex-md-nowrap flex-wrap-reverse">
              <div className="flex-grow-1">
                <div className="details-wrapper">
                  {[
                    {
                      label: "Booking ID",
                      value: "#" + appointments?.booking_id,
                    },
                    {
                      label: "Booking Date",
                      value: dateFormat(appointments?.created_at),
                    },
                    {
                      label: "Appointment Date",
                      value: dateFormat(appointments?.appointment_date),
                    },
                    {
                      label: "Appointment Time",
                      value:
                        timeFormat(appointments?.appointment_start_time) +
                        " - " +
                        timeFormat(appointments?.appointment_end_time),
                    },
                    {
                      label: "Payment Type",
                      value:
                        appointments?.payment?.payment_method ===
                        "insurance-card"
                          ? "Insurance"
                          : "Online",
                    },
                    {
                      label: "Doctor Name",
                      value: appointments?.bookable_name,
                    },
                    {
                      label: "Session Type",
                      value: formatSessionType(appointments?.session_type),
                    },
                  ].map(({ label, value }) => (
                    <div className="row mb-3" key={label}>
                      <div className="col-12">
                        <h4 className="secondaryLabel">{label}</h4>
                      </div>
                      <div className="col-12">
                        <p className="secondaryText text-secondary text-capitalize">
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                {appointments?.status === "requested" && (
                  <div className="row mb-3">
                    <div className="col-12 mt-3">
                      <h4 className="secondaryLabel mb-4">
                        Rescheduled time and date:
                      </h4>
                      <div className="row mb-3">
                        <div className="col-12">
                          <h4 className="secondaryLabel">Appointment Date</h4>
                        </div>
                        <div className="col-12">
                          <p className="secondaryText text-secondary">
                            {dateFormat(appointments?.request_date)}
                          </p>
                        </div>
                      </div>
                      <div className="row mb-3">
                        <div className="col-12">
                          <h4 className="secondaryLabel">Appointment Time</h4>
                        </div>
                        <div className="col-12">
                          <p className="secondaryText text-secondary">
                            {timeFormat(appointments?.request_start_time) +
                              " - " +
                              timeFormat(appointments?.request_end_time)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="row mb-3">
                  <div className="col-12">
                    <h4 className="secondaryLabel mb-4">Patient Details:</h4>
                    {appointments?.family_member ? (
                      <>
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">
                              Family Member Name
                            </h4>
                          </div>
                          <div className="col-12">
                            <p className="secondaryText text-secondary">
                              {appointments?.family_member?.name}
                            </p>
                          </div>
                        </div>
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">Emirates ID</h4>
                          </div>
                          <div className="col-12">
                            <p className="secondaryText text-secondary">
                              {appointments?.family_member?.emirates_id}
                            </p>
                          </div>
                        </div>
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">Gender</h4>
                          </div>
                          <div className="col-12">
                            <p className="secondaryText text-secondary">
                              {appointments?.family_member?.gender}
                            </p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">Full Name</h4>
                          </div>
                          <div className="col-12">
                            <p className="secondaryText text-secondary">
                              {getFullName(appointments?.user)}
                            </p>
                          </div>
                        </div>
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">Phone No</h4>
                          </div>
                          <div className="col-12">
                            <p className="secondaryText text-secondary">
                              {appointments?.user?.phone_number}
                            </p>
                          </div>
                        </div>
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">Email</h4>
                          </div>
                          <div className="col-12">
                            <p className="secondaryText text-secondary">
                              {appointments?.user?.email}
                            </p>
                          </div>
                        </div>
                      </>
                    )}

                    {appointments?.provider_reason && (
                      <>
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">Message to user</h4>
                            <p className="primaryColor text-secondary">
                              {appointments?.provider_reason}
                            </p>
                          </div>
                        </div>
                      </>
                    )}

                    {appointments?.reason && (
                      <>
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">
                              Cancellation Reason
                            </h4>
                            <p className="primaryColor text-secondary">
                              {appointments?.reason}
                            </p>
                          </div>
                        </div>
                      </>
                    )}

                    {appointments?.appointment_status === "completed" &&
                      Array.isArray(appointments?.prescription) &&
                      appointments.prescription.length > 0 && (
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">Prescriptions</h4>
                          </div>
                          {appointments.prescription.map((item, index) => (
                            <div className="col-12 mb-3" key={item.id}>
                              <p className="secondaryText text-secondary mb-1">
                                <strong>
                                  Medication{" "}
                                  {appointments.prescription.length > 1
                                    ? index + 1
                                    : ""}
                                  :
                                </strong>{" "}
                                {item.medication}
                              </p>
                              <p className="secondaryText text-secondary mb-1">
                                <strong>Dosage:</strong> {item.dosage}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                    {appointments?.appointment_status === "completed" && (
                      <>
                        {appointments?.reviews &&
                          appointments.reviews.length > 0 && (
                            <div className="row mb-3">
                              <div className="col-12">
                                <h4 className="secondaryLabel">Reviews</h4>
                              </div>
                              {appointments.reviews.map((review) => (
                                <div key={review.id} className="col-12 mb-2">
                                  <div className="d-flex align-items-center gap-2 mb-1">
                                    {Array.from({ length: review.rating }).map(
                                      (_, index) => (
                                        <FontAwesomeIcon
                                          key={index}
                                          className="text-warning"
                                          icon={faStar}
                                        />
                                      )
                                    )}
                                  </div>
                                  <p className="secondaryText text-secondary mb-0">
                                    {review.review}
                                  </p>
                                  <small className="text-muted">
                                    {new Date(
                                      review.created_at
                                    ).toLocaleDateString()}
                                  </small>
                                </div>
                              ))}
                            </div>
                          )}
                      </>
                    )}

                    {appointments?.appointment_status === "completed" &&
                      appointments?.notes && (
                        <div className="row mb-3">
                          <div className="col-12">
                            <h4 className="secondaryLabel">Doctors Note</h4>
                          </div>
                          <div className="col-12">
                            <p className="secondaryText text-secondary">
                              {appointments?.notes}
                            </p>
                          </div>
                        </div>
                      )}
                  </div>
                </div>

                {!appointments?.notes &&
                  appointments?.appointment_status === "completed" && (
                    <div className="d-flex gap-3 mt-3">
                      <CustomButton
                        text="Write Notes"
                        onClick={() => setNotesModal(true)}
                      />
                    </div>
                  )}

                {!appointments?.prescription?.length &&
                  appointments?.appointment_status === "completed" && (
                    <div className="d-flex gap-3 mt-3">
                      <CustomButton
                        text="Write Prescription"
                        onClick={() => setPrescriptionModal(true)}
                      />
                    </div>
                  )}

                {(appointments?.status === "scheduled" ||
                  appointments?.status === "requested") &&
                  appointments?.is_live === 0 &&
                  appointments?.appointment_status === "inprogress" && (
                    <div className="d-flex gap-3 mt-3">
                      <CustomButton
                        isPending={startOrCancelBookingMutation?.isPending}
                        text={
                          appointments?.session_type == "chat"
                            ? "Start Chat"
                            : appointments?.session_type == "call"
                            ? "Start Call"
                            : "Start Video Call"
                        }
                        onClick={() => {
                          handleStartBooking();
                          setShowBookingStatus(sessionType);
                        }}
                        className="py-2 primaryColor"
                      />
                    </div>
                  )}

                {(appointments?.status === "scheduled" ||
                  appointments?.status === "requested") &&
                  appointments?.is_live === 0 &&
                  appointments?.appointment_status === "upcoming" && (
                    <div className="d-flex gap-3 mt-3">
                      <CustomButton
                        text={
                          appointments?.session_type === "chat"
                            ? "Start Chat"
                            : appointments?.session_type === "call"
                            ? "Start Call"
                            : appointments?.session_type === "video_call"
                            ? "Start Video Call"
                            : ""
                        }
                        isPending={startOrCancelBookingMutation.isPending}
                        disabled={true}
                        className="py-2 primaryColor"
                      />
                      <CustomButton
                        text="Cancel Booking"
                        onClick={() => setCancelBookingModal(true)}
                      />
                    </div>
                  )}
              </div>
              <div className="flex-shrink-0">
                {appointments?.status === "cancelled" ? (
                  ""
                ) : (
                  <p className="mb-0 text-capitalize text-center">
                    {appointments?.status == "requested"
                      ? "Rescheduled"
                      : appointments?.status}
                  </p>
                )}

                <div className="d-flex align-items-center gap-2">
                  <label htmlFor="" className="secondaryLabel text-capitalize">
                    Status
                  </label>
                  <p className="mb-0 text-capitalize ">
                    {appointments?.status === "cancelled"
                      ? "Cancelled"
                      : appointments?.appointment_status}
                  </p>
                </div>

                {/* {(appointments?.status === "scheduled" ||
                  appointments?.status === "requested") &&
                  appointments?.appointment_status === "inprogress" && (
                    <FontAwesomeIcon
                      className="bell-icon primaryColor fs-1"
                      icon={faComment}
                      onClick={() => navigate("/chat")}
                      style={{ cursor: "pointer" }}
                    />
                  )} */}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Notes Modal  */}
      <CustomModal
        noButton={true}
        show={notesModal}
        close={() => setNotesModal(false)}
      >
        <div className="row mb-3">
          <div className="col-12 mb-3">
            <h4 className="secondaryLabel">Notes</h4>
          </div>
          <Formik initialValues={{ notes: "" }} onSubmit={handleNotesSubmit}>
            {({ values, setFieldValue }) => (
              <Form>
                <div className="col-12">
                  <CustomInput
                    type="textarea"
                    name="notes"
                    rows={6}
                    placeholder="Enter notes"
                    className="mainInput"
                    value={values.notes}
                    onChange={(e) => setFieldValue("notes", e.target.value)}
                  />
                </div>

                <div className="col-12 mt-3">
                  <div className="d-flex gap-3 justify-content-center">
                    <CustomButton
                      text="Submit"
                      className="py-2 primaryColor"
                      type="submit"
                    />
                    <CustomButton
                      text="Cancel"
                      className="py-2"
                      type="button"
                      onClick={() => setNotesModal(false)}
                    />
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </CustomModal>
      {/* Prescription Modal  */}
      <CustomModal
        noButton={true}
        show={prescriptionModal}
        close={() => setPrescriptionModal(false)}
      >
        <div className="row mb-3">
          <div className="col-12 mb-3">
            <h4 className="secondaryLabel">Prescription</h4>
          </div>
          <Formik
            initialValues={{
              medication: "",
              dosage: "",
              doctor_id: appointments?.bookable_id,
              patient_id: appointments?.user_id,
              appointment_id: appointments?.id,
              role: "doctor",
              type: "prescription",
            }}
            onSubmit={handlePrescriptionSubmit}
          >
            {({ values, setFieldValue }) => (
              <Form>
                <div className="col-12">
                  <CustomInput
                    type="textarea"
                    name="medication"
                    rows={6}
                    placeholder="Enter medication"
                    className="mainInput"
                    value={values.medication}
                    onChange={(e) =>
                      setFieldValue("medication", e.target.value)
                    }
                  />
                </div>
                <div className="col-12">
                  <CustomInput
                    type="textarea"
                    name="dosage"
                    rows={6}
                    placeholder="Enter dosage"
                    className="mainInput"
                    value={values.dosage}
                    onChange={(e) => setFieldValue("dosage", e.target.value)}
                  />
                </div>

                <div className="col-12 mt-3">
                  <div className="d-flex gap-3 justify-content-center">
                    <CustomButton
                      text="Submit"
                      className="py-2 primaryColor"
                      type="submit"
                    />
                    <CustomButton
                      text="Cancel"
                      className="py-2"
                      type="button"
                      onClick={() => setNotesModal(false)}
                    />
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </CustomModal>
      {/* Cancel Booking Modal  */}
      <CustomModal
        noButton={true}
        show={cancelBookingModal}
        close={() => setCancelBookingModal(false)}
      >
        <div className="row mb-3">
          <div className="col-12 mb-3">
            <h4 className="secondaryLabel">Message to user</h4>
          </div>
          {/* <Formik
            initialValues={{ savedMessages: "", message: "" }}
            onSubmit={handleCancelBookingSubmit}
          >
            {({ values, setFieldValue }) => (
              <Form>
                <div className="col-12 mb-3">
                  <Select
                    className="mainInput"
                    value={values.savedMessages}
                    name="savedMessages"
                    onChange={(e) => {
                      const selectedMessage = e.target.value;
                      setFieldValue("savedMessages", selectedMessage);
                      setFieldValue("message", selectedMessage);
                    }}
                    labelclass="secondaryLabel mb-0"
                  >
                    {messagesOptions}
                  </Select>
                </div>
                <div className="col-12">
                  <CustomInput
                    type="textarea"
                    name="message"
                    rows={6}
                    placeholder="Write Message"
                    className="mainInput"
                    value={values.message}
                    onChange={(e) => setFieldValue("message", e.target.value)}
                  />
                </div>

                <div className="col-12 mt-3">
                  <div className="d-flex gap-3 justify-content-center">
                    <CustomButton
                      text="Submit"
                      className="py-2 primaryColor"
                      type="submit"
                    />
                    <CustomButton
                      text="Cancel"
                      className="py-2"
                      type="button"
                      onClick={() => setCancelBookingModal(false)}
                    />
                  </div>
                </div>
              </Form>
            )}
          </Formik> */}
          <Formik
            initialValues={{ savedMessages: "", message: "" }}
            onSubmit={handleCancelBookingSubmit}
          >
            {({ values, setFieldValue }) => (
              <Form>
                <div className="col-12 mb-3">
                  <label className="secondaryLabel mb-2">
                    Select a predefined message
                  </label>
                  <select
                    className="form-select mainInput"
                    name="savedMessages"
                    value={values.savedMessages}
                    onChange={(e) => {
                      const selected = e.target.value;
                      setFieldValue("savedMessages", selected);
                      setFieldValue("message", selected); // Mirror into message
                    }}
                  >
                    {messagesOptions.map((option, index) => (
                      <option key={index} value={option.value}>
                        {option.text}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Show custom message textarea only if no predefined message is selected */}
                {!values.savedMessages && (
                  <div className="col-12 mb-3">
                    <CustomInput
                      type="textarea"
                      name="message"
                      rows={6}
                      placeholder="Write Message"
                      className="mainInput"
                      value={values.message}
                      onChange={(e) => setFieldValue("message", e.target.value)}
                    />
                  </div>
                )}

                <div className="col-12 mt-3">
                  <div className="d-flex gap-3 justify-content-center">
                    <CustomButton
                      text="Submit"
                      className="py-2 primaryColor"
                      type="submit"
                    />
                    <CustomButton
                      text="Cancel"
                      className="py-2"
                      type="button"
                      onClick={() => setCancelBookingModal(false)}
                    />
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </CustomModal>
    </>
  );
};

export default withModal(NurseAppointmentDetails);
