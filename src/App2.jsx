
import React, { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");

  const appendValue = (val) => {
    setInput((prev) => prev + val);
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch (err) {
      setInput("Error");
    }
  };

  const clearInput = () => setInput("");

  return (
    <div style={styles.container}>
      <input
        type="text"
        value={input}
        disabled
        style={styles.display}
      />
      <div style={styles.buttons}>
        {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","C","+"].map((btn) => (
          <button
            key={btn}
            style={btn === "C" ? styles.clear : styles.button}
            onClick={() => btn === "C" ? clearInput() : appendValue(btn)}
          >
            {btn}
          </button>
        ))}
        <button style={styles.equal} onClick={calculate}>=</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: "260px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  display: {
    width: "100%",
    height: "50px",
    fontSize: "1.5rem",
    marginBottom: "10px",
    textAlign: "right",
    padding: "5px 10px",
  },
  buttons: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "8px",
    width: "100%",
  },
  button: {
    padding: "15px",
    fontSize: "1.2rem",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#eee",
  },
  clear: {
    padding: "15px",
    fontSize: "1.2rem",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#f44336",
    color: "#fff",
  },
  equal: {
    gridColumn: "span 4",
    padding: "15px",
    fontSize: "1.2rem",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#4CAF50",
    color: "#fff",
    marginTop: "5px",
  },
};

export default Calculator;

