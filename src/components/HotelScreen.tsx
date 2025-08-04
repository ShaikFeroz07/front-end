import React, { useState } from "react";
import { fetchHotelsByCity } from "../api/hotelApi";
// import { fetchHotelsByCity } from "../api/hotelApi";

interface Hotel {
  id: number;
  name: string;
  city: string;
  address: string;
  rating?: number;
  price?: number;
  amenities?: string;
}

const HotelSearch: React.FC = () => {
  const [city, setCity] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [filteredHotels, setFilteredHotels] = useState<Hotel[]>([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    try {
      const data = await fetchHotelsByCity(city);
      setHotels(data);
      setFilteredHotels(data);
      setError("");
    } catch {
      setError("No hotels found for this search.");
      setHotels([]);
      setFilteredHotels([]);
    }
  };

  const handleFilter = async (name: string) => {
    setHotelName(name);
    if (!name.trim()) {
      setFilteredHotels(hotels);
      return;
    }

    try {
      const filtered = hotels.filter(
        hotel =>
          hotel.name.toLowerCase().includes(name.toLowerCase()) &&
          hotel.city.toLowerCase() === city.toLowerCase()
      );
      setFilteredHotels(filtered);
    } catch {
      setFilteredHotels([]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search Hotels</h2>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={e => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {hotels.length > 0 && (
        <>
          <h3>Filter by Hotel Name</h3>
          <input
            type="text"
            placeholder="Enter hotel name"
            value={hotelName}
            onChange={e => handleFilter(e.target.value)}
          />
        </>
      )}

      <div>
        {filteredHotels.length > 0 ? (
          filteredHotels.map(hotel => (
            <div key={hotel.id} style={{ border: "1px solid #ccc", marginTop: "10px", padding: "10px" }}>
              <h4>{hotel.name}</h4>
              <p>{hotel.address}</p>
              <p>Rating: {hotel.rating ?? "N/A"}</p>
              <p>Price: ₹{hotel.price ?? "N/A"}</p>
              <p>Amenities: {hotel.amenities ?? "N/A"}</p>
            </div>
          ))
        ) : (
          <p>{error}</p>
        )}
      </div>
    </div>
  );
};

export default HotelSearch;
