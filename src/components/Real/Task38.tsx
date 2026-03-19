// /*
// Нужно написать чистый читаемый код Рассчитать оплату за проживание в отеле с учетом рабочих и праздничных дней

// Функция может принимать 2 аргумента

//     Количество ночей проживания в отеле (обязательный параметр)
//     Дата заселения (необязательный параметр). Если значение не указано, то отсчет ведется от текущего дня

//     Стоимость проживания в будние дни (с понедельника по пятницу) стоит 1500 руб
//     Стоимость проживания в выходные дни (суббота, воскресенье) стоит 2200 руб
// */

// interface IPrices {
//   weekday: number;
//   holiday: number;
// }

// const prices: IPrices = {
//   weekday: 1500,
//   holiday: 2200,
// };

// function bookingCalculate(days: number, date: Date = new Date()) {
//   let result = 0;
//   const firstDayNumber = date.getDay();
//   // console.log(
//   //   firstDayNumber === 0 || firstDayNumber === 6 ? "С выходного" : "С рабочего"
//   // );
//   for (let i = firstDayNumber; i < firstDayNumber + days; i++) {
//     if (i / 7 > 1) {
//       if (
//         i - 7 * Math.floor(i / 7) === 0 ||
//         i - 7 * Math.floor(i / 7) === 6 ||
//         i - 7 * Math.floor(i / 7) === 7
//       ) {
//         result += prices.holiday;
//         // console.log("holiday");
//       } else {
//         result += prices.weekday;
//         // console.log("weekday");
//       }
//     } else {
//       if (i === 0 || i === 6 || i === 7) {
//         result += prices.holiday;
//         // console.log("holiday");
//       } else {
//         result += prices.weekday;
//         // console.log("weekday");
//       }
//     }
//     // console.log(i, result);
//   }
//   // console.log("---------------------", result);
//   return result;
// }

// console.log(bookingCalculate(7)); // 11900
// console.log(bookingCalculate(3, new Date("2023-11-10"))); // 5900

// console.log(bookingCalculate(4, new Date("2025-11-23"))); // 6700
// console.log(bookingCalculate(14, new Date("2025-11-24"))); // 23800

// console.log(bookingCalculate(1, new Date("2023-11-11"))); // 2200
// console.log(bookingCalculate(2, new Date("2023-11-12"))); // 3700
// console.log(bookingCalculate(5, new Date("2025-11-28"))); // 8900
// console.log(bookingCalculate(10, new Date("2025-12-01"))); // 16400
// console.log(bookingCalculate(0)); // 0

import React from "react";

const Task38 = () => {
  return <div>Task38</div>;
};

export default Task38;
