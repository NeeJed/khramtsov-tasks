// Какой должен быть результат
// result = {
//    "2017": [
//       "07-31",
//       "08-22"
//    ],
//    "2018": [
//       "01-01",
//       "02-22"
//    ]
// }

// const operations = [
//   { date: "2017-07-31", amount: "5422" },
//   { date: "2017-06-30", amount: "5220" },
//   { date: "2017-05-31", amount: "5365" },
//   { date: "2017-08-31", amount: "5451" },
//   { date: "2017-09-30", amount: "5303" },
//   { date: "2018-03-31", amount: "5654" },
//   { date: "2017-10-31", amount: "5509" },
//   { date: "2017-12-31", amount: "5567" },
//   { date: "2018-01-31", amount: "5597" },
//   { date: "2017-11-30", amount: "5359" },
//   { date: "2018-02-28", amount: "5082" },
//   { date: "2018-04-14", amount: "2567" },
// ];

// interface IOperations {
//   date: string;
//   amount: string;
// }

// function sortOperations(operations: IOperations[]) {
//   let operationsSorted = operations.sort((a, b) => {
//     const dateA = new Date(a.date);
//     const dateB = new Date(b.date);
//     return dateA - dateB;
//   });
//   const result = operationsSorted.reduce((acc, item) => {
//     const newYear = item.date.slice(0, 4);
//     const dateMMDD = item.date.slice(5, item.date.length + 1);

//     if (Object.keys(acc).includes(newYear)) {
//       const datesInYear = acc[newYear];
//       acc = { ...acc, [newYear]: [...datesInYear, dateMMDD] };
//     } else {
//       acc = { ...acc, [newYear]: [dateMMDD] };
//     }

//     return acc;
//   }, {});
//   return result;
// }

// console.log(sortOperations(operations));

import React from "react";

const Task44 = () => {
  return <div>Task44</div>;
};

export default Task44;
