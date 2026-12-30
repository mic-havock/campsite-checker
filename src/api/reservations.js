import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;
export const createReservation = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/reservations`, data);
    return response.data;
  } catch (error) {
    console.error("Error creating reservation:", error);
    throw error.response?.data || error.message;
  }
};

export const createBulkReservations = async (reservations) => {
  try {
    const response = await axios.post(`${BASE_URL}/reservations/bulk`, {
      reservations,
    });
    return response.data;
  } catch (error) {
    console.error("Error creating bulk reservations:", error);
    throw error.response?.data || error.message;
  }
};
