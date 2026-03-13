import { Building2, CarFront, Gauge, Navigation, Signal } from 'lucide-react';

const services = [
  {
    id: 1,
    icon: <Building2 size={28} />,
    title: 'Corporate Travel Agency',
    description: 'Professional corporate travel solutions tailored to your business needs, ensuring seamless and efficient journeys.',
    features: ['Dedicated Account Managers', 'Priority Bookings', '24/7 Support Desk']
  },
  {
    id: 2,
    icon: <CarFront size={28} />,
    title: 'Cab Services',
    description: 'Reliable and comfortable cab rides for local and outstation travel with experienced professional drivers.',
    features: ['Well-Maintained Fleet', 'Transparent Pricing', 'Hourly & Daily Rates']
  },
  {
    id: 3,
    icon: <Gauge size={28} />,
    title: 'Speed Governor Distributors',
    description: 'Authorized distribution and installation of high-quality speed governors compliant with government regulations.',
    features: ['RTO Approved Devices', 'Professional Installation', 'Warranty & Support']
  },
  {
    id: 4,
    icon: <Navigation size={28} />,
    title: 'GPS Device Distributors',
    description: 'Advanced GPS tracking solutions for personal and commercial vehicles with real-time monitoring capabilities.',
    features: ['Real-Time Tracking', 'Live Alerts & Reports', 'Mobile App Access']
  },
  {
    id: 5,
    icon: <Signal size={28} />,
    title: 'Vodafone Distributors',
    description: 'Official distributing partners for Vodafone services, offering reliable telecom and connectivity solutions.',
    features: ['Postpaid Connections', 'Corporate Plans', 'Enterprise Solutions']
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Available Services</h2>
          <p className="text-gray-600 text-lg">
            Choose from our specialized range of services tailored exclusively for your business and travel needs.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-[24px] p-8 shadow-sm border border-gray-100 hover:shadow-[0_10px_40px_rgba(202,47,47,0.08)] hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full cursor-pointer">
              
              <div className="w-16 h-16 bg-[#FCEAEB] text-[#CA2F2F] rounded-[16px] flex items-center justify-center mb-6 group-hover:bg-[#CA2F2F] group-hover:text-white transition-colors duration-300 shadow-sm">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-[800] text-[#2D333A] mb-3 leading-tight">{service.title}</h3>
              
              <p className="text-[#5A6472] mb-6 flex-grow text-[15px] leading-relaxed">
                {service.description}
              </p>
              
              <ul className="mb-8 space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-[14px] text-[#5A6472] font-[500]">
                    <span className="text-[#CA2F2F] mr-3 font-bold">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className="w-full mt-auto py-3.5 px-4 bg-transparent border border-[#CA2F2F] text-[#CA2F2F] group-hover:bg-[#CA2F2F] group-hover:border-[#CA2F2F] group-hover:text-white rounded-[10px] font-[700] text-[15px] transition-all duration-300">
                View Details
              </button>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Services;
