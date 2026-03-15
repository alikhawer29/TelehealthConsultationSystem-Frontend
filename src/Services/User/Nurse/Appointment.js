import axiosInstance from "../../../Config/axiosConfig";


export const getAppointmentListing = async (params) => { 
  try {
    const { data } = await axiosInstance.get('/nurse-api/appointments', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewAppointment = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/nurse-api/appointments/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const addNotes = async (id, formData) => {
  try {
    const response = await axiosInstance.post(`/nurse-api/appointments/notes/${id}`, formData);
    const {
      data: { message, status },
    } = response;
    return { message, status }; // Assume this returns the success object
  } catch (error) {
    throw error.response ? error.response.data : { message: "Unknown error occurred" };
  }
};

export const completeOrCancelBooking = async (id, formData, action) => {
  try {
    const response = await axiosInstance.post(`/nurse-api/appointments/status/${id}/${action}`, formData);
    const {
      data: { message, status },
    } = response;
    return { message, status }; // Assume this returns the success object
  } catch (error) {
    throw error.response ? error.response.data : { message: "Unknown error occurred" };
  }
};

// export const updateStatus = async (id) => {
//   try {
//     const response = await axiosInstance.post(`/nurse-api/advertisements/${id}/status`);
//     const {
//       data: { message, status },
//     } = response;
//     return { message, status }; // Assume this returns the success object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };
