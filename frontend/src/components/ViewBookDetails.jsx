import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaEdit, FaHeart, FaShoppingCart } from 'react-icons/fa';
import { MdOutlineDelete } from 'react-icons/md';
import { useSelector } from 'react-redux';

function ViewBookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get(`http://localhost:1000/api/v1/get-book-by-id/${id}`);
        setData(response.data.data);
      } catch (error) {
        console.error("Failed to fetch book details:", error);
      }
    };
    fetch();
  }, [id]);

  if (!data) return <div className="p-4 text-center">Loading...</div>;

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: id,
  };

  const handleFavourite = async () => {
    const response = await axios.put("http://localhost:1000/api/v1/add-book-to-favourite", {}, { headers });
    setMessage(response.data.message);
    setTimeout(() => setMessage(""), 2000);
  };

  const handleCart = async () => {
    const response = await axios.put("http://localhost:1000/api/v1/add-to-cart", {}, { headers });
    setMessage(response.data.message);
    setTimeout(() => setMessage(""), 2000);
  };

  const handleDelete = async () => {
    const response = await axios.delete("http://localhost:1000/api/v1/delete-book", { headers });
    alert(response.data.message);
    navigate("/all-books");
  };

  const handleUpdate = () => {
  navigate(`/profile/edit-book/${id}`);
};


  return (
    <div className="flex flex-col items-center min-h-screen px-4 py-6 bg-teal-100">
      {message && (
        <div className="px-4 py-2 mb-4 text-white bg-green-600 rounded shadow">
          {message}
        </div>
      )}

      <div className="flex flex-col w-full max-w-4xl gap-6 p-4 bg-white rounded-lg shadow-md md:flex-row">
        <div className="flex-shrink-0">
          <img src={data.url} alt={data.title} className="object-cover rounded-md shadow w-60 h-80" />
        </div>

        <div className="flex flex-col justify-between flex-grow">
          <div>
            <h1 className="mb-2 text-2xl font-bold">{data.title}</h1>
            <p className="mb-1 text-lg">Author: <span className="font-medium">{data.author}</span></p>
            <p className="mb-2 text-gray-700">{data.desc}</p>
            <p className="mb-1 italic">Category: {data.category}</p>
            <p className="text-lg font-semibold">Price: Rs. {data.price}</p>
          </div>

          <div className="flex gap-4 mt-4">
            {isLoggedIn && role === "user" && (
              <>
                <button
                  onClick={handleFavourite}
                  className="flex items-center gap-2 px-4 py-2 text-red-600 transition duration-200 bg-red-100 rounded hover:bg-red-500 hover:text-white"
                >
                  <FaHeart /> Favourite
                </button>
                <button
                  onClick={handleCart}
                  className="flex items-center gap-2 px-4 py-2 text-blue-600 transition duration-200 bg-blue-100 rounded hover:bg-blue-500 hover:text-white"
                >
                  <FaShoppingCart /> Add to Cart
                </button>
              </>
            )}

            {isLoggedIn && role === "admin" && (
              <>
                <button
                onClick={handleUpdate}
                  className="flex items-center gap-2 px-4 py-2 text-yellow-700 transition duration-200 bg-yellow-100 rounded hover:bg-yellow-400 hover:text-white"
                >
                  <FaEdit /> Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="flex items-center gap-2 px-4 py-2 text-red-600 transition duration-200 bg-red-100 rounded hover:bg-red-500 hover:text-white"
                >
                  <MdOutlineDelete /> Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewBookDetails;
