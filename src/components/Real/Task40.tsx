import React from "react";

// interface IFormat {
//   (el: { id: number }, index: number): string;
// }

// interface ICustomMapProps {
//   (
//     array: {
//       id: number;
//     }[],
//     format: IFormat
//   ): string[];
// }

// const customMap: ICustomMapProps = (array, format) => {
//   let result = [];
//   for (let i = 0; i < array.length; i++) {
//     const formattedEl = format(array[i], i);
//     console.log("formatted element: ", formattedEl);
//     result.push(formattedEl);
//   }
//   return result;
// };

// const array = [{ id: 1 }, { id: 2 }];
// const format: IFormat = (el, index) => `${el.id}|${index}`;
// const formattedArray = customMap(array, format);
// console.log(formattedArray);

// /* -------------------- */

// Array.prototype.customMap = function (format) {
//   let result = [];
//   for (let i = 0; i < this.length; i++) {
//     const formattedEl = format(this[i], i);
//     console.log("formatted element: ", formattedEl);
//     result.push(formattedEl);
//   }
//   return result;
// };

// const formattedArrayByProto = array.customMap(format);
// console.log(formattedArrayByProto);

const Task40 = () => {
  return <div>Task40</div>;
};

export default Task40;
