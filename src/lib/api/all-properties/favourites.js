const BASE_URL = process.env.NEXT_PUBLIC_API_URL

export const addFavouriteProperty = async (data) => {
    const res = await fetch(`${BASE_URL}/api/favourites`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })

    if (!res.ok) {
        throw new Error("Property already exists in your favourites.");
    }
    console.log("response from add favourite",res);
    return await res.json();
}


// Get favourites by email in tenant dashboard--->home,
export const getFavouritesByEmail = async (email) => {
    const res = await fetch(`${BASE_URL}/api/tenant/favourites?email=${email}`);
    return await res.json();
}


// Remove favourite from tenant dashboard--->favourites
export const removeFromFavorites = async (id) => {
    const res = await fetch(`${BASE_URL}/api/tenant/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to remove favourite.");
    }

    return await res.json();
};

