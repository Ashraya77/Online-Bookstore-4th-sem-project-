import React, { useState, useEffect } from "react";
import axios from "axios";
import BookCards from "./BookCards";

function Favorite() {
  const [favouriteBooks, setFavouriteBooks] = useState([]);
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchFavouriteBooks = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-favourite-book",
          { headers }
        );
        setFavouriteBooks(response.data.data);
      } catch (error) {
        console.error("Error fetching favourite books:", error);
      }
    };

    fetchFavouriteBooks();
  }, []);

  return (
    <div className="min-h-screen px-6 py-8 bg-gradient-to-br from-teal-50 to-purple-100">
      {favouriteBooks.length === 0 ? (
        <div className="flex items-center justify-center h-[50vh] text-4xl font-semibold text-purple-700">
          No Favourite Books
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {favouriteBooks.map((book, i) => (
            <BookCards key={i} data={book} favourite={true} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorite;
