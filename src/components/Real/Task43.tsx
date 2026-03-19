// Задача: получить таблицу по ролям + totalWeight:
// {
//   'сталь': { ids: [ 'ab', 'cd', 'fg' ], totalWeight: 8 },
//   'чугун': { ids: [ 'bc', 'de', 'ef' ], totalWeight: 11 },
// }

// const goods = [
//   { id: "ab", name: "Имя-01", type: "сталь", weight: 1 },
//   { id: "bc", name: "Имя-02", type: "чугун", weight: 2 },
//   { id: "cd", name: "Имя-03", type: "сталь", weight: 3 },
//   { id: "de", name: "Имя-04", type: "чугун", weight: 4 },
//   { id: "ef", name: "Имя-05", type: "чугун", weight: 5 },
//   { id: "fg", name: "Имя-06", type: "сталь", weight: "4" },
// ];

// type GoodsTypes = "чугун" | "сталь";

// interface IGoods {
//   id: string;
//   name: string;
//   type: GoodsTypes;
//   weight: number | string;
// }

// const getGoodsByType = (goods: IGoods[]): unknown => {
//   let result = goods.reduce((acc, item) => {
//     let { type, weight } = item;
//     if (Object.keys(acc).includes(type)) {
//       let currentType = acc[type];
//       let currentTypeIds = currentType.ids;
//       if (Array.isArray(currentTypeIds)) {
//         currentTypeIds = [...currentTypeIds, item.id];
//         currentType = {
//           ...currentType,
//           ids: currentTypeIds,
//         };
//         let newWeight = currentType.totalWeight + Number(weight);
//         currentType = {
//           ...currentType,
//           totalWeight: newWeight,
//         };
//         return (acc = { ...acc, [type]: { ...currentType } });
//       }
//     } else {
//       const newType = {
//         ids: [item.id],
//         totalWeight: Number(weight),
//       };
//       return (acc = { ...acc, [type]: { ...newType } });
//     }
//   }, {});

//   return result;
// };

// console.log(getGoodsByType(goods));

import React from "react";

const Task43 = () => {
  return <div>Task43</div>;
};

export default Task43;
