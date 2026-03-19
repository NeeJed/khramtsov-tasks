import React from "react";

interface IPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const Task29 = () => {
  const fetchData = async (ids: number[]): Promise<IPost[]> => {
    const res = ids.map((id) =>
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then((res) =>
        res.json()
      )
    );
    const response = await Promise.all(res);
    return response;
  };

  fetchData([1, 2, 3])
    .then((value) => console.log(value))
    .catch((err) => console.log(err));

  return (
    <div>
      Task29
      <hr />
      <div>
        <br />
      </div>
    </div>
  );
};

export default Task29;
