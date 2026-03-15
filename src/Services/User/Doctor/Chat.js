import axiosInstance from "../../../Config/axiosConfig";

export const getChatListing = async (params) => {
  try {
    // /doctor-api/chats
    const { data } = await axiosInstance.get('/doctor-api/zoho/get/chat', {
      params,
    });
    return data;//.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewChat = async (id) => {
  try {
    // `/doctor-api/chats/${id}`
    const { data } = await axiosInstance.get(
      `/doctor-api/zoho/get/conversation/${id}`
    );
    return data; //.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const createChat = async (formData) => {
  try {
    const response = await axiosInstance.post(
      '/doctor-api/chats',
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
    // '/doctor-api/chats/send',
    const response = await axiosInstance.post(
      '/doctor-api/zoho/chat/send',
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