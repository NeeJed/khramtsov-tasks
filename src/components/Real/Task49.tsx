// Посты
// [{
//     "userId": 1,
//     "id": 1,
//     "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
//     "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
// }]

// Комментарии
//     [{
//     "postId": 1,
//     "id": 1,
//     "name": "id labore ex et quam laborum",
//     "email": "Eliseo@gardner.biz",
//     "body": "laudantium enim quasi est quidem magnam voluptate ipsam eos\n tempora quo necessitatibus\ndolor quam autem quasi\nreiciendis et nam sapiente accusantium"
// }]

// Пользователи
//     [{
//     "id": 1,
//     "name": "Leanne Graham",
//     "username": "Bret",
//     "email": "Sincere@april.biz",
//     "phone": "1-770-736-8031"
// }]

// Выходной формат данных (посты):
//     [{
//     "id": 1, // id поста
//     "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit", // title поста
//     "userName": "Leanne Graham",
//     "commentsCount": 10,
// }]

import React from "react";

const Task49 = () => {
  // interface Comment {
  //   postId: number;
  //   id: number;
  //   name: string;
  //   email: string;
  //   body: string;
  // }

  // interface Post {
  //   userId: number;
  //   id: number;
  //   title: string;
  //   body: string;
  // }

  // interface User {
  //   id: number;
  //   name: string;
  //   userName: string;
  //   email: string;
  //   phone: string;
  // }

  // interface AggregatedPost {
  //   id: number;
  //   title: string;
  //   userName: string;
  //   commentsCount: number;
  // }

  // const getPosts = async (): Promise<AggregatedPost[]> => {
  //   try {
  //     // Последовательные запросы вместо параллельных
  //     const postsResponse = await fetch(
  //       "https://jsonplaceholder.typicode.com/posts",
  //     );
  //     if (!postsResponse.ok) throw new Error("Posts fetch failed");

  //     const usersResponse = await fetch(
  //       "https://jsonplaceholder.typicode.com/users",
  //     );
  //     if (!usersResponse.ok) throw new Error("Users fetch failed");

  //     const commentsResponse = await fetch(
  //       "https://jsonplaceholder.typicode.com/comments",
  //     );
  //     if (!commentsResponse.ok) throw new Error("Comments fetch failed");

  //     const posts: Post[] = await postsResponse.json();
  //     const users: User[] = await usersResponse.json();
  //     const comments: Comment[] = await commentsResponse.json();

  //     const userMap = new Map(users.map((user) => [user.id, user.name]));
  //     const commentsCountMap = new Map<number, number>();

  //     comments.forEach((comment: Comment) => {
  //       const count = commentsCountMap.get(comment.postId) || 0;
  //       commentsCountMap.set(comment.postId, count + 1);
  //     });

  //     return posts.map((post) => ({
  //       id: post.id,
  //       title: post.title,
  //       userName: userMap.get(post.userId) || "Unknown",
  //       commentsCount: commentsCountMap.get(post.id) || 0,
  //     }));
  //   } catch (error) {
  //     console.error("Error fetching data:", error);
  //     return [];
  //   }
  // };

  // getPosts().then((res) => console.log(res));

  return <div>Task49</div>;
};

export default Task49;
