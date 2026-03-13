import { UserRoundCog, Maximize, CarFront } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-100 z-[100] sticky top-0 w-full">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex justify-between items-center h-[72px]">
          {/* Logo */}
          <div className="flex flex-shrink-0 items-center gap-2 cursor-pointer">
            <CarFront className="text-[#CA2F2F] fill-[#CA2F2F]" size={28} />
            <span className="font-[800] text-[22px] text-[#2D333A] tracking-tight">TARINI MOVERS</span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-12 ml-auto mr-16">
            <a href="#" className="text-[#3A4350] hover:text-[#CA2F2F] font-[600] text-[15px] transition-colors">Services</a>
            <a href="#" className="text-[#3A4350] hover:text-[#CA2F2F] font-[600] text-[15px] transition-colors">Vehicles</a>
            <a href="#" className="text-[#3A4350] hover:text-[#CA2F2F] font-[600] text-[15px] transition-colors">Locations</a>
            <a href="#" className="text-[#3A4350] hover:text-[#CA2F2F] font-[600] text-[15px] transition-colors">Contact</a>
          </nav>

          {/* CTA & Actions */}
          <div className="flex items-center gap-6">
            <button className="flex items-center justify-center gap-2 bg-[#CA2F2F] hover:bg-[#b52a2a] text-white px-3 md:px-5 py-2 md:py-2.5 rounded-lg font-[600] text-[14px] transition-colors shadow-sm">
              <UserRoundCog size={18} />
              <span className="hidden md:inline">Admin Login</span>
            </button>
            <button className="text-gray-400 hover:text-gray-700 hidden lg:block focus:outline-none">
              <Maximize size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
