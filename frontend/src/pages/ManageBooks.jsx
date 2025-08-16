import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow
} from "flowbite-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ManageBooks() {
  const [allBooks, setAllBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:1000/api/v1/get-all-books")
      .then((res) => res.json())
      .then((data) => setAllBooks(data.data));
  }, []);

  // delete a book
  const handleDelete = (id) => {
    fetch(`http://localhost:1000/api/v1/delete-book/${id}`, {
      method: "DELETE"
    })
      .then((res) => res.json())
      .then((data) => {
        alert("Book deleted successfully");
        setAllBooks((prev) => prev.filter((book) => book._id !== id));
      });
  };

  return (
    <div className="min-h-screen px-4 my-12 bg-gray-100">
      <h2 className="mb-8 text-3xl font-bold text-blue-800">Manage Books</h2>

      {/* table */}
      <div className="overflow-x-auto rounded-lg shadow-md">
        <Table className="min-w-full text-sm text-left text-gray-700 bg-white">
          <TableHead className="bg-blue-100">
            <TableRow>
              <TableHeadCell className="text-white">No</TableHeadCell>
              <TableHeadCell className="text-white">Book Name</TableHeadCell>
              <TableHeadCell className="text-white">Author Name</TableHeadCell>
              <TableHeadCell className="text-white">Category</TableHeadCell>
              <TableHeadCell className="text-white ">Edit / Manage</TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {allBooks.map((book, index) => (
              <TableRow
                className="transition-all duration-200 bg-white hover:bg-blue-50"
                key={book._id}
              >
                <TableCell className="font-medium text-gray-900">
                  {index + 1}
                </TableCell>
                <TableCell className="text-black">{book.title}</TableCell>
                <TableCell className="text-black">{book.author}</TableCell>
                <TableCell className="text-black">{book.category}</TableCell>
                <TableCell className="space-x-4">
                  <Link
                    to={`/profile/edit-book/${book._id}`}
                    className="px-3 py-1 font-medium text-white transition bg-blue-500 rounded hover:bg-blue-700"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="px-3 py-1 font-medium text-white transition bg-red-500 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default ManageBooks;
