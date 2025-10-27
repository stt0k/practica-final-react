import React from "react";
import barcelonaLogo from "../assets/barcelona.png";
import madridLogo from "../assets/madrid.png";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* El Clásico */}
        <div className="text-center">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-8">
              El Clásico
            </h1>

            {/* Versus */}
            <div className="relative bg-linear-to-r from-blue-600 to-blue-800 rounded-lg p-12">
              <div className="flex items-center justify-center space-x-16">
                {/* Escudo Barcelona */}
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <img
                      src={barcelonaLogo}
                      alt="FC Barcelona"
                      className="w-24 h-24 object-contain"
                    />
                    <span className="text-blue-800 font-bold text-2xl hidden">
                      FCB
                    </span>
                  </div>
                  <h2 className="text-white text-2xl font-bold">
                    FC Barcelona
                  </h2>
                </div>

                <div className="text-white text-6xl font-bold">VS</div>

                {/* Escudo Real Madrid */}
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <img
                      src={madridLogo}
                      alt="Real Madrid"
                      className="w-24 h-24 object-contain"
                    />
                    <span className="text-purple-800 font-bold text-2xl hidden">
                      RM
                    </span>
                  </div>
                  <h2 className="text-white text-2xl font-bold">Real Madrid</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
