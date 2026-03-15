import axiosInstance from "../../Config/axiosConfig";

// GET
export const getSupplierListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/suppliers', {
      params,
    });
    return data.detail; // Assume this returns the listing object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

// DETAILS
export const viewSupplier = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/suppliers/${id}`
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
    const response = await axiosInstance.post(`/admin-api/suppliers/${id}`, { newStatus });
    const {
      data: { message, status, detail: { status_detail } },
    } = response;
    return { message, status, status_detail }; // Assume this returns the success object
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};
