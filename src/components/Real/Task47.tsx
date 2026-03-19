// Задача 1

// Реализовать функцию getMoney для банкомата, выдавшего купюры. На входе сумма, на выходе объект с количеством купюр по каждому номинал, при этом банкомат должен выдать минимальное количество банкнот.

// Доступные номиналы: 50, 100, 500, 1000, 5000р

interface IGetMoney {
  (amount: number): unknown;
}

const NOMINALS = [5000, 1000, 500, 100, 50];

const getMoney: IGetMoney = (amount) => {
  let remainder = amount;
  let result = NOMINALS.reduce((acc, item) => {
    const addNewPaper = (remainder: number) => {
      if (remainder < 0) return remainder + item;
      let currentNom = acc[item];
      if (currentNom) acc[item] = currentNom + 1;
      else acc[item] = 1;
      if (remainder - item >= 0) {
        return addNewPaper(remainder - item);
      } else return remainder;
    };

    if (remainder > 0) {
      remainder = addNewPaper(remainder - item);
      return acc;
    } else if (remainder < 0) {
      remainder += item;
      return acc;
    } else if (remainder === 0) return acc;
  }, {});
  return result;
};

interface IGetMoneyWithLimits {
  (amount: number, limits: { [number]: number }): unknown;
}

const getMoneyWithLimits: IGetMoneyWithLimits = (amount, limits = {}) => {
  let nominals = [5000, 2000, 1000, 500, 100, 50];
  let result = {};
  for (let nominal of nominals) {
    if (amount === 0) break;
    const limit = limits[nominal];
    const count = Math.min(Math.floor(amount / nominal), limit) || 0;
    amount = amount - count * nominal;
    if (count) {
      result[nominal] = count;
    }
  }
  return result;
};

// console.log(getMoney(6350)); // { 5000: 1, 1000: 1, 500: 0, 100: 3, 50: 1 }
// console.log(getMoneyWithLimits(8200, { 5000: 0, 2000: 2, 1000: 7, 100: 5 }));

import React from "react";

const Task47 = () => {
  return <div>Task47</div>;
};

export default Task47;
