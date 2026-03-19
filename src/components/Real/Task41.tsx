import React from "react";

/*

    1. Вернуть объект с ключами type из массива, значение - массив элементов с таким type
    2. Вернуть объект с ключами type, а значение - объект вида {count: количество, weight: суммарный вес}

*/

// interface IArr {
//   type: string;
//   weight: number;
// }

// const arr = [
//   { type: "banana", weight: 32 },
//   { type: "apple", weight: 24 },
//   { type: "kiwi", weight: 55 },
//   { type: "banana", weight: 44 },
//   { type: "orange", weight: 5 },
//   { type: "kiwi", weight: 91 },
// ];

// const groupByType = (arr: IArr[]) => {
//   let types = Array.from(new Set(arr.map((item) => item.type)));
//   let result = {};
//   types.forEach((type) => {
//     result[type] = [];
//   });
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < types.length; j++) {
//       if (arr[i].type === types[j]) {
//         result[types[j]] = [...result[types[j]], arr[i].weight];
//       }
//     }
//   }
//   return result;
// };

// console.log(groupByType(arr));

// /* ---------- */
// // 2

// const groupByTypeWithCount = (arr: IArr[]) => {
//   let types = Array.from(new Set(arr.map((item) => item.type)));
//   let result = {};
//   types.forEach((type) => {
//     result[type] = {
//       weight: 0,
//       count: 0,
//     };
//   });
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < types.length; j++) {
//       if (arr[i].type === types[j]) {
//         result[types[j]].weight =
//           Number(result[types[j]].weight) + Number(arr[i].weight);
//         result[types[j]].count = Number(result[types[j]].count) + 1;
//       }
//     }
//   }
//   return result;
// };

// console.log(groupByTypeWithCount(arr));

const Task41 = () => {
  return <div>Task41</div>;
};

export default Task41;
