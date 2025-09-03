import React, { useEffect, useState } from 'react';
import Card from '../components/Card';

function Planets() {
  const [planets, setplanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const planets_PER_PAGE = 8;
  const API_URL = 'https://swapi.info/api/planets';
  
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setplanets(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching planets:", error);
        setLoading(false);
      });
  }, []);

  const indexOfLastpeople = currentPage * planets_PER_PAGE;
  const indexOfFirstpeople = indexOfLastpeople - planets_PER_PAGE;
  const currentplanets = planets.slice(indexOfFirstpeople, indexOfLastpeople);

  const totalPages = Math.ceil(planets.length / planets_PER_PAGE);

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="flex flex-col min-h-screen pt-20">
    <div className="flex-grow px-6">
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-6">
      {currentplanets.map((planets) => (
        <Card
          key={planets.url}
          title={planets.name}
          created={planets.created}
          edited={planets.edited}
          buttonText="Details"
          url={planets.url}
        />
        
      ))}
        
    </div>
    </div>
    <div className="w-full flex justify-center py-6">
        <div className="inline-flex space-x-4 items-center">
          <button
            onClick={goToPrevPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${
              currentPage === 1
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            Previous
          </button>

          <span className="text-sm text-gray-700">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${
              currentPage === totalPages
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Planets;
