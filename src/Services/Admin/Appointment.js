import axiosInstance from "../../Config/axiosConfig";
// import { buildFormData } from "../../Utils/helper";

export const getAppointmentListing = async (params) => {
  try {
    const { data } = await axiosInstance.get("/admin-api/appointments", {
      params,
    });
    return data.detail;
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: "Unknown error occurred" };
  }
};

export const viewAppointment = async (id) => {
  try {
    const { data } = await axiosInstance.get(`/admin-api/appointments/${id}`);
    return data.detail;
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: "Unknown error occurred" };
  }
};

export const appointmentNotification = async (id) => {
  try {
    const { data } = await axiosInstance.get(`/admin-api/appointments/notifications/${id}`);
    return data.detail;
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: "Unknown error occurred" };
  }
};

// export const updateStatus = async (id) => {
//   try {
//     const response = await axiosInstance.post(
//       `/admin-api/advertisements/${id}/status`
//     );
//     const {
//       data: { message, status },
//     } = response;
//     return { message, status };
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: "Unknown error occurred" };
//   }
// };

// export const addAdvertisement = async (formData) => {
//   try {
//     const response = await axiosInstance.post(
//       "/admin-api/advertisements",
//       formData
//     );
//     const {
//       data: { message, status },
//     } = response;
//     return { message, status }; // Assume this returns the success object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: "Unknown error occurred" };
//   }
// };

// export const updateAdvertisement = async (id, params) => {
//   try {
//     let fd = new FormData();
//     buildFormData(fd, params);
//     const response = await axiosInstance.post(
//       `/admin-api/advertisements/${id}`,
//       fd
//     );
//     const {
//       data: { message, status },
//     } = response;
//     return { message, status }; // Assume this returns the success object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: "Unknown error occurred" };
//   }
// };
