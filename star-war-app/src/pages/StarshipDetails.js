import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const StarshipDetails = () => {
  const { id } = useParams();
  const [Starships, setStarships] = useState(null);

  const [filmTitles, setFilmTitles] = useState([]);
  const [residentsNames, setresidentsNames] = useState([]);
  

  // Fetch the planet
  useEffect(() => {
    fetch(`https://swapi.info/api/starships/${id}`)
      .then(res => res.json())
      .then(data => setStarships(data))
      .catch(err => console.error("Error fetching character:", err));
  }, [id]);

  // Fetch films, residentss, species — after Starships is loaded
  useEffect(() => {
    const fetchResources = async () => {
      if (!Starships) return;

      try {
        // Fetch film titles
        const films = await Promise.all(
          Starships.films?.map(url =>
            fetch(url).then(res => res.json()).then(data => data.title)
          )
        );

        // Fetch people names
        const pilots = await Promise.all(
          Starships.pilots?.map(url =>
            fetch(url).then(res => res.json()).then(data => data.name)
          )
        );

       

        setFilmTitles(films);
        setresidentsNames(pilots);
        
      } catch (err) {
        console.error("Error fetching linked resources:", err);
      }
    };

    fetchResources();
  }, [Starships]);

  if (!Starships) return <div className="pt-20 text-center">Loading...</div>;

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">{Starships.name}</h1>
        <p className="text-gray-700 mb-2">
          <strong>Model:</strong>{' '}
          {Starships.model}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Manufacturer:</strong>{' '}
          {Starships.manufacturer}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Cost:</strong>{' '}
          {Starships.cost_in_credits}
        </p>
         <p className="text-gray-700 mb-2">
          <strong>Films:</strong>{' '}
          {filmTitles.length > 0 ? filmTitles.join(', ') : 'None'}
        </p>

        <p className="text-gray-700 mb-2">
          <strong>Pilots:</strong>{' '}
          {residentsNames.length > 0 ? residentsNames.join(', ') : 'None'}
        </p>
       
      </div>
    </div>
  );
};

export default StarshipDetails;
