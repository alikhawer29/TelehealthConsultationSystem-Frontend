import axiosInstance from "../../../Config/axiosConfig";

// GET
export const getDoctorNotifications = async (params) => {
  try {
    const { data } = await axiosInstance.get('/doctor-api/notifications', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

//MARK READ
export const editDoctorNotification = async (id) => {
  try {
    const response = await axiosInstance.post(
      `/doctor-api/notifications/${id}`);
    const {
      data: { message, status },
    } = response;
    return { message, status }; // Assume this returns the success object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

