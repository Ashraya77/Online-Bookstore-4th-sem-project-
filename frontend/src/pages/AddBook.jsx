import { Button, Label, TextInput, Textarea } from "flowbite-react";
import React, { useState } from "react";

const AddBook = () => {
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

  const [selectedBookCategory, setSelectedBookCategory] = useState(bookCategories[0]);

  const handleChangeSelectedValue = (event) => {
    setSelectedBookCategory(event.target.value);
  };

 
  const handleBookSubmit = (event) => {
    event.preventDefault();

    const form = event.target;

    const title = form.title.value;
    const author = form.author.value;
    const url = form.url.value;
    const category = form.category.value;
    const desc = form.desc.value;
    const price = form.price.value;
    
    const bookObj = {
      title,
      author,
      url,
      category,
      price,
      desc,
    };

    console.log(bookObj);

      //send data to db

      fetch("http://localhost:1000/api/v1/add-book", {
        method: "POST",
         headers: {
    "Content-Type": "application/json",
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  },
        body: JSON.stringify(bookObj),
      }).then(res=>res.json().then(data => {
        alert("Book uploaded Successfully");
      }))
    
      form.reset();

  };

  return (
    <div className="px-4 my-12">
      <h2 className="mb-8 text-3xl font-bold">Upload A Book</h2>

      <form
        onSubmit={handleBookSubmit}
        className="flex lg:w-[1180px] flex-col flex-wrap"
      >
        {/* First Row */}
        <div className="flex gap-8">
          <div className="lg:w-1/2">
            <div className="block mb-2">
              <Label htmlFor="title" value="Book Title" />
            </div>
            <TextInput
              id="title"
              name="title"
              type="text"
              placeholder="Book name"
              required
            />
          </div>

          {/* Author Name */}
          <div className="lg:w-1/2">
            <div className="block mb-2">
              <Label htmlFor="author" value="author" />
            </div>
            <TextInput
              id="author"
              name="author"
              type="text"
              placeholder="Author name"
              required
            />
          </div>
        </div>

        <br />

        {/* Second Row */}
        <div className="flex gap-8">
          <div className="lg:w-1/2">
            <div className="block mb-2">
              <Label htmlFor="url" value="Book Image URL" />
            </div>
            <TextInput
              id="url"
              name="url"
              type="text"
              placeholder="Book image URL"
              required
            />
          </div>

          {/* Category */}
          <div className="lg:w-1/2">
            <div className="block mb-2">
              <Label htmlFor="categoryName" value="Book Category" />
            </div>

            <select
              name="category"
              id="category"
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
          <div className="block mb-2">
            <Label htmlFor="desc" value="Book Description" />
          </div>
          <Textarea
            id="desc"
            name="desc"
            placeholder="Write your Book Description"
            required
            rows={7}
          />
        </div>

        <br />

        {/* Book Price */}
        <div>
          <div className="block mb-2">
            <Label htmlFor="price" value="Book PDF URL" />
          </div>
          <TextInput
            id="price"
            name="price"
            type="text"
            placeholder="Book Price"
            required
          />
        </div>

        <Button type="submit" className="mt-5">
          Add Book
        </Button>
      </form>
    </div>
  );
};

export default AddBook;