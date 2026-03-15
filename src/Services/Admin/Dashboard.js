import axiosInstance from "../../Config/axiosConfig";

// GET CARD
export const getDashboardData = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/account/home', {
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
    const { data } = await axiosInstance.get(`/admin-api/charts/${endpoint}`, { params });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


// GET USER CHART
export const getUserChart = async (params) => {
  try {
    const { data } = await axiosInstance.get(`/admin-api/charts/user?role=${params}`);
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

// GET EARNING CHART
export const getEarningChart = async (params) => {
  try {
    const { data } = await axiosInstance.get(`/admin-api/charts/payment?type=${params}`);
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const getDashboardCalender = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/account/calender', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

