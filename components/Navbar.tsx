
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Education', 'Services', 'Works', 'About', 'Contact'];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#0f1115]/80 backdrop-blur-md py-6' : 'bg-transparent py-10'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="group">
          <div className="w-10 h-10 bg-yellow-400 rounded-sm flex items-center justify-center font-black text-black text-xl group-hover:scale-110 transition-transform">V</div>
        </a>
        <div className="flex gap-6 md:gap-10">
          {navItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-yellow-400 transition-colors"
            >
              {item === 'Works' ? 'Projects' : item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;