// class EventEmitter {
//   private events: Record<string, Function[]> = {};
//   on(eventName: string, listener: Function) {
//     if (!this.events[eventName]) {
//       this.events[eventName] = [];
//     }
//     this.events[eventName].push(listener);
//   }

//   off(eventName: string, listener: Function) {
//     if (this.events[eventName]) {
//       this.events[eventName] = this.events[eventName].filter(
//         (eventListener) => eventListener !== listener
//       );
//     }
//   }

//   emit(eventName: string, ...args: any[]) {
//     if (this.events[eventName]) {
//       this.events[eventName].forEach((listener) => {
//         listener(...args);
//       });
//     }
//   }
// }

// // Пример использования
// const myEventEmitter = new EventEmitter();

// const greetListener = (name: string) => {
//   console.log(`Hello, ${name}!`);
// };

// myEventEmitter.on("greet", greetListener);
// myEventEmitter.emit("greet", "Alice"); // Output: Hello, Alice!

// myEventEmitter.off("greet", greetListener);
// myEventEmitter.emit("greet", "Bob"); // No output

import React from "react";

const Task48 = () => {
  return <div>Task48</div>;
};

export default Task48;
