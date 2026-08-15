import { headers } from "next/headers";
import { auth } from "../auth";
import { redirect } from "next/navigation";


//***calling get session on the server----->
export const getUserSession = async () => {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    // console.log("SESSION", session);
    return session?.user || null;
};


//***getting token from session----->
// export const getUserToken = async () => {
//     const session = await auth.api.getSession({
//         headers: await headers()
//     })
//     return session?.session?.token || null;
// }


export const requireRole = async (role) => {
    const user = await getUserSession();
    if (!user) {
        redirect('/login');
    }

    if (user?.role !== role) {
        redirect('/unauthorized');
    }
    return user;
};

