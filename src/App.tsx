import { Music, Users, Instagram, Camera } from 'lucide-react';

// Gallery data with local images
const galleryImages = [
  {
    id: 1,
    title: "Coaching Event",
    description: "Teaching members musicality",
    image: "/IMG08434.jpg"
  },
  {
    id: 2,
    title: "Tower Building",
    description: "Welcoming new members",
    image: "/IMG05931.jpg"
  },
  {
    id: 3,
    title: "Big Event",
    description: "Serving our Community",
    image: "/PRK06242.jpg"
  },
  {
    id: 4,
    title: "Rehearsal X",
    description: "Preparing holiday performances",
    image: "/IMG09905.jpg"
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-600 to-red-800 text-white">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <img src="/logo.png" alt="Carnival of Animals Logo" className="h-12 w-12" />
          <span className="text-2xl font-bold leading-none">Carnival of Animals</span>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <a href="#about" className="hover:text-yellow-200 transition-colors leading-none py-2">About</a>
          <a href="#gallery" className="hover:text-yellow-200 transition-colors mr-4 leading-none py-2">Gallery</a>
          <a 
            href="https://www.instagram.com/tamu.coa/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 hover:bg-yellow-300 text-red-900 font-bold py-2 px-4 rounded-full transition-colors flex items-center space-x-2 leading-none"
          >
            <Instagram className="h-4 w-4" />
            <span>Follow Us</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="container mx-auto px-6 py-16 md:py-32 flex flex-col items-center text-center">
        <div className="mb-8">
          <img src="/logo.png" alt="Carnival of Animals Logo" className="h-32 w-32 mx-auto" />
        </div>
        <div className="bg-yellow-100 text-red-800 rounded-full px-4 py-1 mb-6 inline-flex items-center">
          <span className="text-sm font-semibold leading-none">Inspired by Saint-Saëns</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Experience the Magic of <br />Carnival of Animals</h1>
        <p className="text-xl md:text-2xl mb-10 max-w-2xl leading-relaxed">Where exceptional service, immersive sound, and unforgettable performances come together.</p>
        <a 
          href="https://www.instagram.com/tamu.coa/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-400 hover:bg-yellow-300 text-red-900 font-bold py-3 px-8 rounded-full transition-colors flex items-center justify-center leading-none"
        >
          <Instagram className="mr-2 h-5 w-5" />
          Follow us on social media
        </a>
      </header>

      {/* About Section */}
      <section id="about" className="bg-white text-red-900 py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">About Our Club</h2>
              <p className="text-lg mb-6">
                Carnival of Animals is a premier music gig club inspired by Camille Saint-Saëns' beloved suite. 
                We bring together talented musicians and passionate audiences in a vibrant atmosphere that celebrates 
                the playful, dramatic, and beautiful elements of music.
              </p>
              <p className="text-lg mb-6">
                Our commitment to exceptional service, pristine sound quality, and captivating performances 
                sets us apart as a destination for music lovers of all kinds.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <div className="flex items-center">
                  <div className="bg-red-100 p-3 rounded-full mr-4">
                    <Music className="h-6 w-6 text-red-700" />
                  </div>
                  <div>
                    <h3 className="font-bold">Premium Sound</h3>
                    <p className="text-sm text-gray-700">State-of-the-art acoustics</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-red-100 p-3 rounded-full mr-4">
                    <Users className="h-6 w-6 text-red-700" />
                  </div>
                  <div>
                    <h3 className="font-bold">Intimate Setting</h3>
                    <p className="text-sm text-gray-700">Close to the artists</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="/IMG09856.jpg" 
                alt="Campus scene with historic building" 
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-red-50 text-red-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center space-x-2 mb-4">
              <Camera className="h-6 w-6 text-red-700" />
              <h2 className="text-3xl md:text-4xl font-bold">Our Gallery</h2>
            </div>
            <p className="text-xl max-w-2xl mx-auto text-gray-600">Capturing the moments that make our musical journey special</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((item) => (
              <div 
                key={item.id} 
                className="group relative overflow-hidden rounded-xl shadow-lg aspect-[4/3]"
              >
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold">{item.title}</h3>
                  <p className="text-white/80">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-red-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-6 md:mb-0">
              <img src="/logo.png" alt="Carnival of Animals Logo" className="h-8 w-8" />
              <span className="text-2xl font-bold">Carnival of Animals</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <a href="#about" className="hover:text-yellow-200 transition-colors">About</a>
              <a href="#gallery" className="hover:text-yellow-200 transition-colors mr-4">Gallery</a>
              <a 
                href="https://www.instagram.com/tamu.coa/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-red-800 hover:bg-red-700 h-10 w-10 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="sr-only">Instagram</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
          
          <hr className="border-red-800 my-8" />
          
          <div className="text-center text-sm text-gray-300">
            <p>© 2025 Carnival of Animals. All rights reserved.</p>
            <p className="mt-2">Inspired by Camille Saint-Saëns' musical suite "Le Carnaval des Animaux"</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;