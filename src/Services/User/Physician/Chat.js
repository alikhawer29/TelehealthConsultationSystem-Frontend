import axiosInstance from "../../../Config/axiosConfig";

export const getChatListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/physician-api/chats', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewChat = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/physician-api/chats/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const createChat = async (formData) => {
  try {
    const response = await axiosInstance.post(
      '/physician-api/chats',
      formData
    );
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

export const createMessage = async (formData) => {
  try {
    const response = await axiosInstance.post(
      '/physician-api/chats/send',
      formData
    );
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
