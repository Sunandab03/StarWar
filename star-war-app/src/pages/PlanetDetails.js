import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const PlanetDetails = () => {
  const { id } = useParams();
  const [planets, setplanets] = useState(null);

  const [filmTitles, setFilmTitles] = useState([]);
  const [residentsNames, setresidentsNames] = useState([]);
  

  // Fetch the planet
  useEffect(() => {
    fetch(`https://swapi.info/api/planets/${id}`)
      .then(res => res.json())
      .then(data => setplanets(data))
      .catch(err => console.error("Error fetching character:", err));
  }, [id]);

  // Fetch films, residentss, species — after planets is loaded
  useEffect(() => {
    const fetchResources = async () => {
      if (!planets) return;

      try {
        // Fetch film titles
        const films = await Promise.all(
          planets.films?.map(url =>
            fetch(url).then(res => res.json()).then(data => data.title)
          )
        );

        // Fetch people names
        const residents = await Promise.all(
          planets.residents?.map(url =>
            fetch(url).then(res => res.json()).then(data => data.name)
          )
        );

       

        setFilmTitles(films);
        setresidentsNames(residents);
        
      } catch (err) {
        console.error("Error fetching linked resources:", err);
      }
    };

    fetchResources();
  }, [planets]);

  if (!planets) return <div className="pt-20 text-center">Loading...</div>;

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">{planets.name}</h1>
        <p className="text-gray-700 mb-2">
          <strong>Climate:</strong>{' '}
          {planets.climate}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Gravity:</strong>{' '}
          {planets.gravity}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Terrain:</strong>{' '}
          {planets.terrain}
        </p>
         <p className="text-gray-700 mb-2">
          <strong>Films:</strong>{' '}
          {filmTitles.length > 0 ? filmTitles.join(', ') : 'None'}
        </p>

        <p className="text-gray-700 mb-2">
          <strong>Residents:</strong>{' '}
          {residentsNames.length > 0 ? residentsNames.join(', ') : 'None'}
        </p>
       
      </div>
    </div>
  );
};

export default PlanetDetails;
