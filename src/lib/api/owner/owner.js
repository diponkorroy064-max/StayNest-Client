const BASE_URL = process.env.NEXT_PUBLIC_API_URL


// get analytics by email in owners dashboard--->home
export const getAnalyticsByEmail = async (email) => {
    const res = await fetch(`${BASE_URL}/api/owner/analytics?email=${email}`);

    const data = await res.json();
    // console.log('analytics data', data);

    if (!res.ok) {
        throw new Error(data.message);
    }
    return data;
}


// get property by email in owner--->
export const getPropertyByEmail = async (email) => {
    const res = await fetch(`${BASE_URL}/api/owner/properties?email=${email}`);
    const data = await res.json();
    // console.log("get Property By Email", data);
    return data;
}


// create a property in owner dashboard--->add property
export const createProperty = async (propertyData) => {
    const res = await fetch(`${BASE_URL}/api/owner`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(propertyData),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to create property");
    }

    return data;
};


// update property from owner my property page--->
export const updateProperty = async (id, updatedData) => {
    const res = await fetch(`${BASE_URL}/api/owner/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }
    return await res.json();
};



// dalete property from owner dashboard--->My property
export const deleteProperty = async (id) => {
    const res = await fetch(`${BASE_URL}/api/owner/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }
    return await res.json();
};



