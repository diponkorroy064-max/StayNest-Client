const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// 1. Store Final Booking Pipeline Logs--->
export const saveBookingInfo = async (bookingData) => {
    const res = await fetch(`${BASE_URL}/api/tenant/bookings`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error(
            data.message || `Booking failed. Status: ${res.status}`
        );
    }
    return data;
};


// 2. Getting Email based Booking data in tenant dashboard--->home, my-bookings, payment-history---> 
export const getBookingsByEmail = async (email) => {
    const res = await fetch(`${BASE_URL}/api/tenant/bookings?email=${email}`);

    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || `API exception error returned execution: ${res.status}`);
    }
    return data;
};


// 3. Update booking data--->
export const updateBookingStatus = async (bookingId, bookingStatus) => {
    const res = await fetch(`${BASE_URL}/api/owner/${bookingId}/bookingStatus`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ bookingStatus }),
    });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message);
    }
    return data;
};


// 4. get all bookings in admin dashboard--->users
export const getBookings = async () => {
    const res = await fetch(`${BASE_URL}/api/admin/bookings`);

    if (!res.ok) {
        throw new Error("Failed to fetch bookings");
    }
    return await res.json();
};



