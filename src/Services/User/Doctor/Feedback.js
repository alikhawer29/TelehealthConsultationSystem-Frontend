// import axiosInstance from "../../Config/axiosConfig";
// import { buildFormData } from "../../Utils/helper";

// export const getFeedbackListing = async (params) => {
//   try {
//     const { data } = await axiosInstance.get('/admin-api/feedback', {
//       params,
//     });
//     return data.detail; // Assume this returns the listing object
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// }; 

// export const viewFeedback = async (id) => {
//   try {
//     const { data } = await axiosInstance.get(
//       `/admin-api/feedback/${id}`
//     );
//     return data.detail; // Assume this returns success obj
//   } catch (error) {
//     throw error.response
//       ? error.response.data
//       : { message: 'Unknown error occurred' };
//   }
// };

// export const createFeedback = async (id, params) => {
//   try {
//     let fd = new FormData();
//     buildFormData(fd, params);
//     let { data } = await axiosInstance.post(`/feedback/${id}`, fd);
//     return data;
//   } catch (error) {
//     throw error.response;
//   }
// };

// export const addFeedback = async (id, formData) => {
//   try {
//     const response = await axiosInstance.post(
//       `/admin-api/feedback/${id}`,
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
