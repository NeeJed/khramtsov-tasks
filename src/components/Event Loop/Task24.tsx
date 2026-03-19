// setTimeout(() => {
//   console.log("setTimeout 100");
//   new Promise((resolve) => {
//     setTimeout(resolve, 1000);
//   }).then(() => {
//     console.log("sleep 1000 then");
//   });
// }, 100);

// const promise = new Promise((resolve) => {
//   console.log("in promise");
//   resolve("Promise then");
// });

// new Promise((resolve) => {
//   setTimeout(resolve, 500);
// })
//   .then(() => {
//     console.log("sleep 2000 then");
//   })
//   .finally(() => {
//     console.log("sleep 2000 finally");
//     setTimeout(() => {
//       console.log("finally setTimeout 1000");
//     }, 1000);
//   });

// console.log("log1");
// promise.then((res) => console.log(res));

import React from "react";

const Task24 = () => {
  return (
    <div>
      Task24
      <hr />
      <div>
        in promise
        <br />
        log1
        <br />
        Promise then
        <br />
        setTimeout 100
        <br />
        sleep 2000 then
        <br />
        sleep 2000 finally
        <br />
        sleep 1000 then
        <br />
        finally setTimeout 1000
      </div>
    </div>
  );
};

export default Task24;
