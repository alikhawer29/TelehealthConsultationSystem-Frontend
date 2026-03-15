import axiosInstance from "../../../Config/axiosConfig";
import { buildFormData } from "../../../Utils/helper";

export const getMedicalRecordListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/doctor-api/prescriptions', {
      params,
    });
    return data.data; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewMedicalRecord = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/doctor-api/prescriptions/${id}`
    );
    return data.data; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const deleteMedicalRecord = async (id) => {
  try {
    const { data } = await axiosInstance.delete(`/doctor-api/prescriptions/${id}`);
    return data.detail;
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: "Unknown error occurred" };
  }
};


export const addMedical = async (formData) => {
  try {
    let fd = new FormData();
    buildFormData(fd, formData);
    const response = await axiosInstance.post(`/doctor-api/prescriptions`, fd);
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

export const patients = async () => {
  try {
    const { data } = await axiosInstance.get(
      `/doctor-api/prescriptions/patients`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};