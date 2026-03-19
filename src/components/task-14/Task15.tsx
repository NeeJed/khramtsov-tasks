import React from "react";

const Task15 = () => {
  const findUnique = (array: number[]) => {
    const set = new Set(array);
    let result = Array.from(set).map((num) => {
      return [...array].filter((item) => item === num).length === 1;
    });
    console.log("Array: ", array);
    let indexUnique = result.indexOf(true);
    console.log("::unique value: ");
    return indexUnique !== -1 ? Array.from(set)[indexUnique] : null;
  };

  console.log(findUnique([2, 2, 1, 1, 3, 3, 5]));
  console.log(findUnique([5, 5, 5, 5, 1]));
  console.log(findUnique([2, 2, 2, 2]));
  console.log(findUnique([8, 6, 3, 1, 6, 8, 5, 6, 7, 6, 5, 1, 3]));
  console.log(findUnique([12, 1, 2, 1, 10, 2, 12]));
  console.log(findUnique([0, 1, 1, 9, 3, 9, 3]));

  return <div>Task15</div>;
};

export default Task15;
