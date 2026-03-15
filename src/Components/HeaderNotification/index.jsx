import React, { useState, useEffect, useRef } from "react";
import { Dropdown } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { dateFormat, humanReadable } from "../../Utils/helper";
import { useAuth } from "../../Hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { editNotification } from "../../Services/Admin/Notifications";
import { editDoctorNotification } from "../../Services/User/Doctor/Notifications";
import { editNurseNotification } from "../../Services/User/Nurse/Notifications";
import { editPhysicianNotification } from "../../Services/User/Physician/Notifications";

const HeaderNotification = (props) => {
  const { role } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [notificationCount, setNotificationCount] = useState(
    props?.notiData?.length || 0
  );
  const [soundEnabled, setSoundEnabled] = useState(false);

  const audioRef = useRef(new Audio("/sounds/notification.mp3"));

  const roleNotificationMap = {
    admin: editNotification,
    doctor: editDoctorNotification,
    nurse: editNurseNotification,
    physician: editPhysicianNotification,
  };
  const getNotificationsFunction = roleNotificationMap[role] || (() => []);

  const editNotificationMutation = useMutation({
    mutationFn: ({ id }) => getNotificationsFunction({ id, role }),
  });

  const handleNotificationAction = (id = "") => {
    editNotificationMutation.mutate({ id });
  };

  const handleViewAllClick = () => {
    setShowDropdown(false);
  };

  // 🔓 Unlock sound after any user interaction
  useEffect(() => {
    const enableSound = () => {
      audioRef.current.play().then(() => {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setSoundEnabled(true);
      }).catch(() => {
        // ignore if still blocked
      });
      document.removeEventListener("click", enableSound);
    };

    document.addEventListener("click", enableSound);
    return () => document.removeEventListener("click", enableSound);
  }, []);

  // 🔔 Check for new notifications
  useEffect(() => {
    if (props?.notiData?.length > notificationCount && soundEnabled) {
      audioRef.current.play().catch((err) => {
        console.warn("Play blocked:", err);
      });
    }
    setNotificationCount(props?.notiData?.length || 0);
  }, [props?.notiData, notificationCount, soundEnabled]);

  return (
    <Dropdown
      className="notiDropdown me-2"
      show={showDropdown}
      onToggle={(isOpen) => setShowDropdown(isOpen)}
    >
      <Dropdown.Toggle variant="transparent" className="notButton">
        <FontAwesomeIcon className="bellIcon" icon={faBell} />
        {notificationCount > 0 && (
          <span className="notification-badge">{notificationCount}</span>
        )}
      </Dropdown.Toggle>
      <Dropdown.Menu className="notiMenu" align="end">
        <div className="my-3 px-2">
          <h5>Notifications</h5>
        </div>
        <div className="notificationsBody">
          {props?.notiData?.length === 0 ? (
            <div className="d-flex align-items-center justify-content-center">
              <p className="notification-text">No New Notifications</p>
            </div>
          ) : null}

          {props?.notiData?.map((notification) => (
            <Link
              className="singleNoti"
              to={props.viwAllLink}
              key={notification.id}
              onClick={() => handleNotificationAction(notification.id)}
            >
              <div className="singleNotiIcon">
                <FontAwesomeIcon className="notiIcon" icon={faBell} />
              </div>
              <div className="singleNotiContent">
                <h5 className="notiHeading">{notification?.data?.title}</h5>
                <p className="notiText">{notification?.data?.body}</p>
                <p className="notiDateTime">
                  {dateFormat(notification?.created_at)} |{" "}
                  {humanReadable(notification?.created_at)}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="notiFooter">
          <Link to={props.viwAllLink} onClick={handleViewAllClick}>
            View All
          </Link>
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default HeaderNotification;