import React from "react";
import { useParams } from "react-router-dom";
import SlotCard from "../../../Components/SlotCard";
import BackButton from "../../../Components/BackButton";
import CustomButtonLink from "../../../Components/CustomButtonLink";
import { useQuery } from "@tanstack/react-query";
import { viewSlot } from "../../../Services/User/Doctor/Slot";
import { dateFormat } from "../../../Utils/helper";

const DoctorSlotDetails = () => {
  const { id } = useParams(); // Fetching the ID from URL params

  // Fetch slot details using React Query
  const {
    data: slotData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["slotDetails", id],
    queryFn: () => viewSlot(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  // Group slots by day
  const groupedSlots = slotData.reduce((acc, slot) => {
    const key = slot.day_name;
    if (!acc[key]) {
      acc[key] = {
        day: slot.day_name,
        date: new Date(slot.created_at).toLocaleDateString(), // Example formatting
        slots: [],
      };
    }
    acc[key].slots.push({
      start_time: slot.start_time,
      end_time: slot.end_time,
      isBooked: slot.isBooked,
      status: slot.status,
    });
    return acc;
  }, {});

  const daySlots = Object.values(groupedSlots);

  return (
    <div className="dashCard mb-4">
      {/* Header Section */}
      <div className="mb-4">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="mainTitle mb-0">
              <BackButton />
              View Slot Details
            </h2>
          </div>
          {slotData?.[0]?.modification_status === "active" ? (
            <div className="col-md-6">
              <div className="d-flex justify-content-end">
                {/* Edit Slot Button */}
                <CustomButtonLink
                  linkPath={`/slots-management/details/edit/${id}`}
                  text="Edit Slot"
                  className="site-btn"
                />
              </div>
            </div>
          ) : (
            ""
          )}
        </div>
      </div>

      {/* Main Card Section */}
      <div className="dashCardMain dashCardMain p-4">
        <div className="row mb-3 align-items-center">
          <div className="col-md-6 text-md-end">
            <h5 className="subTitle mb-0">
              Updated Date: {dateFormat(slotData?.[0]?.created_at)}
            </h5>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="row justify-content-center">
          {daySlots.map((daySlot, index) => (
            <div className="col-xl-4 col-lg-6 col-md-6 mb-4" key={index}>
              <SlotCard
                day={daySlot.day}
                date={daySlot.date}
                slots={daySlot.slots}
                status={daySlot.status}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorSlotDetails;
