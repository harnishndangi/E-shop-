import React from 'react';
import img1 from './assets/img1.png';
import img2 from './assets/img2.png';
import img3 from './assets/img3.png';
import img4 from './assets/img4.png';
import img5 from './assets/img5.png';
import img7 from './assets/img7.png';
import img6 from './assets/img6.png';
import blog1 from './assets/blog1.png';
import blog2 from './assets/blog2.png';
import blog3 from './assets/blog3.png';


const Icons = {
  Cart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" className="bi bi-cart" viewBox="0 0 16 16">
      <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l.84 4.479 9.144-.459L13.89 4zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
    </svg>
  ),
  Toggle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" className="bi bi-toggle-on" viewBox="0 0 16 16">
      <path d="M5 3a5 5 0 0 0 0 10h6a5 5 0 0 0 0-10zm6 9a4 4 0 1 1 0-8 4 4 0 0 1 0 8" />
    </svg>
  ),
  Shipping: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-14 md:h-14 text-red-500 mb-2 sm:mb-0" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2l-2.218-.887zm3.564 1.426L9 5.29l2.952 1.181l3.426-1.372zM1.5 4.285v7.43l2.952 1.181l.44-1.867L2.5 10.147V5.214zM12 11.285l-2.452 1.225l.44 1.867L14.5 13.147V5.214l-2.5-.961v6.032zM4.5 5.03L2 6.09v4.11l2.5-1.025zm7 0v4.11l2.5 1.025V6.09zM6 8.694L4.5 9.43v1.332l1.5.6zM11.5 9.43L10 8.694v2.528l1.5-.6z" />
    </svg>
  ),
  SafeMoney: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-14 md:h-14 text-red-500 mb-2 sm:mb-0" fill="currentColor" viewBox="0 0 16 16">
      <path d="M11 5.5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2a.5.5 0 0 1 .5-.5m-3 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2a.5.5 0 0 1 .5-.5m.5 5a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zm-3 1a.5.5 0 0 1 .5-.5h.5a.5.5 0 0 1 0 1h-.5a.5.5 0 0 1-.5-.5M14 2H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1M2 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2z" />
      <path d="M4 11.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5" />
    </svg>
  ),
  SecurePayment: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-14 md:h-14 text-red-500 mb-2 sm:mb-0" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2m3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2m-1 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
    </svg>
  ),
  OnlineSupport: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-14 md:h-14 text-red-500 mb-2 sm:mb-0" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6-.097 1.016-.417 2.13-.771 2.966-.079.186.074.394.273.362 2.256-.37 3.597-.938 4.18-1.234A9 9 0 0 0 8 15" />
    </svg>
  ),
  Location: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 12.414a4 4 0 10-5.657 5.657l4.243 4.243a8 8 0 1011.314-11.314l-4.243 4.243z" /></svg>
  ),
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
  ),
  Instagram: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.585.069-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.415 2.175 8.796 2.163 12 2.163m0-2C8.74 0 8.333.01 7.053.072 2.695.272.273 2.69.073 7.052.012 8.333 0 8.74 0 12s.012 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.988 8.74 24 12 24s3.667-.012 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.06-1.28.072-1.687.072-4.947s-.012-3.667-.072-4.947c-.197-4.358-2.625-6.78-6.98-6.98C15.667.012 15.26 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"></path>
    </svg>
  ),
  Facebook: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22.675 0h-21.35C.59 0 0 .59 0 1.325v21.35C0 23.41.59 24 1.325 24H12.82v-9.29H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.735 0 1.325-.59 1.325-1.325V1.325C24 .59 23.41 0 22.675 0z"></path>
    </svg>
  ),
  LinkedIn: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 11-4.125 0 2.062 2.062 0 014.125 0zM7.149 20.452H3.595V9h3.554zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path>
    </svg>
  ),
};

function App() {

  return (
    <>
      <div className='min-h-screen bg-white font-sans'>
        {/* --- Navbar --- */}
        <nav className="flex  flex-wrap items-center justify-between bg-white h-auto shadow-sm px-4 sm:px-8 lg:px-20 py-4">
          <div className='flex items-center'>
            <span className='text-3xl lg:text-4xl text-[#E7000B] font-semibold'>ESHOP</span>
          </div>
          <ul className="hidden xl:flex flex-wrap justify-center xl:justify-start xl:ml-5 mb-4 xl:mb-0">
            <li className="hover:text-gray-400 p-2 xl:p-4 text-base xl:text-[20px] font-medium"><a href="#home">Home</a></li>
            <li className="hover:text-gray-400 p-2 xl:p-4 text-base xl:text-[20px] font-medium"><a href="#shop">Shop</a></li>
            <li className="hover:text-gray-400 p-2 xl:p-4 text-base xl:text-[20px] font-medium"><a href="#about">About Us</a></li>
            <li className="hover:text-gray-400 p-2 xl:p-4 text-base xl:text-[20px] font-medium"><a href="#blogs">Blogs</a></li>
            <li className="hover:text-gray-400 p-2 xl:p-4 text-base xl:text-[20px] font-medium "><a href="#quick">Quick Links</a></li>
          </ul>
          <div className="flex items-center space-x-4 order-2 md:order-3">
            <input type="text" placeholder="Search" className="border border-gray-400 rounded-full py-2 px-4 w-32 sm:w-48 hidden md:block" />
            <div className="relative flex items-center">
              <Icons.Cart />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 py-0.5 text-xs">0</span>
            </div>
            <Icons.Toggle />
          </div>
        </nav>

        <main className="p-4 sm:p-6 md:p-8">
          {/* --- Hero Section --- */}
          <div className="flex flex-col lg:flex-row bg-gray-100 rounded-3xl overflow-hidden">
            <div className="flex-1 flex items-center justify-center lg:justify-start p-8 lg:pl-20 text-center lg:text-left">
              <div>
                <p className="text-xl sm:text-2xl font-semibold mb-2">Beats Solo</p>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4">Wireless</h1>
                <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold text-white opacity-80 leading-none -ml-1 stroke-black stroke-2 mb-8" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>HEADPHONE</h2>
                <button className="bg-red-500 text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:bg-red-600 transition-colors">Shop By Category</button>
              </div>
            </div>
            <div className="flex-1 flex justify-center items-center p-8 relative min-h-[300px] lg:min-h-0">
              <img
                src={img2}
                alt="headphone"
                className="w-full max-w-sm md:max-w-md lg:max-w-lg h-auto drop-shadow-2xl"
                draggable="false"
              />
            </div>
          </div>

          {/* --- Product Cards Grid --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {/* Earphone card */}
            <div className="bg-[#232323] rounded-3xl p-8 flex flex-col justify-between overflow-hidden min-h-[380px]">
              <div className="text-white">
                <p className="text-xl font-semibold">Enjoy</p>
                <h1 className="text-3xl font-bold">With</h1>
                <h2 className="text-5xl font-bold text-white/80 -ml-1">Earphone</h2>
              </div>
              <div className="relative h-48 w-full">
                <img src={img4} alt="earphone" className="absolute bottom-0 right-0 w-48 md:w-56 drop-shadow-2xl" draggable="false" />
              </div>
              <button className="bg-red-500 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:bg-red-600 transition w-fit mt-4">Browse</button>
            </div>

            {/* Gadgets card */}
            <div className="bg-[#FDCA3C] rounded-3xl p-8 flex flex-col justify-between overflow-hidden min-h-[380px]">
              <div className="text-white">
                <p className="text-xl font-semibold">New</p>
                <h1 className="text-3xl font-bold">Wearable</h1>
                <h2 className="text-5xl font-bold text-white/80 -ml-1">Gadgets</h2>
              </div>
              <div className="relative h-48 w-full">
                <img src={img3} alt="gadget" className="absolute bottom-0 right-0 w-48 md:w-56 drop-shadow-2xl" draggable="false" />
              </div>
              <button className="bg-white text-black px-6 py-3 rounded-full font-medium shadow-lg hover:bg-gray-200 transition w-fit mt-4">Browse</button>
            </div>

            {/* Laptop card */}
            <div className="bg-[#F5343F] rounded-3xl col-span-1 md:col-span-2 p-8 flex flex-col sm:flex-row items-center justify-between overflow-hidden min-h-[380px]">
              <div className="text-white text-center sm:text-left mb-6 sm:mb-0">
                <p className="text-xl font-semibold">Trending</p>
                <h1 className="text-3xl font-bold">Devices</h1>
                <h2 className="text-5xl font-bold text-white/80 -ml-1 mb-6">Laptop</h2>
                <button className="bg-white text-black px-6 py-3 rounded-full font-medium shadow-lg hover:bg-gray-200 transition">Browse</button>
              </div>
              <div className="relative flex-shrink-0">
                <img src={img1} alt="laptop" className="w-64 md:w-80 h-auto drop-shadow-2xl" draggable="false" />
              </div>
            </div>

            {/* Console card */}
            <div className="bg-gradient-to-bl from-gray-400 to-gray-300 rounded-3xl col-span-1 md:col-span-2 p-8 flex flex-col sm:flex-row items-center justify-between overflow-hidden min-h-[380px]">
              <div className="text-white text-center sm:text-left mb-6 sm:mb-0">
                <p className="text-xl font-semibold">Best</p>
                <h1 className="text-3xl font-bold">Gaming</h1>
                <h2 className="text-5xl font-bold text-white/80 -ml-1 mb-6">Console</h2>
                <button className="bg-white text-black px-6 py-3 rounded-full font-medium shadow-lg hover:bg-gray-200 transition">Browse</button>
              </div>
              <div className="relative flex-shrink-0">
                <img src={img7} alt="PS 5" className="w-64 md:w-80 h-auto drop-shadow-2xl" draggable="false" />
              </div>
            </div>

            {/* VR card */}
            <div className="bg-green-400 rounded-3xl p-8 flex flex-col justify-between overflow-hidden min-h-[380px]">
              <div className="text-white">
                <p className="text-xl font-semibold">Play</p>
                <h1 className="text-3xl font-bold">Game</h1>
                <h2 className="text-5xl font-bold text-white/80 -ml-1">With VR</h2>
              </div>
              <div className="relative h-48 w-full">
                <img src={img6} alt="VR headset" className="absolute bottom-0 right-0 w-48 md:w-56 drop-shadow-2xl" draggable="false" />
              </div>
              <button className="bg-white text-green-600 px-6 py-3 rounded-full font-medium shadow-lg hover:bg-gray-200 transition w-fit mt-4">Browse</button>
            </div>

            {/* Speaker card */}
            <div className="bg-blue-500 rounded-3xl p-8 flex flex-col justify-between overflow-hidden min-h-[380px]">
              <div className="text-white">
                <p className="text-xl font-semibold">Latest</p>
                <h1 className="text-3xl font-bold">Audio</h1>
                <h2 className="text-5xl font-bold text-white/80 -ml-1">Speaker</h2>
              </div>
              <div className="relative h-48 w-full">
                <img src={img5} alt="speaker" className="absolute bottom-0 right-0 w-40 md:w-48 drop-shadow-2xl" draggable="false" />
              </div>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-medium shadow-lg hover:bg-gray-200 transition w-fit mt-4">Browse</button>
            </div>
          </div>

          {/* --- Feature Section --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 my-16 md:my-24">
            <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:space-x-4">
              <Icons.Shipping />
              <div>
                <div className="text-xl font-bold">Free Shipping</div>
                <div className="text-gray-500">Free Shipping On All Orders</div>
              </div>
            </div>
            <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:space-x-4">
              <Icons.SafeMoney />
              <div>
                <div className="text-xl font-bold">Safe Money</div>
                <div className="text-gray-500">30 Days Money Back</div>
              </div>
            </div>
            <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:space-x-4">
              <Icons.SecurePayment />
              <div>
                <div className="text-xl font-bold">Secure Payment</div>
                <div className="text-gray-500">All Payment Secure</div>
              </div>
            </div>
            <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:space-x-4">
              <Icons.OnlineSupport />
              <div>
                <div className="text-xl font-bold">Online Support 24/7</div>
                <div className="text-gray-500">Technical Support 24/7</div>
              </div>
            </div>
          </div>

          {/* --- Call to Action Banner --- */}
          <div className="w-full flex justify-center items-center my-16 md:my-24 px-2">
            <div className="w-full rounded-3xl bg-[#F42B37] flex flex-col lg:flex-row items-center relative overflow-hidden shadow-2xl min-h-[500px] lg:min-h-[375px] py-8">
              <div className="flex-1 px-8 lg:pl-20 py-4 flex flex-col justify-center text-center lg:text-left">
                <div className="text-white text-lg font-normal mb-2">30% OFF</div>
                <div className="text-white font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight mb-2">FINE SMILE</div>
                <div className="text-white text-lg font-normal mb-8">10 Jan to 28 Jan</div>
              </div>
              <div className="flex-1 flex justify-center items-center z-10 my-8 lg:my-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
                <img src={img2} alt="headphone" className="w-64 sm:w-80 h-auto drop-shadow-2xl" draggable="false" />
              </div>
              <div className="flex-1 px-120 lg:pr-20 py-4 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
                <div className="text-white text-2xl font-bold mb-2">Air Solo Bass</div>
                <div className="text-white font-extrabold text-4xl md:text-5xl lg:text-6xl mb-4">Winter Sale</div>
                <p className="text-white text-base font-normal mb-6 max-w-xs">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque reiciendis.
                </p>
                <button className="bg-white text-[#F42B37] px-8 py-3 rounded-full text-xl font-semibold shadow-lg hover:bg-gray-200 transition-colors">Shop Now</button>
              </div>
            </div>
          </div>

          {/* --- Our Products Section --- */}
          <div className="w-full bg-white py-12 sm:py-24">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-center mb-2">Our Products</h2>
            <p className="text-center text-gray-500 mb-8 sm:mb-12 text-lg">Explore Our Products</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 max-w-7xl mx-auto">
              {[
                { name: 'Boat Headphone', price: '$120', img: img1 },
                { name: 'Rocky Mountain', price: '$420', img: img7 },
                { name: 'Goggles', price: '$320', img: img4 },
                { name: 'Printed Speaker', price: '$220', img: img5 },
                { name: 'Another Headphone', price: '$120', img: img1 },
                { name: 'Smart Watch', price: '$420', img: img3 },
                { name: 'More Goggles', price: '$320', img: img4 },
                { name: 'Another Speaker', price: '$220', img: img5 },
              ].map((product, index) => (
                <div key={index}>
                  <div className="bg-gray-100 rounded-xl flex items-center justify-center h-[250px] mb-4 group overflow-hidden">
                    <img src={product.img} alt={product.name} className="h-40 object-contain group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-lg font-medium">{product.name}</div>
                  <div className="text-xl font-bold mt-1">{product.price}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full bg-white py-12 sm:py-24" id="blogs">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-center mb-2">Recent News</h2>
            <p className="text-center text-gray-500 mb-8 sm:mb-12 text-base sm:text-lg">Explore Our Blogs</p>
            <div className="flex flex-col lg:flex-row justify-center gap-8 sm:gap-12 max-w-[1600px] mx-auto px-4 sm:px-8">
              {/* Blog Card 1 */}
              <div className="bg-white rounded-3xl shadow-xl w-full sm:w-[480px] min-h-[320px] flex flex-col border border-gray-100 mx-auto">
                <img src={blog1} alt="Smartwatch" className="rounded-t-3xl w-full h-[160px] object-cover" />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-red-400 to-pink-400 flex items-center justify-center text-white font-bold text-lg">D</span>
                    <span className="text-gray-400 text-sm">Jan 20, 2024 by Dilshad</span>
                  </div>
                  <div className="text-lg sm:text-xl font-bold mb-2 text-gray-800">How to choose perfect smartwatch</div>
                  <div className="text-gray-500 text-sm sm:text-base flex-1">
                    Minima facere deserunt vero illo beatae deleniti eius dolores consequuntur, eligendi corporis maiores molestiae laudantium. Porro?
                  </div>
                  <button className="mt-4 px-4 py-2 sm:px-5 sm:py-2 bg-red-500 text-white rounded-full font-semibold shadow hover:bg-red-600 text-sm sm:text-base">Read More</button>
                </div>
              </div>
              {/* Blog Card 2 */}
              <div className="bg-white rounded-3xl shadow-xl w-full sm:w-[480px] min-h-[320px] flex flex-col border border-gray-100 mx-auto">
                <img src={blog2} alt="Gadget" className="rounded-t-3xl w-full h-[160px] object-cover" />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-lg">S</span>
                    <span className="text-gray-400 text-sm">Jan 20, 2024 by Satya</span>
                  </div>
                  <div className="text-lg sm:text-xl font-bold mb-2 text-gray-800">How to choose perfect gadget</div>
                  <div className="text-gray-500 text-sm sm:text-base flex-1">
                    Minima facere deserunt vero illo beatae deleniti eius dolores consequuntur, eligendi corporis maiores molestiae laudantium. Porro?
                  </div>
                  <button className="mt-4 px-4 py-2 sm:px-5 sm:py-2 bg-blue-500 text-white rounded-full font-semibold shadow hover:bg-blue-600 text-sm sm:text-base">Read More</button>
                </div>
              </div>
              {/* Blog Card 3 */}
              <div className="bg-white rounded-3xl shadow-xl w-full sm:w-[480px] min-h-[320px] flex flex-col border border-gray-100 mx-auto">
                <img src={blog3} alt="VR Headset" className="rounded-t-3xl w-full h-[160px] object-cover" />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-green-400 to-lime-400 flex items-center justify-center text-white font-bold text-lg">S</span>
                    <span className="text-gray-400 text-sm">Jan 20, 2024 by Sabir</span>
                  </div>
                  <div className="text-lg sm:text-xl font-bold mb-2 text-gray-800">How to choose perfect VR headset</div>
                  <div className="text-gray-500 text-sm sm:text-base flex-1">
                    Minima facere deserunt vero illo beatae deleniti eius dolores consequuntur, eligendi corporis maiores molestiae laudantium. Porro?
                  </div>
                  <button className="mt-4 px-4 py-2 sm:px-5 sm:py-2 bg-green-500 text-white rounded-full font-semibold shadow hover:bg-green-600 text-sm sm:text-base">Read More</button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* --- Footer --- */}
        <footer className="w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16 px-8 md:px-16 lg:px-20 bg-gray-50 border-t">
          {/* Brand and description */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left lg:col-span-1">
            <div className="text-4xl font-bold text-[#F42B37] tracking-wider mb-4">ESHOP</div>
            <p className="text-gray-500 text-base mb-4">
              Quality products and amazing deals. Your one-stop shop for everything electronic.
            </p>
            <p className="text-gray-500 text-base mb-4 flex items-center gap-2">
              Made with <span className="text-red-500 text-xl">💖</span> by The Coding Journey
            </p>
          </div>
          {/* Important Links */}
          <div className='text-center md:text-left'>
            <div className="text-xl font-bold mb-4">Important Links</div>
            <ul className="space-y-2 text-gray-600 text-base">
              <li><a href="#home" className="hover:text-[#F42B37]">Home</a></li>
              <li><a href="#about" className="hover:text-[#F42B37]">About</a></li>
              <li><a href="#shop" className="hover:text-[#F42B37]">Shop</a></li>
              <li><a href="#blogs" className="hover:text-[#F42B37]">Blogs</a></li>
            </ul>
          </div>
          {/* Quick Links */}
          <div className='text-center md:text-left'>
            <div className="text-xl font-bold mb-4">Quick Links</div>
            <ul className="space-y-2 text-gray-600 text-base">
              <li><a href="#privacy" className="hover:text-[#F42B37]">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-[#F42B37]">Terms of Service</a></li>
              <li><a href="#faq" className="hover:text-[#F42B37]">FAQ</a></li>
              <li><a href="#support" className="hover:text-[#F42B37]">Support</a></li>
            </ul>
          </div>
          {/* Address and social */}
          <div className='text-center md:text-left'>
            <div className="text-xl font-bold mb-4">Contact Us</div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-gray-700 text-base mb-3">
              <Icons.Location />
              Noida, Uttar Pradesh
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-gray-700 text-base mb-4">
              <Icons.Phone />
              +91 12345 67890
            </div>
            <div className="flex gap-4 mt-4 justify-center md:justify-start">
              <a href="#instagram" className="text-gray-600 hover:text-black"><Icons.Instagram /></a>
              <a href="#facebook" className="text-gray-600 hover:text-black"><Icons.Facebook /></a>
              <a href="#linkedin" className="text-gray-600 hover:text-black"><Icons.LinkedIn /></a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
