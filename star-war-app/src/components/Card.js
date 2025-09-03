import { useNavigate } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';
const Card = ({title, created, edited, buttonText,url }) => {
const navigate = useNavigate();


const handleClick = () => {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/').filter(Boolean); // removes empty parts

    const resource = pathParts[1]; // 'planets'
    const id = pathParts[2];       // '1'

    navigate(`/${resource}/${id}`);
  } catch (err) {
    console.error("Invalid URL:", url);
  }
};

  return (
  <div className="w-72 h-[200px] bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col">
       <div className="p-5">
       <p className="text-2xl font-bold text-gray-800 mb-4 truncate">{title}</p>
<p className="text-base text-gray-600">
  <span className="font-semibold text-gray-700">Created At:</span> {formatDate(created)}
</p>
<p className="text-base text-gray-600 mb-1">
  <span className="font-semibold text-gray-700">Updated At:</span> {formatDate(edited)}
</p>

        {buttonText && (
          <button
            onClick={handleClick}
            className="mt-4 bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition duration-200"
          >
            {buttonText}
          </button>
          
        )}
      </div>
    </div>
  );
};

export default Card;
