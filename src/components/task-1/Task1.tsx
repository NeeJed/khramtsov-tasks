import React, { useState, useEffect } from "react";

const Task1 = () => {
  const [date, setDate] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const interval = setInterval(() => {
      setDate(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div>
        <h2>Задача</h2>
        <p>
          Написать компонент, который выводит дату каждую секунду Сделать
          задание с помощью setInterval и с помощью setTimeout
        </p>
        <hr />
        <p>Решение с setInterval</p>
        <p>Current time: {date}</p>
      </div>
    </div>
  );
};

export default Task1;
