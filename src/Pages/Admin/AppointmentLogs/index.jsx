import { faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CustomTable from "../../../Components/CustomTable";
import {
  appointmentHeaders,
  appointmentHomeServicesHeaders,
  mainAppointmentHeaders,
  appointmentLabServicesHeaders,
} from "../../../Config/TableHeaders";
import {
  adminHomecareAppointmentStatus,
  appointmentStatus,
  bookingStatus,
  sessionType,
} from "../../../Config/TableStatus";
import withFilters from "../../../HOC/withFilters ";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getAppointmentListing } from "../../../Services/Admin/Appointment";
import {
  dateFormat,
  formatSessionType,
  getFullName,
  getStatusBadgeClass,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";

const AppointmentLogs = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const [activeTab, setActiveTab] = useState("doctor");
  const [activeStatus, setActiveStatus] = useState("scheduled");
  const [activeChildStatus, setChildActiveStatus] = useState("homecare");
  const [tableHeaders, setTableHeaders] = useState(appointmentHeaders);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const { activeTab: tabFromLocation, activeStatus: statusFromLocation } =
      location.state || {};
    if (tabFromLocation) setActiveTab(tabFromLocation);
    if (statusFromLocation) setActiveStatus(statusFromLocation);
  }, [location.state]);

  const serviceTabs = [
    { key: "doctor", label: "Consultations", headers: mainAppointmentHeaders },
    {
      key: "homecare",
      label: "Wellxa At Home",
      headers: appointmentHomeServicesHeaders,
    },
  ];

  const statusTabs = [
    {
      key: "scheduled",
      label: "Scheduled",
      match: ["scheduled", "upcoming", "completed"],
    },
    { key: "cancelled", label: "Cancelled", match: ["cancelled"] },
    { key: "pending", label: "Pending", match: ["pending"] },
    { key: "missed", label: "Missed", match: ["missed"] },
  ];

  const serviceChildTabs = [
    { key: "homecare", label: "Physiotherapy", match: ["homecare"] },
    { key: "iv_drip", label: "IV Drip Services", match: ["iv_drip"] },
    { key: "lab", label: "Labs Sevices", match: ["lab"] },
    { key: "nursing_care", label: "Nursing Care", match: ["nursing_care"] },
  ];

  useEffect(() => {
    let headers = appointmentHeaders;

    if (activeTab === "doctor") {
      headers = mainAppointmentHeaders;
    } else if (["homecare", "nursing_care"].includes(activeChildStatus)) {
      headers = appointmentHomeServicesHeaders;
    } else if (
      ["iv_drip", "lab", "custom_bundle"].includes(activeChildStatus)
    ) {
      headers = appointmentLabServicesHeaders;
    }

    setTableHeaders(headers);

    // Reset status if not doctor
    if (activeTab !== "doctor") setActiveStatus("");
  }, [activeTab, activeChildStatus]);

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "appointmentListing",
    {
      ...filters,
      status: activeStatus,
      service_type: activeTab === "doctor" ? "doctor" : "wella",
      child_service_type: activeTab === "doctor" ? "" : activeChildStatus,
    },
    updatePagination,
    getAppointmentListing
  );

  const appointments = fetchedData?.data ?? [];
  if (isError) showErrorToast(error);

  const getAppointmentLogPath = (type, id) => {
    const base = "/admin/appointment-logs";
    if (type === "doctor") return `${base}/${id}`;
    if (["homecare", "nursing_care"].includes(type))
      return `${base}/service/${id}`;
    return `${base}/lab/${id}`;
  };

  const handleAppointmentClick = (type, id) =>
    navigate(getAppointmentLogPath(type, id), {
      state: { fromTab: activeTab, fromStatus: activeStatus },
    });

  const serviceTypeLabels = {
    lab: "Single",
    lab_bundle: "Bundle",
    lab_custom: "Customized",
    iv_drip_custom: "IV Drip Customized",
    custom_bundle: "Customized Bundle",
  };

  const renderTabs = (tabs, activeKey, setActive, isChild = false) => (
    <ul className="nav nav-pills site-tabs mb-4">
      {tabs.map(({ key, label, match }) => {
        const count = appointments.filter((item) =>
          isChild
            ? match.includes(item?.child_service_type)
            : match.some((m) => item.status?.toLowerCase().includes(m))
        ).length;

        return (
          <li key={key} className="nav-item me-2">
            <button
              className={`nav-link ${activeKey === key ? "active" : ""}`}
              onClick={() => {
                if (isChild) {
                  // Set both activeTab and activeChildStatus to the clicked child key
                  setActiveTab(key);
                  setChildActiveStatus(key);
                } else {
                  setActive(key);
                }
              }}
            >
              {label}
              {count > 0 && (
                <span className="ms-2 badge bg-light text-dark">{count}</span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <h2 className="mainTitle mb-4">Appointment Management</h2>

            {/* Main Service Tabs */}
            <div className="text-center mb-4">
              <ul className="nav site-tabs nav-tabs">
                {serviceTabs.map(({ key, label }) => (
                  <li key={key} className="nav-item">
                    <button
                      className={`nav-link ${
                        activeTab === key ? "active" : ""
                      }`}
                      onClick={() => setActiveTab(key)}
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Status or Child Tabs */}
            <div className="text-center">
              {activeTab === "doctor"
                ? renderTabs(statusTabs, activeStatus, setActiveStatus)
                : renderTabs(
                    serviceChildTabs,
                    activeChildStatus,
                    setChildActiveStatus,
                    true
                  )}
            </div>

            {/* Table */}
            <CustomTable
              filters={filters}
              setFilters={setFilters}
              loading={isLoading}
              headers={tableHeaders}
              pagination={pagination}
              dateFilters={[
                { title: "Booking Date", from: "from", to: "to" },
                {
                  title: "Appointment Date",
                  from: "appointment_from",
                  to: "appointment_to",
                },
              ]}
              selectOptions={[
                ...(activeTab === "homecare" || activeTab === "lab"
                  ? [
                      {
                        title: "homecare_status",
                        heading: "Status",
                        options: adminHomecareAppointmentStatus,
                      },
                    ]
                  : []),
                ...(activeStatus !== "cancelled" &&
                activeTab !== "homecare" &&
                activeTab !== "lab"
                  ? [
                      {
                        title: "appointment_status",
                        heading: "Status",
                        options: appointmentStatus,
                      },
                    ]
                  : []),
                ...(activeTab === "doctor"
                  ? [
                      {
                        title: "session_type",
                        heading: "Session Type",
                        options: sessionType,
                      },
                    ]
                  : []),
                ...(activeTab === "lab"
                  ? [
                      {
                        title: "booking_type",
                        heading: "Booking Type",
                        options: bookingStatus,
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
                      {["doctor", "homecare", "nursing_care"].includes(
                        activeTab
                      )
                        ? appointment?.bookable_name
                        : getFullName(appointment?.service_provider)}
                    </td>
                    <td>
                      {appointment?.family_member?.name
                        ? appointment.family_member.name
                        : getFullName(appointment?.user)}
                    </td>
                    <td>{dateFormat(appointment?.created_at)}</td>
                    <td>{dateFormat(appointment?.appointment_date)}</td>

                    <td className="text-capitalize">
                      {activeTab === "doctor"
                        ? formatSessionType(appointment?.session_type)
                        : activeTab === "homecare"
                        ? getFullName(appointment?.service_provider)
                        : activeTab === "nursing_care"
                        ? getFullName(appointment?.service_provider)
                        : serviceTypeLabels[appointment?.service_type] ||
                          "Single"}
                    </td>

                    <td>AED{appointment?.amount}</td>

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
                        onClick={() =>
                          handleAppointmentClick(activeTab, appointment?.id)
                        }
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
