// В App есть инпут, счетчик и дочерний компонент,
// который выполняет лишние ререндеры, при обновлении счетчика и изменении инпута
// как избежать лишних ререндеров дочернего

import React, { memo, useState } from "react";

export default function Task11() {
  const [input, setInput] = useState<string>("");
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount((prev) => prev + 1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  return (
    <div>
      <input value={input} onChange={handleInputChange} />
      <p>Input text: {input}</p>

      <button onClick={increment}>Increment</button>
      <p>Count: {count}</p>

      <ChildComponent count={count} />
    </div>
  );
}

const ChildComponent = memo(({ count }: { count: number }) => {
  console.log(":: render");
  return (
    <>
      <div>Child component {count}</div>
    </>
  );
});
