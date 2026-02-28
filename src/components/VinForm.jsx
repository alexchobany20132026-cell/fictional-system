import { useState } from "react";

const VinForm = ({ onSearch }) => {
  const [vin, setVin] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanVin = vin.trim().toUpperCase();
    onSearch(cleanVin);
    setVin("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
      <input
        type="text"
        value={vin}
        onChange={(e) => setVin(e.target.value)}
        placeholder="Введіть 17 символів VIN..."
        style={{
          flex: 1,
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
      <button
        type="submit"
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          borderRadius: "5px",
          background: "#007bff",
          color: "white",
          border: "none",
        }}
      >
        Пошук
      </button>
    </form>
  );
};

export default VinForm;
