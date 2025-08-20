import React, { useState, useEffect } from "react";

// Simple SVG Icons (no external dependencies)
const BookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z" />
  </svg>
);

const StarIcon = ({ filled = false }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
  >
    <polygon
      points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const CartIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <circle cx="9" cy="21" r="1" strokeWidth="2" />
    <circle cx="20" cy="21" r="1" strokeWidth="2" />
    <path
      d="m1 1 4 4 0 0.05L8.07 15.4c.13.65.66 1.1 1.33 1.1h9.6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.5 6h7l-1.8 8.1c-.13.65-.66 1.1-1.33 1.1H8.07"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const HeartIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      strokeWidth="2"
    />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path
      d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
      strokeWidth="2"
    />
    <polyline points="15,3 21,3 21,9" strokeWidth="2" />
    <line x1="10" y1="14" x2="21" y2="3" strokeWidth="2" />
  </svg>
);

// TextYellow Component (matching your import)
const TextYellow = ({ text }) => (
  <span className="text-yellow-500 font-bold">{text}</span>
);

// BookCard Component (matching your import structure)
const BookCard = ({
  name,
  author,
  category,
  img,
  price,
  rating,
  description,
  id,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleReadClick = () => {
    setShowModal(true);
  };

  const ReadModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
        <button
          onClick={() => setShowModal(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold"
        >
          ×
        </button>
        <div className="text-center">
          <div className="text-blue-500 mb-4 flex justify-center">
            <BookIcon />
          </div>
          <h3 className="text-xl font-bold mb-2">{name}</h3>
          <p className="text-gray-600 mb-4">by {author}</p>
          <p className="text-gray-700 mb-6">{description}</p>
          <div className="space-y-3">
            <button className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
              <BookIcon />
              Start Reading Online
            </button>
            <button className="w-full bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
              <ExternalLinkIcon />
              Download PDF
            </button>
            <button
              onClick={() => setShowModal(false)}
              className="w-full bg-yellow-500 text-black py-3 px-4 rounded-lg hover:bg-yellow-600 transition-colors font-bold"
            >
              Happy Reading! 📚
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div
        className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl mb-8 border border-gray-100"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Section */}
        <div className="relative overflow-hidden h-64">
          <img
            src={img}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300"
            style={{ transform: isHovered ? "scale(1.1)" : "scale(1)" }}
          />
          <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded-full text-xs font-semibold">
            {category}
          </div>
          <div className="absolute top-3 left-3 bg-yellow-500 text-black px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <StarIcon filled={true} />
            {rating}
          </div>
          {isHovered && (
            <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
              <button
                onClick={handleReadClick}
                className="bg-white text-black px-4 py-2 rounded-lg font-bold transform scale-110 transition-all duration-300"
              >
                Quick Read
              </button>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-6">
          <h3 className="font-bold text-lg text-gray-800 mb-2">{name}</h3>
          <p className="text-gray-600 mb-3 font-medium">by {author}</p>
          <p className="text-gray-500 text-sm mb-4 line-clamp-3">
            {description}
          </p>

          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-bold text-green-600">{price}</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={
                    i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
                  }
                >
                  <StarIcon filled={i < Math.floor(rating)} />
                </div>
              ))}
              <span className="text-sm text-gray-500 ml-1">({rating})</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleReadClick}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105"
            >
              <BookIcon />
              Read
            </button>
            <button className="bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105">
              <CartIcon />
              Buy
            </button>
            <button className="bg-gradient-to-r from-red-500 to-red-600 text-white py-2 px-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105">
              <HeartIcon />
            </button>
          </div>
        </div>
      </div>

      {showModal && <ReadModal />}
    </>
  );
};

// Your exact BookList component structure
export default function BookList() {
  const [bookList, setBookList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookList = async () => {
      try {
        setLoading(true);
        // Simulating your API call - replace with your actual API
        // const response = await axios.get("http://localhost:8001/book/");

        // Sample data with 20 professional books
        const sampleBooks = [
          {
            id: 1,
            name: "The Midnight Library",
            author: "Matt Haig",
            category: "Fiction",
            img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop",
            price: "$14.99",
            rating: 4.8,
            description:
              "A novel about life, hope and the power of choice between infinite possibilities.",
          },
          {
            id: 2,
            name: "Atomic Habits",
            author: "James Clear",
            category: "Self-Help",
            img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
            price: "$16.99",
            rating: 4.9,
            description:
              "An easy & proven way to build good habits & break bad ones.",
          },
          {
            id: 3,
            name: "The Seven Husbands of Evelyn Hugo",
            author: "Taylor Jenkins Reid",
            category: "Romance",
            img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop",
            price: "$13.99",
            rating: 4.7,
            description:
              "A captivating novel about Hollywood's golden age and hidden secrets.",
          },
          {
            id: 4,
            name: "Educated",
            author: "Tara Westover",
            category: "Biography",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
            price: "$15.99",
            rating: 4.6,
            description:
              "A powerful memoir about education, identity, and family transformation.",
          },
          {
            id: 5,
            name: "The Silent Patient",
            author: "Alex Michaelides",
            category: "Thriller",
            img: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=300&h=400&fit=crop",
            price: "$12.99",
            rating: 4.5,
            description:
              "A psychological thriller about a woman's refusal to speak and dark secrets.",
          },
          {
            id: 6,
            name: "Sapiens",
            author: "Yuval Noah Harari",
            category: "History",
            img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300&h=400&fit=crop",
            price: "$17.99",
            rating: 4.8,
            description:
              "A brief history of humankind and our species' remarkable evolution.",
          },
          {
            id: 7,
            name: "The Alchemist",
            author: "Paulo Coelho",
            category: "Philosophy",
            img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
            price: "$11.99",
            rating: 4.4,
            description:
              "A mystical story about following your dreams and finding your destiny.",
          },
          {
            id: 8,
            name: "Becoming",
            author: "Michelle Obama",
            category: "Biography",
            img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop",
            price: "$18.99",
            rating: 4.9,
            description:
              "An intimate, powerful memoir by the former First Lady of the United States.",
          },
          {
            id: 9,
            name: "The Subtle Art of Not Giving a F*ck",
            author: "Mark Manson",
            category: "Self-Help",
            img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&h=400&fit=crop",
            price: "$14.99",
            rating: 4.3,
            description:
              "A counterintuitive approach to living a good life and finding happiness.",
          },
          {
            id: 10,
            name: "Where the Crawdads Sing",
            author: "Delia Owens",
            category: "Fiction",
            img: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=300&h=400&fit=crop",
            price: "$15.99",
            rating: 4.6,
            description:
              "A mystery and coming-of-age story set in the atmospheric American South.",
          },
          {
            id: 11,
            name: "The Power of Now",
            author: "Eckhart Tolle",
            category: "Spirituality",
            img: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=300&h=400&fit=crop",
            price: "$13.99",
            rating: 4.5,
            description:
              "A guide to spiritual enlightenment and living in the present moment.",
          },
          {
            id: 12,
            name: "Dune",
            author: "Frank Herbert",
            category: "Sci-Fi",
            img: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=400&fit=crop",
            price: "$16.99",
            rating: 4.7,
            description:
              "Epic science fiction novel set on the mysterious desert planet Arrakis.",
          },
          {
            id: 13,
            name: "The Psychology of Money",
            author: "Morgan Housel",
            category: "Finance",
            img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=400&fit=crop",
            price: "$15.99",
            rating: 4.8,
            description:
              "Timeless lessons on wealth, greed, and happiness through financial wisdom.",
          },
          {
            id: 14,
            name: "The Handmaid's Tale",
            author: "Margaret Atwood",
            category: "Dystopian",
            img: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop",
            price: "$14.99",
            rating: 4.4,
            description:
              "A dystopian novel about a totalitarian society and women's rights.",
          },
          {
            id: 15,
            name: "Thinking, Fast and Slow",
            author: "Daniel Kahneman",
            category: "Psychology",
            img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
            price: "$17.99",
            rating: 4.6,
            description:
              "Fascinating insights into how the mind makes decisions and judgments.",
          },
          {
            id: 16,
            name: "The Girl with the Dragon Tattoo",
            author: "Stieg Larsson",
            category: "Mystery",
            img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop",
            price: "$13.99",
            rating: 4.3,
            description:
              "A gripping thriller from Sweden's master of crime fiction and suspense.",
          },
          {
            id: 17,
            name: "The Kite Runner",
            author: "Khaled Hosseini",
            category: "Drama",
            img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop",
            price: "$14.99",
            rating: 4.5,
            description:
              "A powerful story of friendship, betrayal, and redemption in Afghanistan.",
          },
          {
            id: 18,
            name: "Steve Jobs",
            author: "Walter Isaacson",
            category: "Biography",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
            price: "$19.99",
            rating: 4.7,
            description:
              "The exclusive biography of Apple's co-founder and tech visionary.",
          },
          {
            id: 19,
            name: "The Great Gatsby",
            author: "F. Scott Fitzgerald",
            category: "Classic",
            img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300&h=400&fit=crop",
            price: "$9.99",
            rating: 4.2,
            description:
              "The quintessential American novel of the Jazz Age and the American Dream.",
          },
          {
            id: 20,
            name: "1984",
            author: "George Orwell",
            category: "Classic",
            img: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop",
            price: "$12.99",
            rating: 4.6,
            description:
              "A dystopian social science fiction novel and cautionary tale about surveillance.",
          },
        ];

        // Simulate loading delay
        setTimeout(() => {
          console.log("Fetched Data", sampleBooks);
          setBookList(sampleBooks);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.log("Error occurred while fetching the data", error);
        setLoading(false);
      }
    };
    fetchBookList();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-yellow-500 mb-4"></div>
        <h2 className="text-2xl font-bold text-gray-800">
          Loading Amazing Books...
        </h2>
      </div>
    );
  }

  return (
    <div className="md:max-w-screen-2xl max-w-sm my-6 flex flex-col items-center mx-4">
      <div className="flex flex-col gap-4 items-center text-center">
        <h1 className="md:text-4xl text-2xl font-bold">
          Step into the <TextYellow text="Book Zone" />
        </h1>
        <p className="md:text-2xl text-xl font-semibold">
          <TextYellow text="Grab a Book" /> It's Cheaper Than Therapy
        </p>
      </div>

      {/* Book count */}
      <div className="mt-8 mb-4">
        <p className="text-lg text-gray-600">
          Discover{" "}
          <span className="font-bold text-yellow-600">{bookList.length}</span>{" "}
          amazing books
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-x-20">
        {bookList.map((book) => (
          <BookCard
            key={book.id}
            id={book.id}
            name={book.name}
            author={book.author}
            category={book.category}
            img={book.img}
            price={book.price}
            rating={book.rating}
            description={book.description}
          />
        ))}
      </div>
    </div>
  );
}
