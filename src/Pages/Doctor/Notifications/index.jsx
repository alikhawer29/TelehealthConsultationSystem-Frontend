import "./style.css";
import { Select } from "../../../Components/Select";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  dateFormat,
  humanReadable,
  playNotificationSound,
  showErrorToast,
  usePageTitle,
} from "../../../Utils/helper";
import { useAuth } from "../../../Hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { notificationOptions } from "../../../Config/TableStatus";
import CustomPagination from "../../../Components/CustomPagination";
import CustomButton from "../../../Components/CustomButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import withPagination from "../../../HOC/withPagination";
import { faBell } from "@fortawesome/free-solid-svg-icons";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import {
  editDoctorNotification,
  getDoctorNotifications,
} from "../../../Services/User/Doctor/Notifications";
import { Link } from "react-router-dom";

// const playNotificationSound = () => {
//   const audio = new Audio("/notification.mp3"); // put your file in public/sounds
//   audio.play().catch((err) => console.warn("Sound play blocked:", err));
// };

const Notifications = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  usePageTitle("Notifications");

  const { role } = useAuth();
  const queryClient = useQueryClient();
  const [params, setParams] = useState({ per_page: 10, page: filters.page });

  // GET NOTIFICATIONS
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["getNotifications", params],
    queryFn: () => getDoctorNotifications(params),
    enabled: role === "doctor",
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const notifications = useMemo(() => data?.notifications?.data || [], [data]);

  // MARK AS READ
  const { mutate } = useMutation({
    mutationFn: editDoctorNotification,
    onSuccess: () => queryClient.invalidateQueries(["getNotifications"]),
    onError: (error) => {
      return error;
    },
  });

  const markAsRead = useCallback(
    (id = "") => {
      mutate(id);
    },
    [mutate]
  );

  // const unreadCount = notifications?.filter((n) => !n.read_at).length;
  // const prevCount = useRef(0);

  // useEffect(() => {
  //   if (unreadCount > 0) {
  //     playNotificationSound();
  //   }
  //   prevCount.current = unreadCount;
  // }, [unreadCount]);

  // // 🔄 Poll every 15 sec
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     refetch();
  //   }, 15000);

  //   return () => clearInterval(interval);
  // }, [refetch]);

  // HANDLE PAGINATION UPDATE
  useEffect(() => {
    const meta = data?.notifications;
    if (meta) {
      const { total, per_page, current_page, to } = meta;

      updatePagination({
        showData: to,
        currentPage: current_page,
        totalRecords: total,
        totalPages: Math.ceil(total / per_page),
      });

      if (filters.page !== params.page) {
        setParams((prev) => ({ ...prev, page: filters.page }));
      }
    }
  }, [data, filters.page]);

  // HANDLE FILTER CHANGE
  const handleFilterChange = (value) => {
    setParams((prev) => ({ ...prev, status: value }));
  };

  if (isError) {
    showErrorToast(error);
  }

  return (
    <div className="dashCard container-fluid">
      <div className="row mb-3">
        <div className="col-12">
          <h2 className="mainTitle">Notifications</h2>
        </div>
      </div>

      <div className="row mb-2">
        <div className="col-12">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <Select
                className="notificationSelect"
                onChange={handleFilterChange}
                label="Show"
                labelclass="pe-3"
              >
                {notificationOptions}
              </Select>
            </div>
            <button className="notButton" onClick={() => markAsRead("")}>
              Mark All As Read
            </button>
          </div>
        </div>
      </div>

      <div className="row">
        {isLoading ? (
          <>
            <Skeleton height={30} width={200} className="mb-2" />
            <Skeleton height={25} width={300} className="mb-2" />
            <Skeleton height={20} width={400} />
          </>
        ) : (
          <>
            {notifications?.map(({ id, data: notif, created_at, read_at }) => (
              <div
                key={id}
                className={`notificationWrapper ${!read_at ? "unread" : ""}`}
              >
                <div className="d-sm-flex justify-content-between align-items-center gap-3">
                  <Link
                    to={
                      notif?.title === "New Feedback"
                        ? `/query-management/${notif?.id}`
                        : notif?.title === "You have been reported"
                        ? `/report-management/${notif?.data?.route?.params?.id}`
                        : notif?.title === "Appointment Reminder"
                        ? `/appointment-logs/${notif?.data?.route?.params?.id}`
                        : notif?.title === "Prescription Created"
                        ? `/medical-management/details/${notif?.id}`
                        : notif?.title === "You have been reported"
                        ? `/profile`
                        : `/appointment-logs/${notif?.data?.id}`
                    }
                    key={id}
                    className={` d-block text-decoration-none text-dark`}
                  >
                    <div className="d-flex gap-3 align-items-center">
                      <div className="notificationImageIcon">
                        <FontAwesomeIcon icon={faBell} size="xl" />
                      </div>

                      <div className="flex-grow-1">
                        <div className="d-flex gap-3 flex-wrap">
                          <h5 className="notificationHeading">
                            {notif?.title}
                          </h5>
                          <p className="notificationText ps-0">{notif?.body}</p>
                        </div>
                        <div className="dateTime d-flex">
                          <p className="p-sm l-grey-text mb-0">
                            {dateFormat(created_at)}
                          </p>
                          <span className="mx-2">|</span>
                          <p className="p-sm l-grey-text mb-0">
                            {humanReadable(created_at)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {!read_at && (
                    <div className="flex-shrink-0 text-end">
                      <CustomButton
                        onClick={() => markAsRead(id)}
                        text="Mark as Read"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      <CustomPagination pagination={pagination} setFilters={setFilters} />
    </div>
  );
};

export default withPagination(Notifications);
