const BASE_URL = process.env.NEXT_PUBLIC_API_URL;


// get a single user in the every profile---
export const getUserProfile = async (email) => {
    const res = await fetch(`${BASE_URL}/api/users/profile?email=${email}`);

    if (!res.ok) {
        throw new Error("Failed to load profile");
    }
    return await res.json();
};


// update user profile from each user profile---
export const updateUserProfile = async (id, data) => {
    const res = await fetch(`${BASE_URL}/api/users/profile/${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "Application/json",
            },
            body: JSON.stringify(data),
        }
    );

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }
    return await res.json();
};


