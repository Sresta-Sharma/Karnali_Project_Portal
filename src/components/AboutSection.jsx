import karnaliBridge from "../assets/images/karnali-bridge.png";
import objective1 from "../assets/images/freelancer.png";
import objective2 from "../assets/images/data-collection.png";
import objective3 from "../assets/images/workshop.png";

const AboutSection = () => {
    return (
        <div className="rounded-xl bg-[#FFF3F2]">
        <section className="py-16 lg:py-20">
            <div className="container mx-auto px-16">
                {/* About Content with Bridge Image */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
                    {/* Left Content */}
                    <div className="text-left space-y-6">
                        <h2 className="text-xl lg:text-2xl xl:3xl font-bold text-[#212121] leading-tight">
                            This portal is developed to identify the enabling factors of the development 
                            supported by development partners in Karnali Province of Nepal.
                        </h2>
                        <div className="text-[#212121] space-y-4 text-xs lg:text-sm xl:text-sm leading-relaxed">
                            <p>
                                In the last few years, there has been a huge concern among the civil societies, 
                                government and international development partners about improving the quality of 
                                the life of people in Karnali. Nepal government along with the support of donor 
                                countries and multilateral funding agencies has invested huge resources to the 
                                implementing development project through NGO/INGO and others. Many organizations 
                                including NGO/INGOs have spent a significant amount of resources towards assessing 
                                development initiatives through project intervention at provincial and municipal level.
                                The focus of all these investments and efforts is to create the equitable prosperous 
                                society but such investments are not always based on the proper assessment of the 
                                local needs and expectations.
                            </p>
                        </div>
                    </div>

                    {/* Right Bridge Image */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="rounded-2xl overflow-hidden shadow-lg max-w-md w-full">
                            <img
                                src={karnaliBridge}
                                alt="Karnali Bridge"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Objectives Section */}
                <div className="mt-12">
                    <h3 className="text-left text-xl lg:text-2xl xl:3xl font-bold text-[#212121] leading-tight mb-8">
                        Objective
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Objective Card 1 */}
                        <div className="text-left flex flex-col items-start space-y-4">
                            <img 
                                src={objective1} 
                                alt="Objective 1" 
                                className="w-12 h-12 object-contain" 
                            />
                            <p className="text-[#212121] space-y-4 text-xs lg:text-sm xl:text-sm leading-relaxed">
                                Identifying the key actors to operate Project Database Portal
                            </p>
                        </div>

                        {/* Objective Card 2 */}
                        <div className="text-left flex flex-col items-start space-y-4">
                            <img 
                                src={objective2} 
                                alt="Objective 2" 
                                className="w-12 h-12 object-contain" 
                            />
                            <p className="text-[#212121] space-y-4 text-xs lg:text-sm xl:text-sm leading-relaxed">
                                Collection of project related data from federal, provincial, & municipal levels 
                                & validate into Project Database Portal
                            </p>
                        </div>

                        {/* Objective Card 3 */}
                        <div className="text-left flex flex-col items-start space-y-4">
                            <img 
                                src={objective3} 
                                alt="Objective 3" 
                                className="w-12 h-12 object-contain" 
                            />
                            <p className="text-[#212121] space-y-4 text-xs lg:text-sm xl:text-sm leading-relaxed">
                                Capacitate provincial & municipal officials to handle Project Database Portal
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
    );
};

export default AboutSection;