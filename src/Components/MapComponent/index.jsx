import React, { useState, useEffect } from "react";

const MapComponent = ({ lat, lng }) => {
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);

  useEffect(() => {
    // Initialize the map with the given coordinates
    const googleMap = new window.google.maps.Map(
      document.getElementById("map"),
      {
        center: { lat, lng },
        zoom: 15, // Increased zoom for better visibility
        mapId: "286dcdf612d85f84",
      }
    );
    setMap(googleMap);

    // Create a marker at the specified location
    const newMarker = new google.maps.marker.AdvancedMarkerElement({
      map: googleMap,
      position: { lat, lng },
      title: "Location",
    });

    setMarker(newMarker);
  }, [lat, lng]);

  return <div id="map" style={{ height: "400px", width: "100%" }}></div>;
};

export default MapComponent;
