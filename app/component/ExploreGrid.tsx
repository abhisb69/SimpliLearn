import React from 'react';

const ExploreGrid = () => {
    const items = [
        { svg: "/icons/skills-decay.svg", title: "Skills Decay", desc: "every 2-3 years faster for technical skills" },
        { svg: "/icons/management-shifts.svg", title: "Management Shifts", desc: "orchestrating people + AI agents." },
        { svg: "/icons/leaders-ai.svg", title: "Leaders + AI Co-Pilots", desc: "requires sensemaking and systems thinking" },
        { svg: "/icons/frontline.svg", title: "Frontline Capability", desc: "now depends on digital fluency" },
        { svg: "/icons/new-human.svg", title: "New Human Capabilities", desc: "analytical reasoning and scenario planning" },
        { svg: "/icons/winning-org.svg", title: "Winning Organizations", desc: "predict skills ahead of demand" },
    ];

    return (
        <section className="bg-[#ECF2F9] py-16">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-5 lg:px-6">
                {/* Section Heading */}
                <h4 className="text-3xl sm:text-4xl md:text-5xl text-[#F5A623] font-bold  mb-4 tracking-wide">
                    What We'll Explore
                </h4>
                <h2 className="text-xl sm:text-2xl md:text-3xl text-[#222] font-normal mb-12">
                    The critical shifts every enterprise must plan for:
                </h2>



                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
                    {items.map((item, idx) => (
                        <div
                            key={idx}
                            className="bg-white p-6 sm:p-8 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col items-start gap-4"
                        >
                            {/* SVG Icon */}
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#2A5BD7]/10 p-2">
                                <img src={item.svg} alt={item.title} className="w-full h-full object-contain" />
                            </div>

                            {/* Title */}
                            <h3 className="font-bold text-[#222] text-[18px] sm:text-lg md:text-[20px]">{item.title}</h3>

                            {/* Description */}
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExploreGrid;
