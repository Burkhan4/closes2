import axiosInstance from "../assets/config/axios.config";

class ProductService {
    constructor(api){
        this.api = api;
    }

    async getProduct(page = 1, limit = 8, filters = {}){
        const params = new URLSearchParams({
            page: String(page),
            limit: String(limit),
        });

        if (filters.priceFrom != null && filters.priceFrom !== "") {
            params.set("price-from", String(filters.priceFrom));
        }
        if (filters.priceTo != null && filters.priceTo !== "") {
            params.set("price-to", String(filters.priceTo));
        }
        if (filters.colors) {
            params.set("colors", filters.colors);
        }
        if (filters.type) {
            params.set("type", filters.type);
        }
        if (filters.size) {
            params.set("size", filters.size);
        }
        if (filters["dress-style"]) {
            params.set("dress-style", filters["dress-style"]);
        }
        if (filters.sort) {
            params.set("sort", filters.sort);
        }

        const res = await this.api.get(`/products?${params.toString()}`);
        return {
            products: res.data?.products || [],
            count: res.data?.count || 0,
        };
    }

    async getProductById(id){
        if (!id) {
            throw new Error("Id yo'q!")
        }
        const res = await this.api.get("/products/" + id);
        return res.data;
    }
}

export default new ProductService(axiosInstance);