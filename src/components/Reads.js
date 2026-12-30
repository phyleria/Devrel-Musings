import React from "react";
import { Link } from "react-router-dom";
import "../App.css";
import pages from "../pages.json";

const books = [
  {
    title: "Homegoing",
    author: "Yaa Gyasi",
    rating: 4,
    url: "/reads/homegoing",
  },
  {
    title: "Things Fall Apart",
    author: "Chinua Achebe",
    rating: 3,
    url: "/reads/things-fall-apart",
  },

   {
    title: "Every Day is for the Thief",
    author: "Teju Cole",
    rating: 4,
    url: "/reads/every-day-is-for-the-thief",
  },
  {
    title: "Frontier Madness",
    author: "PK Ngunyi",
    rating: 5,
    url: "/reads/frontier-madness",
  },
  {
    title: "The Girl with the Louding Voice",
    author: "Abi Daré",
    rating: 3,
    url: "/reads/the-girl-with-the-louding-voice",
  },
  {
    title: "Maame",
    author: "Jessica George",
    rating: 5,
    url: "/reads/maame",
  },
];

function Rating({ value }) {
  return (
    <div className="flex gap-1 mt-2 text-[var(--rust)]" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(point => (
        <svg key={point} width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"
          fill={point <= value ? "currentColor" : "none"}
          stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M12 2 15 8.5 22 9.5 17 14.5 18.2 21.5 12 18 5.8 21.5 7 14.5 2 9.5 9 8.5Z" />
        </svg>
      ))}
    </div>
  );
}

const Reads = () => {
  return (
    <div className="reads">
      <div className="max-w-5xl mx-auto p-5 bg-[#f6f4ef] mt-5 mb-20 rounded-lg shadow-lg">
        <header className="flex flex-wrap justify-between items-center mb-10 p-5">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-10 w-full md:w-auto">
            <a href="/" className="text-2xl font-bold mr-0 md:mr-20">
              Me
            </a>
            <nav>
              <ul className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-14 text-lg w-full md:w-auto md:ml-10">
                <li>
                  <a href="/fintech" className="hover:text-gray-600">
                    Moving Thoughts on Fintech
                  </a>
                </li>
                <li>
                  <a href="/musings" className="hover:text-gray-600">
                    Musings
                  </a>
                </li>
               
                <li>
                  <a href="/music" className="hover:text-gray-600">
                    Music
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <a href="/reads">
            <button className="mt-4 md:mt-0 px-4 py-2 border border-black hover:bg-gray-100 rounded-full">
              See my reads
            </button>
          </a>
        </header>

        <section className="p-6 rounded-lg shadow-md mb-10">
          <p className="text-lg mt-4 text-gray-600">
            Books I've read and what I thought about them.
          </p>
        </section>

        <div className="grid grid-cols-1 divide-y divide-[var(--line)] sm:mx-6">
          {books.map((book) => (
            <Link
              key={book.url}
              to={book.url}
              className="flex items-center gap-4 sm:gap-7 py-5 first:pt-0"
            >
              <img
                src={process.env.PUBLIC_URL + pages[book.url].image}
                alt=""
                className="block w-20 sm:w-24 h-auto shrink-0 drop-shadow-sm"
              />
              <div className="min-w-0">
                <h3 className="font-bold text-[15px] sm:text-lg leading-tight mb-1">{book.title}</h3>
                <p className="text-sm text-gray-500">{book.author}</p>
                <Rating value={book.rating} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reads;
