import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

export const getProducts = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            error.message ||
            "Failed to fetch products",
            { cause: error }
        );
    }
};