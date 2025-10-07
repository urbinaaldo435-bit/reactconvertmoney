import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Converter() {
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "019483357a16b19791923dc6151b575e"; // tu API key de conversión

  const convertCurrency = async () => {
    try {
      // Llamada a la API de cambio con tu API key
      const res = await fetch(
        `https://api.currencyfreaks.com/v2.0/rates/latest?apikey=${apiKey}&symbols=USD`
      );

      if (!res.ok) throw new Error("Error de conexión con la API");

      const data = await res.json();
      const rate = parseFloat(data.rates.USD);

      if (!rate) throw new Error("No se encontró la tasa de cambio");

      const converted = (amount * rate).toFixed(2);
      setResult(converted);
      setError("");
    } catch (err) {
      console.error(err);
      setError("❌ Error al conectar con la API o tasa no disponible.");
      setResult(null);
    }
  };

  return (
    <div className="card p-4 shadow-lg rounded">
      <h2 className="text-center mb-3">💱 Conversor NIO → USD</h2>
      <div className="mb-3">
        <label className="form-label">Monto en Córdobas (NIO):</label>
        <input
          type="number"
          className="form-control"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <button onClick={convertCurrency} className="btn btn-primary w-100 mb-3">
        Convertir
      </button>
      {result && (
        <h4 className="text-center">
          💵 Resultado: <strong>${result} USD</strong>
        </h4>
      )}
      {error && <p className="text-danger text-center">{error}</p>}
    </div>
  );
}
