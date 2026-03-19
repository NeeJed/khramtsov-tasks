import {
  useCallback,
  useState,
  useRef,
  useEffect,
  ButtonHTMLAttributes,
  useMemo,
  memo,
} from "react";

const Button = memo((props: ButtonHTMLAttributes<HTMLButtonElement>) => {
  console.log("button render", props.children);
  return <button {...props} />;
});

export const Task4 = () => {
  const [step, setStep] = useState(1);
  const stepRef = useRef<number>(step);
  const [counterValue, setCounterValue] = useState(0);

  const increment = useCallback(() => {
    setCounterValue((counter) => counter + stepRef.current);
  }, []);

  const decrement = useCallback(() => {
    setCounterValue((counter) => counter - stepRef.current);
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setStep(Number(e.target.value));
  }, []);

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  return (
    <div className="App">
      <div>Counter value {counterValue}</div>
      <span>Step</span>
      <input
        value={step}
        onChange={handleChange}
        type="range"
        min="1"
        max="10"
      />
      <span>{step}</span>
      <br />
      <Button onClick={increment}>Increment</Button>
      <Button onClick={decrement}>Decrement</Button>
    </div>
  );
};
