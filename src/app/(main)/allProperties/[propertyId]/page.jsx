"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { MapPin, BedDouble, Bath, Maximize, MessageSquare, FileText } from "lucide-react";
import { toast } from "react-toastify";
import ReviewCard from "@/components/property-details/ReviewCard";
import ReviewForm from "@/components/property-details/ReviewForm";
import BookingModal from "@/components/property-details/BookingModal";
import { getPropertyById } from "@/lib/api/all-properties/properties";
import { useSession } from "@/lib/auth-client";
import Image from "next/image";
import { getPropertyReviews, submitReview } from "@/lib/api/all-properties/review";
import AddFavouriteDialog from "@/components/property-details/AddFavouriteDialog";


export default function PropertyDetailsPrivatePage() {
    const { propertyId } = useParams();
    console.log("propertyId", propertyId);
    const router = useRouter();

    const session = useSession();
    const currentUser = session?.data?.user;
    console.log("currentUser", currentUser);

    // if (!currentUser) {
    //     redirect(`/login?redirect=/allProperties/${propertyId}`)
    // }

    const [property, setProperty] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        if (!propertyId) return;

        // Wait until Better Auth finishes checking the session---
        if (session?.isPending) {
            return;
        }

        // No logged-in user---
        if (!currentUser) {
            router.replace(`/login?redirect=/allProperties/${propertyId}`);
        }

        const fetchAllData = async () => {
            try {
                setLoading(true);
                const propertyData = await getPropertyById(propertyId);
                // console.log("propertyData from property details page", propertyData);
                const reviewsData = await getPropertyReviews(propertyId);
                setProperty(propertyData);
                setReviews(reviewsData);
            } catch (err) {
                toast.error("Error matching file properties context configuration.");
            } finally {
                setLoading(false);
            }
        };
        fetchAllData();
    }, [propertyId, currentUser, session?.isPending, router]);

    // review submit functionalities----->
    const handleReviewSubmit = async (reviewFormData) => {
        // console.log('reviewFormData', reviewFormData);

        const contextDoc = {
            propertyId,
            name: currentUser.name,
            email: currentUser.email,
            ...reviewFormData,
        };
        // console.log('contextDoc', contextDoc);

        try {
            await submitReview(contextDoc);
            setReviews((prev) => [contextDoc, ...prev]);
            toast.success("Review logged successfully!");
        } catch (err) {
            toast.error("Already exiest your Review");
        }
    };
    // console.log("reviews", reviews);

    if (session?.isPending) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (!currentUser) {
        return null;
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (!property) {
        return null;
    }


    return (
        <div className="min-h-screen bg-base-200 py-8 px-4 md:px-8 text-base-content">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Main Cover Showcase Header */}
                <div className="card bg-base-100 overflow-hidden border border-base-300 shadow-xl rounded-3xl">

                    <div className="h-96 relative w-full">
                        <Image height={500} width={500} src={property.images?.[0] || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6"} alt={property.title} className="w-full h-full object-cover rounded-xl border border-gray-300" />

                        {/* Favourite Components */}
                        <div className="absolute right-4 top-4 z-20">
                            <AddFavouriteDialog
                                property={property}
                                user={currentUser}
                            />
                        </div>
                    </div>

                    <div className="card-body p-6 md:p-8 space-y-4">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <span className="badge badge-primary font-bold px-3 py-2 text-xs mb-2 rounded-md">{property.propertyType}</span>
                                <h1 className="text-3xl font-black tracking-tight">{property.title}</h1>
                                <p className="text-sm text-neutral-500 flex items-center gap-1.5 mt-1 font-medium"><MapPin className="w-4 h-4" /> {property.location}</p>
                            </div>

                            <div className="text-right">
                                <p className="text-3xl font-black text-primary">${property.rentAmount}<span className="text-sm font-semibold text-neutral-400">/{property.rentType || "mo"}</span></p>

                                <BookingModal property={property} currentUser={currentUser} />
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 bg-base-200 p-4 rounded-2xl text-center text-sm font-bold border border-base-300 max-w-md">
                            <div className="border-r border-base-300 flex flex-col items-center"><BedDouble className="w-4 h-4 text-primary mb-0.5" />{property.bedrooms} Bed</div>
                            <div className="border-r border-base-300 flex flex-col items-center"><Bath className="w-4 h-4 text-primary mb-0.5" />{property.bathrooms} Bath</div>
                            <div className="flex flex-col items-center"><Maximize className="w-4 h-4 text-primary mb-0.5" />{property.size || "N/A"}</div>
                        </div>
                    </div>

                    {/* Property Description */}
                    <div className="mt-2 border-t border-gray-300 pt-6">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                                <FileText className="w-5 h-5 text-primary" />
                            </div>

                            <div>
                                <h2 className="text-xl font-black tracking-tight">
                                    About This Property
                                </h2>
                                <p className="text-xs text-neutral-400 font-medium">
                                    Property overview and important details
                                </p>
                            </div>
                        </div>

                        <div className="bg-base-200/60 border border-gray-400 rounded-2xl p-5 md:p-6 shadow-md">
                            <p className="text-sm md:text-base leading-7 md:leading-8 text-base-content/70 font-medium">
                                {property.description}
                            </p>
                        </div>
                    </div>
                </div>


                {/* Reviews Split Grid Structure */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        <h3 className="text-xl font-black tracking-tight flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-primary" /> Tenant Feedback ({reviews.length})
                        </h3>

                        {reviews.length === 0 ? (
                            <div className="p-8 bg-base-100 rounded-2xl border border-base-300 text-center text-neutral-400 font-medium">
                                No review modules cataloged for this layout option yet.
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {reviews.map((rev, index) => (
                                    <ReviewCard key={index} rev={rev} />
                                ))}
                            </div>
                        )}
                    </div>

                    <div>
                        <ReviewForm onSubmit={handleReviewSubmit} />
                    </div>
                </div>
            </div>
        </div>
    );
}

