import headerLogo from "../assets/images/header-logo.png";
import flagIcon from "../assets/images/nepal-flag.png";
import laptopImage from "../assets/images/laptop.jpg";

const HeroSection = () => {
  return (
    <div className="rounded-xl bg-gradient-to-r from-primary-blue to-primary-dark">
      {/* Header Section */}
      <header className="text-white py-4 top-0 z-50">
        <div className="container mx-auto px-16">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-5">
            <img 
                src={headerLogo} 
                alt="Logo"
                className="w-80 h-auto"
            />
            <nav className="flex items-center gap-6 lg:gap-8 flex-wrap justify-center">
              <a href="#data" className="text-white text-base hover:opacity-80 transition-opacity font-medium">
                Data
              </a>
              <a href="#about" className="text-white text-base hover:opacity-80 transition-opacity font-medium">
                About
              </a>
              <button className="bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                <img 
                    src={flagIcon} 
                    alt="Nepal Flag"
                    className="h-7 w-7 object-contain"
                />
              </button>
              <button className=" text-white text-sm px-3 py-1 border rounded-md font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all">
                Log In
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Content Section */}
      <section className="container mx-auto px-16 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6 text-left">
            <h1 className="text-xl lg:text-3xl xl:text-3xl font-bold">
              Interactive digital portal of projects in Karnali Province of Nepal
            </h1>
            <p className="text-xs lg:text-base xl:text-base text-white/90">
              A digital portal to identify the enabling factors of the development 
              supported by development partners in Karnali Province of Nepal.
            </p>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="rounded-xl overflow-hidden shadow-2xl max-w-md w-full">
              <img
                src={laptopImage}
                alt="Interactive map portal on laptop"
                className="w-full h-90 object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
