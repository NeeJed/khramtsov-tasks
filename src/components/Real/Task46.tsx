// Есть массив игроков. Нужно разделить их на тех, к кого есть команда и нет. Определяем наличие команды по полю squad.

// const players = [
//   { id: 2, squad: 1 },
//   { id: 3, squad: 1 },
//   { id: 4, squad: null },
//   { id: 5, squad: 2 },
//   { id: 6, squad: 1 },
//   { id: 7, squad: 2 },
//   { id: 8, squad: null },
//   { id: 9, squad: 2 },
// ];

// interface IPlayers {
//   id: number;
//   squad: number | null;
// }

// interface IResult {
//   playersWithSquad: number[];
//   playersWithoutSquad: number[];
// }

// const groupPlayersBySquad = (players: IPlayers[]) => {
//   const result: IResult = {
//     playersWithSquad: [],
//     playersWithoutSquad: [],
//   };
//   players.forEach((player) => {
//     if (typeof player.squad === "number") {
//       const playersWithSquad = result.playersWithSquad;
//       result.playersWithSquad = [...playersWithSquad, player.id];
//     } else {
//       const playersWithoutSquad = result.playersWithoutSquad;
//       result.playersWithoutSquad = [...playersWithoutSquad, player.id];
//     }
//   });
//   return [result.playersWithSquad, result.playersWithoutSquad];
// };

// const [playersWithSquad, playersWithoutSquad] = groupPlayersBySquad(players);
// console.log(playersWithSquad, playersWithoutSquad);

import React from "react";

const Task46 = () => {
  return <div>Task46</div>;
};

export default Task46;
