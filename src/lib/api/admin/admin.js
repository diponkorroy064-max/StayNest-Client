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


// get all users in admin dashboard users page---
export const getUsers = async () => {
    const res = await fetch(`${BASE_URL}/api/admin/users`);

    if (!res.ok) {
        throw new Error("Failed to fetch users");
    }

    return await res.json();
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


// get all properties in admin dashboard properties page--->
export const getAllProperties = async () => {
    const res = await fetch(`${BASE_URL}/api/admin/properties`);
    if (!res.ok) {
        throw new Error("Failed to fetch properties");
    }
    const data = await res.json();
    return data;
}


// update property-status from admin dashboard properties page--->
export const updatePropertyStatus = async (id, status, rejectionFeedback = "") => {
    const res = await fetch(`${BASE_URL}/api/admin/properties/${id}/status`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                status,
                rejectionFeedback,
            }),
        }
    );
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || "Failed to update property status");
    }
    return data;
};


// delete properties from admin dashboard properties page--->
export const deleteProperty = async (id) => {
    const res = await fetch(`${BASE_URL}/api/admin/properties/${id}`,
        {
            method: "DELETE",
        }
    );

    const data = await res.json();

    if (!res.ok) {
        throw new Error(
            data.message || "Failed to delete property"
        );
    }
    return data;
};



// =========================================================
// Mark property as booked in admin dashboard--->bookings
// =========================================================
export const updatePropertyBookingStatus = async( propertyId, bookingStatus) => {
    const res = await fetch(`${BASE_URL}/api/admin/properties/${propertyId}/booking-status`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                bookingStatus,
            }),
        }
    );
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || "Failed to update booking status");
    }
    return data;
};






