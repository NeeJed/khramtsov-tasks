import React, { useCallback, useMemo, useState } from "react";

const validate = (item: string) => item === "react";

interface IInput {
  id: number;
  value: string;
}

export const Task7 = () => {
  const [inputs, setInputs] = useState<IInput[]>([
    {
      id: 1,
      value: "vue",
    },
    {
      id: 2,
      value: "angular",
    },
  ]);

  const addNewInput = useCallback(() => {
    setInputs((prev) => [...prev, { id: prev.length + 1, value: "" }]);
  }, []);

  const changeInputValue = useCallback((id: number, e: string) => {
    setInputs((prev) =>
      prev.map((item) => (item.id === id ? { id: id, value: e } : item))
    );
  }, []);

  const validateInputs = useMemo(() => {
    return inputs.every((item) => validate(item.value)) && inputs.length > 0;
  }, [inputs]);

  return (
    <form>
      {inputs.length > 0 &&
        inputs.map((input) => (
          <input
            type="text"
            className="input"
            key={input.id}
            defaultValue={input.value}
            onChange={(e) => changeInputValue(input.id, e.target.value)}
          />
        ))}
      <div className="controls">
        <button className="button" type="button" onClick={addNewInput}>
          Добавить инпут
        </button>
        <button className="button" type="button" disabled={validateInputs}>
          Сохранить
        </button>
      </div>
    </form>
  );
};
