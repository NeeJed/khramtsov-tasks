import { useEffect, useState, useMemo } from "react";

const mock = {
  ARS: {
    "15m": 1.5893663689e8,
    last: 1.5893663689e8,
    buy: 1.5893663689e8,
    sell: 1.5893663689e8,
    symbol: "ARS",
  },
  AUD: {
    "15m": 169195.09,
    last: 169195.09,
    buy: 169195.09,
    sell: 169195.09,
    symbol: "AUD",
  },
  BRL: {
    "15m": 595143.17,
    last: 595143.17,
    buy: 595143.17,
    sell: 595143.17,
    symbol: "BRL",
  },
  CAD: {
    "15m": 155602.07,
    last: 155602.07,
    buy: 155602.07,
    sell: 155602.07,
    symbol: "CAD",
  },
  CHF: {
    "15m": 89149.29,
    last: 89149.29,
    buy: 89149.29,
    sell: 89149.29,
    symbol: "CHF",
  },
  CLP: {
    "15m": 1.041731149e8,
    last: 1.041731149e8,
    buy: 1.041731149e8,
    sell: 1.041731149e8,
    symbol: "CLP",
  },
  CNY: {
    "15m": 788047.22,
    last: 788047.22,
    buy: 788047.22,
    sell: 788047.22,
    symbol: "CNY",
  },
  CZK: {
    "15m": 2335896.67,
    last: 2335896.67,
    buy: 2335896.67,
    sell: 2335896.67,
    symbol: "CZK",
  },
  DKK: {
    "15m": 716665.25,
    last: 716665.25,
    buy: 716665.25,
    sell: 716665.25,
    symbol: "DKK",
  },
  EUR: {
    "15m": 95502.81,
    last: 95502.81,
    buy: 95502.81,
    sell: 95502.81,
    symbol: "EUR",
  },
  GBP: {
    "15m": 84166.62,
    last: 84166.62,
    buy: 84166.62,
    sell: 84166.62,
    symbol: "GBP",
  },
  HKD: {
    "15m": 860730.16,
    last: 860730.16,
    buy: 860730.16,
    sell: 860730.16,
    symbol: "HKD",
  },
  HRK: {
    "15m": 510719.89,
    last: 510719.89,
    buy: 510719.89,
    sell: 510719.89,
    symbol: "HRK",
  },
  HUF: {
    "15m": 3.701014946e7,
    last: 3.701014946e7,
    buy: 3.701014946e7,
    sell: 3.701014946e7,
    symbol: "HUF",
  },
  INR: {
    "15m": 9828555.27,
    last: 9828555.27,
    buy: 9828555.27,
    sell: 9828555.27,
    symbol: "INR",
  },
  ISK: {
    "15m": 1.389662229e7,
    last: 1.389662229e7,
    buy: 1.389662229e7,
    sell: 1.389662229e7,
    symbol: "ISK",
  },
  JPY: {
    "15m": 1.704940472e7,
    last: 1.704940472e7,
    buy: 1.704940472e7,
    sell: 1.704940472e7,
    symbol: "JPY",
  },
  KRW: {
    "15m": 1.5819515902e8,
    last: 1.5819515902e8,
    buy: 1.5819515902e8,
    sell: 1.5819515902e8,
    symbol: "KRW",
  },
  NGN: {
    "15m": 1.6013724059e8,
    last: 1.6013724059e8,
    buy: 1.6013724059e8,
    sell: 1.6013724059e8,
    symbol: "NGN",
  },
  NZD: {
    "15m": 193738.0,
    last: 193738.0,
    buy: 193738.0,
    sell: 193738.0,
    symbol: "NZD",
  },
  PLN: {
    "15m": 408248.19,
    last: 408248.19,
    buy: 408248.19,
    sell: 408248.19,
    symbol: "PLN",
  },
  RON: {
    "15m": 488645.96,
    last: 488645.96,
    buy: 488645.96,
    sell: 488645.96,
    symbol: "RON",
  },
  RUB: {
    "15m": 8901034.3,
    last: 8901034.3,
    buy: 8901034.3,
    sell: 8901034.3,
    symbol: "RUB",
  },
  SEK: {
    "15m": 1051654.52,
    last: 1051654.52,
    buy: 1051654.52,
    sell: 1051654.52,
    symbol: "SEK",
  },
  SGD: {
    "15m": 143849.01,
    last: 143849.01,
    buy: 143849.01,
    sell: 143849.01,
    symbol: "SGD",
  },
  THB: {
    "15m": 3568049.7,
    last: 3568049.7,
    buy: 3568049.7,
    sell: 3568049.7,
    symbol: "THB",
  },
  TRY: {
    "15m": 4651398.72,
    last: 4651398.72,
    buy: 4651398.72,
    sell: 4651398.72,
    symbol: "TRY",
  },
  TWD: {
    "15m": 3409859.3,
    last: 3409859.3,
    buy: 3409859.3,
    sell: 3409859.3,
    symbol: "TWD",
  },
  USD: {
    "15m": 110721.22,
    last: 110721.22,
    buy: 110721.22,
    sell: 110721.22,
    symbol: "USD",
  },
};

export interface Currency {
  symbol: string;
  "15m": number;
  last: number;
  buy: number;
  sell: number;
}

export default function Task3() {
  const [currencies, setCurrencies] = useState<Currency[]>(Object.values(mock));
  const [selectedCur, setSelectedCur] = useState<number | null>(null);
  const [result, setResult] = useState<number | null>(null);
  const [BTC, setBTC] = useState<number | null>(null);

  const fetchCurrency = async () => {
    try {
      const response = await fetch("https://blockchain.info/ticker");
      if (response.status !== 200) {
        console.error("Ошибка запроса данных");
        return;
      }
      const data = await response.json();
      console.log(data);
      setCurrencies(Object.values(data));
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchCurrency();
    const fetchInterval = setInterval(() => {
      fetchCurrency();
    }, 60 * 1000);

    return () => {
      clearInterval(fetchInterval);
    };
  }, []);

  const calc = (currency: number, bitcoin: number) => {
    if (bitcoin == null || bitcoin == undefined) {
      return;
    } else {
      console.log("currency: ", currency);
      console.log("BTC: ", bitcoin);
      let result = bitcoin * currency;
      setResult(result);
    }
  };

  return (
    <div className="App">
      <h1>Конвертер BTC</h1>

      <div className="form">
        <div className="currency">
          <div>BTC</div>
          <input
            type="number"
            onChange={(e) => {
              setBTC(Number(e.target.value));
              if (selectedCur) {
                calc(selectedCur, Number(e.target.value));
              }
            }}
          />
        </div>

        <div className="currency">
          <select
            defaultValue={"--Выберите валюту--"}
            onChange={(e) => {
              setSelectedCur(Number(e.target.value));
              if (isNaN(Number(e.target.value))) {
                setResult(null);
              } else if (BTC) {
                calc(Number(e.target.value), BTC);
              }
            }}
          >
            <option>--Выберите валюту--</option>
            {currencies.length > 0 &&
              currencies.map((cur) => (
                <option value={cur.last} key={cur.symbol}>
                  {cur.symbol}
                </option>
              ))}
          </select>
          <input
            type="number"
            disabled={typeof result === "number" ? false : true}
            placeholder="Выберите валюту"
            value={result ?? ""}
          />
        </div>
      </div>
    </div>
  );
}
