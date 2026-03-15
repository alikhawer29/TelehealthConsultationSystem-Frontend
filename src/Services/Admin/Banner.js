import axiosInstance from "../../Config/axiosConfig";
import { buildFormData } from "../../Utils/helper";

export const getBannerListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/banner', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewBanner = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/banner/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


export const updateStatus = async (id) => {
  try {
    const response = await axiosInstance.post(`/admin-api/banner/${id}/status`);
    const {
      data: { message, status, detail },
    } = response;
    return { message, status, detail }; // Assume this returns the success object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


export const addBanner = async (formData) => {
  try {
    let fd = new FormData();
    buildFormData(fd, formData);
    const response = await axiosInstance.post(
      '/admin-api/banner',
      fd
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


export const updateBanner = async (id, params) => {
  try {
    let fd = new FormData();
    buildFormData(fd, params);
    const response = await axiosInstance.post(`/admin-api/banner/${id}`, fd);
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

export const deleteBanner = async (id) => {
  try {
    const response = await axiosInstance.delete(
      `/admin-api/banner/${id}`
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
