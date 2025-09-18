import React, { useState } from "react";

function App() {
  const [isNumbered, setIsNumbered] = useState(false);
  const [items, setItems] = useState(["Item 1", "Item 2", "Item 3", "Item 4"]);
  const [message, setMessage] = useState(""); 

  const handleDelete = () => {
    if (items.length === 0) {
      setMessage("No items left to delete!");
      return;
    }
    setItems(items.filter((_, index) => index !== items.length - 1));
    if (items.length - 1 === 0) {
      setMessage("No items left to delete!");
    } 
  };

  return (
    <div className="list-component" style={{ padding: "20px" }}>
      <button onClick={() => setIsNumbered(!isNumbered)}>
        {isNumbered ? "Switch to Bulleted List" : "Switch to Numbered List"}
      </button>

      {items.length > 0 ? (
        isNumbered ? (
          <ol>
            {items.map((item, index) => (
              <li key={index} className="list-item">
                {item}
              </li>
            ))}
          </ol>
        ) : (
          <ul>
            {items.map((item, index) => (
              <li key={index} className="list-item">
                {item}
              </li>
            ))}
          </ul>
        )
      ) : (
        <p style={{ color: "gray", fontStyle: "italic" }}>No items available</p>
      )}

      <div style={{ marginTop: "10px" }}>
        <button
          className="add-button"
          onClick={() => {
            setItems([...items, `Item ${items.length + 1}`]);
            setMessage(""); 
          }}
        >
          Add
        </button>
        <button className="delete-button" onClick={handleDelete}>
          Delete
        </button>
      </div>

      {message && (
        <p style={{ marginTop: "10px", color: "red", fontWeight: "bold" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default App;