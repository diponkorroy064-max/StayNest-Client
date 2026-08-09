"use client";
import { useState } from "react";
import { AlertDialog, Button } from "@heroui/react";
import { Heart } from "lucide-react";
import { toast } from "react-toastify";
import { addFavouriteProperty } from "@/lib/api/all-properties/favourites";

export default function AddFavouriteDialog({ property, user }) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleAddFavourite = async () => {
        if (!user?.email) {
            toast.error("Please login first.");
            return;
        }

        try {
            setLoading(true);
            const favouriteData = {
                _id: property._id,
                title: property.title,
                description: property.description,
                location: property.location,
                propertyType: property.propertyType,
                rentAmount: property.rentAmount,
                rentType: property.rentType,
                bedrooms: property.bedrooms,
                bathrooms: property.bathrooms,
                size: property.size,
                images: property.images,
                amenities: property.amenities,
                extraFeatures: property.extraFeatures,
                status: property.status,
                ownerEmail: property.ownerEmail,
                propertyId: property.propertyId || property._id,
                currentUserEmail: user.email,
            };

            // API request--
            await addFavouriteProperty(favouriteData);

            // SUCCESS--
            toast.success("Property added to favourites!");

            // CLOSE MODAL--
            setIsOpen(false);
        } catch (error) {
            console.error("Favourite error:", error);
            toast.error(
                error.message ||
                "Failed to add property to favourites."
            );
        } finally {
            setLoading(false);
        }
    };


    return (
        <AlertDialog>
            {/* --FAVOURITE BUTTON-- */}
            <Button variant="secondary" onPress={() => setIsOpen(true)} className=" bg-white text-primary border-2 border-primary shadow-lg rounded-full px-5 hover:bg-primary hover:text-white transition-all">
                <Heart size={19} />
                Favourite
            </Button>

            {/* ALERT DIALOG */}
            <AlertDialog.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>

                <AlertDialog.Container>
                    <AlertDialog.Dialog
                        className="sm:max-w-100">
                        {/* Close X */}
                        <AlertDialog.CloseTrigger />

                        {/* HEADER */}
                        <AlertDialog.Header>
                            <AlertDialog.Icon status="accent">
                                <Heart className="size-5" />
                            </AlertDialog.Icon>

                            <AlertDialog.Heading>
                                Add to Favourites?
                            </AlertDialog.Heading>
                        </AlertDialog.Header>

                        {/* ---BODY---*/}
                        <AlertDialog.Body>
                            <div className="space-y-4">
                                <p className="text-sm text-muted">
                                    Are you sure you want to add this
                                    property to your favourites?
                                </p>

                                <div className=" rounded-xl bg-default-100 p-4">
                                    <p className="font-bold">
                                        {property?.title}
                                    </p>

                                    <p className="text-sm text-muted mt-1">
                                        {property?.location}
                                    </p>

                                    <p className="font-bold text-primary mt-2">
                                        ৳ {property?.rentAmount}
                                        {" / "}
                                        {property?.rentType}
                                    </p>
                                </div>
                            </div>
                        </AlertDialog.Body>

                        {/*---FOOTER--- */}
                        <AlertDialog.Footer>
                            {/* Cancel */}
                            <Button variant="tertiary" onPress={() => setIsOpen(false)} isDisabled={loading}>
                                Cancel
                            </Button>

                            {/* Add Favourite */}
                            <Button variant="primary" onPress={handleAddFavourite} isDisabled={loading}>
                                {loading ? "Adding..." : "Add to Favourite"}
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
}
