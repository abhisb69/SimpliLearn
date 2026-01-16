import React from "react";
import { CalendarDays, MapPin } from "lucide-react";

const HeroSection = () => {
    return (
        <header role="banner" className="relative text-white h-[76vh] overflow-hidden">
            {/* Background Image */}
            <img
                src="/btm-bg.png"
                alt="The Skills That Matter Next event background"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/10" />

            {/* Content Wrapper */}
            <div className="relative max-w-[1320px] mx-auto px-4 sm:px-5 lg:px-6 h-full flex flex-col justify-center items-start">

                <img
                    src="/new_logo 2.png"
                    alt="Simplilearn Logo"
                    className="w-52 sm:w-60 md:w-64 lg:w-72 mb-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                />


                {/* Badges */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="bg-[#00D2FF] text-[#003a8f] px-3 py-1 text-[12px] sm:text-sm md:text-base font-semibold rounded-md">
                        Invite-Only
                    </span>
                    <span className="text-[#00D2FF] px-3 py-1 text-[12px] sm:text-sm md:text-base font-semibold rounded-md">
                        An Executive Roundtable · Lunch
                    </span>
                </div>

                {/* Heading */}
                <h1 className="text-[32px] sm:text-4xl md:text-[48px] lg:text-[56px] font-bold leading-snug mb-6 max-w-3xl drop-shadow-[0_3px_14px_rgba(0,0,0,0.7)]">
                    <span className="block text-[#F5A623] font-semibold">
                        The Skills That Matter Next:
                    </span>
                    <span className="block mt-2 text-[#F5A623] font-medium text-[26px] sm:text-[28px] md:text-[36px] lg:text-[40px]">
                        Preparing Your Workforce <br />& Leaders for the AI Era
                    </span>
                </h1>

                {/* Event Details */}
                <div className=" mt-4 text-[16px] sm:text-[17px] md:text-[18px] font-medium text-white/90 space-y-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                    {/* Date */}
                    <div className="flex items-center gap-3 font-bold">
                        <CalendarDays size={18} className="text-white" />
                        <span>February 20, 2026</span>
                    </div>
                    {/* Location */}
                    <div className="flex items-center gap-3 font-bold">
                        <MapPin size={18} className="text-white" />
                        <span>Chamberlain&apos;s Steak & Fish House, Dallas</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default HeroSection;
