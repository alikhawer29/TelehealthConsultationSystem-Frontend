import axiosInstance from "../../Config/axiosConfig";

export const getOrderMedicationRequestListing = async (params) => {
    try {
        const { data } = await axiosInstance.get('/admin-api/medical-orders');
        return data.detail;
    } catch (error) {
        throw error.response
            ? error.response.data
            : { message: 'Unknown error occurred' };
    }
};

export const getOrderMedicationRequestDetails = async (id) => {
    try {
        const { data } = await axiosInstance.get(`/admin-api/medical-orders/${id}`);
        return data.detail;
    } catch (error) {
        throw error.response
            ? error.response.data
            : { message: 'Unknown error occurred' };
    }
};
export const updateOrderMedicationRequestStatus = async (id, data) => {
    try {
        const { data: response } = await axiosInstance.post(`/admin-api/medical-orders/${id}`, data);
        return response.detail;
    } catch (error) {
        throw error.response
            ? error.response.data
            : { message: 'Unknown error occurred' };
    }
};