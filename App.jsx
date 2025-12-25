import { useState, useEffect } from "react";
import "./index.css";

// Demo conversion rates TO USD
// 1 UNIT = value in USD
const RATES_TO_USD = {
  USD: 1,
  EUR: 1.08,
  INR: 0.012,
  GBP: 1.27,
  JPY: 0.0066,
  AUD: 0.66,
  CAD: 0.74,
};

const CURRENCIES = Object.keys(RATES_TO_USD);

function App() {
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [rate, setRate] = useState(null);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  // Calculate rate when currency changes
  useEffect(() => {
    const fromToUsd = RATES_TO_USD[fromCurrency];
    const toToUsd = RATES_TO_USD[toCurrency];

    if (!fromToUsd || !toToUsd) {
      setRate(null);
      return;
    }

    // 1 FROM = (USD per FROM) / (USD per TO)
    setRate(fromToUsd / toToUsd);
    setResult("");
  }, [fromCurrency, toCurrency]);

  const handleConvert = () => {
    const numericAmount = Number(amount);

    if (!amount || isNaN(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid positive amount.");
      setResult("");
      return;
    }

    setError("");
    const converted = numericAmount * rate;

    setResult(
      `${numericAmount} ${fromCurrency} = ${converted.toFixed(2)} ${toCurrency}`
    );
  };

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Currency Converter</h1>

        <div className="form-grid">
          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
            />
          </div>

          <div className="form-group">
            <label>From</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {CURRENCIES.map((cur) => (
                <option key={cur}>{cur}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>To</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {CURRENCIES.map((cur) => (
                <option key={cur}>{cur}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className="error">{error}</p>}

        <button onClick={handleConvert}>Convert</button>

        {result && <p className="result">{result}</p>}

        {rate && !error && (
          <p className="rate-info">
            1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
