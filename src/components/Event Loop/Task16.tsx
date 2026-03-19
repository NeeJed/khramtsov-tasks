// setTimeout(() => console.log("setTimeout 1"), 0);

// new Promise((resolve, reject) => {
//   console.log("Promise 1");
//   resolve("success");
//   console.log("Promise 2");
// }).then(() => console.log("Promise 3"));

// Promise.resolve().then(() => setTimeout(() => console.log("setTimeout 2"), 0));

// Promise.resolve().then(() => console.log("Promise 4"));

// setTimeout(() => console.log("setTimeout 3"), 0);

// console.log("final");

import React from "react";

const Task16 = () => {
  return (
    <div>
      Task16 result:
      <hr />
      <div>
        Promise 1
        <br />
        Promise 2
        <br />
        final
        <br />
        Promise 3
        <br />
        Promise 4
        <br />
        setTimeout 1
        <br />
        setTimeout 3
        <br />
        setTimeout 2
      </div>
    </div>
  );
};

export default Task16;
