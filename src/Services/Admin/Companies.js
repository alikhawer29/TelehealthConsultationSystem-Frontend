import axiosInstance from "../../Config/axiosConfig";


export const getCompanyListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/delivery-company', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

