// Задача 1
// Promise.reject("a")
//   .catch((p) => p + "b")
//   .catch((p) => p + "c")
//   .then((p) => p + "d")
//   .then((p) => console.log(p));

// // Задача 2
// Promise.reject("a")
//   .then((p) => p + "2")
//   .then((p) => p + "3")
//   .then((p) => {
//     throw new Error("4");
//   })
//   .catch((p) => p + "5")
//   .catch((p) => p + "7")
//   .then((p) => p + "8")
//   .catch((p) => p + "9")
//   .then((p) => console.log(p));

import React from "react";

const Task18 = () => {
  return (
    <div>
      Task18
      <hr />
      <div>
        <h3>Первая часть</h3>
        abd
      </div>
      <div>
        <h3>Вторая часть</h3>
        a58
      </div>
    </div>
  );
};

export default Task18;
