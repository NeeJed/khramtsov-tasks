function foo() {
  const x = 10;
  return {
    x: 20,
    bar: function () {
      console.log(this.x);
    },
    baz: () => {
      console.log(this.x);
    },
  };
}

// const obj = foo();
// obj.bar(); // 20
// obj.baz(); // x in global object = undefined

// const obj2 = foo.call({ x: 30 });
// let y = obj2.bar;
// let x = obj2.baz;

// y(); // undefined
// x(); // 30

// obj2.bar(); // 20
// obj2.baz(); // 30

import React from "react";

const Task35 = () => {
  return <div>Task35</div>;
};

export default Task35;
