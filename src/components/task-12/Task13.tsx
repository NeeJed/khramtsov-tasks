const a = [1, 3, 5, 7];
const b = [2, 11, 3, 4, 6, 7];

const sortArrays = (a: number[], b: number[]) => {
  let aIndex = 0;
  let bIndex = 0;
  const result = [];

  while (aIndex < a.length && bIndex < b.length) {
    if (a[aIndex] < b[bIndex]) {
      result.push(a[aIndex]);
      aIndex++;
    } else {
      result.push(b[bIndex]);
      bIndex++;
    }
  }

  while (aIndex < a.length) {
    result.push(a[aIndex]);
    aIndex++;
  }

  while (bIndex < b.length) {
    result.push(b[bIndex]);
    bIndex++;
  }

  return result;
};

const mySortVersion = (a: number[], b: number[]) => {
  return [...a, ...b].sort((a, b) => a - b);
};

import React from "react";

const Task13 = () => {
  console.log("sortArrays: ", sortArrays(a, b));
  console.log("my sort: ", mySortVersion(a, b));
  return <div>Task13</div>;
};

export default Task13;
