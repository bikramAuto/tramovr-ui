import { MapPin, CarFront, Star, HelpCircle, PhoneCall } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-[#FCEAEB] py-12 md:py-24 relative overflow-hidden min-h-[calc(100vh-72px)] flex items-center">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10 w-full mt-8 md:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* Left Column - Content */}
          <div className="max-w-[580px]">
            {/* Pill */}
            <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-white shadow-sm mb-10 w-fit">
              <span className="flex -space-x-2">
                <img className="w-[26px] h-[26px] rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="user" />
                <img className="w-[26px] h-[26px] rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="user" />
                <img className="w-[26px] h-[26px] rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64" alt="user" />
              </span>
              <span className="text-[13px] font-[600] text-[#3A4350] pr-3 tracking-wide">Join 500+ happy travelers in 2024</span>
            </div>
            
            <h1 className="text-[40px] md:text-[52px] lg:text-[64px] font-[800] text-[#2D333A] leading-[1.05] mb-6 md:mb-8 tracking-tight">
              Explore Odisha with <br />
              <span className="text-[#CA2F2F]">Comfort <span className="inline-block align-baseline text-[36px] md:text-[48px]">🚗</span></span>
            </h1>
            
            <p className="text-[15px] md:text-[17px] text-[#5A6472] mb-8 md:mb-12 leading-[1.6] max-w-[100%] md:max-w-[90%] font-[500]">
              Experience the best travel services across Odisha. From airport pickups to temple tours, we've got you covered with premium vehicles and professional drivers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 md:gap-5 mb-12 md:mb-16">
              <button className="flex items-center justify-center gap-2 bg-[#CA2F2F] hover:bg-[#b52a2a] text-white px-7 py-3.5 rounded-[10px] font-[700] text-[15px] transition-colors shadow-sm w-full sm:w-auto">
                <MapPin size={18} className="fill-white" />
                Select Location
              </button>
              <button className="flex items-center justify-center gap-2 bg-transparent hover:bg-white text-[#CA2F2F] border-[2px] border-[#CA2F2F] px-7 py-3.5 rounded-[10px] font-[700] text-[15px] transition-all w-full sm:w-auto">
                <CarFront size={18} />
                View Vehicles
              </button>
            </div>
            
            {/* Stats */}
            <div className="flex items-start justify-between sm:justify-start sm:gap-16 w-full">
              <div className="text-center sm:text-left">
                <p className="text-[28px] md:text-[32px] font-[800] text-[#CA2F2F] leading-tight">500+</p>
                <p className="text-[12px] md:text-[13px] text-[#5A6472] font-[600] mt-1">Happy<br className="sm:hidden" /> Customers</p>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-[28px] md:text-[32px] font-[800] text-[#CA2F2F] leading-tight">50+</p>
                <p className="text-[12px] md:text-[13px] text-[#5A6472] font-[600] mt-1">Vehicles</p>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-[28px] md:text-[32px] font-[800] text-[#CA2F2F] leading-tight">24/7</p>
                <p className="text-[12px] md:text-[13px] text-[#5A6472] font-[600] mt-1">Support</p>
              </div>
            </div>
          </div>
          
          {/* Right Column - Image & Badge */}
          <div className="relative mt-24 md:mt-20 lg:mt-0 flex justify-center lg:justify-end items-center h-full w-full">
            {/* Background card shape */}
            <div className="w-[85%] sm:w-[85%] h-[240px] sm:h-[420px] bg-[#F4DCDD] rounded-[30px] sm:rounded-[40px] shadow-sm relative lg:mr-8 group cursor-pointer transition-all duration-500 hover:shadow-xl hover:bg-[#FCEAEB]">
              
              {/* Car Image */}
              <img 
                src="/assets/vehicles/605cb04c42-3f3e41125e24b249b0ad.png" 
                alt="Premium SUV" 
                className="absolute -bottom-4 sm:-bottom-10 -left-6 sm:-left-20 w-[125%] sm:w-[130%] max-w-[130%] sm:max-w-[130%] h-auto object-contain z-10 drop-shadow-2xl animate-float group-hover:scale-105 group-hover:-translate-x-2 transition-all duration-700 ease-out"
              />
              
              {/* Rating Badge */}
              <div className="absolute -bottom-8 lg:-bottom-4 left-1/2 lg:-left-12 -translate-x-1/2 lg:translate-x-0 bg-white px-4 sm:px-5 py-3 sm:py-4 rounded-[20px] shadow-[0_10px_40px_rgba(0,0,0,0.08)] flex items-center gap-3 sm:gap-4 z-20 whitespace-nowrap">
                <div className="bg-[#CA2F2F] flex items-center justify-center p-2.5 sm:p-3 rounded-full">
                  <Star className="text-white fill-white w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="text-[18px] sm:text-[22px] font-[800] text-[#CA2F2F] leading-none mb-0.5 sm:mb-1">4.9/5</p>
                  <p className="text-[11px] sm:text-[12px] text-[#5A6472] font-[600]">Customer Rating</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>

    </section>
  );
};

export default Hero;
