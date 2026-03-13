import { MapPin, ChevronRight, Navigation } from 'lucide-react';

const destinations = [
  { id: 1, name: 'Bhubaneswar', tagline: 'Temple City of India' },
  { id: 2, name: 'Puri', tagline: 'Jagannath Temple & Beach' },
  { id: 3, name: 'Cuttack', tagline: 'Silver City' },
  { id: 4, name: 'Berhampur', tagline: 'Silk City' },
  { id: 5, name: 'Konark', tagline: 'Sun Temple' },
  { id: 6, name: 'Chilika Lake', tagline: "Asia's Largest Lagoon" },
];

const Destinations = () => {
  return (
    <section className="py-20 bg-gray-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Explore Odisha</h2>
          <p className="text-gray-600 text-lg">
            Choose your destination and let us take you there in comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - List */}
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              Popular Destinations
            </h3>
            
            <div className="space-y-4 mb-8">
              {destinations.map((dest) => (
                <div key={dest.id} className="group flex items-center justify-between p-4 rounded-xl hover:bg-red-50 cursor-pointer transition-all duration-300 border border-transparent hover:border-red-100">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex justify-center items-center text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base">{dest.name}</h4>
                      <p className="text-xs text-gray-500">{dest.tagline}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-primary-500 transition-colors" />
                </div>
              ))}
            </div>
            
            <button className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl py-4 font-semibold text-sm transition-all shadow-md shadow-primary-500/20">
              <Navigation size={18} />
              View All Destinations
            </button>
          </div>
          
          {/* Right Column - Map representation */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-pink-100 p-2">
              {/* Interactive Google Map iframe */}
              <div className="bg-white h-[600px] rounded-2xl relative overflow-hidden flex items-center justify-center p-2 shadow-sm border border-gray-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800657.443906669!2d81.99026402324908!3d20.231904724641908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909d2d5170aa5%3A0xfc580e2b68b33fa8!2sOdisha!5e0!3m2!1sen!2sin!4v1710203000570!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, borderRadius: '12px' }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Explore Odisha Map"
                ></iframe>
              </div>
              
              {/* Badge */}
              <div className="absolute top-8 right-8 bg-white p-3 rounded-2xl shadow-xl flex flex-col items-center justify-center min-w-[80px] z-10 border border-gray-100">
                <span className="text-2xl font-bold text-primary-500">50+</span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-500">Destinations</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Destinations;
