import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Fleet from './components/Fleet';
import Destinations from './components/Destinations';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { HelpCircle, PhoneCall } from 'lucide-react';

function App() {
  return (
    <div className="font-sans min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Fleet />
        <Destinations />
        <Gallery />
        <Contact />
      </main>
      <Footer />

      {/* Floating Help Widget Global */}
      <div className="fixed bottom-8 right-8 flex flex-col items-center z-[100]">
        <button className="bg-[#B01A1A] w-[52px] h-[52px] flex items-center justify-center rounded-full shadow-lg text-white hover:bg-[#8e1414] transition-colors z-10 focus:outline-none">
          <PhoneCall size={22} className="fill-white flex-shrink-0" />
        </button>
        <div className="bg-[#3B3DFF] text-white px-4 py-1.5 rounded-full flex items-center justify-center gap-1.5 shadow-lg text-[12px] font-[700] -mt-3 z-20 cursor-pointer hover:bg-[#2A2CE6] transition-colors w-full">
          <HelpCircle size={14} />
          Help
        </div>
      </div>
    </div>
  );
}

export default App;
