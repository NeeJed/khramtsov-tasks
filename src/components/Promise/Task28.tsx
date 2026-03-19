// const resolveFunc = async (val: number, timeout: number) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve(val);
//     }, timeout);
//   });
// };

// const rejectFunc = async (val: number, timeout: number) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       reject(val);
//     }, timeout);
//   });
// };

// const requests = [
//   resolveFunc(1, 100),
//   resolveFunc(2, 900),
//   resolveFunc(3, 800),
//   resolveFunc(4, 1500),
//   resolveFunc(5, 3500),
//   resolveFunc(6, 1500),
// ];

// const promiseAll = async (promises: Promise<unknown>[]): Promise<any> => {
//   return new Promise((resolve, reject) => {
//     const result = new Array(promises.length);
//     let finishedPromisesCount = 0;
//     for (let index in promises) {
//       promises[index]
//         .then((data) => {
//           finishedPromisesCount++;
//           result[index] = data;
//           if (promises.length === finishedPromisesCount) {
//             resolve(result);
//           }
//         })
//         .catch((data) => {
//           reject(data);
//         });
//     }
//   });
// };

// type ITempPromiseResult = {
//   status: "fulfilled" | "rejected";
//   data: unknown;
// } | null;

// const promiseSettled = async (promises: Promise<unknown>[]): Promise<any> => {
//   return new Promise((resolve, reject) => {
//     const result = new Array(promises.length);
//     let finishedPromisesCount = 0;
//     for (let index in promises) {
//       let tempPromiseResult: ITempPromiseResult = null;
//       promises[index]
//         .then((data) => {
//           tempPromiseResult = { status: "fulfilled", data };
//         })
//         .catch((data) => {
//           tempPromiseResult = { status: "rejected", data };
//         })
//         .finally(() => {
//           result[index] = tempPromiseResult;
//           finishedPromisesCount++;

//           if (promises.length === finishedPromisesCount) {
//             resolve(result);
//           }
//         });
//     }
//   });
// };

// promiseAll(requests).then(console.log).catch(console.error);

// promiseSettled(requests).then(console.log).catch(console.error);

import React from "react";

const Task28 = () => {
  return <div>Task28</div>;
};

export default Task28;
