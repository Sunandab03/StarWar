import Navbar from "./components/Navbar";
import bg from './assets/auth-bg-img.jpg'
import AppRoutes from './routes/AppRoutes';
function App() {
  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ backgroundImage: `url(${bg})`}}>
      <Navbar></Navbar>
      <AppRoutes />
    </div>
  );
} 

export default App;
