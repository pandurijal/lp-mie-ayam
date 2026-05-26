import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Story } from '@/components/sections/Story';
import { Menu } from '@/components/sections/Menu';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonial } from '@/components/sections/Testimonial';
import { Location } from '@/components/sections/Location';
import { Reservation } from '@/components/sections/Reservation';

function App() {
  return (
    <div className="min-h-screen bg-secondary-black text-secondary-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Menu />
        <Gallery />
        <Testimonial />
        <Location />
        <Reservation />
      </main>
      <Footer />
    </div>
  );
}

export default App;
