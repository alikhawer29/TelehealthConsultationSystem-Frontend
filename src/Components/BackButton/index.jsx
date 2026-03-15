import { useNavigate } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowAltCircleLeft } from "@fortawesome/free-solid-svg-icons";
import './style.css'

const BackButton = ({ onClick }) => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    if (onClick) {
      onClick(); // If onClick is provided, use it
    } else {
      navigate(-1); // Default to going back one page
    }
  };

  return (
    <button className="backButton primaryColor" onClick={handleGoBack}>
      <FontAwesomeIcon icon={faArrowAltCircleLeft} />
    </button>
  );
};

export default BackButton;
