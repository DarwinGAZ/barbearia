"use server";

import { getServerApi } from "@/lib/server-api";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { useRouter } from "next/router";

const router = useRouter();

export async function registerAction(prevState: any, formData: FormData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
    const phone = formData.get("phone");

    const api = await getServerApi();

    try {
        const res = await api.post("api/users/", {
            name,
            email,
            password,
            phone,
        });

        const { data, error } = res.data;

        if (error) {
            return error;
        }

        router.back();
    } catch (error) {}
}

export async function loginAction(prevState: any, formData: FormData) {
    const email = formData.get("email");
    const password = formData.get("password");

    const api = await getServerApi();

    try {
        const res = await api.post("api/auth/login", {
            email,
            password,
        });

        const { data, error } = res.data;

        if (error) {
            return error;
        }

        const token = data.token;

        if (!token) return { error: "Token not recived from server" };

        const cookieStore = await cookies();
        cookieStore.set("session_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 24 * 7,
            path: "/",
        });
    } catch (error: any) {
        const errorMessage =
            error.response?.data?.error || error.message || "Login Failed";
        return { error: errorMessage };
    }

    router.back();
}

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("session_token");
    redirect("/");
}
