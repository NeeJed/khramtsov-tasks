// Есть массив массивов. Первый массив - значения, второй массив - ключи

// const data1 = [
//   [1, 2, 3, 4, 5, 6, 7, 8],
//   ["name1", "name2", "name3", "name4", "name5", "name6", "name7", "name8"],
// ];

// // Нужно сделать объект такой структуры:

// // const result = {
// //     name1: 1,
// //     name2: 2,
// //     name3: 3,
// //      ...
// //     name8: 8,
// // }

// type DATA = (number[] | string[])[];

// const createObjectFromArrayOfArrays = (data: DATA) => {
//   const values = data[0];
//   const keys = data[1];
//   const result = keys.reduce((acc, key, index) => {
//     acc[key] = values[index];
//     return acc;
//   }, {});
//   return result;
// };

// console.log(createObjectFromArrayOfArrays(data1));

import React from "react";

const Task45 = () => {
  return <div>Task45</div>;
};

export default Task45;
