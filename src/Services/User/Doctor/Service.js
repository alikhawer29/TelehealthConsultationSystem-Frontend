// import axiosInstance from "../../Config/axiosConfig";
// import { buildFormData } from "../../Utils/helper";

// export const getServiceListing = async (params) => {
//   try {
//     const { data } = await axiosInstance.get('/admin-api/services', {
//       params,
//     });
//     return data.detail; // Assume this returns the listing object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' }; 
//   }
// };

// export const viewService = async (id) => {
//   try {
//     const { data } = await axiosInstance.get(
//       `/admin-api/services/${id}`
//     );
//     return data.detail; // Assume this returns success obj
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };


// export const updateStatus = async (id) => {
//   try {
//     const response = await axiosInstance.post(`/admin-api/services/${id}/status`);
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


// export const addService = async (formData) => {
//   try {
//     let fd = new FormData();
//     buildFormData(fd, formData);
//     const response = await axiosInstance.post(
//       '/admin-api/services',
//       fd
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


// export const updateService = async (id, params) => {
//   try {
//     let fd = new FormData();
//     buildFormData(fd, params);
//     const response = await axiosInstance.post(`/admin-api/services/${id}`, fd);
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
