"use client";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Image from "next/image";
import { Avatar } from "@heroui/react";
import ChangeUserRoleModal from "@/components/admin/users/ChangeUserRoleModal";
import DeleteUserModal from "@/components/admin/users/DeleteUserModal";
import { getUsers } from "@/lib/api/admin/admin";



export default function AllUsersPage() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedUser, setSelectedUser] = useState(null);
    const [roleModalOpen, setRoleModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await getUsers();
            // console.log("users from admin users page", data);
            setUsers(data);
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };


    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }


    return (
        <div className="bg-base-100 rounded-xl shadow border gorder-gray-400">

            <div className="p-5 border-b">
                <h2 className="text-2xl font-bold">
                    All Users
                </h2>
                <p>Total Users: {users.length}</p>
            </div>

            {/* table */}
            <div className="overflow-x-auto">

                <table className="table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th className="hidden md:flex">Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th className="hidden md:flex">Joined</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map(user => (
                            <tr key={user._id}>
                                <td>
                                    <div className="flex items-center gap-3">

                                        <Avatar className="hidden md:flex">
                                            <Avatar.Image alt="John Doe" src={user.image} />
                                            <Avatar.Fallback>JD</Avatar.Fallback>
                                        </Avatar>

                                        <div>
                                            <p className="font-bold">
                                                {user?.name}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="hidden md:flex">{user.email}</td>

                                <td>
                                    <span className={`badge badge-outline ${user?.role === 'tenant' ? 'badge-primary' : user.role === 'owner' ? 'badge-secondary' : 'badge-success'}`}>
                                        {user.role}
                                    </span>
                                </td>

                                <td>
                                    <span className={`badge badge-outline ${user.status === "Blocked"
                                        ? "badge-error"
                                        : "badge-success"
                                        }`}>
                                        {user.status || "Active"}
                                    </span>
                                </td>

                                <td className="hidden md:table-cell ">{user.createdAt?.slice(0, 10)}</td>

                                <td className="flex flex-col md:flex-row gap-2">
                                    <ChangeUserRoleModal
                                        user={user}
                                        onSuccess={fetchUsers}
                                    />

                                    <DeleteUserModal
                                        user={user}
                                        onSuccess={fetchUsers}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

