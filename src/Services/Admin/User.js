import axiosInstance from "../../Config/axiosConfig";

// GET
export const getUserListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/users', { 
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

// DETAILS
export const viewUser = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/users/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const updateStatus = async (id) => {
  try {
    const response = await axiosInstance.post(`/admin-api/users/${id}`);
    const {
      data: { message, status, detail: { status_detail } },
    } = response;
    return { message, status, status_detail }; // Assume this returns the success object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

// User Appointments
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

export const getAppointmentListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/users/services2', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

