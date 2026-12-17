import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

const articles = [
  {
    title: "Faith Changes",
    category: "",
    image: process.env.PUBLIC_URL + "/assets/Faith Changes.jpg",
    url: "/blog/faith-changes",
  },
  {
    title: "What is the Cost of Education for a Samburu Girl?",
    category: "",
    image: process.env.PUBLIC_URL + "/assets/samburu.jpg",
    url: "/blog/what-is-the-cost-of-education-for-a-samburu-girl",
  },
  {
    title: "I’m There – The Story Behind the Song",
    category: "",
    image: process.env.PUBLIC_URL + "/assets/There.jpg",
    url: "/blog/im-there-the-story-behind-the-song",
  },
  {
    title: "Firsts (A 2024 Recap)",
    category: "",
    image: process.env.PUBLIC_URL + "/assets/firsts.jpg",
    url: "/blog/firsts-a-2024-recap",
  },
  {
    title: "Who Decides What Gets Funded in Africa?",
    category: "",
    image: process.env.PUBLIC_URL + "/assets/terra.jpeg",
    url: "/blog/who-decides-what-gets-funded-in-africa",
  },
  {
    title: "To Those Who Pray For Us",
    category: "",
    image: process.env.PUBLIC_URL + "/assets/Prayed.jpeg",
    url: "/blog/to-those-who-pray-for-us",
  },
  {
    title: "Julie, Julia and Me",
    category: "",
    image: process.env.PUBLIC_URL + "/assets/julie-and-julia.jpg",
    url: "/blog/julie-julia-and-me",
  },
  
  {
    title: "What Does Feeling Alive Mean?",
    category: "",
    image: process.env.PUBLIC_URL + "/assets/Alive.jpeg",
    url: "/blog/what-does-feeling-alive-mean",
  },
  {
    title: "God Knows What He Is Doing Like Mad",
    category: "",
    image: process.env.PUBLIC_URL + "/assets/GodKnows.jpg",
    url: "/blog/God-knows-what-He-is-doing-like-mad",
  },
];

const Musings = () => {
  return (
    <div className="musings">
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
            This is a curation of blogs on random stuff I think about, some deeply, some not as much
          </p>
        </section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
          {articles.map((article, index) => (
            <div
              key={index}
              className="border rounded-lg overflow-hidden shadow-lg"
            >
              <Link to={article.url}>
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
              </Link>
              <div className="p-4 bg-[#f6f4ef]">
                <h3 className="font-bold text-lg">{article.title}</h3>
                {article.category && (
                  <p className="text-sm text-gray-600">{article.category}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Musings;
