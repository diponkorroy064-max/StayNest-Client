"use client";

import { useState } from "react";
import {
    Button,
    Modal,
    Select,
    Label,
    ListBox,
} from "@heroui/react";
import { UserCog } from "lucide-react";
import { updateUserRole } from "@/lib/api/admin/admin";

export default function ChangeUserRoleModal({ user, onSuccess }) {
    const [open, setOpen] = useState(false);
    const [role, setRole] = useState(user?.role || "tenant");
    const [loading, setLoading] = useState(false);

    const handleChangeRole = async () => {
        try {
            setLoading(true);

            await updateUserRole(user._id, role);

            setOpen(false);

            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal>
            <Button
                size="sm"
                variant="primary"
                onPress={() => setOpen(true)}
            >
                Change Role
            </Button>

            <Modal.Backdrop
                isOpen={open}
                onOpenChange={setOpen}
            >
                <Modal.Container placement="auto">
                    <Modal.Dialog className="sm:max-w-md">

                        <Modal.CloseTrigger />

                        <Modal.Header>
                            <Modal.Icon className="bg-primary/10 text-primary">
                                <UserCog className="size-5" />
                            </Modal.Icon>

                            <Modal.Heading>
                                Change User Role
                            </Modal.Heading>

                            <p className="mt-1 text-sm text-muted">
                                Change the role of{" "}
                                <span className="font-semibold">
                                    {user?.name}
                                </span>
                            </p>
                        </Modal.Header>

                        <Modal.Body className="p-6">

                            <div className="space-y-4">

                                {/* Current Role */}
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Current Role
                                    </p>

                                    <p className="font-semibold capitalize">
                                        {user?.role}
                                    </p>
                                </div>

                                {/* New Role */}
                                <div className="flex flex-col gap-2">

                                    <Label>
                                        New Role
                                    </Label>

                                    <Select
                                        className="w-full"
                                        value={role}
                                        onChange={(value) => setRole(value)}
                                    >
                                        <Select.Trigger>
                                            <Select.Value />
                                            <Select.Indicator />
                                        </Select.Trigger>

                                        <Select.Popover>

                                            <ListBox>

                                                <ListBox.Item
                                                    id="tenant"
                                                    textValue="Tenant"
                                                >
                                                    <Label>
                                                        Tenant
                                                    </Label>
                                                </ListBox.Item>

                                                <ListBox.Item
                                                    id="owner"
                                                    textValue="Owner"
                                                >
                                                    <Label>
                                                        Owner
                                                    </Label>
                                                </ListBox.Item>

                                                <ListBox.Item
                                                    id="admin"
                                                    textValue="Admin"
                                                >
                                                    <Label>
                                                        Admin
                                                    </Label>
                                                </ListBox.Item>

                                            </ListBox>

                                        </Select.Popover>
                                    </Select>

                                </div>

                            </div>

                        </Modal.Body>

                        <Modal.Footer>

                            <Button
                                variant="secondary"
                                onPress={() => setOpen(false)}
                            >
                                Cancel
                            </Button>

                            <Button
                                onPress={handleChangeRole}
                                isDisabled={
                                    loading ||
                                    role === user?.role
                                }
                            >
                                {loading
                                    ? "Updating..."
                                    : "Update Role"}
                            </Button>

                        </Modal.Footer>

                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
