import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-12 py-8 text-white uppercase text-xs tracking-widest">
      <div className="flex gap-8">
        <a href="#" className="hover:opacity-50 transition-opacity">Store</a>
        <a href="#" className="hover:opacity-50 transition-opacity">About</a>
        <a href="#" className="hover:opacity-50 transition-opacity">Brand</a>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2">
        <h1 className="text-2xl font-serif tracking-[0.2em]">DORIER</h1>
      </div>

      <div className="flex gap-8">
        <a href="#" className="hover:opacity-50 transition-opacity">Cart (0)</a>
        <a href="#" className="hover:opacity-50 transition-opacity">Menu</a>
      </div>
    </nav>
  );
};

export default Navbar;
