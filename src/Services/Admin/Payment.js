import axiosInstance from "../../Config/axiosConfig";

export const getPaymentListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/payments', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const getEarnings = async (type) => {
  try {
    const { data } = await axiosInstance.get(`/admin-api/payments/earnings?type=${type}`);
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

