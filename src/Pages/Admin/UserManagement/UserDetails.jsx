import { faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import {
  appointmentHeaders,
  userAppointmentHomeServicesHeaders,
  userAppointmentLabServicesHeaders,
} from "../../../Config/TableHeaders";
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import {
  getAppointmentListing,
  updateStatus,
  viewUser,
} from "../../../Services/Admin/User";
import {
  dateFormat,
  formatSessionType,
  getStatusBadgeClass,
  showErrorToast,
  usePageTitle,
} from "../../../Utils/helper";
import { useMemo, useState } from "react";
import { useFetchTableData } from "../../../Hooks/useTable";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import {
  adminDoctorAppointmentStatus,
  adminServiceAppointmentStatus,
  bookingStatus,
  sessionType,
} from "../../../Config/TableStatus";

// Constants
const SERVICE_TYPE_MAPPING = {
  lab: "Single service",
  lab_bundle: "Lab bundle service",
  lab_custom: "Customized service",
};

const UserDetails = ({ showModal, filters, setFilters, pagination }) => {
  const { id } = useParams();
  usePageTitle("User Details");
  const queryClient = useQueryClient();
  const location = useLocation();
  const navigate = useNavigate();

  // State management for different service types
  const [serviceFilters, setServiceFilters] = useState({
    doctor: { ...filters },
    homecare: { ...filters },
    lab: { ...filters },
  });

  const [servicePagination, setServicePagination] = useState({
    doctor: pagination,
    homecare: pagination,
    lab: pagination,
  });

  // Fetch user details
  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
    error: errorUser,
  } = useQuery({
    queryKey: ["userDetails", id],
    queryFn: () => viewUser(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  // Status change mutation
  const mutation = useMutation({
    mutationFn: updateStatus,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["userDetails", id]);
      showModal(
        `User ${response?.status_detail === "Active" ? "activated" : "inactivated"
        } successfully`,
        null,
        true
      );
    },
  });

  // Memoized functions and data
  const confirmStatusChange = () => {
    showModal(
      `Are you sure you want to ${user?.status_detail === "Active" ? "Inactivate" : "Activate"
      } this User?`,
      () => mutation.mutateAsync(id) // ✅ async for proper loading tracking
    );
  };

  const userDetailFields = useMemo(
    () => [
      { label: "First Name", value: user?.first_name },
      { label: "Last Name", value: user?.last_name },
      { label: "Email", value: user?.email },
      { label: "Phone Number", value: user?.phone_number },
    ],
    [user]
  );

  // Generic table data fetching
  const fetchServiceTableData = (type) => {
    const { data, isLoading, isError, error, refetch } = useFetchTableData(
      `${type}Listing`,
      {
        ...serviceFilters[type],
        user_id: id,
        service_type: type,
      },
      (pagination) =>
        setServicePagination((prev) => ({ ...prev, [type]: pagination })),
      getAppointmentListing
    );

    return { data, isLoading, isError, error, refetch };
  };

  // Fetch data for different services
  const doctorAppointments = fetchServiceTableData("doctor");
  const homecareAppointments = fetchServiceTableData("homecare");
  const labAppointments = fetchServiceTableData("lab");

  // Error handling
  const serviceErrors = [
    { error: doctorAppointments.error, show: doctorAppointments.isError },
    { error: homecareAppointments.error, show: homecareAppointments.isError },
    { error: labAppointments.error, show: labAppointments.isError },
    { error: errorUser, show: isUserError },
  ];

  serviceErrors.forEach(({ error, show }) => {
    if (show) showErrorToast(error);
  });

  // Render row functions
  const renderAppointmentRows = (appointments, type) => {
    const renderRowMap = {
      doctor: (item, index) => (
        <tr key={item?.id}>
          <td>{index + 1}</td>
          <td>#{item?.booking_id}</td>
          <td>{item?.bookable_name}</td>
          <td>{dateFormat(item?.created_at)}</td>
          <td>{dateFormat(item?.appointment_date)}</td>
          <td>{formatSessionType(item?.session_type)}</td>
          <td>{item?.amount}</td>
          <td>
            <span
              className={
                item?.status
                  ? getStatusBadgeClass(item?.status, item?.appointment_status)
                  : ""
              }
            >
              {item?.status === "requested" ? "Rescheduled" : item.status}{" "}
              {item?.status !== "cancelled" && `- ${item?.appointment_status}`}
            </span>
          </td>
          <td>
            <Link
              className="primaryColor"
              to={`/admin/appointment-logs/${item?.id}`}
              state={{
                fromUserManagement: true,
                backTo: `/admin/user-management/${id}`,
              }} // 👉 passing custom state
            >
              <FontAwesomeIcon icon={faEye} />
            </Link>
          </td>
        </tr>
      ),
      homecare: (item, index) => (
        <tr key={item?.id}>
          <td>{index + 1}</td>
          <td>#{item?.booking_id}</td>
          <td>{item?.bookable_name}</td>
          <td>{dateFormat(item?.created_at)}</td>
          <td>{dateFormat(item?.appointment_date)}</td>
          <td>
            {item?.service_provider?.first_name}{" "}
            {item?.service_provider?.last_name}
          </td>
          <td>{item?.amount}</td>
          <td>
            <span
              className={getStatusBadgeClass(
                item?.status,
                item?.appointment_status
              )}
            >
              {item?.status === "requested" ? "Rescheduled" : item.status}{" "}
              {item?.status !== "cancelled" && `- ${item?.appointment_status}`}
            </span>
          </td>
          <td>
            <Link
              className="primaryColor"
              to={`/admin/appointment-logs/service/${item?.id}`}
              state={{
                fromUserManagement: true,
                backTo: `/admin/user-management/${id}`,
              }} // 👉 passing custom state
            >
              <FontAwesomeIcon icon={faEye} />
            </Link>
          </td>
        </tr>
      ),
      lab: (item, index) => (
        <tr key={item?.id}>
          <td>{index + 1}</td>
          <td>#{item?.booking_id}</td>
          <td>
            {item?.service_provider?.first_name}{" "}
            {item?.service_provider?.last_name}
          </td>
          <td>{dateFormat(item?.created_at)}</td>
          <td>{dateFormat(item?.appointment_date)}</td>
          <td>
            {SERVICE_TYPE_MAPPING[item?.service_type] || "Unknown Service"}
          </td>
          <td>{item?.amount}</td>
          <td>
            <span
              className={getStatusBadgeClass(
                item?.status,
                item?.appointment_status
              )}
            >
              {item?.status === "requested" ? "Rescheduled" : item.status}{" "}
              {item?.status !== "cancelled" && `- ${item?.appointment_status}`}
            </span>
          </td>
          <td>
            <Link
              className="primaryColor"
              to={`/admin/appointment-logs/service/${item?.id}`}
              state={{
                fromUserManagement: true,
                backTo: `/admin/user-management/${id}`,
              }} // 👉 passing custom state
            >
              <FontAwesomeIcon icon={faEye} />
            </Link>
          </td>
        </tr>
      ),
    };

    return appointments?.data?.map(renderRowMap[type]) || null;
  };

  const goBack = () => {
    handleBack();
  };

  const handleBack = () => {
    if (location.state?.backTo) {
      navigate(location.state.backTo);
    } else {
      navigate("/admin/user-management");
    }
  };

  return (
    <>
      {/* User Details Card */}
      <div className="dashCard mb-4">
        {isUserLoading ? (
          <>
            <Skeleton height={30} width={200} className="mb-2" />
            <Skeleton height={25} width={300} className="mb-2" />
            <Skeleton height={20} width={400} />
          </>
        ) : (
          <>
            <div className="d-flex gap-3 flex-wrap-reverse justify-content-between mb-3">
              <div className="flex-grow-1">
                <h2 className="mainTitle mb-0">
                  <BackButton onClick={goBack} />
                  User Details
                </h2>
              </div>
              <div className="flex-shrink-0 user-details-card text-end">
                <div className="d-flex align-items-center justify-content-end gap-2">
                  <label className="semi-bold">Status</label>
                  <span
                    className={`semi-bold ${user?.status === 0 ? "redColor" : "greenColor"
                      }`}
                  >
                    {user?.status_detail}
                  </span>
                </div>
                <CustomButton
                  onClick={confirmStatusChange}
                  text={
                    user?.status_detail === "Active"
                      ? "Mark As In Active"
                      : "Mark As Active"
                  }
                  className="mt-3"
                />
              </div>
            </div>
            <div className="mt-4">
              <div className="profileImage mb-4">
                <img src={user?.file?.file_url} alt="User" />
              </div>
              {userDetailFields.map(({ label, value }) => (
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

            <div className="mt-4">
              {/* <h2 className="mainTitle mb-3">Insurance Card</h2>
              <div className="row mb-3">
                <div className="col-12">
                  <h4 className="secondaryLabel">Insurance company name:</h4>
                </div>
                <div className="col-12">
                  <p className="secondaryText text-secondary">
                    {user?.insurance?.name || 'Not Available'}
                  </p>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-12">
                  <h4 className="secondaryLabel"> Card Holder Name:</h4>
                </div>
                <div className="col-12">
                  <p className="secondaryText text-secondary">XYZ</p>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-12">
                  <h4 className="secondaryLabel">Card Number:</h4>
                </div>
                <div className="col-12">
                  <p className="secondaryText text-secondary">
                    {user?.insurance?.card_number}
                  </p>
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-12">
                  <img src={user?.insurance?.file?.file_url} alt="User" />
                </div>
              </div> */}
              {user?.passport && (
                <div className="row mb-3">
                  <h4 className="secondaryLabel">Passport:</h4>
                  <div className="col-12">
                    <img src={user?.passport?.file_url} alt="Passport" />
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Service Appointment Tables */}
      {[
        {
          title: "Doctor Service Appointment Logs",
          type: "doctor",
          headers: appointmentHeaders,
          ...doctorAppointments,
        },
        {
          title: "Physiotherapist Appointment Logs",
          type: "homecare",
          headers: userAppointmentHomeServicesHeaders,
          ...homecareAppointments,
        },
        {
          title: "Nursing Care Appointment Logs",
          type: "homecare",
          headers: userAppointmentHomeServicesHeaders,
          ...homecareAppointments,
        },
        {
          title: "IV Drip Service Appointment Logs",
          type: "homecare",
          headers: userAppointmentHomeServicesHeaders,
          ...homecareAppointments,
        },
        {
          title: "Lab Services Appointment Logs",
          type: "lab",
          headers: userAppointmentLabServicesHeaders,
          ...labAppointments,
        },
      ].map(({ title, type, headers, data, isLoading, isError }) => (
        <div key={type} className="dashCard mt-4">
          <div className="mt-4">
            <h2 className="mainTitle text-uppercase">{title}</h2>
            <CustomTable
              filters={serviceFilters[type]}
              setFilters={(newFilters) =>
                setServiceFilters((prev) => ({ ...prev, [type]: newFilters }))
              }
              loading={isLoading}
              headers={headers}
              pagination={servicePagination[type]}
              dateFilters={[
                {
                  title: "Appointment Date",
                  from: "appointment_from",
                  to: "appointment_to",
                },
                {
                  title: "Booking Date",
                  from: "from",
                  to: "to",
                },
              ]}
              selectOptions={[
                ...(type === "doctor"
                  ? [
                    {
                      title: "appointment_status",
                      heading: "Status",
                      options: adminDoctorAppointmentStatus,
                    },
                  ]
                  : []),
                ...(type === "doctor"
                  ? [
                    {
                      title: "session_type",
                      heading: "Session Type",
                      options: sessionType,
                    },
                  ]
                  : []),
                ...(type === "homecare" || type === "lab"
                  ? [
                    {
                      title: "appointment_status",
                      heading: "Status",
                      options: adminServiceAppointmentStatus,
                    },
                  ]
                  : []),
                ...(type === "lab"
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
              <tbody>{data ? renderAppointmentRows(data, type) : ""}</tbody>
            </CustomTable>
          </div>
        </div>
      ))}
    </>
  );
};

export default withModal(withFilters(UserDetails));
