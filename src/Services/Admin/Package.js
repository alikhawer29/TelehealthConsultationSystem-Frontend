import axiosInstance from "../../Config/axiosConfig";
import { buildFormData } from "../../Utils/helper";


// GET
export const getPackageListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/packages', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewPackage = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/packages/${id}`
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
    const response = await axiosInstance.post(`/admin-api/packages/${id}/status`);
    const {
      data: { message, status, detail: { status_detail } },
    } = response;
    return { message, status, status_detail }; // Assume this returns the success object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


export const updatePackage = async (id, params) => {
  try {
    let fd = new FormData();
    buildFormData(fd, params);
    const response = await axiosInstance.post(`/admin-api/packages/${id}`, fd);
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

// DELETE
export const deletePackage = async (id) => {
  try {
    const response = await axiosInstance.delete(
      `/admin-api/packages/${id}`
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

export const addPackage = async (formData) => {
  try {
    const response = await axiosInstance.post(
      '/admin-api/packages',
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
