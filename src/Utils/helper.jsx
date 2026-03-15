import { useEffect, useState } from "react";
import { images } from "../Assets";
import moment from "moment-timezone";
import { faEyeSlash, faEye } from "@fortawesome/free-solid-svg-icons";
import { showToast } from "../Components/Toast";
import CryptoJS from "crypto-js";

const SECRET_KEY = import.meta.env.VITE_ENCRYPTION_SECRET_KEY;

// Function to encrypt the password
export const encryptPassword = (password) => {
  if (!password) return null;

  // Encrypt the password using AES
  const encryptedPassword = CryptoJS.AES.encrypt(
    password,
    SECRET_KEY
  ).toString();
  return encryptedPassword;
};

// Function to decrypt the password
export const decryptPassword = (encryptedPassword) => {
  if (!encryptedPassword) return null;

  // Decrypt the password using AES
  const bytes = CryptoJS.AES.decrypt(encryptedPassword, SECRET_KEY);
  const decryptedPassword = bytes.toString(CryptoJS.enc.Utf8);
  return decryptedPassword;
};

//set email
export const setEmail = (email) =>
  localStorage.setItem("email", JSON.stringify(email));
export const getEmail = () => JSON.parse(localStorage.getItem("email"));

//set email
export const setCode = (code) =>
  localStorage.setItem("code", JSON.stringify(code));
export const getCode = () => JSON.parse(localStorage.getItem("code"));

export const usePasswordToggle = () => {
  const [eyeIcon, seteyeIcon] = useState(faEyeSlash);
  const [passwordType, setPasswordType] = useState(0);

  const toggleIcon = () => {
    if (eyeIcon === faEyeSlash) {
      seteyeIcon(faEye);
      setPasswordType(1);
    } else {
      seteyeIcon(faEyeSlash);
      setPasswordType(0);
    }
  };

  return [eyeIcon, toggleIcon, passwordType];
};

export const usePasswordToggle2 = () => {
  const [eyeIcon2, seteyeIcon2] = useState(faEyeSlash);
  const [passwordType2, setPasswordType2] = useState(0);
  const toggleIcon2 = () => {
    if (eyeIcon2 == faEyeSlash) {
      seteyeIcon2(faEye);
      setPasswordType2(1);
    } else {
      seteyeIcon2(faEyeSlash);
      setPasswordType2(0);
    }
  };

  return [eyeIcon2, toggleIcon2, passwordType2];
};

export const usePasswordToggle3 = () => {
  const [eyeIcon3, seteyeIcon3] = useState(faEyeSlash);
  const [passwordType3, setPasswordType3] = useState(0);
  const toggleIcon3 = () => {
    if (eyeIcon3 == faEyeSlash) {
      seteyeIcon3(faEye);
      setPasswordType3(1);
    } else {
      seteyeIcon3(faEyeSlash);
      setPasswordType3(0);
    }
  };

  return [eyeIcon3, toggleIcon3, passwordType3];
};

//form builder
export const buildFormData = (formData, data, parentKey) => {
  if (
    data &&
    typeof data === "object" &&
    !(data instanceof Date) &&
    !(data instanceof File)
  ) {
    Object.keys(data).forEach((key) => {
      buildFormData(formData, data[key], key);
    });
  } else {
    const value = data == null ? "" : data;
    formData.append(parentKey, value);
  }
};

//icon function

export const getIcon = (data) => {
  if (data === "user") {
    return images.statsAd1;
  }
  if (data === "restaurant") {
    return images.statsAd2;
  }
  if (data === "branch") {
    return images.statsRE1;
  }
  if (data === "orders") {
    return images.statsRE5;
  }
  if (data === "product") {
    return images.statsRE2;
  }
  if (data === "promo_code") {
    return images.statsRE3;
  }
  if (data === "late") {
    return images.statsRE4;
  }
  if (data === "rejected") {
    return images.statsRE3;
  }
};

export const cardLinks = (data) => {
  if (data === "user") {
    return "/user-management";
  }
  if (data === "restaurant") {
    return "/restaurant-management";
  }
  if (data === "branch") {
    return "/branch-management";
  }
  if (data === "orders") {
    return "/order-logs";
  }
  if (data === "product") {
    return "/product-management";
  }
  if (data === "promo_code") {
    return "/promocode-management";
  }
  if (data === "late") {
    return "/late-delivery-ratio";
  }
  if (data === "rejected") {
    return "/order-logs";
  }
};

export const getText = (data) => {
  if (data === "user") {
    return "Total Users";
  }
  if (data === "restaurant") {
    return "Total Restaurants";
  }
  if (data === "branch") {
    return "Total Branches";
  }
  if (data === "orders") {
    return "Total Orders";
  }
  if (data === "product") {
    return "Total Products";
  }
  if (data === "promo_code") {
    return "Total Promo Codes";
  }
  if (data === "late") {
    return "Late Orders";
  }
  if (data === "rejected") {
    return "Rejected Orders";
  }
};

export const dateFormat = (data) => {
  if (data) {
    return moment(data).local().format("DD/MM/YYYY");
  } else {
    return "-";
  }
};

export const dateTimeFormat = (data) => {
  if (!data) return "-";

  const now = moment();
  const inputDate = moment(data);

  if (inputDate.isSame(now, "day")) {
    return inputDate.format("hh:mm A"); // e.g., 03:45 PM
  }

  if (inputDate.isSame(now.clone().subtract(1, "day"), "day")) {
    return "Yesterday";
  }

  if (now.diff(inputDate, "days") < 7) {
    return inputDate.format("dddd"); // e.g., Monday
  }

  if (inputDate.isSame(now, "year")) {
    return inputDate.format("MMM D"); // e.g., Apr 12
  }

  return inputDate.format("MMM D, YYYY"); // e.g., Dec 25, 2023
};

export const yearFormat = (data) => {
  if (data) {
    return moment(data).format("YYYY");
  } else {
    return "-";
  }
};

export const humanReadable = (data) => {
  if (data) {
    return moment(data).fromNow();
  }
};

export const bookingType = (type) => {
  if (type === "App\\Models\\Coach") {
    return "Coaching";
  } else {
    return "Mental Health Coach";
  }
};
export const sellerType = (type) => {
  if (type === "App\\Models\\Coach") {
    return "Coach";
  } else {
    return "Player";
  }
};

export const timeFormat = (time) => {
  return moment(time, "HH:mm").format("hh:mm A");
  // return moment(time).local().format("hh:mm A");
};

export const timeFormat2 = (time) => {
  return moment(time).local().format("hh:mm A");
};

// export const karachitime = (time) => {
//   // return moment(time).local().format("hh:mm A");
//   return moment.utc(time).tz("Asia/Karachi").format("hh:mm A");
// };

// export const convertUTCToLocalTime = (utcTime) => {
//   const localTimezone = moment.tz.guess();
//   // Create a moment object with the UTC time and specify the format
//   const utcDateTime = moment.utc(utcTime, "hh:mm A");
//   // Convert the UTC time to the specified timezone
//   return utcDateTime.tz(localTimezone).format("hh:mm A");
// };

export const convertUTCToLocalTime = (utcTime) => {
  return moment.utc(utcTime, "HH:mm").local().format("hh:mm A");
};

const daysOfWeek = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export const sortTimingsByDay = (timings) => {
  return timings.sort((a, b) => {
    return daysOfWeek.indexOf(a.day) - daysOfWeek.indexOf(b.day);
  });
};

export const formatDate = (dateString = "", format = "DD/MM/YYYY") => {
  if (!dateString) {
    return null;
  }
};

export const actor = () => {
  const data = getRole();
  if (data === "admin") {
    return "/admin-api";
  } else if (data === "restaurant") {
    return "/restaurant-api";
  } else {
    return "/branch-api";
  }
};

export const usePageTitle = (title) => {
  const appName = process.env.REACT_APP_WEBSITE_NAME || "App";

  useEffect(() => {
    document.title = `${appName} | ${title}`;
  }, [title, appName]);
};

export const tableStatus = (val) => {
  return val === 1 ? "Inactive" : "Active";
};

export const fullName = (val) => {
  if (val && val.first_name && val.last_name) {
    return val.first_name + " " + val.last_name;
  }
};

export const dataURLToFile = (dataURL, filename) => {
  const byteString = atob(dataURL.split(",")[1]);
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  const fileBlob = new Blob([ab], { type: "image/png" });

  // Adjust the filename and type as needed
  return new File([fileBlob], filename, { type: "image/png" });
};

export const getImageAsFile = async (imageUrl, filename) => {
  try {
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    return new File([blob], filename, { type: "image/png" });
  } catch (error) {
    return null;
  }
};

export const getStatusText = (status) => {
  switch (status) {
    case "pending":
      return <span className="pending-text">{status}</span>;
    case "requested":
      return <span className="requested-text">{status}</span>;
    case "rejected":
      return <span className="rejected-text">{status}</span>;
    case "approved":
      return <span className="accepted-text">{status}</span>;
    default:
      return status;
  }
};

export const getStatusDetailText = (statusDetail) => {
  switch (statusDetail) {
    case "Upcoming":
      return <span className="upcoming-text">{statusDetail}</span>;
    case "In-Progress":
      return <span className="pending-text">{statusDetail}</span>;
    case "Past":
      return <span className="past-text">{statusDetail}</span>;
    default:
      return statusDetail;
  }
};

export const getOrderStatus = (statusDetail) => {
  switch (statusDetail) {
    case "Delivered":
      return <span className="upcoming-text">{statusDetail}</span>;
    case "Pending":
      return <span className="pending-text">{statusDetail}</span>;
    default:
      return statusDetail;
  }
};

// Function to extract file extension from a URL

export const getFileExtension = (url) => {
  const parts = url.split(".");
  return parts[parts.length - 1];
};

// Function to determine image type based on file extension
export const getImageType = (extension) => {
  const imageTypes = {
    jpg: "jpeg",
    jpeg: "jpeg",
    png: "png",
    gif: "gif",
    // Add more extensions and corresponding types as needed
  };

  return imageTypes[extension.toLowerCase()] || "Unknown";
};

export const capitalizeFirstLetter = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const getFileType = (fileName) => {
  const videoExtensions = ["mp4", "avi", "mov", "mkv"];
  const imageExtensions = ["jpg", "jpeg", "png", "gif"];

  const fileExtension = fileName.split(".").pop().toLowerCase();

  if (videoExtensions.includes(fileExtension)) {
    return "video";
  } else if (imageExtensions.includes(fileExtension)) {
    return "image";
  } else {
    return "unknown";
  }
};

export const validateImage = (file) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
  const maxSize = 1024 * 1024; // 1MB

  if (!file) {
    return "No file selected.";
  }

  if (!allowedTypes.includes(file.type)) {
    return "Unsupported file format.";
  }

  if (file.size > maxSize) {
    return "File size exceeds 1MB limit.";
  }

  return ""; // No errors
};

export const serialNum = (num) => {
  return num < 10 ? "0" + num : num;
};

export const calculateIndex = (currentPage, selectedEntries) => {
  return (currentPage - 1) * selectedEntries + 1;
};

export const handleFileChange = (
  e,
  formData,
  setFormData,
  setUploadedImage
) => {
  const fileInput = e.target;
  const files = fileInput.files;
  if (files && files.length > 0) {
    const file = files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      const imageUrl = reader.result;
      setUploadedImage(imageUrl);
      setFormData({ ...formData, image: file });
    };
    reader.readAsDataURL(file);
  }
};

export const getUserDetails = (user, data) => {
  const userDetails =
    user.sendable_id === data.id ? user.receiver : user.sender;
  return {
    profilePic: userDetails?.file?.file_url,
    firstName: userDetails?.first_name,
    role: userDetails?.role === "player" ? "" : userDetails?.role,
  };
};

export const isMyMessage = (message, data) => {
  return data.id === message.sendable_id || data.id === message.senderId;
};

export const getStatus = (status) => {
  const isActive = status === "Active";
  return {
    className: isActive ? "greenColor" : "redColor",
    text: isActive ? "Active" : "Inactive",
  };
};

export const getReportStatus = (status) => {
  return status === "pending" ? "redColor" : "greenColor";
};
export const isEmpty = (obj) => {
  return Object.keys(obj).length === 0;
};

export const getLoyaltyImage = (level) => {
  switch (level) {
    case "bronze":
      return images.loyaltyImg1;
    case "silver":
      return images.loyaltyImg2;
    case "gold":
      return images.loyaltyImg3;
    default:
      return images.defaultImg; // Use a default image in case the level is not recognized
  }
};

export const getReportService = (type) => {
  switch (type) {
    case "bronze":
      return images.loyaltyImg1;
    case "silver":
      return images.loyaltyImg2;
    case "gold":
      return images.loyaltyImg3;
    default:
      return images.defaultImg; // Use a default image in case the level is not recognized
  }
};

export const convertMinutes = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours > 0 && remainingMinutes > 0) {
    return `${hours} hour${hours > 1 ? "s" : ""
      } and ${remainingMinutes} minute${remainingMinutes !== 1 ? "s" : ""}`;
  } else if (hours > 0) {
    return `${hours} hour${hours > 1 ? "s" : ""}`;
  } else {
    return `${remainingMinutes} minute${remainingMinutes !== 1 ? "s" : ""}`;
  }
};

export const generateLinks = (role) => {
  let Links = [];

  switch (role) {
    case "doctor":
      Links = [
        {
          link: "/dashboard",
          image: images.sideBarIcon1,
          name: "Dashboard",
        },
        {
          link: "/appointment-logs",
          image: images.sideBarIcon4,
          name: "Appointment Management",
        },
        // {
        //   link: "/health-record-management",
        //   image: images.sideBarIcon3,
        //   name: "Health Record Management",
        // },
        {
          link: "/sessions-recording",
          image: images.sideBarIcon4,
          name: "Sessions Recording",
        },
        {
          link: "/slots-management",
          image: images.sideBarIcon6,
          name: "Slot Management",
        },
        {
          link: "/medical-management",
          image: images.sideBarIcon6,
          name: "Medical Management",
        },
        {
          link: "/report-management",
          image: images.sideBarIcon11,
          name: "Report Management",
        },
      ];
      break;

    case "nurse":
      Links = [
        {
          link: "/dashboard",
          image: images.sideBarIcon1,
          name: "Dashboard",
        },
        {
          link: "/appointment-logs",
          image: images.sideBarIcon4,
          name: "Appointment Management",
        },
        // {
        //   link: "/health-record-management",
        //   image: images.sideBarIcon3,
        //   name: "Health Record Management",
        // },
        {
          link: "/medical-management",
          image: images.sideBarIcon6,
          name: "Medical Management",
        },
      ];
      break;

    case "physician":
      Links = [
        {
          link: "/dashboard",
          image: images.sideBarIcon1,
          name: "Dashboard",
        },
        {
          link: "/appointment-logs",
          image: images.sideBarIcon4,
          name: "Appointment Management",
        },
        // {
        //   link: "/health-record-management",
        //   image: images.sideBarIcon3,
        //   name: "Health Record Management",
        // },
        {
          link: "/medical-management",
          image: images.sideBarIcon6,
          name: "Medical Management",
        },
      ];
      break;

    case "admin":
      Links = [
        {
          link: "/admin/dashboard",
          image: images.sideBarIcon1,
          name: "Dashboard",
        },
        {
          link: "/admin/user-management",
          image: images.sideBarIcon2,
          name: "User Management",
        },
        {
          link: "/admin/healthcare-professional-management",
          image: images.sideBarIcon3,
          name: "Healthcare Professional Management",
        },
        {
          link: "/admin/appointment-logs",
          image: images.sideBarIcon4,
          name: "Appointment Management",
        },
        {
          link: "/admin/service-management",
          image: images.sideBarIcon5,
          name: "Wellxa at Home Services Management",
        },
        {
          link: "/admin/slots-management",
          image: images.sideBarIcon6,
          name: "Wellxa at Home Slots Management",
        },
        {
          link: "/admin/lab-service-bundle-management",
          image: images.sideBarIcon7,
          name: "Lab Bundle Management",
        },
        {
          link: "/admin/speciality-management",
          image: images.sideBarIcon9,
          name: "Speciality Management",
        },
        {
          link: "/admin/query-management",
          image: images.sideBarIcon10,
          name: "Query Management",
        },
        {
          link: "/admin/report-management",
          image: images.sideBarIcon11,
          name: "Report Management",
        },
        {
          link: "/admin/payment-logs",
          image: images.sideBarIcon12,
          name: "Payment Logs",
        },
        {
          link: "/admin/contact-us-information-management",
          image: images.sideBarIcon13,
          name: "Contact Info Management",
        },
        {
          link: "/admin/banner-management",
          image: images.sideBarIcon13,
          name: "Promotion Banner Management",
        },
        {
          link: "/admin/order-medication-request",
          image: images.sideBarIcon13,
          name: "Order Medication Request",
        },
        {
          link: "/admin/medical-management",
          image: images.sideBarIcon6,
          name: "Medical Management",
        },
        {
          link: "/admin/about-us-management",
          image: images.sideBarIcon6,
          name: "About Us Management",
        },
      ];
      break;

    default:
      Links = [];
  }

  return Links;
};

export const getOrderMedicationRequestStatus = (status) => {
  return status === "pending"
    ? "Pending"
    : status === "approved"
      ? "Approved"
      : "Rejected";
};

export const createSelectOptions = (selectArray) => {
  return selectArray.map((select) => ({
    title: select.title,
    options: select.options,
    selectedValue: select.state[0],
    setSelectedValue: select.state[1],
  }));
};

export const generateNextFiveYears = () => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = 0; i < 5; i++) {
    const year = currentYear - i;
    years.push({
      value: year.toString(),
      text: year.toString(),
    });
  }
  return years;
};

const availabilityOrder = ["breakfast", "lunch", "dinner"];

export const sortAvailability = (availability) => {
  return availability.slice().sort((a, b) => {
    return availabilityOrder.indexOf(a) - availabilityOrder.indexOf(b);
  });
};

// Function to flatten date filters
export function flattenDateFilters(filters) {
  const flattenedFilters = { ...filters };
  filters.dateFilters.forEach(({ from, to }) => {
    flattenedFilters[from] = "";
    flattenedFilters[to] = "";
  });
  delete flattenedFilters.dateFilters;
  return flattenedFilters;
}

export const showErrorToast = (error) => {
  if (error?.errors && typeof error?.errors === "object") {
    for (const [key, value] of Object.entries(error?.errors)) {
      if (Array.isArray(value)) {
        value.forEach((err) => {
          showToast(err, "error");
        });
      } else {
        showToast(value, "error");
      }
    }
  } else {
    showToast(error.message, "error");
  }
};

export const getFullName = (user) => {
  const fullName = `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim();
  return fullName || "N/A";
};

export const getStatusBadgeClass = (status, appointmentStatus = null) => {
  // greenBg
  const statusLower = status?.toLowerCase();
  const appointmentStatusLower =
    appointmentStatus != null ? appointmentStatus?.toLowerCase() : null;
  if (
    statusLower.includes("scheduled") &&
    appointmentStatusLower.includes("completed")
  ) {
    return "badge greenBg fs-6 text-capitalize";
  } else if (
    statusLower.includes("scheduled") &&
    appointmentStatusLower.includes("inprogress")
  ) {
    return "badge yellowBg fs-6 text-capitalize";
  } else if (
    statusLower.includes("scheduled") &&
    appointmentStatusLower.includes("upcoming")
  ) {
    return "badge bg-primary primaryBg fs-6 text-capitalize";
  } else if (
    statusLower.includes("pending") &&
    appointmentStatusLower.includes("upcoming")
  ) {
    return "badge blueBg fs-6 text-capitalize";
  } else if (statusLower.includes("upcoming")) {
    return "badge bg-primary primaryBg fs-6 text-capitalize";
  } else if (statusLower.includes("completed")) {
    return "badge bg-success fs-6 text-capitalize";
  } else if (statusLower.includes("cancelled")) {
    return "badge bg-danger fs-6 text-capitalize";
  } else if (statusLower.includes("pending")) {
    return "badge bg-warning fs-6 text-capitalize";
  } else if (statusLower.includes("requested")) {
    return "badge bg-secondary fs-6 text-capitalize";
  } else if (statusLower.includes("missed")) {
    return "badge bg-danger fs-6 text-capitalize";
  } else if (appointmentStatusLower.includes("ontheway")) {
    return "badge bg-warning fs-6 text-capitalize";
  }
  return "badge bg-secondary";
};

export const getServiceTypeLabel = (type) => {
  const typeMap = {
    custom_bundle: "Customized Bundle",
    lab_custom: "Customized",
    lab_bundle: "Lab bundle",
    lab: "Single service",
    iv_drip: "IV Drip",
    iv_drip_custom: "IV Drip Customized",
  };
  return typeMap[type] || type;
};

export const isCurrentAppointmentTimeValid = (appointment) => {
  if (
    !appointment?.appointment_date ||
    !appointment?.appointment_start_time ||
    !appointment?.appointment_end_time
  ) {
    return false;
  }

  const now = new Date();
  const todayStr = now.toISOString().split("T")[0]; // Format: YYYY-MM-DD

  const appointmentDate = appointment.appointment_date;
  const startTime = new Date(
    `${appointmentDate}T${appointment.appointment_start_time}`
  );
  const endTime = new Date(
    `${appointmentDate}T${appointment.appointment_end_time}`
  );

  return appointmentDate === todayStr && now >= startTime && now <= endTime;
};

export const formatSessionType = (value) => {
  if (!value) return "";
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export const getDay = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { weekday: "long" });
};

export const showSuccessToast = (message) => {
  if (message?.errors && typeof message?.errors === "object") {
    for (const [key, value] of Object.entries(message?.errors)) {
      if (Array.isArray(value)) {
        value.forEach((msg) => {
          showToast(msg, "success");
        });
      } else {
        showToast(value, "success");
      }
    }
  } else {
    showToast(message?.message || message, "success");
  }
};

export const playNotificationSound = () => {
  const audio = new Audio("/notification.mp3");
  audio.play().catch((err) => {
    console.warn("Autoplay prevented until user interacts with page:", err);
  });
};

// utils/fileHelpers.js

export const FileHelper = {
  // Check if file is PDF
  isPDF: (file) => {
    if (!file) return false;

    // Check by MIME type
    if (file.mime_type === "application/pdf") return true;

    // Check by file extension
    if (file.file_url && file.file_url.toLowerCase().endsWith(".pdf"))
      return true;

    // Check by file name
    if (file.file_name && file.file_name.toLowerCase().endsWith(".pdf"))
      return true;

    return false;
  },

  // Check if file is image
  isImage: (file) => {
    if (!file) return false;

    // Check by MIME type
    if (file.mime_type && file.mime_type.startsWith("image/")) return true;

    // Check by file extension
    if (file.file_url) {
      const imageExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".bmp",
        ".webp",
        ".svg",
      ];
      return imageExtensions.some((ext) =>
        file.file_url.toLowerCase().endsWith(ext)
      );
    }

    return false;
  },

  // Get file type
  getFileType: (file) => {
    if (FileHelper.isPDF(file)) return "pdf";
    if (FileHelper.isImage(file)) return "image";
    return "other";
  },

  // PDF Icon Component
  PDFIcon: ({ size = 64, className = "" }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
        stroke="#dc3545"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 2V8H20"
        stroke="#dc3545"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 13H8"
        stroke="#dc3545"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 17H8"
        stroke="#dc3545"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 9H9H8"
        stroke="#dc3545"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),

  // File Preview Component
  FilePreview: ({ file, imageProps = {}, pdfProps = {} }) => {
    if (FileHelper.isPDF(file)) {
      return (
        <div className="pdf-preview">
          <FileHelper.PDFIcon size={80} />
          <p className="mb-0 mt-2">License File</p>
          <a
            href={file.file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-outline-primary mt-2"
          >
            View PDF
          </a>
        </div>
      );
    }

    if (FileHelper.isImage(file)) {
      return (
        <img
          src={file.file_url}
          width={200}
          alt="Document"
          style={{ maxHeight: "200px", objectFit: "contain" }}
          {...imageProps}
        />
      );
    }

    // Fallback for other file types
    return (
      <div className="file-preview">
        <div className="file-icon">📄</div>
        <p className="mb-0 mt-2">Document</p>
        <a
          href={file.file_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-outline-secondary mt-2"
        >
          Download
        </a>
      </div>
    );
  },
};

export default FileHelper;
