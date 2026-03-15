import axiosInstance from "../../../Config/axiosConfig";

// GET
export const getNurseNotifications = async (params) => {
  try {
    const { data } = await axiosInstance.get('/nurse-api/notifications', {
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
export const editNurseNotification = async (id) => {
  try {
    const response = await axiosInstance.post(
      `/nurse-api/notifications/${id}`);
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

