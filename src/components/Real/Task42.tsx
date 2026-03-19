import React from "react";

/*
Имеется исходный массив плоских данных

Необходимо преобразовать его в структуру, где данные будут сгруппированы по одному из полей (кроме id)
Внутри сформированной группы должен лежать объект, ключами в которого должно стать поле (к примеру id)
Значением должен быть объект из исходного массива с соответствующем полем id, не включая само поле id
*/

// const data = [
//   { id: 1, age: 20, name: "Иван", country: "Russia" },
//   { id: 2, age: 20, name: "Дмитрий", country: "USA" },
//   { id: 3, age: 20, name: "Алексей", country: "Russia" },
//   { id: 4, age: 20, name: "Александр", country: "USA" },
//   { id: 5, age: 20, name: "Иван", country: "Russia" },
// ];

// interface IData {
//   id: number;
//   age: number;
//   name: string;
//   country: string;
// }

// interface IGroupByProps {
//   (data: IData[], filterGroup: string, filterField: string): unknown;
// }

// const groupBy: IGroupByProps = (data, filterGroup, filterField) => {
//   let groups = {};
//   data.forEach((item) => {
//     let { id, age, name, country } = item;
//     let filterBy = item[filterGroup];
//     let keyBy = item[filterField];
//     if (Object.keys(groups).includes(filterBy)) {
//       let exists = groups[filterBy];
//       exists = { ...exists, [keyBy]: { age, name, country } };
//       groups[filterBy] = exists;
//     } else {
//       groups = {
//         ...groups,
//         [filterBy]: {
//           [keyBy]: { age, name, country },
//         },
//       };
//     }
//   });
//   return groups;
// };

// // Должно получиться
// const result = {
//   Russia: {
//     1: { age: 20, name: "Иван", country: "Russia" },
//     3: { age: 20, name: "Алексей", country: "Russia" },
//     5: { age: 20, name: "Иван", country: "Russia" },
//   },
//   USA: {
//     2: { age: 20, name: "Дмитрий", country: "USA" },
//     4: { age: 20, name: "Александр", country: "USA" },
//   },
// };

// console.log(groupBy(data, "country", "id"), result);

const Task42 = () => {
  return <div>Task42</div>;
};

export default Task42;
