"use client";
import { AlertDialog, Button } from "@heroui/react";
import { TrashBin } from "@gravity-ui/icons";
import { useState } from "react";
import { toast } from "react-toastify";
import { deleteUser } from "@/lib/api/admin/admin";


export default function DeleteUserModal({ user, onSuccess }) {
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        if (!user?._id) return;

        try {
            setLoading(true);
            await deleteUser(user._id);

            toast.success("User deleted successfully");

            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Failed to delete user");
        } finally {
            setLoading(false);
        }
    };


    return (
        <AlertDialog>
            <Button size="sm" variant="danger">
                Delete
            </Button>

            <AlertDialog.Backdrop>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-105">

                        <AlertDialog.CloseTrigger />

                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger">
                                <TrashBin className="size-5" />
                            </AlertDialog.Icon>

                            <AlertDialog.Heading>
                                Delete User?
                            </AlertDialog.Heading>
                        </AlertDialog.Header>

                        <AlertDialog.Body>
                            <p>
                                Are you sure you want to permanently delete{" "}
                                <strong>
                                    {user?.name || "this user"}
                                </strong>
                                ?
                            </p>

                            <p className="mt-2 text-sm text-gray-500">
                                This action cannot be undone.
                            </p>
                        </AlertDialog.Body>

                        <AlertDialog.Footer>

                            <Button
                                slot="close"
                                variant="tertiary"
                                isDisabled={loading}
                            >
                                Cancel
                            </Button>

                            <Button
                                variant="danger"
                                onPress={handleDelete}
                                isDisabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="loading loading-spinner loading-xs" />
                                        Deleting...
                                    </>
                                ) : (
                                    <>
                                        <TrashBin className="size-4" />
                                        Delete User
                                    </>
                                )}
                            </Button>

                        </AlertDialog.Footer>

                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
}
