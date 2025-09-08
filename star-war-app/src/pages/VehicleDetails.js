import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const VehicleDetails = () => {
  const { id } = useParams();
  const [vehicles, setvehicles] = useState(null);

  const [filmTitles, setFilmTitles] = useState([]);
  const [residentsNames, setresidentsNames] = useState([]);
  

  // Fetch the planet
  useEffect(() => {
    fetch(`https://swapi.info/api/vehicles/${id}`)
      .then(res => res.json())
      .then(data => setvehicles(data))
      .catch(err => console.error("Error fetching character:", err));
  }, [id]);

  // Fetch films, residentss, species — after vehicles is loaded
  useEffect(() => {
    const fetchResources = async () => {
      if (!vehicles) return;

      try {
        // Fetch film titles
        const films = await Promise.all(
          vehicles.films?.map(url =>
            fetch(url).then(res => res.json()).then(data => data.title)
          )
        );

        // Fetch people names
        const pilots = await Promise.all(
          vehicles.pilots?.map(url =>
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
  }, [vehicles]);

  if (!vehicles) return <div className="pt-20 text-center">Loading...</div>;

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">{vehicles.name}</h1>
        <p className="text-gray-700 mb-2">
          <strong>Model:</strong>{' '}
          {vehicles.model}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Manufacturer:</strong>{' '}
          {vehicles.manufacturer}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Costs:</strong>{' '}
          {vehicles.cost_in_credits}
        </p>
         <p className="text-gray-700 mb-2">
          <strong>Films Detailz:</strong>{' '}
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

export default VehicleDetails;
