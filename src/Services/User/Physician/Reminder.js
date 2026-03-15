import axiosInstance from "../../../Config/axiosConfig";
import { buildFormData } from "../../../Utils/helper";

export const getReminderSetting = async () => {
  try {
    const { data } = await axiosInstance.get('/physician-api/reminders');
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};
 
export const addReminder = async (formData) => {
  try {
    const response = await axiosInstance.post(
      '/physician-api/reminders',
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

// export const updateAdvertisement = async (id, params) => {
//   try {
//     let fd = new FormData();
//     buildFormData(fd, params);
//     const response = await axiosInstance.post(`/physician-api/advertisements/${id}`, fd);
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
