import React, { memo, useCallback, useState } from "react";
// В App есть инпут, счетчик и дочерний компонент,
// который выполняет лишние ререндеры, при обновлении счетчика и изменении инпута
// Также есть функция increment, которая вызывается в App и передается для вызова в дочернем
// как избежать лишних ререндеров дочернего

const Task12 = () => {
  const [input, setInput] = useState<string>("");
  const [count, setCount] = useState<number>(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, [setCount, count]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  return (
    <div>
      <input value={input} onChange={handleInputChange} />
      <p>Input text: {input}</p>

      <button onClick={increment}>Increment</button>
      <p>Count: {count}</p>

      <ChildComponent count={count} increment={increment} />
    </div>
  );
};

const ChildComponent = memo(
  ({ count, increment }: { count: number; increment: () => void }) => {
    console.log(":: render");
    return (
      <>
        <div>Child component {count}</div>
        <button onClick={increment}>Increment</button>
      </>
    );
  },
);

export default Task12;
