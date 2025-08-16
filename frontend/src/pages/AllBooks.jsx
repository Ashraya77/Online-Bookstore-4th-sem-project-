import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function AllBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("http://localhost:1000/api/v1/get-all-books")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setBooks(data);
        } else if (Array.isArray(data.books)) {
          setBooks(data.books);
        } else if (Array.isArray(data.data)) {
          setBooks(data.data);
        } else {
          setBooks([]);
          console.warn("Unexpected data structure:", data);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);


  
  const toggleFavorite = (book) => {
    setFavorites((prev) => {
      if (prev.find((b) => b._id === book._id)) {
        return prev.filter((b) => b._id !== book._id);
      } else {
        return [...prev, book];
      }
    });
  };

  const addToCart = async(book) => {
    const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: book._id, //
  };
  
    const response = await axios.put(
      "http://localhost:1000/api/v1/add-to-cart",
      {}, 
      { headers }
    );
    setCart((prev) => {
      if (prev.find((b) => b._id === book._id)) {
        return prev; 
      } else {
        return [...prev, book];
      }
    });
  };

  if (loading)
    return <p className="mt-10 text-lg text-center">Loading books...</p>;
  if (error)
    return <p className="mt-10 text-center text-red-600">Error: {error}</p>;

  return (
    <div className="container px-24 mx-auto mt-12">
      <h1 className="mb-10 text-5xl font-extrabold text-center text-gray-900 dark:text-black">
        All Books Available
      </h1>

      {books.length === 0 ? (
        <p className="text-center text-gray-600">No books found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book) => {
            const isFavorite = favorites.some((b) => b._id === book._id);
            const isInCart = cart.some((b) => b._id === book._id);
            return (
              <div
                key={book._id || book.title}
                className="relative overflow-hidden transition-transform bg-white border border-gray-200 rounded-lg shadow-lg hover:scale-105 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
              >
                {/* Favorite icon top-right */}
                <button
                  onClick={() => toggleFavorite(book)}
                  aria-label={
                    isFavorite ? "Remove from favorites" : "Add to favorites"
                  }
                  className={`absolute top-3 right-3 z-10 rounded-full p-2 transition-colors duration-300 ${
                    isFavorite
                      ? "bg-red-600 text-white hover:bg-red-700"
                      : "bg-white text-gray-400 hover:bg-gray-100 hover:text-red-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                  }`}
                >
                  {isFavorite ? "❤️" : "🤍"}
                </button>

                <Link to={`/view-books-details/${book._id}`} className="block">
                  {book.url && (
                    <img
                      src={book.url}
                      alt={book.title}
                      className="object-cover object-top w-full transition-transform duration-300 h-96"
                    />
                  )}
                  <div className="p-3">
                    <h2 className="mb-1 text-lg font-semibold text-gray-900 dark:text-white line-clamp-1">
                      {book.title}
                    </h2>
                    <p className="mb-0.5 text-xs text-gray-600 dark:text-gray-300 truncate">
                      By {book.author}
                    </p>
                    <p className="mb-1 text-sm font-bold text-gray-900 dark:text-white">
                      Rs {book.price}
                    </p>
                    <p className="mb-3 text-xs italic text-gray-500 truncate dark:text-gray-400">
                      Genre: {book.category}
                    </p>
                  </div>
                </Link>

                <div className="px-3 pb-3">
                  <button
                    onClick={() => addToCart(book)}
                    disabled={isInCart}
                    className={`w-full rounded-md border py-1.5 text-sm font-semibold text-center transition ${
                      isInCart
                        ? "cursor-not-allowed border-green-600 bg-green-200 text-green-800"
                        : "border-green-600 bg-green-600 text-white hover:bg-green-700"
                    }`}
                    aria-label={isInCart ? "Already in cart" : "Add to cart"}
                  >
                    {isInCart ? "✔ In Cart" : "🛒 Add to Cart"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AllBooks;
