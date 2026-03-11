import mapIcon from "../assets/images/location.png";
import mapPin from "../assets/images/map-pin.png";

const MapSection = () => {
    return (
        <div className="bg-[#1973E7] rounded-xl">
            <section className="py-8 lg:py-12">
                <div className="container mx-auto px-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                        {/* Left: Map Icon */}
                        <div className="text-left flex items-center gap-6 lg:gap-8">
                            <div>
                                <img 
                                    src={mapIcon} 
                                    alt="Map Icon"
                                    className="w-16 h-16 lg:w-20 lg:h-20 object-contain"
                                />
                            </div>
                            
                            {/* Text */}
                            <h2 className="text-white text-2xl lg:text-3xl font-medium leading-tight max-w-2xl">
                                Interactive digital portal of projects in Karnali Province of Nepal
                            </h2>
                        </div>

                        {/* Right: Button */}
                        <button className="bg-white text-[#1973E7] px-4 py-2 rounded-lg font-semibold text-sm lg:text-sm flex items-center gap-2 hover:shadow-lg transition-all hover:scale-105 cursor-pointer">
                            <img 
                                src={mapPin} 
                                alt="Map Pin"
                                className="w-5 h-5"
                            />
                            Explore Map
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MapSection;