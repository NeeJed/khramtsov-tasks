import React from "react";

const Task51 = () => {
  // вызов функции sum с двумя значениями через (param1, param2) и (param1)(param2) способами с использованием каррирования

  // Это ТОЛЬКО для кэрри-функции; для обоих видов не подойдёт!
  // const carryFunction = (f: Function) => {
  //   return function (a: number) {
  //     return function (b: number) {
  //       return f(a, b);
  //     };
  //   };
  // };

  // function summarize(a: number, b: number) {
  //   return a + b;
  // }

  // const sum = carryFunction(summarize);

  // Рабочий вариант для обоих вариантов
  // const sum = (val1: number, val2: number) => {
  //   if (val2) {
  //     return val1 + val2;
  //   }
  //   return (_val2: number) => val1 + _val2;
  // };

  // console.log(sum(1, 2));
  // console.log(sum(1)(2));

  return <div>Task51</div>;
};

export default Task51;
