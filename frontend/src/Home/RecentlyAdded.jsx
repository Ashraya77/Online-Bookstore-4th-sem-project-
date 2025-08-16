import React, { useEffect, useState } from "react";
import axios from "axios";
import BookCards from "../components/BookCards";
import { Link } from "react-router-dom";

function RecentlyAdded() {
  const [Data, setData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get("http://localhost:1000/api/v1/get-recent-books");
      setData(response.data.data);
    };
    fetch();        
  }, []);

  return (
    <div className="px-24 mt-8">
      <h4 className="mb-6 text-3xl text-black">Recently Added Books</h4>
      <div className="grid grid-cols-4 gap-4">
        {Data.length > 0 ? (
          Data.map((book) => (
            <BookCards key={book.id} data={book} favourite={false} />
          ))
        ) : (
          <p>No recently added books found.</p>
        )}
      </div>
    </div>
  );
}

export default RecentlyAdded;
  