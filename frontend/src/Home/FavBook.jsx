import React, { useEffect, useState } from 'react'
import FavBookImg from '../assets/favoritebook.jpg'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
function FavBook() {
  const navigate = useNavigate();
    const [userCount, setUserCount] = useState(0);
    const [bookCount, setBookCount] = useState(0);


useEffect(() => {
  const fetchCounts = async () => {
    try {
      const userRes = await axios.get("http://localhost:1000/api/v1/count-users");
      const bookRes = await axios.get("http://localhost:1000/api/v1/count-books");

      setUserCount(userRes.data.totalUsers);
      setBookCount(bookRes.data.totalBooks);
    } catch (error) {
      console.error("Failed to fetch counts", error);
    }
  };

  fetchCounts();
}, []);
    
  const handleNavigate = () => {
    navigate('/all-books');
  };

  return (
    <div className='flex flex-col items-center justify-between gap-12 px-4 my-20 lg:px-24 md:flex-row'>
      <div className='md:w-1/2'>
        <img src={FavBookImg} alt="" className='rounded md:w-10/12' />
      </div>

      <div className='space-y-6 md:w-1/2'>
        <h2 className='my-5 text-5xl font-bold leading-snug md:w-3/4'>
          Find Your Favorite <span className='text-blue-700'> Books Here</span>
        </h2>
        <p className='mb-10 text-lg md:w-5/6'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius, explicabo. Totam quas consequatur non animi enim natus laborum illum, laboriosam eum? Necessitatibus velit rerum quis atque quaerat corrupti blanditiis modi qui quae nesciunt, numquam nostrum debitis sed, temporibus vero! Cupiditate?
        </p>

        {/* Stats Section */}
        <div className='flex flex-col justify-between gap-6 sm:flex-row md:w-3/4 my-14'>
          <div>
            <h3 className='text-3xl font-bold'>{bookCount}+</h3>
            <p className='text-base'>Book Listing</p>
          </div>
          <div>
            <h3 className='text-3xl font-bold'>{userCount}+</h3>
            <p className='text-base'>Register Users</p>
          </div>
        </div>

        <button 
          onClick={handleNavigate} 
          className='block px-5 py-2 mt-8 font-semibold text-white transition-all duration-300 bg-blue-700 rounded hover:bg-black'>
          Explore More
        </button>
      </div>
    </div>
  )
}

export default FavBook
