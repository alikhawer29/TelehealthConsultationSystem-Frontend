import { faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CustomTable from "../../../Components/CustomTable";
import { physicianAppointmentHeaders } from "../../../Config/TableHeaders";
import { nurseAndPhysicianAppointmentStatus } from "../../../Config/TableStatus";
import withFilters from "../../../HOC/withFilters ";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getAppointmentListing } from "../../../Services/User/Physician/Appointment";
import {
  dateFormat,
  getFullName,
  getStatusBadgeClass,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";

const statusTabs = [
  {
    key: "scheduled",
    label: "Scheduled",
    match: ["scheduled", "upcoming", "completed"],
  },
  { key: "cancelled", label: "Cancelled", match: ["cancelled"] },
];

const AppointmentLogs = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const [activeStatus, setActiveStatus] = useState("scheduled");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const statusFromLocation = location.state?.activeStatus;
    if (statusFromLocation) setActiveStatus(statusFromLocation);
  }, [location.state]);

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "appointmentListing",
    { ...filters, status: activeStatus, service_type: "homecare" },
    updatePagination,
    getAppointmentListing
  );

  const appointments = fetchedData?.data ?? [];

  // Show toast on error
  useEffect(() => {
    if (isError) showErrorToast(error);
  }, [isError, error]);

  const handleAppointmentClick = (id) => {
    navigate(`/appointment-logs/${id}`, { state: { fromTab: activeStatus } });
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <h2 className="mainTitle mb-4">Appointment Management</h2>

            {/* Status Tabs */}
            <div className="text-center">
              <ul className="nav nav-pills site-tabs mb-4">
                {statusTabs.map(({ key, label, match }) => {
                  return (
                    <li key={key} className="nav-item me-2">
                      <button
                        className={`nav-link ${
                          activeStatus === key ? "active" : ""
                        }`}
                        onClick={() => setActiveStatus(key)}
                      >
                        {label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Data Table */}
            <CustomTable
              filters={filters}
              setFilters={setFilters}
              loading={isLoading}
              headers={physicianAppointmentHeaders}
              pagination={pagination}
              dateFilters={[
                {
                  title: "Appointment Date",
                  from: "appointment_from_date",
                  to: "appointment_to_date",
                },
                { title: "Booking Date", from: "from", to: "to" },
              ]}
              selectOptions={[
                ...(activeStatus !== "cancelled"
                  ? [
                      {
                        heading: "Appointment Status",
                        title: "appointment_status",
                        options: nurseAndPhysicianAppointmentStatus,
                      },
                    ]
                  : []),
              ]}
            >
              <tbody>
                {appointments.map((appointment, index) => (
                  <tr key={appointment?.id}>
                    <td>
                      {serialNum(
                        (filters.page - 1) * filters.per_page + index + 1
                      )}
                    </td>
                    <td>#{appointment?.booking_id}</td>
                    <td>
                      {appointment?.family_member?.name
                        ? appointment.family_member.name
                        : getFullName(appointment?.user)}
                    </td>
                    <td className="text-capitalize">
                      {appointment?.bookable_name}
                    </td>
                    <td>{dateFormat(appointment?.created_at)}</td>
                    <td>{dateFormat(appointment?.appointment_date)}</td>
                    <td>AED {appointment?.amount}</td>
                    <td>
                      <span
                        className={getStatusBadgeClass(
                          appointment?.status,
                          appointment?.appointment_status
                        )}
                      >
                        {appointment?.payment_type === "insurance" &&
                        appointment?.status === "pending" ? (
                          "Insurance Pending"
                        ) : (
                          <>
                            {appointment?.status === "cancelled" ||
                            appointment?.status === "missed"
                              ? appointment?.status
                              : `${
                                  appointment?.status === "requested"
                                    ? "Rescheduled"
                                    : appointment?.status
                                } - ${appointment?.appointment_status}`}
                          </>
                        )}
                      </span>
                    </td>
                    <td>
                      <button
                        className="primaryColor notButton"
                        onClick={() => handleAppointmentClick(appointment?.id)}
                      >
                        <FontAwesomeIcon icon={faEye} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </CustomTable>
          </div>
        </div>
      </div>
    </div>
  );
};

export default withFilters(AppointmentLogs);
