import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from "react";

interface IItem {
  id: number;
  title: string;
}

const Task14 = () => {
  const [items, setItems] = useState<IItem[]>([]);
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    let interval: number | null = null;
    const handleOffline = () => {
      interval = setInterval(() => {
        console.log(countRef.current);
      }, 1000);
    };

    const handleOnline = () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
    };
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      if (interval) {
        clearInterval(interval);
      }
    };
  }, []);

  const handleClick = useCallback(() => {
    setItems([
      ...items,
      { id: count + 1, title: new Date().toLocaleString().toString() },
    ]);
    setCount((prev) => prev + 1);
  }, [count]);

  return (
    <>
      <Button onClick={handleClick}>Добавить</Button>
      <p>Всего: {count}</p>
      {Boolean(items.length) && (
        <ul>
          {items.map((el) => (
            <li key={el.id}>{el.title}</li>
          ))}
        </ul>
      )}
    </>
  );
};

const Button = memo((props: PropsWithChildren<{ onClick: () => void }>) => {
  return <button {...props}>{props.children}</button>;
});

export default Task14;
