import React from "react";

import {
  faArrowTrendDown,
  faArrowTrendUp,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "./style.css";
import { images } from "../../Assets";

const StatsCard = (props) => {
  // const { role } = useAuth();
  return (
    <>
      {/* <Link to={`/${role}${props?.item?.link}`} style={{ textDecoration: 'none' }}> */}
      <div className="statsCard">
        <div className="statsContent">
          <div className="d-flex align-items-center gap-3">
            <div className="flex-shrink-0">
              <img src={images.statCardImg1} alt="Card Icon" />
            </div>
            <div>
              <p className="greyColor semi-bold mb-0 text-uppercase">
                {props.item?.text}
              </p>
            </div>
          </div>
          <div className="statsData">
            <div className="d-flex align-items-center justify-content-between gap-2">
              <h3 className="fw-medium mb-0">{props.item?.total}</h3>
              <img src={images.graphSm1} alt="" className="img-fluid" />
            </div>
            {props?.statsChange &&
              (props.item?.increase ? (
                <p className="mb-0 greyColor">
                  <FontAwesomeIcon
                    icon={faArrowTrendUp}
                    className="greenColor"
                  />
                  <span className="greenColor ms-1">
                    {props?.item?.difference}%
                  </span>{" "}
                  compared to last month
                </p>
              ) : (
                <p className="mb-0 greyColor">
                  <FontAwesomeIcon
                    icon={faArrowTrendDown}
                    className="redColor"
                  />
                  <span className="redColor ms-1">
                    {props?.item?.difference}%
                  </span>{" "}
                  compared to last month
                </p>
              ))}
          </div>
        </div>
      </div>
      {/* </Link> */}
    </>
  );
};

export default StatsCard;
