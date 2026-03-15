import axiosInstance from "../../Config/axiosConfig";

export const getQuotationListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/quotations', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewQuotation = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/quotations/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

