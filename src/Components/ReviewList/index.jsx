// src/Components/ReviewList.jsx

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const ReviewList = ({ reviews = [] }) => {
  if (!reviews.length) return null;

  return (
    <div className="row mb-3">
      <div className="col-12">
        <h4 className="secondaryLabel">Reviews</h4>
      </div>
      {reviews.map((review) => (
        <div key={review.id} className="col-12 mb-2">
          <div className="d-flex align-items-center gap-2 mb-1">
            {Array.from({ length: review.rating }, (_, index) => (
              <FontAwesomeIcon
                key={index}
                className="text-warning"
                icon={faStar}
              />
            ))}
          </div>
          <p className="secondaryText text-secondary mb-0">{review.review}</p>
          <small className="text-muted">
            {new Date(review.created_at).toLocaleDateString()}
          </small>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
