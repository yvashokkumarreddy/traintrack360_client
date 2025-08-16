// import { Link } from "react-router-dom";

const Home = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6 py-12">
    <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl w-full">
      
      {/* Left Content */}
      <div className="text-center md:text-left space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Clothes That Get <span className="text-indigo-600">YOU</span> Noticed
        </h1>
        
        <p className="text-lg text-gray-600 leading-relaxed">
          Fashion is part of the daily air and it does not quite help that it
          changes all the time. Clothes have always been a marker of the era and
          we are in a revolution. Your fashion makes you been seen and heard
          that way you are. So, celebrate the season’s new and exciting fashion
          in your own way.
        </p>
        
          <button className="px-6 py-3 bg-indigo-600 text-white font-medium text-lg rounded-lg shadow hover:bg-indigo-700 transition">
            Shop Now
          </button>
      </div>

      {/* Right Image */}
      <div className="flex justify-center md:justify-end">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
          alt="clothes that get you noticed"
          className="w-full max-w-md rounded-xl shadow-lg"
        />
      </div>
    </div>
  </div>
);

export default Home;

