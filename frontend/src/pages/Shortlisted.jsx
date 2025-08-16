import React from "react";

function Shortlisted() {
 const books = [
  {
    id: 1,
    bookTitle: "Echoes of Tomorrow",
    desc: "A thrilling sci-fi adventure exploring time travel and its consequences in a rapidly changing world.",
    genre: "Science Fiction",
    releaseYear: 2025,
  },
  {
    id: 2,
    bookTitle: "The Last Horizon",
    desc: "An epic fantasy saga about a hero's quest to restore balance to a world torn apart by war.",
    genre: "Fantasy",
    releaseYear: 2025,
  },
  {
    id: 3,
    bookTitle: "Silent Waves",
    desc: "A suspenseful psychological thriller centered around a mysterious disappearance in a coastal town.",
    genre: "Thriller",
    releaseYear: 2025,
  },
  {
    id: 4,
    bookTitle: "Fragments of Light",
    desc: "A poignant coming-of-age story about finding hope in the darkest times.",
    genre: "Drama",
    releaseYear: 2025,
  },
  {
    id: 5,
    bookTitle: "Neon Skies",
    desc: "A cyberpunk novel depicting life in a neon-lit metropolis filled with secrets and rebellion.",
    genre: "Cyberpunk",
    releaseYear: 2025,
  },
 
];


  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="p-8 mx-auto bg-white rounded-lg shadow-sm max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-800">
          2025 National Book Awards Shortlist
        </h1>

        <section className="space-y-4">
          {books.map((book) => (
            <div
              key={book.id}
              className={"border-l-4  bg-white rounded-lg shadow-md p-5"}
            >
              <h2 className="text-xl font-semibold text-gray-800">
                {book.bookTitle}
              </h2>
              <p className="mt-2 text-gray-600">{book.desc}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Shortlisted;
