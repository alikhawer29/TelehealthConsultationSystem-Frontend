import axiosInstance from "../../Config/axiosConfig";

// GET
export const getHealthcareListing = async (params) => {
  try {
    const { data } = await axiosInstance.get('/admin-api/health-professional', {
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
export const viewHealthcare = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/health-professional/${id}`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const updateStatus = async (id) => {
  try {
    const response = await axiosInstance.post(`/admin-api/health-professional/${id}`);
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

// User Appointments
export const viewAppointmentLogs = async (params) => {
  try {
    // const params = {
    //   service_type: type,
    //   ...filters, // Include any additional filters dynamically
    //   page: pagination?.page || 1, // Default to page 1
    //   per_page: pagination?.per_page || 10, // Default per_page
    // };

    // const { data } = await axiosInstance.get(
    //   `/admin-api/health-professional/appointment/${id}`,
    //   { params }
    // );
    const { data } = await axiosInstance.get('/admin-api/health-professional/appointment', {
      params,
    });

    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};


export const addHealthCare = async (formData) => {
  try {
    const response = await axiosInstance.post(
      '/admin-api/health-professional',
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

export const updateHealthCare = async (id, formData) => {
  try {
    const response = await axiosInstance.post(
      `/admin-api/health-professional/${id}/update`,
      formData
    );
    const {
      data: { message, status },
    } = response;
    return { message, status }; // Success response
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: "Unknown error occurred" };
  }
};


export const getLanguages = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/general/languages`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};

export const getSpeciality = async (id) => {
  try {
    const { data } = await axiosInstance.get(
      `/admin-api/general/specialities`
    );
    return data.detail; // Assume this returns success obj
  } catch (error) {
    throw error.response
      ? error.response.data
      : { message: 'Unknown error occurred' };
  }
};