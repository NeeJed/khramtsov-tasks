import React from "react";

const Task30 = () => {
  async function runWithRetry(url: string, times = 3) {
    let count = times;
    return new Promise(async (resolve, reject) => {
      await fetch(url)
        .then((res) => resolve(res.json()))
        .catch(async (res) => {
          count--;
          if (count > 0) {
            await sleep(1000);
            console.log("Ещё одна попытка...");
            runWithRetry(url, count);
          } else {
            reject("Запрос не был завершен успешно");
            throw new Error("Запрос не был завершен успешно");
          }
        });
    });
  }

  const sleep = async (time: number) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("success");
      }, time);
    });
  };

  runWithRetry("https://jsonplaceholder.typicode.com/posts/1")
    .then(console.log)
    .catch(console.error);

  return (
    <div>
      Task30
      <hr />
      <div></div>
    </div>
  );
};

export default Task30;
