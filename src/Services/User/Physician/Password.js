// import axiosInstance from "../../../Config/axiosConfig";

// export const forgotPassword = async (formData) => {
//   try {
//     const response = await axiosInstance.post(
//       '/physician-api/password-recovery/verify-email',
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


// export const verifyCode = async (formData) => {
//   try {
//     const response = await axiosInstance.post(
//       '/physician-api/password-recovery/verify-code',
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

// export const password = async (formData) => {
//   try {
//     const response = await axiosInstance.post(
//       '/physician-api/password-recovery/update-password',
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
