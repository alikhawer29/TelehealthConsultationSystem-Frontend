import axiosInstance from "../../Config/axiosConfig";
import { buildFormData } from "../../Utils/helper";

// GET
export const getPhysicians = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/appointments/physicians', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  } 
};

export const getNurses = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/appointments/nurses', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const assignPhysicianApi = async (params) => {
  try {
    let fd = new FormData();
    buildFormData(fd, params);
    let { data } = await axiosInstance.post("/admin-api/appointments/physician", fd);
    return data;
  } catch (error) {
    throw error.response;
  }
};

// // DETAILS
// export const viewUser = async (id) => {
//   try {
//     const { data } = await axiosInstance.get(
//       `/admin-api/users/${id}`
//     );
//     return data.detail; // Assume this returns success obj
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };

// export const updateStatus = async (id) => {
//   try {
//     const response = await axiosInstance.post(`/admin-api/users/${id}`);
//     const {
//       data: { message, status, detail: { status_detail } },
//     } = response;
//     return { message, status, status_detail }; // Assume this returns the success object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };

// // User Appointments
// export const viewLogs = async (id, type) => {
//   try {
//     const { data } = await axiosInstance.get(
//       `/admin-api/users/services/${id}?service_type=${type}`
//     );
//     return data.detail; // Assume this returns success obj
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };

// export const getAppointmentListing = async (params) => {
//   try {
//     const { data } = await axiosInstance.get('/admin-api/users/services2', {
//       params,
//     });
//     return data.detail; // Assume this returns the listing object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };

