// type Pick<T, K extends keyof T> = {
//   [P in K]: T[P];
// };

// interface J {
//   alpha: string;
//   beta: string;
//   gamma: string;
// }

// type L = Pick<J, "alpha" | "gamma">;

// const pick = (obj, ...keys) => {
//   return keys.reduce((acc, key) => {
//     acc[key] = obj[key];
//     return acc;
//   }, {});
// };

// console.log(pick({ a: 3, b: 2, c: 1 }, "a", "c"));

import React from "react";

const Task39 = () => {
  return <div>Task39</div>;
};

export default Task39;
