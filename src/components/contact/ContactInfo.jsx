"use client";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BsInstagram, BsTwitter } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";


export default function ContactInfo() {
    return (
        <div className="bg-base-100 rounded-3xl border border-base-300 shadow-lg p-8">

            <h2 className="text-3xl font-black mb-2">
                Get In Touch
            </h2>

            <p className="text-gray-500 mb-8">
                Have questions about renting, listing your property,
                or managing bookings? We would love to hear from you.
            </p>

            <div className="space-y-6">

                {/* Address */}
                <div className="flex gap-4 items-start">
                    <div className="bg-primary/10 text-primary p-3 rounded-2xl">
                        <MapPin size={24} />
                    </div>

                    <div>
                        <h3 className="font-bold text-lg">
                            Office Address
                        </h3>

                        <p className="text-gray-500">
                            House #12, Road #8
                            <br />
                            Dhanmondi, Dhaka-1207
                            <br />
                            Bangladesh
                        </p>
                    </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4 items-start">
                    <div className="bg-success/10 text-success p-3 rounded-2xl">
                        <Phone size={24} />
                    </div>

                    <div>
                        <h3 className="font-bold text-lg">
                            Phone Number
                        </h3>

                        <p className="text-gray-500">
                            +880 1712-345678
                        </p>
                    </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                    <div className="bg-warning/10 text-warning p-3 rounded-2xl">
                        <Mail size={24} />
                    </div>

                    <div>
                        <h3 className="font-bold text-lg">
                            Email Address
                        </h3>

                        <p className="text-gray-500">
                            support@staynest.com
                        </p>
                    </div>
                </div>

                {/* Office Hours */}
                <div className="flex gap-4 items-start">
                    <div className="bg-secondary/10 text-secondary p-3 rounded-2xl">
                        <Clock3 size={24} />
                    </div>

                    <div>
                        <h3 className="font-bold text-lg">
                            Office Hours
                        </h3>

                        <p className="text-gray-500">
                            Monday - Friday
                            <br />
                            9:00 AM - 6:00 PM
                        </p>
                    </div>
                </div>

                {/* Support */}
                <div className="flex gap-4 items-start">
                    <div className="bg-info/10 text-info p-3 rounded-2xl">
                        <MessageCircle size={24} />
                    </div>

                    <div>
                        <h3 className="font-bold text-lg">
                            Live Support
                        </h3>

                        <p className="text-gray-500">
                            24 Hours Available
                        </p>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="divider my-4"></div>

            {/* Social Media */}
            <div>
                <h3 className="font-bold text-xl mb-4">
                    Follow Us
                </h3>

                <div className="flex gap-4">
                    <a href="#" className="btn btn-circle btn-outline hover:btn-primary">
                        <FaFacebook size={20} />
                    </a>

                    <a href="#" className="btn btn-circle btn-outline hover:btn-primary">
                        <BsInstagram size={20} />
                    </a>

                    <a href="#" className="btn btn-circle btn-outline hover:btn-primary">
                        <LiaLinkedin size={20} />
                    </a>

                    <a href="#" className="btn btn-circle btn-outline hover:btn-primary">
                        <BsTwitter size={20} />
                    </a>
                </div>
            </div>
        </div>
    );
}
