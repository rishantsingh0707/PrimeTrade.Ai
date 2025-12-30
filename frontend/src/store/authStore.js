import { create } from "zustand";
import api from "../lib/api";

export const useAuthStore = create((set) => ({
    user: null,
    token: localStorage.getItem("token"),

    login: async (data) => {
        const res = await api.post("/users/login", data);
        localStorage.setItem("token", res.data.token);
        set({ token: res.data.token });
    },

    logout: () => {
        localStorage.removeItem("token");
        set({ token: null, user: null });
    },
}));
