import { Users, Briefcase, Settings, ArrowRight } from 'lucide-react';

const fleet = [
  {
    id: 1,
    name: 'Swift Dzire',
    passengers: 4,
    price: 2500,
    available: true,
    features: ['AC/Music System', 'Professional Driver', 'Toll included'],
    image: '/assets/vehicles/dzire.png'
  },
  {
    id: 2,
    name: 'Toyota Innova',
    passengers: 7,
    price: 4500,
    available: true,
    features: ['Premium Comfort', 'Extra boot space', 'Long Distance Ready'],
    image: '/assets/vehicles/49163d81f5-4853b3ab8c42a172de2d.png'
  },
  {
    id: 3,
    name: 'Maruti Ertiga',
    passengers: 6,
    price: 3500,
    available: true,
    features: ['Family Friendly', 'Fuel Efficient', 'Comfortable Seats'],
    image: '/assets/vehicles/ertiga.png'
  },
  {
    id: 4,
    name: 'Tempo Traveller',
    passengers: '12-15',
    price: 6500,
    available: true,
    features: ['Group Travel', 'Push Back Seats', 'Large Luggage Space'],
    image: '/assets/vehicles/tamputraveler.png'
  }
];

const Fleet = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Fleet</h2>
          <p className="text-gray-600 text-lg">
            Choose from our wide range of well-maintained vehicles for your journey.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {fleet.map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full group">

              {/* Image Container with pink bg */}
              <div className="bg-[#FCEAEB] p-6 pt-10 flex justify-center items-center h-[200px] relative">
                <img src={vehicle.image} alt={vehicle.name} className="w-[120%] h-auto object-contain drop-shadow-xl transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{vehicle.name}</h3>
                </div>

                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <Users size={14} className="mr-1 text-primary-500" />
                  {vehicle.passengers} Passengers
                </div>

                <div className="flex justify-between items-end pb-4 border-b border-gray-100 mb-4">
                  <div>
                    <span className="text-2xl font-bold text-primary-500">₹{vehicle.price.toLocaleString()}</span>
                    <span className="text-xs text-gray-500 ml-1">per day</span>
                  </div>
                  {vehicle.available && (
                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span>
                      Available
                    </span>
                  )}
                </div>

                <ul className="mb-6 space-y-2 flex-grow">
                  {vehicle.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-start text-xs text-gray-600">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-colors mt-auto shadow-md shadow-red-500/20">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Fleet;
