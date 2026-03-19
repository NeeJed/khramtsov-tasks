// async function f() {
//   console.log(1);

//   const promise = new Promise((resolve) => {
//     console.log(2);
//     setTimeout(() => {
//       console.log(3);
//       resolve("готово!");
//       console.log(4);
//     });
//   });

//   console.log(5);

//   const result = await promise;
//   console.log(6);
//   console.log(result);

//   return "Result";
// }

// f();
// console.log(7);

import React from "react";

const Task21 = () => {
  return (
    <div>
      Task21
      <hr />
      <div>
        1
        <br />
        2
        <br />
        5
        <br />
        7
        <br />
        3
        <br />
        4
        <br />6
      </div>
    </div>
  );
};

export default Task21;
