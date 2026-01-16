import React from 'react';

const SpeakersSection = () => {
    return (
        <section className="bg-[#2A5BD7] text-white py-10">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-5 lg:px-6">

                {/* Section Header (ALWAYS LEFT) */}
                <h4 className="text-[#F5A623] font-bold
               text-[26px]
               sm:text-3xl
               md:text-4xl
               lg:text-5xl
               mb-14 tracking-wide">
                    Featured Speakers
                </h4>


                <div className="space-y-20">

                    {/* Speaker 1 */}
                    <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-8 max-w-5xl mx-auto">
                        <img
                            src="/img2.png"
                            alt="Rob Lauber"
                            className="
                                        w-[140px] h-[140px]
                                        sm:w-[160px] sm:h-[160px]
                                        md:w-[180px] md:h-[180px]
                                        lg:w-[240px] lg:h-[240px]
                                        xl:w-[280px] xl:h-[280px]
                                        rounded-xl object-cover
                                        border-2 border-white/20
                                        shrink-0
                                        "

                        />

                        <div>
                            <h3 className="text-[#00D2FF] text-2xl sm:text-3xl md:text-2xl font-bold mb-4">
                                Rob Lauber
                            </h3>
                            <p className="text-sm sm:text-base md:text-lg text-white/90 font-light leading-relaxed">
                                Rob Lauber is a global workforce and capability-building leader with over 25 years of experience helping organizations prepare leaders and frontline teams for change. Most recently, he served as SVP and Chief Learning Officer at McDonald’s, leading learning and development across 37,000+ restaurants worldwide. His perspective is especially relevant as organizations rethink leadership and capability models in the age of AI.</p>
                        </div>
                    </div>

                    {/* Speaker 2 */}
                    <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-8 max-w-5xl mx-auto">
                        <img
                            src="/imgw2.png"
                            alt="Krishna Kumar"
                            className="
                                            w-[140px] h-[140px]
                                            sm:w-[160px] sm:h-[160px]
                                            md:w-[180px] md:h-[180px]
                                            lg:w-[240px] lg:h-[240px]
                                            xl:w-[280px] xl:h-[280px]
                                            rounded-xl object-cover
                                            border-2 border-white/20
                                            shrink-0
                                            "

                        />

                        <div>
                            <h3 className="text-[#00D2FF] text-2xl sm:text-3xl md:text-2xl font-bold mb-4">
                                Krishna Kumar
                            </h3>
                            <p className="text-sm sm:text-base md:text-lg text-white/90 font-light leading-relaxed">
                                Krishna Kumar is the Founder and CEO of Simplilearn, working closely with enterprises navigating workforce transformation driven by AI and digital change. At the center of the learning and skills ecosystem, he brings a unique perspective on how roles, leadership expectations, and capabilities are evolving across industries. Through direct engagement with enterprise leaders and education partners, he sees what scales, and what doesn’t, in building workforce readiness for the AI era, offering a cross-enterprise view of the priorities shaping workforce strategy today.
                            </p>
                        </div>
                    </div>

                    {/* Speaker 3 */}
                    <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-8 max-w-5xl mx-auto">
                        <img
                            src="/img11.png"
                            alt="Sanjiv Mitra"
                            className="
                                            w-[140px] h-[140px]
                                            sm:w-[160px] sm:h-[160px]
                                            md:w-[180px] md:h-[180px]
                                            lg:w-[240px] lg:h-[240px]
                                            xl:w-[280px] xl:h-[280px]
                                            rounded-xl object-cover
                                            border-2 border-white/20
                                            shrink-0
                                        "

                        />

                        <div>
                            <h3 className="text-[#00D2FF] text-2xl sm:text-3xl md:text-2xl font-bold mb-4">
                                Sanjiv Mitra
                            </h3>
                            <p className="text-sm sm:text-base md:text-lg text-white/90 font-light leading-relaxed">
                                Sudipto Mitra is a senior transformation and growth leader with over 20 years of experience helping enterprises navigate large-scale change across technology, operations, and talent. As Chief Revenue Officer at Simplilearn, he works with executive teams to address workforce capability gaps as AI reshapes roles and operating models. He previously held leadership roles at Accenture, IBM Consulting, and WorkFusion.</p>
                        </div>
                    </div>

                </div>

                {/* Expert Box */}
<div
    className="bg-[url('/shhh.png')] bg-cover bg-center bg-no-repeat bg-white/10 p-8 rounded-xl mt-20 border-l-4 border-[#00D2FF] max-w-5xl mx-auto text-center md:text-left"
>
    <strong className="block mb-3 text-lg text-white">
        Additional Expert Perspectives
    </strong>
    <p className="text-sm sm:text-base md:text-lg text-white/85 leading-relaxed">
        Invited experts from leading consulting and enterprise learning organizations will contribute short perspectives, offering insight into how large organizations are evolving skills and leadership models in the AI era.
    </p>
</div>


            </div>
        </section>
    );
};

export default SpeakersSection;
