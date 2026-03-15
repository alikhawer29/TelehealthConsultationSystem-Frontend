import axiosInstance from "../../../Config/axiosConfig";
import { buildFormData } from "../../../Utils/helper";

export const updateProfile = async (params) => {
  try {
    let fd = new FormData();
    buildFormData(fd, params);
    let { data } = await axiosInstance.post("/doctor-api/account", fd);
    return data;
  } catch (error) {
    throw error.response;
  }
};


export const passwordUpdate = async (credentials) => {
  try {
    const response = await axiosInstance.post(
      '/doctor-api/account/change-password',
      credentials
    );
    const {
      data: { message, status },
    } = response;
    return { message, status }; // Assume this returns the doctor object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const getLanguages = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/doctor-api/general/languages`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const getSpeciality = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/doctor-api/account/specialities`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};
