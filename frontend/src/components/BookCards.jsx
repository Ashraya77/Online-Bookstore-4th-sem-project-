import React from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function BookCards({ data, favourite }) {
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: data._id,
  };

  const handleRemoveBook = async () => {
    try {
      const response = await axios.put(
        "http://localhost:1000/api/v1/remove-book-from-favourite",
        { },  
        { headers }
      );
      console.log(response.data.message);
    } catch (error) {
      console.error("Error removing book:", error);
    }
  };

  return (
    <div className="flex flex-col p-4 rounded bg-stone-200">
      <Link to={`/view-books-details/${data._id}`}>
        <div className="">
          <div className="flex items-center justify-center rounded bg-zinc-900">
            <img src={data.url} alt={data.title} className="object-cover w-full h-64 rounded" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-zinc-900">{data.title}</h2>
          <p className="mt-2 font-semibold text-zinc-900">by {data.author}</p>
          <p className="mt-2 font-semibold text-zinc-900">Rs. {data.price}</p>
        </div>
      </Link>
      {favourite && (
        <button
          className="px-4 py-2 mt-4 text-black bg-yellow-400 rounded cursor-pointer hover:bg-yellow-300"
          onClick={handleRemoveBook}
        >
          Remove from favourite
        </button>
      )}
    </div>
  );
}

export default BookCards;
