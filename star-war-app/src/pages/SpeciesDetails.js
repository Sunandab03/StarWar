import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const SpeciesDetails = () => {
  const { id } = useParams();
  const [species, setspecies] = useState(null);

  const [filmTitles, setFilmTitles] = useState([]);
  const [residentsNames, setresidentsNames] = useState([]);
  

  // Fetch the planet
  useEffect(() => {
    fetch(`https://swapi.info/api/species/${id}`)
      .then(res => res.json())
      .then(data => setspecies(data))
      .catch(err => console.error("Error fetching character:", err));
  }, [id]);

  // Fetch films, residentss, species — after species is loaded
  useEffect(() => {
    const fetchResources = async () => {
      if (!species) return;

      try {
        // Fetch film titles
        const films = await Promise.all(
          species.films?.map(url =>
            fetch(url).then(res => res.json()).then(data => data.title)
          )
        );

        // Fetch people names
        const residents = await Promise.all(
          species.people?.map(url =>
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
  }, [species]);

  if (!species) return <div className="pt-20 text-center">Loading...</div>;

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">{species.name}</h1>
        <p className="text-gray-700 mb-2">
          <strong>Classification:</strong>{' '}
          {species.classification}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Language:</strong>{' '}
          {species.language}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Life Span:</strong>{' '}
          {species.average_lifespan}
        </p>
         <p className="text-gray-700 mb-2">
          <strong>Films:</strong>{' '}
          {filmTitles.length > 0 ? filmTitles.join(', ') : 'None'}
        </p>

        <p className="text-gray-700 mb-2">
          <strong>People:</strong>{' '}
          {residentsNames.length > 0 ? residentsNames.join(', ') : 'None'}
        </p>
       
      </div>
    </div>
  );
};

export default SpeciesDetails;
