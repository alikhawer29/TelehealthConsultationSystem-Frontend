import React from "react";
import "./style.css";
// import { dateFormat } from "../../Utils/helper";

const SlotCard = ({ day, date, slots, status = 1 }) => {
  // Filter slots first
  const filteredSlots = slots.filter((slot) => slot.status === status);

  // If no slots meet the criteria, don't render the card at all
  if (filteredSlots.length === 0) {
    return null;
  }

  return (
    <div className="slotCard">
      <div className="slotCardHeader">
        <h6 className="day capitalize text-align-center">{day}</h6>
      </div>
      <div className="slotCardBody">
        {/* Map over the filtered slots */}
        {filteredSlots.map((slot, index) => (
          <div className="slotRow" key={index}>
            <h6 className={`slotStatus ${slot.isBooked ? "booked" : "free"}`}>
              {slot.isBooked ? "Booked" : "Free"}
            </h6>
            <h6 className="slotLT">
              <p className="slotTimeLabel">Slot Time</p>
              <p className="slotTime">
                <span>{slot.start_time}</span> - <span>{slot.end_time}</span>
              </p>
            </h6>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SlotCard;
