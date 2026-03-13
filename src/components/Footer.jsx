import { CarFront, Facebook, Instagram, MessageCircle, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#181C25] text-white pt-20 pb-8">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1 - Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6 cursor-pointer">
              <CarFront className="text-[#CA2F2F] fill-[#CA2F2F]" size={28} />
              <span className="font-[800] text-[20px] text-white tracking-tight">TARINI MOVERS</span>
            </div>
            <p className="text-[#9CA3AF] text-[14px] leading-relaxed mb-6 italic">
              "A Multy Service Company"<br />
              <span className="text-white font-[600] mt-4 block not-italic text-[15px]">Founder: Digbijay Bal</span>
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-[#2A303C] hover:bg-[#CA2F2F] flex items-center justify-center transition-colors group">
                <Facebook size={16} className="text-[#9CA3AF] group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-[#2A303C] hover:bg-[#CA2F2F] flex items-center justify-center transition-colors group">
                <Instagram size={16} className="text-[#9CA3AF] group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-[#2A303C] hover:bg-[#CA2F2F] flex items-center justify-center transition-colors group">
                <MessageCircle size={16} className="text-[#9CA3AF] group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-[#2A303C] hover:bg-[#CA2F2F] flex items-center justify-center transition-colors group">
                <Twitter size={16} className="text-[#9CA3AF] group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-[16px] font-[700] mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">Our Services</a></li>
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">Fleet</a></li>
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">Destinations</a></li>
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">About Us</a></li>
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h4 className="text-[16px] font-[700] mb-6 tracking-wide">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">Corporate Travel Agency</a></li>
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">Cab Services</a></li>
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">Speed Governor Distributors</a></li>
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">GPS Device Distributors</a></li>
              <li><a href="#" className="text-[#9CA3AF] hover:text-white text-[14px] transition-colors">Vodafone Distributors</a></li>
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div>
            <h4 className="text-[16px] font-[700] mb-6 tracking-wide">Newsletter</h4>
            <p className="text-[#9CA3AF] text-[14px] mb-6">
              Subscribe to get latest offers and updates
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full bg-[#1F2532] border border-[#2A303C] rounded-lg px-4 py-3 text-[14px] text-white focus:outline-none focus:border-[#CA2F2F] placeholder-[#6B7280] transition-colors"
              />
              <button 
                type="submit" 
                className="w-full bg-[#CA2F2F] hover:bg-[#b52a2a] text-white font-[700] text-[15px] py-3 rounded-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-[#2A303C] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#9CA3AF] text-[13px]">
            © {new Date().getFullYear()} Tarini Movers. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#9CA3AF] hover:text-white text-[13px] transition-colors">Privacy Policy</a>
            <a href="#" className="text-[#9CA3AF] hover:text-white text-[13px] transition-colors">Terms of Service</a>
            <a href="#" className="text-[#9CA3AF] hover:text-white text-[13px] transition-colors">Refund Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
