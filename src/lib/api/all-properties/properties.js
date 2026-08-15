const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://staynest-server-beta.vercel.app"


export const getPropertiesData = async () => {
    const res = await fetch(`${BASE_URL}/api/properties`);
    if (!res.ok) {
        throw new Error("Failed to fetch properties");
    }
    const data = await res.json();
    return data;
}


// Get recently added properties---
export const getRecentlyAddedProperties = async () => {
    const res = await fetch(`${BASE_URL}/api/properties/recently-added`);
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to load recent properties");
    }
    return data;
};



export const getPropertyById = async (id) => {
    const res = await fetch(`${BASE_URL}/api/properties/${id}`);

    if (!res.ok) {
        throw new Error("Failed to fetch property");
    }
    return res.json();
};

