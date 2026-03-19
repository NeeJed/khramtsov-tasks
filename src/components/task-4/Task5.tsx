import { useState, useCallback } from "react";

export const Task5 = () => {
  const { fetch, loading } = useGetSomething();

  const fetchFromApp = useCallback(
    (fail: boolean) => {
      fetch(fail)
        .then(() => {
          alert("Success from App");
        })
        .catch((e) => {
          alert("Fail from App");
        });
    },
    [fetch]
  );

  return (
    <div className="App">
      <button onClick={() => fetchFromApp(false)}>Success fetch</button>
      <button onClick={() => fetchFromApp(true)}>Fail fetch</button>
      {loading && <div>Loading...</div>}
    </div>
  );
};

export const useGetSomething = () => {
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(async (fail: boolean) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      if (fail) {
        throw new Error("Request fail");
      }
      alert("Request success");
    } catch (e) {
      alert("Request fail");
      throw new Error("Request fail");
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    fetch,
    loading,
  };
};
