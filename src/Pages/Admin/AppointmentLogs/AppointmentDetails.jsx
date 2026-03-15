import { useQuery } from "@tanstack/react-query";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useLocation, useNavigate, useParams, Link } from "react-router-dom";
import React, { useCallback, useMemo } from "react";
import BackButton from "../../../Components/BackButton";
import ReviewList from "../../../Components/ReviewList";
import { viewAppointment } from "../../../Services/Admin/Appointment";
import {
  dateFormat,
  getFullName,
  showErrorToast,
  timeFormat,
} from "../../../Utils/helper";
import { images } from "../../../Assets";

const AppointmentDetailsComponent = () => {
  const imageStyle = useMemo(
    () => ({
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      objectFit: "cover",
    }),
    []
  );
  const { id } = useParams();

  const {
    data: appointments,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["appointmentDetails", id],
    queryFn: () => viewAppointment(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isError) {
    showErrorToast(error);
  }

  const location = useLocation();
  const navigate = useNavigate();
  const fromTab = useMemo(
    () => location.state?.fromTab || "doctor",
    [location.state?.fromTab]
  ); // default to 'doctor' tab if not present
  const fromStatus = useMemo(
    () => location.state?.fromStatus || "scheduled",
    [location.state?.fromStatus]
  ); // default to 'scheduled' status if not present
  const handleBack = useCallback(() => {
    if (location.state?.backTo) {
      navigate(location.state.backTo);
    } else {
      navigate("/admin/appointment-logs", {
        state: {
          activeTab: fromTab,
          activeStatus: fromStatus,
        },
      });
    }
  }, [location.state?.backTo, navigate, fromTab, fromStatus]);

  const goBack = useCallback(() => {
    handleBack();
  }, [handleBack]);

  const appointmentDetails = useMemo(
    () => [
      {
        label: "Booking ID",
        value: "#" + appointments?.booking_id,
      },
      {
        label: "Doctor Name",
        value: (
          <span className="d-flex align-items-center gap-2">
            <img
              src={appointments?.bookable?.file?.file_url || images.avatar}
              alt="Doctor"
              style={imageStyle}
            />
            <Link
              to={`/admin/healthcare-professional-management/details/${appointments?.bookable_id}`}
              state={{
                ...location.state,
                fromAppointmentManagement: true,
                backTo: `/admin/appointment-logs/${id}`,
              }}
              className="text-decoration-none text-dark fw-medium"
            >
              {appointments?.bookable_name}
            </Link>
          </span>
        ),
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
        label: "Session Type",
        value: appointments?.session_type,
      },
      { label: "Amount", value: "AED" + appointments?.amount },
    ],
    [appointments, location.state, id, imageStyle]
  );

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton onClick={goBack} />
        Appointment Details
      </h2>
      <div className="statsCard mt-4">
        {isLoading ? (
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
                  <h4 className="secondaryLabel mb-2">Patient:</h4>

                  {appointments?.family_member ? (
                    <>
                      <div className="row mb-3">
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

                  {appointments?.appointment_status == "completed" &&
                    appointments?.reviews && (
                      <ReviewList reviews={appointments.reviews} />
                    )}

                  {appointments?.notes && (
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

                  {appointments?.provider_reason && (
                    <div className="row mb-3">
                      <div className="col-12">
                        <h4 className="secondaryLabel">
                          Doctor Cancellation Reason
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
                </div>
              </div>
            </div>
            <div className="flex-shrink-0">
              {/* Top line: Main status display (Rescheduled / Cancelled / Normal) */}
              {appointments?.payment_type === "insurance" &&
              appointments?.status === "pending" ? (
                <p className="mb-0 text-capitalize text-center">
                  Insurance Pending
                </p>
              ) : appointments?.status === "cancelled" ? (
                <p className="mb-0 text-capitalize text-center">Cancelled</p>
              ) : (
                <p className="mb-0 text-capitalize text-center">
                  {appointments?.status === "requested"
                    ? "Rescheduled"
                    : appointments?.status}
                </p>
              )}

              {/* Label + appointment status (if not insurance-pending or cancelled) */}
              {(appointments?.payment_type !== "insurance" ||
                appointments?.status !== "pending") &&
                appointments?.status !== "cancelled" && (
                  <div className="d-flex gap-2 align-items-center">
                    <label
                      htmlFor=""
                      className="secondaryLabel text-capitalize"
                    >
                      Status
                    </label>
                    <p className="mb-0 text-capitalize">
                      {appointments?.appointment_status}
                    </p>
                  </div>
                )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AppointmentDetails = React.memo(AppointmentDetailsComponent);
AppointmentDetails.displayName = "AppointmentDetails";

export default AppointmentDetails;
