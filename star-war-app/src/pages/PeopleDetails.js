import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const PeopleDetails = () => {
  const { id } = useParams();
  const [people, setpeople] = useState(null);

  const [filmTitles, setFilmTitles] = useState([]);
  const [starshipNames, setStarshipNames] = useState([]);
  const [speciesNames, setSpeciesNames] = useState([]);

  // Fetch the person
  useEffect(() => {
    fetch(`https://swapi.info/api/people/${id}`)
      .then(res => res.json())
      .then(data => setpeople(data))
      .catch(err => console.error("Error fetching character:", err));
  }, [id]);

  // Fetch films, starships, species — after people is loaded
  useEffect(() => {
    const fetchResources = async () => {
      if (!people) return;

      try {
        // Fetch film titles
        const films = await Promise.all(
          people.films?.map(url =>
            fetch(url).then(res => res.json()).then(data => data.title)
          )
        );

        // Fetch starship names
        const starships = await Promise.all(
          people.starships?.map(url =>
            fetch(url).then(res => res.json()).then(data => data.name)
          )
        );

        // Fetch species names
        const species = await Promise.all(
          people.species?.map(url =>
            fetch(url).then(res => res.json()).then(data => data.name)
          )
        );

        setFilmTitles(films);
        setStarshipNames(starships);
        setSpeciesNames(species);
      } catch (err) {
        console.error("Error fetching linked resources:", err);
      }
    };

    fetchResources();
  }, [people]);

  if (!people) return <div className="pt-20 text-center">Loading...</div>;

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">{people.name}</h1>
         <p className="text-gray-700 mb-2">
          <strong>Films:</strong>{' '}
          {filmTitles.length > 0 ? filmTitles.join(', ') : 'None'}
        </p>

        <p className="text-gray-700 mb-2">
          <strong>Starships:</strong>{' '}
          {starshipNames.length > 0 ? starshipNames.join(', ') : 'None'}
        </p>

        <p className="text-gray-700 mb-2">
          <strong>Species:</strong>{' '}
          {speciesNames.length > 0 ? speciesNames.join(', ') : 'None'}
        </p>
       
      </div>
    </div>
  );
};

export default PeopleDetails;
