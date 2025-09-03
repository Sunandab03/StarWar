import { Routes, Route } from 'react-router-dom';
import People from '../pages/People';
import PeopleDetails from '../pages/PeopleDetails';
import Planets from '../pages/Planets';
import PlanetDetails from '../pages/PlanetDetails';
import Species from '../pages/Species';
import SpeciesDetails from '../pages/SpeciesDetails';
import Vehicles from '../pages/Vehicles';
import VehicleDetails from '../pages/VehicleDetails';
import Starships from '../pages/Starships';
import StarshipDetails from '../pages/StarshipDetails';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/"/>
      <Route path="/people" element={<People />} />
      <Route path="/people/:id" element={<PeopleDetails />} />
      <Route path="/planets" element={<Planets />} />
      <Route path="/planets/:id" element={<PlanetDetails />} />
      <Route path="/species" element={<Species />} />
      <Route path="/species/:id" element={<SpeciesDetails />} />
      <Route path="/vehicles" element={<Vehicles />} />
      <Route path="/vehicles/:id" element={<VehicleDetails />} />
      <Route path="/starships" element={<Starships />} />
      <Route path="/starships/:id" element={<StarshipDetails />} />
    </Routes>
  );
}

export default AppRoutes;
