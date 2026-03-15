import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import CustomModal from "../../../Components/CustomModal";
import MapComponent from "../../../Components/MapComponent";
import withModal from "../../../HOC/withModal";
import { Form, Formik } from "formik";
import CustomInput from "../../../Components/CustomInput";
import { Select } from "../../../Components/Select";
import { messagesOptions } from "../../../Config/TableStatus";
import {
  addNotes,
  completeOrCancelBooking,
  viewAppointment,
} from "../../../Services/User/Nurse/Appointment";
import {
  dateFormat,
  getFullName,
  showErrorToast,
  timeFormat,
  usePageTitle,
} from "../../../Utils/helper";

const NurseAppointmentDetails = ({ showModal }) => {
  usePageTitle("Appointment Details");

  const { id } = useParams();
  const [showMapModal, setShowMapModal] = useState(false);
  const [notesModal, setNotesModal] = useState(false);
  const [cancelBookingModal, setCancelBookingModal] = useState(false);
  const [showBookingStatus, setShowBookingStatus] = useState(false);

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
  // Notes Submit Function
  const handleNotesSubmit = (values) => {
    mutation.mutate({ id, data: { notes: values.notes } });
  };

  // Notes Modal mutation
  const mutation = useMutation({
    mutationFn: ({ id, data }) => addNotes(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["appointmentDetails", id]);
      setNotesModal(false);
      showModal(
        `Your notes against this booking have been submitted to the admin.`,
        null,
        true,
        "/appointment-logs"
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  const handleCompleteBooking = () => {
    completeOrCancelBookingMutation.mutate({
      id,
      data: { reason: "" },
      status: "complete",
    });
    setShowBookingStatus("complete");
  };

  const handleOnTheWayBooking = () => {
    completeOrCancelBookingMutation.mutate({
      id,
      data: { reason: "" },
      status: "ontheway",
    });
    setShowBookingStatus("onthewayy");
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
    completeOrCancelBookingMutation.mutate({
      id,
      data: { reason: messageToSubmit },
      status: "cancel",
    });
  };
  //Cancel booking mutation
  const completeOrCancelBookingMutation = useMutation({
    mutationFn: ({ id, data, status }) =>
      completeOrCancelBooking(id, data, status),
    onSuccess: () => {
      queryClient.invalidateQueries(["appointmentDetails", id]);
      setCancelBookingModal(false);
      showBookingStatus == "cancel" &&
        showModal(
          "Your booking has been cancelled successfully.",
          null,
          true,
          "/appointment-logs"
        );
      showBookingStatus == "complete" &&
        showModal(
          "Your booking has been completed successfully.",
          null,
          true,
          "/appointment-logs"
        );
      showBookingStatus == "onthewayy" &&
        showModal(
          "You successfully marked the booking as 'On the Way.",
          null,
          true,
          "/appointment-logs"
        );
      setShowBookingStatus(null);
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
                  {appointments?.service_type?.toLowerCase() ===
                  "lab_bundle" ? (
                    <>
                      <div className="row mb-3">
                        <div className="col-12">
                          <h4 className="secondaryLabel">Bundle Name</h4>
                        </div>
                        <div className="col-12">
                          <p className="secondaryText text-secondary">
                            {appointments?.bookable_name}
                          </p>
                        </div>
                      </div>
                      <div className="row mb-3">
                        <div className="col-12">
                          <h4 className="secondaryLabel">Services</h4>
                        </div>
                        <div className="col-12">
                          <p className="secondaryText text-secondary">
                            {appointments?.bundle_services
                              ?.map((bundle) => bundle.service?.name)
                              .join(", ")}
                          </p>
                        </div>
                      </div>
                    </>
                  ) : appointments?.service_type?.toLowerCase() === "lab" ? (
                    <>
                      <div className="row mb-3">
                        <div className="col-12">
                          <h4 className="secondaryLabel">Service Name</h4>
                        </div>
                        <div className="col-12">
                          <p className="secondaryText text-secondary">
                            {appointments?.bookable_name}
                          </p>
                        </div>
                      </div>
                    </>
                  ) : null}
                  {appointments?.service_type?.toLowerCase() === "lab_custom" &&
                    appointments?.bundle_services?.length > 0 && (
                      <div className="row mb-3">
                        <div className="col-12">
                          <h4 className="secondaryLabel">Services</h4>
                        </div>
                        <div className="col-12">
                          <div className="table-responsive">
                            <table className="table">
                              <thead className="bg-light">
                                <tr>
                                  <th>S. No.</th>
                                  <th>Services</th>
                                  <th>Price</th>
                                </tr>
                              </thead>
                              <tbody>
                                {appointments?.bundle_services?.map(
                                  (service, index) => (
                                    <tr key={service.id}>
                                      <td>{index + 1}</td>
                                      <td>{service?.service?.name}</td>
                                      <td className="text-danger">
                                        ${service?.service?.price}
                                      </td>
                                    </tr>
                                  )
                                )}
                              </tbody>
                              <tfoot>
                                <tr>
                                  <td colSpan={2} className="fw-bold">
                                    Bundle Summary
                                  </td>
                                  <td className="fw-bold">
                                    {appointments.amount}
                                  </td>
                                </tr>
                              </tfoot>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}
                  {appointments?.service_type?.toLowerCase() ===
                    "custom_bundle" &&
                    appointments?.bundle_services?.length > 0 && (
                      <div className="row mb-3">
                        <div className="col-12">
                          <h4 className="secondaryLabel">Services</h4>
                        </div>
                        <div className="col-12">
                          <div className="table-responsive">
                            <table className="table">
                              <thead className="bg-light">
                                <tr>
                                  <th>S. No.</th>
                                  <th>Services</th>
                                  <th>Price</th>
                                </tr>
                              </thead>
                              <tbody>
                                {appointments?.bundle_services?.map(
                                  (service, index) => (
                                    <tr key={service.id}>
                                      <td>{index + 1}</td>
                                      <td>{service?.service?.name}</td>
                                      <td className="text-danger">
                                        ${service?.service?.price}
                                      </td>
                                    </tr>
                                  )
                                )}
                              </tbody>
                              <tfoot>
                                <tr>
                                  <td colSpan={2} className="fw-bold">
                                    Bundle Summary
                                  </td>
                                  <td className="fw-bold">
                                    {appointments.amount}
                                  </td>
                                </tr>
                              </tfoot>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}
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
                    { label: "Amount", value: "AED " + appointments?.amount },
                    {
                      label: "Nurse Name",
                      value: getFullName(appointments?.service_provider),
                    },
                  ].map(({ label, value }) => (
                    <div className="row mb-3" key={label}>
                      <div className="col-12">
                        <h4 className="secondaryLabel">{label}</h4>
                      </div>
                      <div className="col-12">
                        <p className="secondaryText text-secondary">{value}</p>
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
                    <h4 className="secondaryLabel mb-4">User Details:</h4>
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
                    <div className="row mb-3">
                      <div className="col-12">
                        <h4 className="secondaryLabel">Location</h4>
                      </div>
                      <div className="col-12">
                        <p className="primaryColor text-secondary">
                          {appointments?.address?.address}
                        </p>
                        <CustomButton
                          className="primaryColor py-2"
                          text="View on Map"
                          onClick={() => setShowMapModal(true)}
                        />
                      </div>
                    </div>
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
                              User Cancellation Reason
                            </h4>
                            <p className="primaryColor text-secondary">
                              {appointments?.reason}
                            </p>
                          </div>
                        </div>
                      </>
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
                            <h4 className="secondaryLabel">Nurse Note</h4>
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

                {(appointments?.status === "scheduled" ||
                  appointments?.status === "requested") &&
                  (appointments?.appointment_status === "upcoming" ||
                    appointments?.appointment_status === "ontheway") && (
                    <div className="d-flex gap-3 mt-3">
                      <CustomButton
                        text="Mark as complete"
                        onClick={() => {
                          handleCompleteBooking();
                          setShowBookingStatus("complete");
                        }}
                        isPending={
                          appointments
                            ? !appointments?.appointment_start_time?.trim() ||
                              !appointments?.appointment_end_time?.trim()
                            : true
                        }
                        className="py-2 primaryColor"
                      />
                      <CustomButton
                        text="Cancel Booking"
                        onClick={() => setCancelBookingModal(true)}
                      />
                      {appointments?.appointment_status !== "ontheway" && (
                        <CustomButton
                          text="On The Way"
                          onClick={() => {
                            handleOnTheWayBooking();
                            setShowBookingStatus("ontheway");
                          }}
                          isPending={
                            appointments
                              ? !appointments?.appointment_start_time?.trim() ||
                                !appointments?.appointment_end_time?.trim()
                              : true
                          }
                          className="py-2 primaryColor"
                        />
                      )}
                    </div>
                  )}
              </div>
              <div className="flex-shrink-0">
                {appointments?.status === "cancelled" ? (
                  ""
                ) : (
                  <p className="mb-0 text-capitalize text-center">
                    {appointments?.status === "requested"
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
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Map Modal  */}
      <CustomModal
        noButton={true}
        size="lg"
        show={showMapModal}
        close={() => setShowMapModal(false)}
      >
        <div className="row mb-3">
          <div className="col-12">
            <MapComponent
              lat={appointments?.address?.lat}
              lng={appointments?.address?.lng}
            />
          </div>
        </div>
      </CustomModal>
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
          <Formik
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
          </Formik>
        </div>
      </CustomModal>
    </>
  );
};

export default withModal(NurseAppointmentDetails);
