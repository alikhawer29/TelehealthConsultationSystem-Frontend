import { buildFormData } from "../../Utils/helper";
import axiosInstance from "../../Config/axiosConfig";
import { useQuery } from "@tanstack/react-query";


// GET
export const getCommissionListing = async (params = {}) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/commission', {
      params
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const useFetchCommission = (params = {}) => {
  return useQuery({
    queryKey: ["commissions", params],
    queryFn: () => getCommissionListing(params), // Use your service function here
  });
};

export const fetchCommissionDetails = async (id) => {
  try {
    let { data } = await axiosInstance.get(`/admin-api/commission/${id}`);
    return data.detail;
  } catch (error) {
    throw error.response;
  }
};

export const updateCommission = async (params) => {
  try {
    let fd = new FormData();
    buildFormData(fd, params);
    const response = await axiosInstance.post(`/admin-api/commission/default`, fd);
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

export const updateSupplierCommission = async (params) => {
  try {
    let fd = new FormData();
    buildFormData(fd, params);
    const response = await axiosInstance.post(`/admin-api/commission/update`, fd);
    const {
      data: { message, status },
    } = response;
    return { message, status };
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};
