/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import WhyUs from './components/WhyUs';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [darkMode, setDarkMode] = useState<boolean>(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode ? 'bg-[#111111] text-[#F7F3EC]' : 'bg-white text-stone-900'
    } selection:bg-[#B89B5E] selection:text-black font-sans`}>
      <Navbar lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero lang={lang} darkMode={darkMode} />
        <Collections lang={lang} darkMode={darkMode} />
        <WhyUs lang={lang} darkMode={darkMode} />
        <Gallery lang={lang} darkMode={darkMode} />
        <Reviews lang={lang} darkMode={darkMode} />
        <About lang={lang} darkMode={darkMode} />
        <Contact lang={lang} darkMode={darkMode} />
      </main>
      <Footer darkMode={darkMode} />
      <FloatingWhatsApp />
    </div>
  );
}
