import api from "@/lib/api";

export const handleLogout = async () => {
    try {
        await api.post("/api/logout");
    } catch (error) {
        console.error("Logout API Error:", error);
    } finally {
        localStorage.removeItem("user");
        localStorage.removeItem("permissions");

        document.cookie =
            "role=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

        // Only redirect if we are not already on login
        if (window.location.pathname !== "/login") {
            window.location.href = "/login";
        }
    }
};

export const checkAuthentication = async () => {
    try {
        const response = await api.get("/api/user");

        if (!response.data?.status) {
            // Don't logout/redirect repeatedly on login page
            if (window.location.pathname !== "/login") {
                await handleLogout();
            }

            return false;
        }

        return true;
    } catch (error: any) {
        if (error?.response?.status === 401) {
            // Don't redirect if already on login page
            if (window.location.pathname !== "/login") {
                await handleLogout();
            }
        }

        return false;
    }
};
