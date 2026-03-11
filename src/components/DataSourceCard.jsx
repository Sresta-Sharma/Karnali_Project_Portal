import federal1 from "../assets/images/federal1.png";
import federal2 from "../assets/images/federal2.png";
import federal3 from "../assets/images/federal3.png";
import federal4 from "../assets/images/federal4.png";
import provincial1 from "../assets/images/provincial1.png";
import provincial2 from "../assets/images/provincial2.png";
import provincial3 from "../assets/images/provincial3.png";
import municipal from "../assets/images/municipal.png";

const DataSourceCard = () => {
    const federalSources = [
        {
            image: federal1, 
        },
        {
            image: federal2, 
        },
        {
            image: federal3,
        },
        {
            image: federal4,
        },
    ];

    const provincialSources = [
        {
            image: provincial1,
        },
        {
            image: provincial2,
        },
        {
            image: provincial3,
        },
    ];

    const municipalSources = [
        {
            image: municipal,
        },
    ];

    return(
        <div className="rounded-xl bg-[#DCF1FE]">
            <section className="py-16 lg:py-20">
                <div className="container mx-auto px-16">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-2xl lg:text-3xl font-bold text-[#212121] mb-4">
                            Data Source
                        </h2>
                        <p className="text-sm text-[#212121] max-w-3xl mx-auto">
                            A digital portal to identify the enabling factors of the development supported by 
                            development partners in Karnali Province of Nepal.
                        </p>
                    </div>

                    {/* Federal Government */}
                    <div className="mb-10">
                        <h3 className="text-center text-[#FF4538] font-bold text-xs tracking-wider mb-6">
                            FEDERAL GOVERNMENT
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                            {federalSources.map((source, index) => (
                                <div key={index} className="flex items-center justify-center gap-2">
                                    <img 
                                        src={source.image} 
                                        alt="Logo"
                                        className="w-60 h-auto"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Provincial Government */}
                    <div className="mb-10">
                        <h3 className="text-center text-[#FF4538] font-bold text-xs tracking-wider mb-6">
                            PROVINCIAL GOVERNMENT
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                            {provincialSources.map((source, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <img 
                                        src={source.image} 
                                        alt="Logo"
                                        className="w-60 h-auto"
                                    />
                                    <div className="text-left">
                                        <div className="text-sm font-semibold text-[#212121]">{source.nepali}</div>
                                        <div className="text-xs text-[#212121]">{source.english}</div>
                                        {source.subtitle && (
                                            <div className="text-xs text-[#212121]">{source.subtitle}</div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Municipal Government */}
                    <div>
                        <h3 className="text-center text-[#FF4538] font-bold text-xs tracking-wider mb-6">
                            MUNICIPAL GOVERNMENT
                        </h3>
                        <div className="flex justify-center">
                            {municipalSources.map((source, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <img 
                                        src={source.image} 
                                        alt="Logo"
                                        className="w-60 h-auto"
                                    />
                                    <div className="text-left">
                                        <div className="text-sm font-semibold text-[#212121]">{source.nepali}</div>
                                        <div className="text-xs text-[#212121]">{source.english}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DataSourceCard;