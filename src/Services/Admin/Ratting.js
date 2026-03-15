import axiosInstance from "../../Config/axiosConfig";

export const getRatingListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/reviews', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewRating = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/reviews/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

