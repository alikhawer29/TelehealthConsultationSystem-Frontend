import axiosInstance from "../../../Config/axiosConfig";
import { buildFormData } from "../../../Utils/helper";


export const getAppointmentListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/doctor-api/appointments', {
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
      `/doctor-api/appointments/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

// export const updateStatus = async (id) => {
//   try {
//     const response = await axiosInstance.post(`/doctor-api/advertisements/${id}/status`);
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

export const addNotes = async (id, formData) => {
  try {
    const response = await axiosInstance.post(`/doctor-api/appointments/notes/${id}`, formData);
    const {
      data: { message, status },
    } = response;
    return { message, status }; // Assume this returns the success object
  } catch (error) {
    throw error.response ? error.response.data : { message: "Unknown error occurred" };
  }
};

export const startOrCancelBooking = async (id, formData, action) => {
  try {
    const response = await axiosInstance.post(`/doctor-api/appointments/status/${id}/${action}`, formData);
    const {
      data: { message, status, detail },
    } = response;
    return { message, status, detail }; // Assume this returns the success object
  } catch (error) {
    throw error.response ? error.response.data : { message: "Unknown error occurred" };
  }
};

// export const createCall = async (formData) => {
//   try {
//     let fd = new FormData();
//     buildFormData(fd, formData);
//     // Replace with the API endpoint that generates the token
//     const response = await axiosInstance.post('/doctor-api/appointments/generate-token', fd);
//     const {
//       data: { message, status, detail },
//     } = response;
//     return { message, status, detail }; // Return token and channel name to use in the call page
//   } catch (error) {
//     throw error.response ? error.response.data : { message: "Unknown error occurred" };
//   }
// };

export const addPrescription = async (formData) => {
  try {
    const response = await axiosInstance.post(`/doctor-api/prescriptions`, formData);
    const {
      data: { message, status },
    } = response;
    return { message, status }; // Assume this returns the success object
  } catch (error) {
    throw error.response ? error.response.data : { message: "Unknown error occurred" };
  }
};
