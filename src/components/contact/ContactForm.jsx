"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "react-toastify";

export default function ContactForm() {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API request
        setTimeout(() => {
            toast.success("Your message has been sent successfully!");
            e.target.reset();
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="bg-base-100 rounded-3xl shadow-lg border border-base-300 p-8">
            <h2 className="text-3xl font-bold mb-2">
                Send Us a Message
            </h2>

            <p className="text-gray-500 mb-8">
                Have questions about a property or need assistance? Fill out the form below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name */}
                <div>
                    <label className="label">
                        <span className="label-text font-semibold">
                            Full Name
                        </span>
                    </label>

                    <input
                        type="text"
                        placeholder="Enter your full name"
                        required
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="label">
                        <span className="label-text font-semibold">
                            Email Address
                        </span>
                    </label>

                    <input
                        type="email"
                        placeholder="example@gmail.com"
                        required
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Subject */}
                <div>
                    <label className="label">
                        <span className="label-text font-semibold">
                            Subject
                        </span>
                    </label>

                    <input
                        type="text"
                        placeholder="How can we help?"
                        required
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Message */}
                <div>
                    <label className="label">
                        <span className="label-text font-semibold">
                            Message
                        </span>
                    </label>

                    <textarea
                        required
                        rows={6}
                        placeholder="Write your message..."
                        className="textarea textarea-bordered w-full"
                    ></textarea>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full"
                >
                    {loading ? (
                        <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Sending...
                        </>
                    ) : (
                        <>
                            <Send size={18} />
                            Send Message
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}
