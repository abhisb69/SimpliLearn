"use client";
import React, { FormEvent, useState } from "react";
import { Mail } from "lucide-react";

const ClosingSection = () => {
    // Single state for all forms (you can also split by section if you want separate statuses)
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
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim() }),
            });

            const contentType = res.headers.get("content-type");

            if (!contentType || !contentType.includes("application/json")) {
                const text = await res.text();
                console.error("Server returned HTML:", text);
                setStatus("Server error. Check API route.");
                setLoading(false);
                return;
            }

            const data = await res.json();

            if (res.ok && data.success) {
                alert("sent Sucessfully")
                setStatus("RSVP request sent successfully!");
                setEmail(""); // clear input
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
        <>
            {/* CURTAIN / CHESS SECTION */}
            <section className="py-24 bg-white">
                <div className="max-w-[1320px] mx-auto px-4 sm:px-5 lg:px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-16">

                    {/* LEFT CONTENT */}
                    <div className="md:w-[55%]">
                        <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#F5A623] mb-6 leading-tight">
                            Go behind the curtain with real examples and high-scale insights
                        </h2>

                        <p className="font-semibold text-black mb-10 text-lg">
                            You'll walk away with:
                        </p>

                        {/* Vertical line list */}
                        <div className="space-y-8 mb-12">
                            {[
                                "A clear view of the leadership & workforce capabilities that will matter most over the next 24–36 months.",
                                "Insights from high-scale operating environments, including the former CLO of McDonald’s, on what truly scales and what breaks under pressure.",
                                "Signals for where capability gaps may already be forming in your organization.",
                                "Peer-validated perspectives from leaders running workforce, talent, and transformation ecosystems at scale.",
                                "Actionable insights you can take straight into your next exec meeting."
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-6">
                                    <div className="w-[4px] h-14 bg-[#F5A623] rounded-full shrink-0 mt-1" />
                                    <p className="text-[17px] sm:text-base md:text-lg text-black leading-relaxed">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* RSVP FORM */}
                        <form
                            onSubmit={handleRSVP}
                            className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-[640px]"
                        >
                            <div className="relative flex-1 w-full">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                                <input
                                    type="email"
                                    placeholder="Enter work email to confirm attendance"
                                    className="w-full px-4 pl-10 py-4 text-sm sm:text-base rounded-lg border border-gray-300 text-black placeholder-gray-500 bg-white focus:ring-2 focus:ring-[#F5A623] outline-none"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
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
                                {loading ? "Submitting..." : "RSVP Now"}
                            </button>
                        </form>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="md:w-[40%] text-center md:text-right mx-auto md:ml-auto -translate-x-4 md:translate-x-0">
                        <img
                            src="/chess.png"
                            alt="Strategy Chess Pieces"
                            className="max-w-[280px] sm:max-w-[340px] md:max-w-full mx-auto"
                        />
                    </div>

                </div>
            </section>

            {/* AGENDA SECTION */}
            <section className="bg-[#00D2FF] py-24">
                <div className="max-w-[1100px] mx-auto px-5">

                    <div className="mb-16 text-center md:text-left">
                        <h2
                            className="text-[#2A5BD7] font-bold
               text-[28px]
               sm:text-3xl
               md:text-4xl
               lg:text-5xl
               md:-ml-6
               lg:-ml-10"
                        >
                            Event Agenda
                        </h2>
                    </div>



                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 ">
                        {[
                            {
                                t: "Welcome & Opening",
                                sub: "Sudipto Mitra, CRO Simplilearn",
                                desc: "Why capability-building is now board-level issue and what’s changing in the workforce landscape."
                            },
                            {
                                t: "Keynote: What Enterprise Leaders Are Seeing on the Ground",
                                sub: "Rob Lauber, Former CLO McDonald’s",
                                desc: "A grounded view of how AI and AI agents are reshaping work, workflows, and leadership across industries."
                            },
                            {
                                t: "Lunch & Executive Conversation",
                                sub: "Industry Experts Invited",
                                desc: "What large enterprise talent ecosystems are learning about capability-building at scale."
                            }
                        ].map((card, i) => (
                            <div
                                key={i}
                                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col h-full border-t-4"
                            >
                                <h4 className="text-[#2A5BD7] font-bold text-xl mb-2">
                                    {card.t}
                                </h4>

                                <p className="text-sm font-semibold font-bold tracking-wide text-black mb-4">
                                    {card.sub}
                                </p>

                                <p className="text-sm text-gray-600 leading-relaxed mt-auto">
                                    {card.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* FOOTER / CTA */}
            <footer
                className="relative text-white bg-cover bg-center"
                style={{ backgroundImage: "url('/vv.png')" }}
            >
                {/* Dark overlay */}
                {/* <div className="absolute inset-0 bg-black/70" /> */}

                <div className="max-w-[1100px] mx-auto px-5 relative z-10 py-16">
                    {/* CTA Section */}
                    <div className="mb-12 text-left">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                            Space is Limited.
                        </h3>

                        {/* RSVP FORM */}
                        <form
                            onSubmit={handleRSVP}
                            className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-[640px]"
                        >
                            <div className="relative flex-1 w-full">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                                <input
                                    type="email"
                                    placeholder="Enter work email to confirm attendance"
                                    className="w-full px-4 pl-10 py-4 text-sm sm:text-base rounded-lg border border-gray-300 text-black placeholder-gray-500 bg-white focus:ring-2 focus:ring-[#F5A623] outline-none"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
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
                                {loading ? "Submitting..." : "RSVP Now"}
                            </button>
                        </form>
                    </div>

                    {/* Footer Bottom - ALWAYS at the very end */}
                    <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-6 text-xs sm:text-sm text-white/70 mt-auto pt-8 border-t border-white/20">
                        <img
                            src="/new_logo 2.png"
                            alt="Simplilearn Logo"
                            className="w-52 sm:w-60 drop-shadow-lg"
                        />
                        <div className="text-center sm:text-left">&copy; 2009–2025 Simplilearn. All Rights Reserved.</div>
                    </div>
                </div>
            </footer>



        </>
    );
};

export default ClosingSection;
