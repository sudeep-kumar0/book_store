import React, { useState, useEffect } from "react";

// TextYellow Component (matching your import exactly)
const TextYellow = ({ text }) => (
  <span className="relative">
    <span className="bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 bg-clip-text text-transparent font-bold">
      {text}
    </span>
    <span className="absolute inset-0 bg-gradient-to-r from-amber-400/30 via-yellow-500/30 to-orange-500/30 blur-sm -z-10"></span>
  </span>
);

// EmailInput Component (matching your import)
const EmailInput = () => {
  const [email, setEmail] = useState("");
  const [focused, setFocused] = useState(false);
  const [isValid, setIsValid] = useState(true);

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (value && !value.includes("@")) {
      setIsValid(false);
    } else {
      setIsValid(true);
    }
  };

  return (
    <div className="relative group">
      <input
        type="email"
        value={email}
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Enter your email address"
        className={`w-full px-6 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl text-gray-800 placeholder-gray-500 ${
          focused
            ? "border-yellow-400 ring-4 ring-yellow-400/20 transform scale-105"
            : isValid
            ? "border-gray-200 hover:border-yellow-300"
            : "border-red-300 ring-4 ring-red-400/20"
        }`}
      />
      {/* Floating label effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-yellow-400/10 via-amber-400/10 to-orange-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

      {!isValid && email && (
        <p className="text-red-500 text-sm mt-2 animate-bounce">
          Please enter a valid email
        </p>
      )}
      {isValid && email && email.includes("@") && (
        <p className="text-green-500 text-sm mt-2 flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Great! We'll send you amazing book recommendations
        </p>
      )}
    </div>
  );
};

// Button Component (matching your import)
const Button = ({ value }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert(
        "Thank you! We'll be in touch soon with personalized book recommendations!"
      );
    }, 2000);
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      disabled={isLoading}
      className="relative px-8 py-4 bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 hover:from-amber-600 hover:via-yellow-600 hover:to-orange-600 text-white font-bold rounded-xl transition-all duration-500 transform hover:scale-110 hover:shadow-2xl disabled:opacity-70 flex items-center justify-center min-w-[120px] shadow-xl border-2 border-white/20 backdrop-blur-sm overflow-hidden group"
    >
      {/* Animated shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

      {/* Floating particles when hovered */}
      {isHovered && (
        <>
          <div className="absolute top-2 left-3 w-1 h-1 bg-white rounded-full animate-ping"></div>
          <div className="absolute bottom-2 right-3 w-1 h-1 bg-white rounded-full animate-ping delay-300"></div>
          <div className="absolute top-3 right-2 w-1 h-1 bg-white rounded-full animate-ping delay-700"></div>
        </>
      )}

      <span className="relative z-10 flex items-center gap-2">
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span className="capitalize">{value}</span>
            <svg
              className="w-4 h-4 transform transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </>
        )}
      </span>
    </button>
  );
};

// AutoPlay Component (matching your import)
const AutoPlay = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const highlights = [
    {
      icon: "📚",
      title: "50,000+ Premium Books",
      description: "From bestsellers to rare collections",
      gradient: "from-blue-500 to-purple-600",
    },
    {
      icon: "⚡",
      title: "Instant Download",
      description: "Read immediately after purchase",
      gradient: "from-green-500 to-teal-600",
    },
    {
      icon: "🎯",
      title: "AI Recommendations",
      description: "Personalized just for you",
      gradient: "from-orange-500 to-red-600",
    },
    {
      icon: "🌟",
      title: "Exclusive Content",
      description: "Author interviews & early access",
      gradient: "from-purple-500 to-pink-600",
    },
  ];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % highlights.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, highlights.length]);

  return (
    <div
      className="relative bg-gradient-to-br from-slate-900 via-blue-900/80 to-slate-900 rounded-2xl p-8 shadow-2xl backdrop-blur-xl border border-white/10 overflow-hidden group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background decorative elements */}
      <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-yellow-400/20 to-orange-600/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-xl animate-pulse delay-1000"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">
            Why Choose Our BookStore?
          </h3>
          <div className="text-white/60 text-sm">
            {isPaused ? "⏸️ Paused" : "▶️ Auto-playing"}
          </div>
        </div>

        <div className="relative h-28 overflow-hidden rounded-xl">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {highlights.map((item, index) => (
              <div key={index} className="w-full flex-shrink-0 px-2">
                <div
                  className={`bg-gradient-to-r ${item.gradient} p-6 rounded-xl text-white shadow-lg transform transition-all duration-300 hover:scale-105`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{item.icon}</span>
                    <h4 className="text-lg font-bold">{item.title}</h4>
                  </div>
                  <p className="text-white/90 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center space-x-2 mt-4">
          {highlights.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? "w-6 h-2 bg-gradient-to-r from-yellow-400 to-orange-500"
                  : "w-2 h-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// Your exact Banner structure
export default function Banner() {
  const [animate, setAnimate] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <>
      {/* Main Banner Section - Your Exact Structure */}
      <div className="md:max-w-screen-2xl max-w-sm md:container md:mx-auto md:px-10 flex flex-col md:flex-row relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-purple-50/30">
        {/* Decorative background elements */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-blue-400 rotate-45 opacity-30 animate-pulse"></div>
        <div className="absolute bottom-32 left-32 w-5 h-5 bg-purple-400 rounded-full opacity-25 animate-ping"></div>

        <div className="w-full md:w-7/12 my-4 mx-2 md:mx-2 md:my-8 relative z-10">
          <div className="flex flex-col gap-8">
            {/* Your exact heading structure */}
            <h1
              className={`md:text-4xl text-2xl font-bold transition-all duration-1000 ${
                animate
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              Welcome to <TextYellow text="bookStore" /> <br />
              Discover Your Next Great <TextYellow text="Read With Us" />
            </h1>

            {/* Your exact paragraph structure */}
            <p
              className={`md:mr-4 md:text-lg text-gray-700 leading-relaxed transition-all duration-1000 delay-200 ${
                animate
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              Discover a world of stories at <TextYellow text="bookStore" />.
              From the latest bestsellers to timeless classics, our collection
              has something for every reader. Dive into new adventures and let
              us help you find your next great read.
            </p>

            {/* Your exact AutoPlay structure */}
            <div
              className={`mb-4 transition-all duration-1000 delay-400 ${
                animate
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <AutoPlay />
            </div>

            {/* Your exact form structure */}
            <div
              className={`flex flex-col gap-2 md:flex-row transition-all duration-1000 delay-600 ${
                animate
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <EmailInput />
              <Button value="send" />
            </div>

            {/* Additional professional elements */}
            <div
              className={`grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 transition-all duration-1000 delay-800 ${
                animate
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300 group">
                <div className="text-2xl font-bold text-slate-800 group-hover:scale-110 transition-transform">
                  1M+
                </div>
                <div className="text-sm text-slate-600">Happy Readers</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300 group">
                <div className="text-2xl font-bold text-slate-800 group-hover:scale-110 transition-transform">
                  24/7
                </div>
                <div className="text-sm text-slate-600">Support</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300 group">
                <div className="text-2xl font-bold text-slate-800 group-hover:scale-110 transition-transform">
                  Free
                </div>
                <div className="text-sm text-slate-600">Worldwide Ship</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300 group">
                <div className="text-2xl font-bold text-slate-800 group-hover:scale-110 transition-transform">
                  50K+
                </div>
                <div className="text-sm text-slate-600">Premium Books</div>
              </div>
            </div>
          </div>
        </div>

        {/* Your exact image structure - Now with Girl Image */}
        <div className="w-full md:w-auto relative z-10">
          <div className="container">
            {/* Loading state */}
            {!imageLoaded && (
              <div className="h-96 w-11/12 bg-gradient-to-br from-gray-200 via-blue-100 to-purple-100 animate-pulse rounded-2xl flex items-center justify-center shadow-xl">
                <span className="text-gray-500 font-medium">
                  Loading beautiful reader...
                </span>
              </div>
            )}

            {/* Main Image - Changed to Girl Reading */}
            <img
              className={`h-full w-11/12 rounded-2xl shadow-2xl border-4 border-white/50 transition-all duration-1000 hover:scale-105 hover:shadow-3xl hover:border-white/70 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=800&fit=crop&auto=format&q=80"
              alt="Beautiful girl reading books - BookStore"
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=800&fit=crop&auto=format&q=80";
                setImageLoaded(true);
              }}
            />

            {/* Floating badge */}
            <div className="absolute top-6 right-6 bg-gradient-to-r from-pink-400 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-bounce">
              📖 Join 1M+ Readers
            </div>

            {/* Decorative elements around image */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full opacity-30 animate-ping"></div>
            <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-purple-400 rounded-full opacity-40 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Your exact divider structure */}
      <div className="mb-8">
        <hr className="border-t-2 border-gray-200" />
      </div>

      {/* Additional Professional Sections for Long Page */}

      {/* Features Section */}
      <div className="md:max-w-screen-2xl max-w-sm md:container md:mx-auto md:px-10 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Why <TextYellow text="BookStore" /> is Different
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Curated Collections
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Hand-picked books by literary experts and AI recommendations
              tailored to your unique reading preferences.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-4xl mb-4">💎</div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Premium Experience
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Beautiful reading interface, offline access, and exclusive content
              from your favorite authors.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-4xl mb-4">🌍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Global Community
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Connect with readers worldwide, share reviews, and discover hidden
              gems from international authors.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 py-16">
        <div className="md:max-w-screen-2xl max-w-sm md:container md:mx-auto md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-4xl font-bold mb-2 text-yellow-400">
                50K+
              </div>
              <div className="text-gray-300">Premium Books</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2 text-yellow-400">1M+</div>
              <div className="text-gray-300">Happy Readers</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2 text-yellow-400">
                150+
              </div>
              <div className="text-gray-300">Countries</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2 text-yellow-400">
                24/7
              </div>
              <div className="text-gray-300">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="md:max-w-screen-2xl max-w-sm md:container md:mx-auto md:px-10 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Ready to Start Your <TextYellow text="Reading Journey" />?
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Join millions of readers who have discovered their next favorite book
          with us. Your next great adventure is just one click away.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center max-w-md mx-auto">
          <EmailInput />
          <Button value="Get Started" />
        </div>
      </div>
    </>
  );
}
