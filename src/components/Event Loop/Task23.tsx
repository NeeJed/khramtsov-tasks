// console.log("77");

// const p = new Promise((_, reject) => {
//   setTimeout(() => {
//     console.log("reject");
//     reject();
//   }, 2000);
// });

// p.then(
//   () => console.log("10"),
//   () => console.log("11")
// ).then(
//   () => console.log("13"),
//   () => console.log("14")
// );

// p.then(
//   () => console.log("18"),
//   () => console.log("19")
// );

// p.then(
//   () => console.log("23"),
//   () => console.log("24")
// );

import React from "react";

const Task23 = () => {
  return (
    <div>
      Task23
      <hr />
      <div>
        77
        <br />
        reject
        <br />
        11
        <br />
        19
        <br />
        24
        <br />
        13
      </div>
    </div>
  );
};

export default Task23;
