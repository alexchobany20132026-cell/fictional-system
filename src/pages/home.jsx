import { useState } from "react";
import VinForm from "../components/VinForm";
import HistoryList from "../components/HistoryList";

const Home = () => {
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem("vinHistory");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [error, setError] = useState("");

  const handleSearch = (vin) => {
    setError("");

    if (vin.length !== 17) {
      setError("Помилка: VIN має містити рівно 17 символів!");
      return;
    }

    setHistory((prev) => {
      const next = [vin, ...prev.filter((h) => h !== vin)].slice(0, 5);
      localStorage.setItem("vinHistory", JSON.stringify(next));
      return next;
    });
  };

  const deleteOne = (vinToDelete) => {
    setHistory((prev) => {
      const next = prev.filter((item) => item !== vinToDelete);
      localStorage.setItem("vinHistory", JSON.stringify(next));
      return next;
    });
  };

  const clearAll = () => {
    setHistory([]);
    localStorage.removeItem("vinHistory");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>VIN Decoder</h1>

      <VinForm onSearch={handleSearch} />

      {/* Червона плашка помилки */}
      {error && (
        <div
          style={{
            color: "white",
            backgroundColor: "#ff4d4d",
            padding: "10px",
            margin: "15px 0",
            borderRadius: "8px",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          {error}
        </div>
      )}

      <HistoryList
        history={history}
        onDeleteOne={deleteOne}
        onClear={clearAll}
      />
    </div>
  );
};

export default Home;
