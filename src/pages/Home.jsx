import React, { useEffect, useState, useRef } from "react";
import Products from "../component/Products";

const Home = () => {
  const slides = [
    {
      image:
        "https://i.ibb.co/2YYgGkrT/Green-and-Yellow-Simple-Clean-Shoes-Sale-Banner.png",
      heading: "Big Shoes Sale",
      description:
        "Grab your favorite shoes at amazing discounts. Limited time offer!",
      buttonText: "Shop Now",
    },
    {
      image: "https://i.ibb.co/YBWqMvwH/Black-Gym-Fitness-Banner-Landscape.png",
      heading: "Fitness Gear",
      description:
        "Get the best fitness equipment and gym wear for your workouts.",
      buttonText: "Explore",
    },
    {
      image:
        "https://i.ibb.co/3yJb73Rw/Green-and-Yellow-Simple-Clean-Shoes-Sale-Banner-1.png",
      heading: "Exclusive Offers",
      description:
        "Check out our latest collection and enjoy exclusive deals online.",
      buttonText: "Buy Now",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        nextSlide();
      }, 9000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  const nextSlide = () =>
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () =>
    setCurrent(current === 0 ? slides.length - 1 : current - 1);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) nextSlide();
    if (touchStartX.current - touchEndX.current < -50) prevSlide();
  };

  return (
    <>
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-1000 w-full"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="w-full flex-shrink-0 relative"
              style={{ minHeight: "188px" }}
            >
              <img
                src={slide.image}
                alt="slide"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent flex flex-col justify-center items-start text-left text-white p-6 sm:p-10 md:p-12 lg:p-16">
                <h1
                  className={`text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 drop-shadow-lg transform transition-transform duration-1000 ${
                    index === current
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  {slide.heading}
                </h1>
                <p
                  className={`text-sm sm:text-base md:text-lg lg:text-xl max-w-md sm:max-w-lg md:max-w-xl drop-shadow-md transform transition-transform duration-1000 delay-200 ${
                    index === current
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  {slide.description}
                </p>
                <button
                  className={`mt-3 sm:mt-4 md:mt-5 lg:mt-6 px-3 sm:px-4 md:px-5 py-2 sm:py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm sm:text-base md:text-lg transition-transform transform hover:scale-105 shadow-lg ${
                    index === current
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  {slide.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-colors ${
                index === current ? "bg-white" : "bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Next / Prev Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold z-10 drop-shadow-lg hover:scale-110 transition-transform"
        >
          &#10094;
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold z-10 drop-shadow-lg hover:scale-110 transition-transform"
        >
          &#10095;
        </button>
      </div>
      <Products></Products>{" "}
    </>
  );
};

export default Home;
