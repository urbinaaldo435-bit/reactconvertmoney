import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  // Conversor
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState("");
  const [mode, setMode] = useState("NIOtoUSD");
  const [history, setHistory] = useState([]);

  // Calculadora
  const [calcInput, setCalcInput] = useState("");

  // Clima
  const [clima, setClima] = useState({ temp: "", humidity: "", desc: "" });

  const apiKeyDolar = "019483357a16b19791923dc6151b575e";
  const apiKeyClima = "27c874d294dc662f8a178dcc462ad6d7";

  const login = (e) => {
    e.preventDefault();
    if (user === "Elsabio" && pass === "Elsabio123*") {
      setLoggedIn(true);
    } else {
      alert("Usuario o contraseña incorrectos");
    }
  };

  const convertir = async () => {
    if (!amount) return alert("Ingrese un monto");

    let from = mode === "NIOtoUSD" ? "NIO" : "USD";
    let to = mode === "NIOtoUSD" ? "USD" : "NIO";

    try {
      // Usamos la API con tu API key
      const res = await fetch(
        `https://api.currencyfreaks.com/latest?apikey=${apiKeyDolar}`
      );
      const data = await res.json();

      if (data && data.rates) {
        const tasaUSD = parseFloat(data.rates["USD"]);
        const tasaNIO = parseFloat(data.rates["NIO"]);

        let conversion = 0;
        if (mode === "NIOtoUSD") {
          conversion = (amount / tasaNIO) * tasaUSD;
        } else {
          conversion = (amount * tasaNIO) / tasaUSD;
        }

        const resultado = `${conversion.toFixed(2)} ${to}`;
        setResult(resultado);

        // Guardar en historial (máximo 10)
        const nuevaEntrada = {
          fecha: new Date().toLocaleString(),
          de: `${amount} ${from}`,
          a: resultado,
        };
        setHistory([nuevaEntrada, ...history.slice(0, 9)]);
      } else {
        setResult("Error al obtener tasa de cambio");
      }
    } catch (err) {
      console.error(err);
      setResult("Error al conectar con API");
    }
  };

  const obtenerClima = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=León,NI&appid=${apiKeyClima}&units=metric&lang=es`
      );
      const data = await res.json();
      setClima({
        temp: data.main?.temp,
        humidity: data.main?.humidity,
        desc: data.weather?.[0]?.description,
      });
    } catch {
      setClima({ temp: "N/A", humidity: "N/A", desc: "Error" });
    }
  };

  useEffect(() => {
    obtenerClima();
  }, []);

  const handleCalcClick = (val) => {
    if (val === "C") {
      setCalcInput("");
    } else if (val === "=") {
      try {
        setCalcInput(eval(calcInput).toString());
      } catch {
        setCalcInput("Error");
      }
    } else {
      setCalcInput(calcInput + val);
    }
  };

  if (!loggedIn) {
    return (
      <div className="container text-center mt-5">
        <h2>💱 Mejor página para Cambistas Nicaragua</h2>
        <form onSubmit={login} className="mt-4">
          <input
            className="form-control mb-2"
            placeholder="Usuario"
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
          <input
            type="password"
            className="form-control mb-3"
            placeholder="Contraseña"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
          <button className="btn btn-success w-100">Iniciar Sesión</button>
        </form>

        <button
          className="btn btn-info mt-3"
          onClick={() =>
            alert(
              "Propietario: Aldo José Urbina\nTeléfono: 88272994\nCorreo: Urbinaaldo435@gmail.com"
            )
          }
        >
          ℹ️ Información
        </button>
      </div>
    );
  }

  return (
    <div className="container text-center mt-4">
      <h1>💱 ConverMoney</h1>
      <p>Convierte Córdobas y Dólares fácilmente</p>

      {/* Conversor */}
      <div className="card p-4 mt-3 shadow-sm">
        <h4>🔄 Conversor de Monedas</h4>
        <div className="mb-3">
          <select
            className="form-select mb-3"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            <option value="NIOtoUSD">De Córdobas a Dólares</option>
            <option value="USDtoNIO">De Dólares a Córdobas</option>
          </select>

          <input
            type="number"
            placeholder="Ingrese monto"
            className="form-control mb-3"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button className="btn btn-primary w-100" onClick={convertir}>
            Convertir
          </button>
          <h4 className="mt-3">Resultado: {result}</h4>
        </div>
      </div>

      {/* Historial */}
      <div className="card p-4 mt-4 shadow-sm">
        <h4>📜 Historial de Conversiones</h4>
        {history.length === 0 ? (
          <p>No hay conversiones todavía.</p>
        ) : (
          <ul className="list-group">
            {history.map((item, i) => (
              <li key={i} className="list-group-item">
                <strong>{item.fecha}</strong> — {item.de} → {item.a}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Calculadora */}
      <div className="card p-4 mt-4 shadow-sm">
        <h4>🧮 Calculadora</h4>
        <input
          type="text"
          className="form-control mb-3 text-center"
          value={calcInput}
          readOnly
        />
        <div className="row">
          {["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+"].map(
            (btn, i) => (
              <div key={i} className="col-3 mb-2">
                <button
                  className="btn btn-secondary w-100"
                  onClick={() => handleCalcClick(btn)}
                >
                  {btn}
                </button>
              </div>
            )
          )}
          <div className="col-12 mt-2">
            <button
              className="btn btn-danger w-100"
              onClick={() => handleCalcClick("C")}
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>

      {/* Clima */}
      <div className="mt-4">
        <h3>🌤️ Clima en León</h3>
        <p>Temperatura: {clima.temp} °C</p>
        <p>Humedad: {clima.humidity} %</p>
        <p>Descripción: {clima.desc}</p>
      </div>

      {/* Donación */}
      <div className="mt-4 p-3 border rounded">
        <h5>📱 Realizar donación si consideras útil mi página</h5>
        <p>Billetera móvil: <strong>88272994</strong></p>
      </div>
    </div>
  );
}

export default App;
