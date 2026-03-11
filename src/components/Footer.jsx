import footerLogo from "../assets/images/footer.png";
import ukFlag from "../assets/images/uk-flag.png";

const Footer = () => {
    return (
        <footer className="bg-[#BDBDBD/8]">
            <div className="container mx-auto px-22 py-8">
                {/* Top Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-8">
                    {/* Left: Logo and Title */}
                    <div className="flex items-center gap-4">
                        <img 
                            src={footerLogo} 
                            alt="Karnali Project Database Portal"
                            className="h-16 w-auto object-contain"
                        />
                    </div>

                    {/* Middle: Navigation Links */}
                    <div className="flex flex-col gap-3 lg:items-center">
                        <a href="#map" className="text-[#212121] hover:underline font-medium text-sm">
                            Map
                        </a>
                        <a href="#data" className="text-[#212121] hover:underline font-medium text-sm">
                            Data
                        </a>
                        <a href="#about" className="text-[#212121] hover:underline font-medium text-sm">
                            About
                        </a>
                    </div>

                    {/* Right: Contact Information */}
                    <div className="flex flex-col gap-3 text-sm lg:justify-self-end">
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                            </svg>
                            <span className="text-gray-800 font-medium">Search Projects</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
                            </svg>
                            <span className="text-gray-800">+977-01 4563 235, 01 4575 246</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
                            </svg>
                            <span className="text-gray-800">mail@mail.com</span>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-300 my-6"></div>

                {/* Bottom Section */}
                <div className="flex flex-col lg:flex-row justify-between items-center gap-4 text-sm text-gray-600">
                    {/* Left: Language Selector */}
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-3 py-2">
                            <img 
                                src={ukFlag} 
                                alt="UK Flag"
                                className="w-6 h-6 rounded-full object-cover"
                            />
                            <span className="font-bold text-xs text-[#212121]">English</span>
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 10l5 5 5-5H7z" fill="currentColor"/>
                            </svg>
                        </button>
                    </div>

                    {/* Right: Footer Links */}
                    <div className="flex items-center gap-6 flex-wrap justify-center">
                        <a href="#privacy" className="text-[#757575] text-xs hover:underline">
                            Privacy policy
                        </a>
                        <a href="#terms" className="text-[#757575] text-xs hover:underline">
                            Terms
                        </a>
                        <span className="text-[#757575] text-xs">
                            Copyright © 2022 Project Database Portal
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;