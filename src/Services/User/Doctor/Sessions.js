import axiosInstance from "../../../Config/axiosConfig";

export const getSessionsListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/doctor-api/sessions', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewSessions = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/doctor-api/sessions/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


