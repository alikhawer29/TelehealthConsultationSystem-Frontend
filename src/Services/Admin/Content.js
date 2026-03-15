import axiosInstance from "../../Config/axiosConfig";

export const getContentListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/site-information', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewContent = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/site-information/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


export const deleteContent = async (id) => {
  try {
    const response = await axiosInstance.delete(
      `/admin-api/site-information/${id}`
    );
    const {
      data: { message, status },
    } = response;
    return { message, status }; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


export const addContent = async (formData) => {
  try {
    const response = await axiosInstance.post(
      '/admin-api/site-information',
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


export const updateContent = async (id, params) => {
  try {
    const response = await axiosInstance.post(`/admin-api/site-information/${id}`, params);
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

