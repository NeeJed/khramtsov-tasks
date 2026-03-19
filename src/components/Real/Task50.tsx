import React from "react";

const Task50 = () => {
  // class Queue {
  //   constructor(processTask, paralleledTasks, endCb) {
  //     this.tasks = [];
  //     this.workersNum = paralleledTasks;
  //     this.endCb = endCb;
  //     this.processTask = processTask;
  //     this.activeWorkers = 0;
  //   }

  //   add(task) {
  //     this.tasks.push(task);
  //   }

  //   async runWorker() {
  //     this.activeWorkers++;
  //     while (this.tasks.length > 0) {
  //       const task = this.tasks.shift();
  //       if (task) {
  //         await new Promise((resolve) => this.processTask(task, resolve));
  //       }
  //     }
  //     this.activeWorkers--;
  //   }

  //   async start() {
  //     const workers = Array.from({ length: this.workersNum }, () =>
  //       this.runWorker(),
  //     );
  //     await Promise.all(workers);
  //     if (this.tasks.length === 0) {
  //       this.endCb();
  //     }
  //   }
  // }

  // const processTask = (task: string, resolve) => {
  //   // время обработки задачи от 500 до 1000мс
  //   const workTime = 500 + Math.floor(Math.random() * 500);

  //   setTimeout(() => {
  //     console.log(task);
  //     resolve();
  //   }, workTime);
  // };

  // const paralleledTasks = 2;
  // const whenEmpty = () => console.log("Queue is empty");

  // const queue = new Queue(processTask, paralleledTasks, whenEmpty);

  // queue.add("task 1");
  // queue.add("task 2");
  // queue.add("task 3");
  // queue.start();

  /*
example output:
task 2
task 1
task 3
Queue is empty

* поскольку задачи обрабатываются
* разное количество времени, то при
* paralleledTasks > 1 вывод может быть
* не последовательным как тут: сначала
* успела выполниться task 2, а потом task 1
*/

  return <div>Task50</div>;
};

export default Task50;
