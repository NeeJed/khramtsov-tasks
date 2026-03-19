import React, { useState, useEffect } from "react";

const Task2 = () => {
  const [date, setDate] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    let timeout = null;
    const updateTime = () => {
      setDate(new Date().toLocaleTimeString());
      timeout = setTimeout(updateTime, 1000);
    };

    updateTime();

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div>
      <div>
        <p>Решение с setTimeout</p>
        <p>Current time: {date}</p>
      </div>
    </div>
  );
};

export default Task2;
