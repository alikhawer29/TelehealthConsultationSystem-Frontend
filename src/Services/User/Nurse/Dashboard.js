import axiosInstance from "../../../Config/axiosConfig";

// GET CARD
export const getDashboardData = async (params) => {
  try {
    const { data } = await axiosInstance.get('/nurse-api/account/home', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const getCharts = async (endpoint, params = {}) => {
  try {
    const { data } = await axiosInstance.get(`/nurse-api/charts/${endpoint}`, { params });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


export const getDashboardCalender = async (params) => {
  try {
    const { data } = await axiosInstance.get('/nurse-api/appointments/calender', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


