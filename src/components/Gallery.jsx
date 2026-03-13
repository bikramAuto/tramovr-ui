const Gallery = () => {
  const images = [
    { id: 1, url: '/assets/gallery/3470c33e4e-d019a5b23538eb949cc5.png', alt: 'Premium Travel Experience' },
    { id: 2, url: '/assets/gallery/643db9c776-6e431d63a58ed645bdab.png', alt: 'Comfortable Journeys' },
    { id: 3, url: '/assets/gallery/740f45e104-6cbc11c23d746f0f4d4b.png', alt: 'Explore Odisha' },
    { id: 4, url: '/assets/gallery/b357ba9b01-d13ed1e6a8a3d5038722.png', alt: 'Temple City Tours' },
    { id: 5, url: '/assets/gallery/ed1345347d-cf246c674c05c2aa21bb.png', alt: 'Luxury Vehicles' },
    { id: 6, url: '/assets/gallery/fe5bd25e5a-c823e74f283a47431405.png', alt: 'Professional Drivers' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Travel Gallery</h2>
          <p className="text-gray-600 text-lg">
            Explore beautiful destinations captured by our travelers across Odisha.
          </p>
        </div>
        
        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {images.map((image) => (
            <div key={image.id} className="relative group overflow-hidden rounded-2xl shadow-sm aspect-[4/3]">
              <img 
                src={image.url} 
                alt={image.alt} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <h4 className="text-white font-bold text-lg drop-shadow-md">{image.alt}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
