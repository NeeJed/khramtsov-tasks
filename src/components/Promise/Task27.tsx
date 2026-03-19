import React from "react";

const Task27 = () => {
  const delay = (ms: number) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve("success");
      }, ms);
    });

  delay(1000).then(() => alert("Hello!"));
  return <div>Task27</div>;
};

export default Task27;
