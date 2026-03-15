import { Link, useLocation } from "react-router-dom";
import "./style.css";
import { useEffect, useState } from "react";
import { generateLinks } from "../../../Utils/helper";
import { useAuth } from "../../../Hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { appointmentNotification } from "../../../Services/Admin/Appointment";

export const Sidebar = (props) => {
  const [user, setUser] = useState({});
  const location = useLocation();

  //ACTIVE TABS
  const isFromReportManagement = location.state?.fromReportManagement;
  const isFromUserManagement = location.state?.fromUserManagement;
  const isFromHealthCareManagement = location.state?.fromHealthCareManagement;
  const isFromAppointmentManagement = location.state?.fromAppointmentManagement;


  const urlPath = location.pathname;
  const { role } = useAuth();
  const { user: loggedInUser } = useAuth();

  useEffect(() => {
    setUser(role);
  }, []);

  let Links = generateLinks(role);

  // Determine whether links should be disabled
  const disableLinks = !loggedInUser?.complete_profile && role !== "admin";

  // Function to determine if a link is active
  const isLinkActive = (currentPath, linkPath) => {

    // A-1. Highlight Report Management if coming from there and current path is appointment-logs
    if (linkPath === "/admin/report-management" && isFromReportManagement) {
      return true;
    }

    // A-2. Prevent other links from being active when inside report-related navigation
    if (isFromReportManagement && linkPath !== "/admin/report-management") {
      return false;
    }

    // B-1. Highlight User Management if coming from there and current path is appointment-logs
    if (
      isFromUserManagement &&
      currentPath.startsWith("/admin/appointment-logs") &&
      linkPath === "/admin/user-management"
    ) {
      return true;
    }

    // B-2. Prevent other links from being active when inside report-related navigation
    if (isFromUserManagement && linkPath !== "/admin/user-management") {
      return false;
    }


    // C-1. Highlight User Management if coming from there and current path is appointment-details -> healthcare professional
    if (
      isFromUserManagement &&
      currentPath.startsWith("/admin/healthcare-professional-management") &&
      linkPath === "/admin/user-management"
    ) {
      return true;
    }

    // D-1. Highlight Health Care Management if coming from there and current path is appointment-logs
    if (
      isFromHealthCareManagement &&
      currentPath.startsWith("/admin/appointment-logs") &&
      linkPath === "/admin/healthcare-professional-management"
    ) {
      return true;
    }

    // D-2. Prevent other links from being active when inside report-related navigation
    if (isFromHealthCareManagement && linkPath !== "/admin/healthcare-professional-management") {
      return false;
    }

    // E-1. Highlight Appointment Management if coming from there and current path is appointment-logs
    if (
      isFromAppointmentManagement &&
      currentPath.startsWith("/admin/healthcare-professional-management") &&
      linkPath === "/admin/appointment-logs"
    ) {
      return true;
    }

    // E-2. Prevent other links from being active when inside report-related navigation
    if (isFromAppointmentManagement && linkPath !== "/admin/appointment-logs") {
      return false;
    }

    // Exact match for dashboard
    if (linkPath.endsWith("/dashboard") && currentPath === linkPath) {
      return true;
    }

    // Exact match for appointment-calendar
    if (
      linkPath.includes("/appointment-calendar") &&
      currentPath === linkPath
    ) {
      return true;
    }

    // For other links, use the includes method but exclude dashboard and appointment-calendar
    if (
      !linkPath.endsWith("/dashboard") &&
      !linkPath.includes("/appointment-calendar")
    ) {
      return currentPath.includes(linkPath);
    }

    return false;
  };

  //appointment notification - sidebar
  const {
    data: appointmentNotificationCount = 0,
    refetch,
  } = useQuery({
    queryKey: ["appointmentNotificationCount"],
    queryFn: () => appointmentNotification(1),
    enabled: role === 'admin',
    refetchOnWindowFocus: true,
    // refetchInterval: 60000, // refresh every 1 minute
    staleTime: 0, // always consider stale
    cacheTime: 0,
  });

  useEffect(() => {
    if (role === 'admin') {
      refetch();
    }
  }, [location.pathname]);


  return (
    <>
      <div className={`sidebar ${props.sideclassName}`} id="sidebar">
        <ul className="list-unstyled">
          {Links.map((element, index) => (
            <li
              className={`sidebar-li ${disableLinks ? "disabled" : ""}`}
              key={index}
            >
              <Link
                className={`sideLink ${isLinkActive(urlPath, element.link) ? "active" : ""
                  } ${disableLinks ? "disabled-link" : ""}`}
                to={disableLinks ? "#" : element.link}
                onClick={(e) => disableLinks && e.preventDefault()}
              >
                <span className="sideIcon">
                  <img src={element.image} alt="" />
                </span>
                <span className="sideLinkText">{element.name}</span>
                {element.link === '/admin/appointment-logs' && appointmentNotificationCount > 0 && (
                  <span className="notification-badge-admin">{appointmentNotificationCount}</span>
                )}              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
