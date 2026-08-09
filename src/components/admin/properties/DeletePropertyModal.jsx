"use client";
import { useState } from "react";
import { AlertDialog, Button } from "@heroui/react";
import { Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { deleteProperty } from "@/lib/api/admin/admin";


export default function DeletePropertyModal({ property, onSuccess}) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        try {
            setLoading(true);
            const data = await deleteProperty(property?._id);
            toast.success(
                data.message || "Property deleted successfully"
            );
            setOpen(false);

            // Tell parent to remove property from table--
            if (onSuccess) {
                onSuccess(property?._id);
            }

        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };


    return (
        <AlertDialog>
            {/* Delete Button */}
            <Button size="sm" variant="danger" className="rounded-md" onPress={() => setOpen(true)}>
                <Trash2 className="size-4" />
            </Button>

            <AlertDialog.Backdrop isOpen={open} onOpenChange={setOpen}>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-100">
                        <AlertDialog.CloseTrigger />
                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>
                                Delete Property?
                            </AlertDialog.Heading>
                        </AlertDialog.Header>

                        <AlertDialog.Body>
                            <p className="text-sm text-muted">
                                Are you sure you want to delete{" "}
                                <strong>
                                    {property?.title}
                                </strong>
                                ?
                            </p>

                            <p className="mt-2 text-sm text-danger">
                                This action cannot be undone.
                            </p>
                        </AlertDialog.Body>

                        <AlertDialog.Footer>
                            <Button slot="close" variant="tertiary" isDisabled={loading}>
                                Cancel
                            </Button>

                            <Button variant="danger" onPress={handleDelete} isDisabled={loading}>
                                {loading ? "Deleting..." : "Delete Property"}
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
}
