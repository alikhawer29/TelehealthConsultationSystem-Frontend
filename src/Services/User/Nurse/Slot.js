// import axiosInstance from "../../Config/axiosConfig";
// import { buildFormData } from "../../Utils/helper";

// export const getSlotListing = async (params) => {
//   try {
//     const { data } = await axiosInstance.get('/admin-api/slots', {
//       params,
//     });
//     return data.detail; // Assume this returns the listing object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };

// export const viewSlot = async (id) => {
//   try {
//     const { data } = await axiosInstance.get(
//       `/admin-api/slots/${id}`
//     );
//     return data.detail; // Assume this returns success obj
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };

// export const services = async (id) => {
//   try {
//     const { data } = await axiosInstance.get(
//       `/admin-api/slots/services`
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
//     const response = await axiosInstance.post(`/admin-api/slots/${id}/status`);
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


// export const addSlot = async (formData) => {
//   try {
//     let fd = new FormData();
//     buildFormData(fd, formData);
//     const response = await axiosInstance.post(
//       '/admin-api/slots',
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


// export const updateSlot = async (id, params) => {
//   try {
//     let fd = new FormData();
//     buildFormData(fd, params);
//     const response = await axiosInstance.post(`/admin-api/slots/${id}`, fd);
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
