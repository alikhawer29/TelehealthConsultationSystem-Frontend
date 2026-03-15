import { faEye, faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "./style.css";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { images } from "../../../Assets";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import {
  healthcareAppointmentDoctorHeaders,
  healthcareAppointmentHomecareHeaders,
  healthcareAppointmentLabHeaders,
} from "../../../Config/TableHeaders";
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import {
  updateStatus,
  viewAppointmentLogs,
  viewHealthcare,
} from "../../../Services/Admin/Healthcare";
import FileHelper, {
  dateFormat,
  formatSessionType,
  getFullName,
  getStatusBadgeClass,
  serialNum,
  showErrorToast,
  usePageTitle,
} from "../../../Utils/helper";
import ReviewList from "../../../Components/ReviewList";
import {
  adminDoctorAppointmentStatus,
  adminServiceAppointmentStatus,
  bookingStatus,
  sessionType,
} from "../../../Config/TableStatus";

const HealthcareProfessionalDetails = ({
  showModal,
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const { id } = useParams();
  const [tableHeaders, setTableHeaders] = useState([]);
  const [types, setTypes] = useState("doctor");
  const location = useLocation();
  const navigate = useNavigate();

  usePageTitle("User Details");
  let queryClient = useQueryClient();

  // User Details
  const {
    data: user,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["healthcareDetails", id],
    queryFn: () => viewHealthcare(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  // Appointment Logs
  const {
    data: fetchedData,
    isLoadingappointment,
    isErrorappointment,
    errorappointment,
  } = useFetchTableData(
    "appointment",
    { ...filters, id: id, service_type: types },
    updatePagination,
    viewAppointmentLogs
  );

  const appointments = fetchedData?.data ?? [];

  // Status change mutation
  const mutation = useMutation({
    mutationFn: updateStatus,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["userDetails", id]);
      showModal(
        `Healthcare Professional ${
          response?.status_detail === "Active" ? "activated" : "inactivated"
        } successfully`,
        null,
        true
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  // Memoized functions and data
  const confirmStatusChange = () => {
    showModal(
      `Are you sure you want to ${
        user?.status_detail === "Active" ? "Inactivate" : "Activate"
      } this Healthcare Professional?`,
      () => mutation.mutateAsync(id)
    );
  };

  if (isError) {
    showErrorToast(error);
  }

  if (isErrorappointment) {
    showErrorToast(errorappointment);
  }

  useEffect(() => {
    if (user?.professional) {
      setTypes(
        user.professional === "Consultant"
          ? "doctor"
          : user.professional === "Physician"
          ? "homecare"
          : "lab"
      );

      setTableHeaders(
        user.professional === "Consultant"
          ? healthcareAppointmentDoctorHeaders
          : user.professional === "Physician"
          ? healthcareAppointmentHomecareHeaders
          : healthcareAppointmentLabHeaders
      );
    }
  }, [id, user]); // Added `user` to dependency array

  const serviceTypeMapping = {
    lab: "Single service",
    lab_bundle: "Lab bundle service",
    lab_custom: "Customized service",
  };

  const isConsultant = user?.professional === "Consultant";
  const isPhysician = user?.professional === "Physician";
  const isNurse = user?.professional === "Nurse";

  const getAppointmentLogPath = (professional, id) => {
    switch (professional) {
      case "Consultant":
        return `/admin/appointment-logs/${id}`;
      case "Physician":
        return `/admin/appointment-logs/service/${id}`;
      default:
        return `/admin/appointment-logs/lab/${id}`;
    }
  };

  const handleBack = () => {
    if (location.state?.backTo) {
      navigate(location.state.backTo);
    } else {
      navigate("/admin/healthcare-professional-management");
    }
  };
  const goBack = () => {
    handleBack();
  };

  return (
    <>
      <div className="dashCard mb-4">
        {isLoading ? (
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
                  {user?.professional} Details
                </h2>
              </div>
              <div className="flex-shrink-0 user-details-card text-end">
                <div className="d-flex align-items-center justify-content-end gap-2">
                  <label className="semi-bold">Status</label>
                  <span
                    className={`semi-bold ${
                      user?.status === 0 ? "redColor" : "greenColor"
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
                <img src={user?.file?.file_url ?? images.avatar} alt="User" />
              </div>
              <div className="mb-4">
                <h4 className="secondaryLabel">Rating</h4>
                {true &&
                  Array.from({ length: 5 }, (_, index) => (
                    <FontAwesomeIcon
                      key={index}
                      className={
                        user?.rating_avg && index < user.rating_avg
                          ? "text-warning"
                          : "text-secondary"
                      }
                      icon={faStar}
                    />
                  ))}
              </div>
              {[
                {
                  label: "Full Name",
                  value: getFullName(user),
                },
                { label: "Email", value: user?.email },
                { label: "Phone Number", value: user?.phone_number },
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

              {user?.about && (
                <div className="row mb-3">
                  <div className="col-12">
                    <h4 className="secondaryLabel">About</h4>
                  </div>
                  <div className="col-12">
                    <p className="secondaryText text-secondary">
                      {user?.about}
                    </p>
                  </div>
                </div>
              )}

              {user?.education?.length > 0 && (
                <div className="row mb-3">
                  <div className="col-12">
                    <h4 className="secondaryLabel">Education Details</h4>
                  </div>
                  {user?.education?.map((item, index) => (
                    <div key={index} className="col-12">
                      <p className="secondaryText text-secondary">
                        {item?.degree_title}
                      </p>
                      <p className="secondaryText text-secondary">
                        {item?.institution_name}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {user?.professional === "Consultant" &&
                user?.session_type?.length > 0 && (
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Session Types</h4>
                    </div>
                    <div className="col-12">
                      {user?.session_type?.map((item, index) => (
                        <div
                          className="d-flex align-items-center gap-3"
                          key={index}
                        >
                          <p className="secondaryText text-secondary mb-0">
                            {item?.session_type}
                          </p>
                          <p className="primaryColor text-secondary mb-0">
                            AED {item?.price}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {user?.languages?.length > 0 && (
                <div className="row mb-3">
                  <div className="col-12">
                    <h4 className="secondaryLabel">Languages</h4>
                  </div>
                  <div className="col-12">
                    {user?.languages?.map((item, index) => (
                      <p className="secondaryText text-secondary" key={index}>
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {user?.experience && (
                <div className="row mb-3">
                  <div className="col-12">
                    <h4 className="secondaryLabel">Experience</h4>
                  </div>
                  <div className="col-12">
                    <p className="secondaryText text-secondary">
                      {user?.experience}
                    </p>
                  </div>
                </div>
              )}

              {user?.license && (
                <div className="row mb-3">
                  <div className="col-12">
                    <h4 className="secondaryLabel">License Details</h4>
                  </div>
                  <div className="col-12">
                    <p className="secondaryText text-secondary">
                      {user?.license?.authroity}
                    </p>
                    <p className="secondaryText text-secondary">
                      Liscense Number: {user?.license?.number}
                    </p>
                    <p className="secondaryText text-secondary">
                      Liscense Expiry: {user?.license?.expiry}
                    </p>
                    <p className="secondaryText text-secondary">
                      Speciality Expiry: {user?.license?.specialty}
                    </p>
                  </div>
                  {user?.license?.file && (
                    <div className="col-2">
                      <FileHelper.FilePreview
                        file={user.license.file}
                        imageProps={{
                          width: 200,
                          style: { maxHeight: "200px", objectFit: "contain" },
                        }}
                        pdfProps={{ size: 80 }}
                      />
                    </div>
                  )}
                </div>
              )}
              {/* {user?.professional === "Consultant" && ( */}
              <CustomButton
                onClick={() =>
                  navigate(
                    `/admin/healthcare-professional-management/edit/${id}`
                  )
                }
                text="Edit"
                className="mt-3"
              />
              {/* )} */}
            </div>
          </>
        )}
      </div>
      <div className="dashCard">
        <div className="mt-4">
          <h2 className="mainTitle text-uppercase">
            {user?.professional === "Consultant" ? "" : "Lab Service"}
            Appointment Logs
          </h2>

          <CustomTable
            filters={filters}
            setFilters={setFilters}
            loading={isLoadingappointment}
            headers={tableHeaders}
            pagination={pagination}
            dateFilters={[
              {
                title: "Booking Date",
                from: "from",
                to: "to",
              },
              {
                title: "Appointment Date",
                from: "appointment_from",
                to: "appointment_to",
              },
            ]}
            selectOptions={[
              ...(user?.role === "doctor"
                ? [
                    {
                      title: "appointment_status",
                      heading: "Status",
                      options: adminDoctorAppointmentStatus,
                    },
                  ]
                : []),
              ...(user?.role === "doctor"
                ? [
                    {
                      title: "session_type",
                      heading: "Session Type",
                      options: sessionType,
                    },
                  ]
                : []),
              ...(user?.role === "physician" || user?.role === "nurse"
                ? [
                    {
                      title: "appointment_status",
                      heading: "Status",
                      options: adminServiceAppointmentStatus,
                    },
                  ]
                : []),
              ...(user?.role === "nurse"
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
              {appointments?.map((appointment, index) => (
                <tr key={appointment?.id}>
                  <td>
                    {serialNum(
                      (filters.page - 1) * filters.per_page + index + 1
                    )}
                  </td>
                  <td>#{appointment?.booking_id}</td>
                  <td>{getFullName(appointment?.user)}</td>
                  <td>{dateFormat(appointment?.created_at)}</td>
                  <td>{dateFormat(appointment?.appointment_date)}</td>
                  {isPhysician && <td>{appointment?.bookable_name}</td>}
                  {isNurse && (
                    <td>{serviceTypeMapping[appointment?.service_type]}</td>
                  )}
                  {isConsultant && (
                    <td className="text-capitalize">
                      {formatSessionType(appointment?.session_type)}
                    </td>
                  )}
                  <td>${appointment?.amount}</td>
                  <td>
                    <span
                      className={getStatusBadgeClass(
                        appointment?.status,
                        appointment?.appointment_status
                      )}
                    >
                      {appointment?.status == "requested"
                        ? "Rescheduled"
                        : appointment?.status}
                      {appointment?.status !== "cancelled" &&
                        ` - ${appointment?.appointment_status}`}
                    </span>
                  </td>
                  <td>
                    <Link
                      className="primaryColor"
                      to={getAppointmentLogPath(
                        user?.professional,
                        appointment?.id
                      )}
                      // state={location.state}
                      state={{
                        ...location.state, // 👈 keep existing state like fromUserManagement, backTo, etc.
                        fromHealthCareManagement: true, // 👈 add new flag
                        backTo: `/admin/healthcare-professional-management/details/${id}`,
                      }}
                    >
                      <FontAwesomeIcon icon={faEye} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </CustomTable>
        </div>
        {user?.professional === "Nurse" && (
          <div className="mt-4">
            <h2 className="mainTitle text-uppercase">
              Nursing Care Appointment Logs
            </h2>
            <CustomTable
              filters={filters}
              setFilters={setFilters}
              loading={isLoadingappointment}
              headers={tableHeaders}
              pagination={pagination}
              dateFilters={[
                {
                  title: "Booking Date",
                  from: "from",
                  to: "to",
                },
                {
                  title: "Appointment Date",
                  from: "appointment_from",
                  to: "appointment_to",
                },
              ]}
              selectOptions={[
                ...(user?.role === "doctor"
                  ? [
                      {
                        title: "appointment_status",
                        heading: "Status",
                        options: adminDoctorAppointmentStatus,
                      },
                    ]
                  : []),
                ...(user?.role === "doctor"
                  ? [
                      {
                        title: "session_type",
                        heading: "Session Type",
                        options: sessionType,
                      },
                    ]
                  : []),
                ...(user?.role === "physician" || user?.role === "nurse"
                  ? [
                      {
                        title: "appointment_status",
                        heading: "Status",
                        options: adminServiceAppointmentStatus,
                      },
                    ]
                  : []),
                ...(user?.role === "nurse"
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
                {appointments?.map((appointment, index) => (
                  <tr key={appointment?.id}>
                    <td>
                      {serialNum(
                        (filters.page - 1) * filters.per_page + index + 1
                      )}
                    </td>
                    <td>#{appointment?.booking_id}</td>
                    <td>{getFullName(appointment?.user)}</td>
                    <td>{dateFormat(appointment?.created_at)}</td>
                    <td>{dateFormat(appointment?.appointment_date)}</td>
                    {isPhysician && <td>{appointment?.bookable_name}</td>}
                    {isNurse && (
                      <td>{serviceTypeMapping[appointment?.service_type]}</td>
                    )}
                    {isConsultant && (
                      <td className="text-capitalize">
                        {formatSessionType(appointment?.session_type)}
                      </td>
                    )}
                    <td>${appointment?.amount}</td>
                    <td>
                      <span
                        className={getStatusBadgeClass(
                          appointment?.status,
                          appointment?.appointment_status
                        )}
                      >
                        {appointment?.status == "requested"
                          ? "Rescheduled"
                          : appointment?.status}
                        {appointment?.status !== "cancelled" &&
                          ` - ${appointment?.appointment_status}`}
                      </span>
                    </td>
                    <td>
                      <Link
                        className="primaryColor"
                        to={getAppointmentLogPath(
                          user?.professional,
                          appointment?.id
                        )}
                        // state={location.state}
                        state={{
                          ...location.state, // 👈 keep existing state like fromUserManagement, backTo, etc.
                          fromHealthCareManagement: true, // 👈 add new flag
                          backTo: `/admin/healthcare-professional-management/details/${id}`,
                        }}
                      >
                        <FontAwesomeIcon icon={faEye} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </CustomTable>
          </div>
        )}
      </div>
    </>
  );
};

export default withModal(withFilters(HealthcareProfessionalDetails));
