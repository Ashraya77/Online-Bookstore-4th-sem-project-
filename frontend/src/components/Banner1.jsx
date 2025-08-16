import React from 'react';
import BannerCard from '../Home/BannerCard';
import { Link } from 'react-router-dom';
function Banner1() {
  return (
    <div className="flex items-center px-4 bg-stone-100 lg:px-24">
      <div className="flex flex-col items-center justify-between w-full gap-12 py-24 md:flex-row">
        {/* Left Side */}
        <div className="h-full space-y-8 md:w-1/2">
          <h2 className="text-4xl font-bold leading-snug sm:text-5xl text-zinc-800">
            Buy and Sell Your Books <br />
            <span className="text-teal-800">for the Best Prices</span>
          </h2>
          <p className="md:w-4/5 text-zinc-600">
            Discover a better way to trade your books. Whether you’re clearing out your shelf or looking for the next read, we make it easy and affordable.
          </p>

          {/* Search bar */}
          <div>
           <Link to="/all-books"   >
            <button className="px-6 py-2 font-semibold text-white transition bg-teal-800 cursor-pointer hover:bg-black rounded-xl">
              Explore more Books
            </button> 
           </Link>
           
          </div>
        </div>

        {/* Right Side - Banner Card */}
        <div>
          <BannerCard />
        </div>
      </div>
    </div>
  );
}

export default Banner1;
