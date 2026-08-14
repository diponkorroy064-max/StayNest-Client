const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const getToken = () => {
    if (typeof window === "undefined") {
        return null;
    }
    return localStorage.getItem("staynest_token");
};

export const authHeaders = (includeJson = false) => {
    const token = getToken();
    console.log("token", token);

    if (!token) {
        throw new Error("Authentication token not found");
    }

    return {
        ...(includeJson && {
            "Content-Type": "application/json",
        }),
        Authorization: `Bearer ${token}`,
    };
};
