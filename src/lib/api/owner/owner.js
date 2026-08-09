const BASE_URL = process.env.NEXT_PUBLIC_API_URL

// get property by email in owner....
export const getPropertyByEmail = async (email) => {
    const res = await fetch(`${BASE_URL}/properties/byEmail?email=${email}`);
    const data = await res.json();
    // console.log("get Property By Email", data);
    return data;
}


// dalete property from owner my property page---
export const deleteProperty = async (id) => {
    const res = await fetch(`${BASE_URL}/api/properties/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "Application/json",
        },
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }
    return await res.json();
};


// update property from owner my property page---
export const updateProperty = async (id, updatedData) => {
    const res = await fetch(`${BASE_URL}/api/properties/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "Application/json",
        },
        body: JSON.stringify(updatedData),
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }
    return await res.json();
};


export const getAnalyticsByEmail = async (email) => {
    const res = await fetch(`${BASE_URL}/analytics?email=${email}`);

    const data = await res.json();
    // console.log('analytics data', data);

    if (!res.ok) {
        throw new Error(data.message);
    }
    return data;
}

