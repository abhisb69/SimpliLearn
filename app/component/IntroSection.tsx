"use client";
import React, { FormEvent, useState } from "react";
import { Mail } from "lucide-react";

const IntroSection = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRSVP = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("Submitting...");

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const contentType = res.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text();
        console.error("Server returned HTML:", text);
        setStatus("Server error. API route not found.");
        setLoading(false);
        return;
      }

      const data = await res.json();

      if (res.ok && data.success) {
        alert("Sent Sucessfully")
        setEmail("");
      } else {
        setStatus(data.error || "Failed to submit RSVP.");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setStatus("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

    return (
        <section className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-5 lg:px-6 -mt-3 py-12">

            {/* RSVP Form */}
            <form
                onSubmit={handleRSVP}
                className="flex flex-col md:flex-row items-center max-w-[700px] mx-auto md:mx-0 my-8 gap-4 w-full"
            >
                <div className="relative flex-1 w-full">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                        type="email"
                        placeholder="Enter work email to confirm attendance"
                        className="w-full px-4 pl-10 py-4 text-sm sm:text-base md:text-base rounded-md border border-gray-300 text-black placeholder-gray-500 bg-[#E7E7E733] focus:ring-2 focus:ring-[#F5A623] outline-none"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

<button
    type="submit"
    className="
        bg-[#F5A623] 
        hover:opacity-90 
        text-white 
        font-bold 
        uppercase 
        text-sm sm:text-base md:text-base 
        px-6 py-4
        rounded-md 
        transition
        self-start
    "
>
    RSVP Now
</button>


            </form>

            {/* Intro Text */}
            <div className="py-6 text-left w-full">
                <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
                    AI is accelerating change across every operational layer. Roles are shifting. Leadership models are collapsing and reforming. Frontline and mid-level managers will soon lead teams of people and intelligent agents.
                </p>
                <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed mb-6">
                    But even the most advanced enterprises are asking the same question:
                </p>

                <div className="relative flex flex-col items-center text-black my-8 w-full leading-snug">
                    <div className="text-center text-xl sm:text-2xl md:text-4xl font-extrabold max-w-[280px] sm:max-w-[400px] md:max-w-full">
                        Which capabilities will matter most,<br/>
                        and how do we build them at scale?
                    </div>
                </div>

                <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed">
                    This invite-only roundtable gathers CHROs, CLOs, and enterprise machine leaders for a candid, data-driven discussion on what's coming next.
                </p>
            </div>
        </section>
    );
};

export default IntroSection;
