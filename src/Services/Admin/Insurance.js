import axiosInstance from "../../Config/axiosConfig";
// import { buildFormData } from "../../Utils/helper";

export const getInsuranceListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/insurance', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const viewInsurance = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/insurance/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


export const updateStatus = async (id, newStatus) => {
  try {
    const response = await axiosInstance.post(`/admin-api/insurance/${id}/status/${newStatus}`);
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


// export const addAdvertisement = async (formData) => {
//   try {
//     const response = await axiosInstance.post(
//       '/admin-api/advertisements',
//       formData
//     );
//     const {
//       data: { message, status },
//     } = response;
//     return { message, status }; // Assume this returns the success object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };


// export const updateAdvertisement = async (id, params) => {
//   try {
//     let fd = new FormData();
//     buildFormData(fd, params);
//     const response = await axiosInstance.post(`/admin-api/advertisements/${id}`, fd);
//     const {
//       data: { message, status },
//     } = response;
//     return { message, status }; // Assume this returns the success object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };
