import axiosInstance from "../../Config/axiosConfig";
import { buildFormData } from "../../Utils/helper";

export const createReport = async (params, filterss) => {
  try {
    let fd = new FormData();
    buildFormData(fd, params);
    Object.keys(filterss).forEach((key) => fd.append(key, filterss[key]));
    const { data } = await axiosInstance.post(
      '/admin-api/query-report/columns',
      fd
    );
    return data; // Assume this returns the success object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};
