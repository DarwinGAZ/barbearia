import { getServerApi } from "@/lib/server-api";

export const categoryService = {
    getAllCategories: async (includeParamsCount: boolean = false) => {
        try {
            const api = await getServerApi();
            const res = await api.get("/api/categories", {
                params: { includeParamsCount },
            });
            return res.data;
        } catch (error) {
            return { error: "Erro ao buscar caegorias", data: null };
        }
    },
};
