const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// get all stats in admin dashboard page---
export const getAdminAnalytics = async () => {
    const res = await fetch(`${BASE_URL}/api/admin/analytics`);

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data?.message || "Failed to fetch analytics");
    }

    return data;
};


// update user role in admin dashboard users page---
export const updateUserRole = async (id, role) => {
    const res = await fetch(`${BASE_URL}/api/admin/users/${id}/role`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ role }),
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }

    return await res.json();
};


// delete user in admin dashboard users page---
export const deleteUser = async (id) => {
    const res = await fetch(`${BASE_URL}/api/admin/users/${id}`, {
        method: "DELETE",
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }
    return await res.json();
};
