"use client";

import React, { useState } from "react";
import { toast } from "react-toastify";
import { Star, MessageSquare, Send } from "lucide-react";

export default function ReviewForm({ onSubmit }) {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!comment.trim()) {
            return toast.warning("Please write a review before submitting.");
        }

        onSubmit({
            rating: Number(rating),
            comment: comment.trim(),
        });

        setComment("");
        setRating(5);
    };

    return (
        <div className="w-full bg-base-100 border border-base-300 p-4 sm:p-5 md:p-6 lg:p-7 rounded-2xl sm:rounded-3xl shadow-md">

            {/* Header */}
            <div className="flex items-start gap-3 mb-5 sm:mb-6">

                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>

                <div className="min-w-0">
                    <h3 className="text-base sm:text-lg md:text-xl font-black tracking-tight">
                        Share Your Experience
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-400 font-medium mt-0.5">
                        Tell us about your experience with this property.
                    </p>
                </div>

            </div>


            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

                {/* Rating */}
                <div className="form-control w-full">

                    <label className="label py-1 mb-1">
                        <span className="label-text text-sm font-bold text-neutral-500">
                            Your Rating
                        </span>
                    </label>

                    <div className="relative">
                        <Star className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-yellow-500 z-10" />

                        <select
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                            className="select select-bordered w-full pl-9 rounded-xl font-bold text-sm sm:text-base focus:outline-primary"
                        >
                            <option value="5">
                                ⭐⭐⭐⭐⭐ 5 Stars
                            </option>

                            <option value="4">
                                ⭐⭐⭐⭐ 4 Stars
                            </option>

                            <option value="3">
                                ⭐⭐⭐ 3 Stars
                            </option>

                            <option value="2">
                                ⭐⭐ 2 Stars
                            </option>

                            <option value="1">
                                ⭐ 1 Star
                            </option>
                        </select>
                    </div>

                </div>


                {/* Comment */}
                <div className="form-control w-full">

                    <label className="label py-1 mb-1">
                        <span className="label-text text-sm font-bold text-neutral-500">
                            Your Review
                        </span>
                    </label>

                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience with this property..."
                        rows={5}
                        className="
                            textarea
                            textarea-bordered
                            w-full
                            min-h-28
                            sm:min-h-32
                            md:min-h-36
                            rounded-xl
                            resize-y
                            focus:outline-primary
                            text-sm
                            sm:text-base
                            font-medium
                            leading-6
                        "
                    />

                    <div className="flex justify-between items-center mt-1.5 px-1">
                        <span className="text-[11px] sm:text-xs text-neutral-400">
                            Your feedback helps other tenants.
                        </span>

                        <span className="text-[11px] sm:text-xs text-neutral-400">
                            {comment.length}/500
                        </span>
                    </div>

                </div>


                {/* Submit Button */}
                <button
                    type="submit"
                    className="
                        btn
                        btn-primary
                        w-full
                        min-h-11
                        sm:min-h-12
                        rounded-xl
                        font-bold
                        normal-case
                        text-sm
                        sm:text-base
                        gap-2
                    "
                >
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                    Submit Review
                </button>

            </form>

        </div>
    );
}
