import axios from "axios";
import axiosInstance from "../../Config/axiosConfig";
import { buildFormData } from "../../Utils/helper";

export const updateProfile = async (params) => {
  try {
    let fd = new FormData();
    buildFormData(fd, params);
    let { data } = await axiosInstance.post("/admin-api/account", fd);
    return data;
  } catch (error) {
    throw error.response;
  }
};


export const passwordUpdate = async (credentials) => {
  try {
    const response = await axiosInstance.post(
      '/admin-api/account/change-password',
      credentials
    );
    const {
      data: { message, status },
    } = response;
    return { message, status }; // Assume this returns the user object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const fetchStates = async (params) => {
  try {
    let { data } = await axios.get(`/general/states?country_id=233`);
    return data.detail;
  } catch (error) {
    throw error.response;
  }
};

// export const fetchState = async (params) => {
//   try {
//     let { data } = await axios.get(`/general/states?country_id=233`);
//     return data.detail;
//   } catch (error) {
//     throw error.response;
//   }
// };

// export const fetchSuppliers = async () => {
//   try {
//     let { data } = await axios.get("/general/suppliers");
//     return data?.detail;
//   } catch (error) {
//     throw error.response;
//   }
// };

// export const fetchCities = async (params) => {
//   try {
//     let { data } = await axios.get(`/general/cities?state_id=${params}`);
//     return data.detail;
//   } catch (error) {
//     throw error.response;
//   }
// };

// export const fetchCounties = async (params) => {
//   try {
//     let { data } = await axios.get(`/general/counties?state_id=${params}`);
//     return data.detail;
//   } catch (error) {
//     throw error.response;
//   }
// };

// export const fetchLocation = async (params = {}) => {
//   try {
//     let { data } = await axios.get(`/general/locations?search=${params}`);
//     return data.detail;
//   } catch (error) {
//     throw error.response;
//   }
// };

// export const fetchProducts = async (params = {}) => {
//   try {
//     let { data } = await axios.get("/general/products", { params });
//     return data.detail;
//   } catch (error) {
//     throw error.response;
//   }
// };
