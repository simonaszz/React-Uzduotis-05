const NumberStats = () => {
  const num1 = 15;
  const num2 = 50;
  const num3 = 22;

  const getMax = () => {
    return Math.max(num1, num2, num3);
  };

  const getMin = () => {
    return Math.min(num1, num2, num3);
  };

  const getAverage = () => {
    return (num1 + num2 + num3) / 3;
  };

  const containerStyle = {
    padding: "30px",
    background: "#a0a943ff",
    borderRadius: "10px",
    maxWidth: "320px",
    margin: "30px auto",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  };

  const numberStyle = {
    fontWeight: "bold",
    color: "#1976d2",
  };

  const resultStyle = {
    background: "#b8aa11ff",
    borderLeft: "4px solid #ffd600",
    padding: "10px 14px",
    borderRadius: "7px",
    margin: "16px 0",
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: "center" }}>Three Numbers:</h2>
      <p>
        First: <span style={numberStyle}>{num1}</span>
      </p>
      <p>
        Second: <span style={numberStyle}>{num2}</span>
      </p>
      <p>
        Third: <span style={numberStyle}>{num3}</span>
      </p>

      <hr />

      <div style={resultStyle}>
        <p>Largest number: {getMax()}</p>
        <p>Smallest number: {getMin()}</p>
        <p>Average: {getAverage()}</p>
      </div>
    </div>
  );
};

export default NumberStats;
