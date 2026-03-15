import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState, useCallback, useMemo } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import CustomModal from "../../../Components/CustomModal";
import MapComponent from "../../../Components/MapComponent";
import withModal from "../../../HOC/withModal";
import { viewAppointment } from "../../../Services/Admin/Appointment";
import {
  assignPhysicianApi,
  getNurses,
} from "../../../Services/Admin/Physician";
import {
  dateFormat,
  getFullName,
  showErrorToast,
  timeFormat,
} from "../../../Utils/helper";
import ReviewList from "../../../Components/ReviewList";
import { images } from "../../../Assets";
import PropTypes from "prop-types";

const AppointmentLabDetailsComponent = ({ showModal }) => {
  const { id } = useParams();
  const [showMapModal, setShowMapModal] = useState(false);
  const [assignNurseModal, setAssignNurseModal] = useState(false);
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

  const {
    data: nurses,
    isError: isNursesError,
    error: nursesError,
  } = useQuery({
    queryKey: ["nurses"], // More specific query key
    queryFn: () => getNurses(), // Note the () to actually call the function
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isNursesError) {
    showErrorToast(nursesError);
  }

  const mutation = useMutation({
    mutationFn: (data) => assignPhysicianApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries(["appointmentDetails", id]);
      setAssignNurseModal(false);
      showModal(
        `Nurse assigned successfully`, // Heading
        null,
        true,
        "/admin/appointment-logs"
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  const location = useLocation();
  const navigate = useNavigate();
  const fromTab = useMemo(
    () => location.state?.fromTab || "lab",
    [location.state?.fromTab]
  ); // default to 'lab' tab if not present

  const imageStyle = useMemo(
    () => ({
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      objectFit: "cover",
    }),
    []
  );

  const handleBack = useCallback(() => {
    if (location.state?.backTo) {
      navigate(location.state.backTo);
    } else {
      navigate("/admin/appointment-logs", { state: { activeTab: fromTab } });
    }
  }, [location.state?.backTo, navigate, fromTab]);

  const goBack = useCallback(() => {
    handleBack();
  }, [handleBack]);

  const assignNurse = useCallback(
    (nurseId) => {
      const data = {
        physician_id: nurseId,
        appointment_id: id,
      };
      mutation.mutate(data);
    },
    [id, mutation]
  );

  const appointmentDetails = useMemo(
    () => [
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
          timeFormat(appointments?.appointment_start_time),
      },
      { label: "Amount", value: "AED" + appointments?.amount },
      {
        label: "Nurse Name",
        value: (
          <span className="d-flex align-items-center gap-2">
            <img
              src={
                appointments?.service_provider?.file?.file_url || images.avatar
              }
              alt="Nurse"
              style={imageStyle}
            />
            {appointments?.service_provider ? (
              <Link
                to={`/admin/healthcare-professional-management/details/${appointments.service_provider.id}`}
                state={{
                  ...location.state,
                  fromAppointmentManagement: true,
                  backTo: `/admin/appointment-logs/${id}`,
                }}
                className="text-decoration-none text-dark fw-medium"
              >
                {getFullName(appointments.service_provider)}
              </Link>
            ) : (
              <span className="text-dark fw-medium">N/A</span>
            )}
          </span>
        ),
      },
    ],
    [appointments, location.state, id, imageStyle]
  );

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
                {/* {appointments?.payment_type === "insurance" ? (
                  <h4>Paid by Insurance</h4>
                ) : (
                  <h4>Paid by Cash</h4>
                )} */}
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
                  {(appointments?.service_type?.toLowerCase() ===
                    "lab_custom" ||
                    appointments?.service_type?.toLowerCase() ===
                      "iv_drip_custom" ||
                    appointments?.service_type?.toLowerCase() ===
                      "custom_bundle") &&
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
                  {appointmentDetails.map(({ label, value }) => (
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
                    <h4 className="secondaryLabel mb-3">Patient:</h4>
                    {appointments?.family_member ? (
                      <>
                        <div className="row mb-2">
                          <p className="secondaryText text-secondary">
                            {appointments?.family_member?.name}
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="row mb-0">
                          <p className="secondaryText text-secondary">
                            {getFullName(appointments?.user)}
                          </p>
                        </div>
                      </>
                    )}

                    <div className="row mb-3">
                      <div className="col-12 mb-3">
                        <h4 className="secondaryLabel">Address</h4>
                        <p className="secondaryText text-secondary">
                          {appointments?.address?.address}
                        </p>
                      </div>
                      <div className="col-12 mb-3">
                        <h4 className="secondaryLabel">Building name</h4>
                        <p className="secondaryText text-secondary">
                          {appointments?.address?.building_name}
                        </p>
                      </div>
                      <div className="col-12 mb-3">
                        <h4 className="secondaryLabel">Villa/Flat#</h4>
                        <p className="secondaryText text-secondary">
                          {appointments?.address?.flat_no}
                        </p>
                      </div>

                      <div className="col-8 mb-3">
                        {appointments?.address && (
                          <MapComponent
                            lat={appointments?.address?.lat}
                            lng={appointments?.address?.lng}
                          />
                        )}
                      </div>
                    </div>

                    {appointments?.appointment_status == "completed" &&
                      appointments?.reviews && (
                        <ReviewList reviews={appointments.reviews} />
                      )}

                    {appointments?.notes && (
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

                    {appointments?.provider_reason && (
                      <div className="row mb-3">
                        <div className="col-12">
                          <h4 className="secondaryLabel">
                            Nurse Cancellation Reason
                          </h4>
                        </div>
                        <div className="col-12">
                          <p className="secondaryText text-secondary">
                            {appointments?.provider_reason}
                          </p>
                        </div>
                      </div>
                    )}

                    {appointments?.reason && (
                      <div className="row mb-3">
                        <div className="col-12">
                          <h4 className="secondaryLabel">
                            User Cancellation Reason
                          </h4>
                        </div>
                        <div className="col-12">
                          <p className="secondaryText text-secondary">
                            {appointments?.reason}
                          </p>
                        </div>
                      </div>
                    )}

                    {appointments?.status == "pending" && (
                      <div className="row mb-3">
                        <div className="col-12">
                          <CustomButton
                            text="Assign Nurse"
                            onClick={() => setAssignNurseModal(true)}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="d-flex gap-2 align-items-center">
                  <label htmlFor="" className="secondaryLabel text-capitalize">
                    Status
                  </label>
                  <p className="mb-0 text-capitalize">
                    {appointments?.payment_type === "insurance" &&
                    appointments?.status === "pending"
                      ? "Insurance Pending"
                      : appointments?.status === "cancelled"
                      ? "Cancelled"
                      : appointments?.appointment_status}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <CustomModal
        noButton={true}
        size="lg"
        show={showMapModal}
        close={() => setShowMapModal(false)}
      >
        <div className="row mb-3">
          <div className="col-12">
            {appointments?.address && (
              <MapComponent
                lat={appointments?.address?.lat}
                lng={appointments?.address?.lng}
              />
            )}
          </div>
        </div>
      </CustomModal>
      <CustomModal
        noButton={true}
        show={assignNurseModal}
        close={() => setAssignNurseModal(false)}
      >
        <div className="row mb-3">
          <div className="col-12">
            <h4 className="secondaryLabel">Assign Nurse</h4>
          </div>
          <div className="col-12">
            <p className="secondaryText text-secondary">
              Please select a nurse from the list below
            </p>
          </div>
          <div className="col-12">
            {nurses?.map((nurse) => (
              <div
                className="d-flex text-start my-3 gap-3 align-items-center"
                key={nurse.id}
              >
                <div className="flex-shrink-0">
                  <img
                    src={nurse?.file?.file_url}
                    alt=""
                    className="modalAssignImage"
                  />
                </div>
                <div className="d-flex flex-grow-1 flex-column gap-2">
                  <div>
                    <h6 className="mb-0">{nurse.name}</h6>
                  </div>
                  <div>
                    <CustomButton
                      text="Assign"
                      className="py-2"
                      onClick={() => assignNurse(nurse.id)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CustomModal>
    </>
  );
};

AppointmentLabDetailsComponent.propTypes = {
  showModal: PropTypes.func.isRequired,
};

const AppointmentLabDetails = React.memo(AppointmentLabDetailsComponent);
AppointmentLabDetails.displayName = "AppointmentLabDetails";

const WrappedAppointmentLabDetails = withModal(AppointmentLabDetails);
WrappedAppointmentLabDetails.displayName = "WrappedAppointmentLabDetails";

export default WrappedAppointmentLabDetails;
