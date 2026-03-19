// console.log("A");

// const p = new Promise((resolve) => {
//   resolve("");
//   console.log("B");
// });

// p.then(() => {
//   p.then(() => console.log("C"));
//   console.log("D");
// });

// setTimeout(() => {
//   console.log("E");
// }, 0);

// p.then(() => console.log("F"));

import React from "react";

const Task19 = () => {
  return (
    <div>
      Task19
      <hr />
      <div>
        A
        <br />
        B
        <br />
        D
        <br />
        F
        <br />
        C
        <br />E
      </div>
    </div>
  );
};

export default Task19;
