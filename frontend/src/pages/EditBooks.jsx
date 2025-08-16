import { Button, Label, TextInput, Textarea } from "flowbite-react";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditBooks() {
  const navigate = useNavigate();
  const { id } = useParams();

  const bookCategories = [
    "Fiction",
    "Non-Fiction",
    "Mystery",
    "Programming",
    "Sci-fi",
    "Fantasy",
    "History",
    "Horror",
    "Self-help",
  ];

  const [book, setBook] = useState(null);
  const [selectedBookCategory, setSelectedBookCategory] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await fetch(`http://localhost:1000/api/v1/get-book-by-id/${id}`);
        const data = await res.json();
        if (data.status === "success") {
          setBook(data.data);
          setSelectedBookCategory(data.data.category);
        } else {
          alert("Book not found");
          navigate("/admin/dashboard/manage");
        }
      } catch (err) {
        console.error("Failed to fetch book:", err);
        alert("Failed to fetch book data");
        navigate("/admin/dashboard/manage");
      }
    };

    fetchBook();
  }, [id, navigate]);

  const handleChangeSelectedValue = (event) => {
    setSelectedBookCategory(event.target.value);
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    const form = event.target;

    const updatedBook = {
      url: form.imageURL.value,
      title: form.bookTitle.value,
      author: form.authorName.value,
      price: "0", // Add a price field if you want
      desc: form.bookDescription.value,
      category: selectedBookCategory,
    };

      const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:1000/api/v1/update-book", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          bookid: id,
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(updatedBook),
      });
      const data = await res.json();

      if (res.ok) {
        alert("Book updated successfully!");
  navigate("/profile/manage-book"); // changed path here
      } else {
        alert(data.message || "Failed to update book.");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Failed to update book.");
    }
  };

  if (!book) return <p className="p-4">Loading book data...</p>;

  return (
    <div className="px-4 my-12">
      <h2 className="mb-8 text-3xl font-bold">Update the Book</h2>

      <form onSubmit={handleUpdate} className="flex lg:w-[1180px] flex-col flex-wrap">
        {/* First Row */}
        <div className="flex gap-8">
          <div className="lg:w-1/2">
            <Label htmlFor="bookTitle" value="Book Title" />
            <TextInput
              id="bookTitle"
              name="bookTitle"
              type="text"
              defaultValue={book.title}
              required
            />
          </div>

          <div className="lg:w-1/2">
            <Label htmlFor="authorName" value="Author Name" />
            <TextInput
              id="authorName"
              name="authorName"
              type="text"
              defaultValue={book.author}
              required
            />
          </div>
        </div>

        <br />

        {/* Second Row */}
        <div className="flex gap-8">
          <div className="lg:w-1/2">
            <Label htmlFor="imageURL" value="Book Image URL" />
            <TextInput
              id="imageURL"
              name="imageURL"
              type="text"
              defaultValue={book.url}
              required
            />
          </div>

          <div className="lg:w-1/2">
            <Label htmlFor="categoryName" value="Book Category" />
            <select
              name="categoryName"
              id="categoryName"
              className="w-full p-2 border border-gray-300 rounded"
              value={selectedBookCategory}
              onChange={handleChangeSelectedValue}
              required
            >
              {bookCategories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <br />

        {/* Book Description */}
        <div>
          <Label htmlFor="bookDescription" value="Book Description" />
          <Textarea
            id="bookDescription"
            name="bookDescription"
            placeholder="Write your Book Description"
            defaultValue={book.desc}
            required
            rows={7}
          />
        </div>

        <br />

        <Button type="submit" className="mt-5">
          Update Book
        </Button>
      </form>
    </div>
  );
}

export default EditBooks;
