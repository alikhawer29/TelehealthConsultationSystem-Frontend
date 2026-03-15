import { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar, Container, Nav, Dropdown } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEllipsisV,
  faSignOut,
  faBars,
  faComment,
} from "@fortawesome/free-solid-svg-icons";
import "./style.css";
import { images } from "../../../Assets";
import CustomModal from "../../CustomModal";
import HeaderNotification from "../../HeaderNotification";
import Toast, { showToast } from "../../Toast";
import { useAuth } from "../../../Hooks/useAuth";
import { useLogout } from "../../../Hooks/useLogout";
import { getNotifications } from "../../../Services/Admin/Notifications";
import { useQuery } from "@tanstack/react-query";
import { getDoctorNotifications } from "../../../Services/User/Doctor/Notifications";
import { showErrorToast } from "../../../Utils/helper";
import { getNurseNotifications } from "../../../Services/User/Nurse/Notifications";
import { getPhysicianNotifications } from "../../../Services/User/Physician/Notifications";

export const Header = (props) => {
  const { role, user, checkAuth } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false); // User menu state
  const logoutMutation = useLogout();

  const logout = () => {
    showToast("Logout Successfully", "success");
    logoutMutation.mutate(role);
  };

  const roleNotificationMap = {
    admin: getNotifications,
    doctor: getDoctorNotifications,
    nurse: getNurseNotifications,
    physician: getPhysicianNotifications,
  };

  const getNotificationsFunction = roleNotificationMap[role] || (() => []);

  const {
    data: notificationsData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["getNotifications", { unread_only: 1 }],
    queryFn: () => getNotificationsFunction({ unread_only: 1 }),
    refetchOnWindowFocus: false,
    enabled: checkAuth,
    retry: 1,
  });

  const notifications = notificationsData?.notifications?.data ?? [];
  const notificationsCount = notificationsData?.total_notifications ?? 0;

  if (isError) {
    showErrorToast(error);
  }

  return (
    <header>
      <Navbar className="customHeader" expand="md">
        <Container fluid>
          <Link
            to={role === "admin" ? "/admin/dashboard" : "/dashboard"}
            className="siteLogo order-2 order-lg-1"
          >
            <img src={images.logo} alt="" />
          </Link>
          <Navbar.Toggle className="order-4 order-lg-2 notButton">
            <FontAwesomeIcon className="bell-icon" icon={faEllipsisV} />
          </Navbar.Toggle>
          <Navbar.Collapse
            id="basic-navbar-nav"
            className="customCollapse order-3"
          >
            <Nav className="ms-auto">
              <Link
                className="notButton"
                to={role === "admin" ? "/admin/chat" : "/chat"}
              >
                <FontAwesomeIcon
                  className="bell-icon primaryColor fs-5"
                  icon={faComment}
                />
              </Link>
              <HeaderNotification
                viwAllLink={
                  role === "admin" ? "/admin/notifications" : "/notifications"
                }
                notiData={notifications}
                notiread={"false"}
                notificationsCount={notificationsCount}
              />

              <Dropdown
                className="userDropdown"
                show={showUserDropdown}
                onToggle={(isOpen) => setShowUserDropdown(isOpen)}
              >
                <Dropdown.Toggle
                  variant="transparent"
                  className="notButton toggleButton"
                >
                  <div className="userImage d-flex align-items-center">
                    <img
                      src={user?.file?.file_url}
                      alt=""
                      className="img-fluid"
                    />
                    <h6 className="ms-2 mb-0">{user?.first_name}</h6>
                  </div>
                </Dropdown.Toggle>
                <Dropdown.Menu className="userMenu" align="end">
                  <Link
                    className="userMenuItem"
                    to={role === "admin" ? "/admin/profile" : "/profile"}
                    onClick={() => setShowUserDropdown(false)} // Close dropdown
                  >
                    <FontAwesomeIcon
                      className="me-2 yellow-text"
                      icon={faUser}
                    />
                    My Profile
                  </Link>
                  <Link
                    className="userMenuItem"
                    onClick={() => {
                      setShowModal(true);
                      setShowUserDropdown(false); // Close dropdown
                    }}
                  >
                    <FontAwesomeIcon
                      className="me-1 yellow-text"
                      icon={faSignOut}
                    />
                    Logout
                  </Link>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>
          </Navbar.Collapse>
          <button className="notButton ms-md-2 order-lg-4 order-md-4 order-1">
            <FontAwesomeIcon
              className="bell-icon"
              onClick={props.sidebarToggle}
              icon={faBars}
            />
          </button>
        </Container>
      </Navbar>
      <Toast />
      <CustomModal
        show={showModal}
        close={() => {
          setShowModal(false);
        }}
        action={() => {
          logout();
          setShowModal(false);
        }}
        heading="Are you sure you want to logout?"
      />
    </header>
  );
};
