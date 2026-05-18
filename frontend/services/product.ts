import { getServerApi } from "@/lib/server-api";

export const productService = {
    getAllProducts: async () => {
        try {
            const api = await getServerApi();
            const res = await api.get("/api/products/");
            console.log(res.data);
            return res.data;
        } catch (error) {
            return { error: "Erro ao buscar caegorias", data: null };
        }
    },
};
