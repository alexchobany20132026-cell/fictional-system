const HistoryList = ({ history, onClear, onDeleteOne }) => {
  if (!Array.isArray(history) || history.length === 0) return null;

  return (
    <div style={{ marginTop: "30px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3>Останні запити:</h3>
        <button
          onClick={onClear}
          style={{
            color: "#ff4d4d",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          Видалити все
        </button>
      </div>

      <div>
        {history.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#f4f4f4",
              padding: "10px",
              margin: "8px 0",
              borderRadius: "5px",
              color: "#333",
            }}
          >
            <span style={{ fontFamily: "monospace", fontWeight: "bold" }}>
              {item}
            </span>
            <button
              onClick={() => onDeleteOne(item)}
              style={{
                background: "none",
                border: "none",
                color: "#888",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryList;
