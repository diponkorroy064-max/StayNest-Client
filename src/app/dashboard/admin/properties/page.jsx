"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Building2, CheckCircle, XCircle } from "lucide-react";
import { toast } from "react-toastify";
import { getAllProperties, updatePropertyStatus } from "@/lib/api/admin/admin";
import DeletePropertyModal from "@/components/admin/properties/DeletePropertyModal";
import { GrView } from "react-icons/gr";
import Link from "next/link";


export default function AdminPropertiesPage() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProperties = async () => {
        try {
            setLoading(true);

            const data = await getAllProperties();

            setProperties(data);
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);


    const handleStatusUpdate = async (id, status, rejectionFeedback = "") => {
        try {
            const data = await updatePropertyStatus(id, status, rejectionFeedback);

            setProperties((prev) => prev.map((property) => property._id === id ? {
                ...property,
                status: data.status,
                rejectionFeedback: data.rejectionFeedback || "",
            } : property)
            );

            toast.success(data.message);
        } catch (error) {
            toast.error(error.message);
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
        <div className="space-y-6">

            <div className="bg-base-100 p-6 rounded-2xl shadow border">
                <h1 className="text-2xl font-black flex items-center gap-2">
                    <Building2 className="text-primary" />
                    Property Management
                </h1>

                <p className="text-sm text-neutral-500 mt-1">
                    Total Properties: {properties.length}
                </p>
            </div>

            <div className="bg-base-100 rounded-2xl border shadow overflow-hidden">

                <div className="overflow-x-auto">

                    <table className="table">

                        <thead>
                            <tr>
                                <th className="text-center">Property</th>
                                {/* <th>Owner</th> */}
                                <th>Location</th>
                                <th className="text-center">Rent</th>
                                <th className="text-center">Status</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {properties.map((property) => (
                                <tr key={property._id}>

                                    <td>
                                        <div className="flex items-center gap-3">

                                            <Image src={property.images?.[0]} alt={property.title} width={50} height={50} className="rounded-lg object-cover" />

                                            <div>
                                                <h3 className="font-bold">
                                                    {property.title}
                                                </h3>

                                                <p className="text-xs text-neutral-500">
                                                    {property.propertyType}
                                                </p>

                                                <p className="text-xs text-neutral-500">
                                                    {property.ownerEmail}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td>
                                        {property.location}
                                    </td>

                                    <td>
                                        ৳ {property.rentAmount}
                                    </td>

                                    <td>
                                        <span className={`badge ${property.status === "Approved" ? "badge-success" : property.status === "Rejected" ? "badge-error" : "badge-warning"}`}>
                                            {property.status}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="flex gap-2">

                                            {/* Approved btn */}
                                            {property?.status !== "Approved" && (
                                                <button onClick={() => handleStatusUpdate(property._id, "Approved")} className="btn btn-success btn-sm">
                                                    <CheckCircle size={16} />
                                                </button>)}

                                            {/* Rejected btn */}
                                            {property?.status !== "Rejected" && (
                                                <button onClick={() => handleStatusUpdate(property._id, "Rejected")} className="btn btn-error btn-sm">
                                                    <XCircle size={16} />
                                                </button>
                                            )}

                                            {/* ---details button--- */}
                                            <Link href={`/allProperties/${property._id}`} className="btn btn-info btn-sm">
                                                <GrView size={16} />
                                            </Link>

                                            {/* delete modal */}
                                            <DeletePropertyModal
                                                property={property}
                                                onSuccess={(deletedId) => {
                                                    setProperties((prev) =>
                                                        prev.filter(
                                                            (item) => item._id !== deletedId
                                                        )
                                                    );
                                                }}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
