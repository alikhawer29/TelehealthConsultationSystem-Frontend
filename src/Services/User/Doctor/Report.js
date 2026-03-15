import axiosInstance from "../../../Config/axiosConfig";
import { buildFormData } from "../../../Utils/helper";


export const getReportListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/doctor-api/reports', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewReport = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/doctor-api/reports/${id}`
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
    const response = await axiosInstance.post(`/doctor-api/reports/${id}`);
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


export const addReport = async (formData) => {
  try {
    let fd = new FormData();
    buildFormData(fd, formData);
    const response = await axiosInstance.post(
      '/admin-api/reports',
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


export const updateReport = async (id, params) => {
  try {
    let fd = new FormData();
    buildFormData(fd, params);
    const response = await axiosInstance.post(`/admin-api/reports/${id}`, fd);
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

export const labServices = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/reports/services`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};
