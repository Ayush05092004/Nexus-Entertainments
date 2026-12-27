/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PortfolioSection from './components/PortfolioSection';
import CapabilitiesAndProcess from './components/CapabilitiesAndProcess';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#09090B] text-[#F4F2ED]">
      <Navbar onBookClick={scrollToContact} />

      <main>
        <Hero onStartBrief={scrollToContact} />
        <PortfolioSection onStartBrief={scrollToContact} />
        <CapabilitiesAndProcess />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
