import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import favoritebook from '../assets/favoritebook.jpg';

export default function UserOrderHistory() {
  const [OrderHistory, setOrderHistory] = useState([]);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get("http://localhost:1000/api/v1/get-order-history", { headers });
        setOrderHistory(response.data.data);
      } catch (error) {
        console.error("Error fetching order history:", error);
      }
    };
    fetch();
  }, []);

  return (
    <div className="min-h-screen px-4 py-10 bg-gray-100">
      {OrderHistory.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="mb-6 text-4xl font-bold text-gray-600">No Order History</h1>
          <img src={favoritebook} alt="No orders" className="h-[25vh] mb-6 rounded-lg shadow-md" />
          <Link to="/" className="px-5 py-2 text-white transition bg-blue-600 rounded hover:bg-blue-700">
            Shop Books
          </Link>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto">
          <h1 className="mb-6 text-3xl font-bold text-blue-600">Your Order History</h1>

          <div className="grid grid-cols-6 gap-4 px-4 py-3 font-semibold text-white bg-gray-800 rounded-t-lg">
            <div className="text-center">#</div>
            <div className="col-span-2">Book</div>
            <div>Author</div>
            <div>Price</div>
            <div>Status</div>
          </div>

          <div className="bg-white divide-y divide-gray-300 rounded-b-lg shadow">
            {OrderHistory.map((item, i) => (
              <div
                key={item._id}
                className="grid grid-cols-6 gap-4 px-4 py-4 text-gray-800 transition hover:bg-gray-50"
              >
                <div className="font-medium text-center">{i + 1}</div>
                <div className="col-span-2">
                  <Link
                    to={`/view-book-details/${item.book._id}`}
                    className="text-blue-600 hover:underline"
                  >
                    {item.book.title}
                  </Link>
                </div>
                <div>{item.book.author}</div>
                <div>Rs. {item.book.price}</div>
                <div>
                  {item.status === "Order placed" ? (
                    <span className="px-2 py-1 text-sm font-medium text-yellow-600 bg-yellow-100 rounded">
                      {item.status}
                    </span>
                  ) : item.status === "Canceled" ? (
                    <span className="px-2 py-1 text-sm font-medium text-red-600 bg-red-100 rounded">
                      {item.status}
                    </span>
                  ) : (
                    <span className="px-2 py-1 text-sm font-medium text-green-600 bg-green-100 rounded">
                      {item.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
