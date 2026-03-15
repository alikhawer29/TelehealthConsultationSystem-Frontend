import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { dateFormat } from '../../Utils/helper';
import './index.css'

const ReviewCard = ({ rating, name, date, review, data = null }) => {
  return (
    <div className='review-card mt-3'>
      <div className="d-flex">
        {[1, 2, 3, 4, 5].slice(0, rating).map((item) => (
          <FontAwesomeIcon icon={faStar} key={item} className='yellowColor' />
        ))}
        {[1, 2, 3, 4, 5].slice(0, 5 - rating).map((item) => (
          <FontAwesomeIcon icon={faStar} key={item} className='greyColor' />
        ))}
      </div>
      <div className="d-flex mt-3 align-items-center gap-3 justify-content-between">
        <h4 className="secondaryLabel mb-0">{data?.reviewer?.first_name} {data?.reviewer?.last_name}</h4>
        <p className="mb-0">{dateFormat(data?.created_at)}</p>
      </div>
      <p className="secondaryText mt-2 text-secondary">{review}</p>
    </div>
  );
}

export default ReviewCard;
