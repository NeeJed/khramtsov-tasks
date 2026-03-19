// class Fruit {}

// Object.assign(Fruit.prototype, {
//   color: "red",
//   names: [],
//   addName(name) {
//     this.names.push(name);
//   },
// });

// const fruit1 = new Fruit();
// const fruit2 = new Fruit();

// fruit1.color = "yellow";

// fruit1.addName("banana");
// fruit1.addName("coconut");

// console.log("20:", fruit1.color, fruit2.color); // 20: yellow red
// console.log("21:", fruit1.names, fruit2.names); // 21: [banana, coconut] [banana, coconut]

// delete fruit2.names;

// console.log("24:", fruit2.names, Fruit.prototype.names); // 24: [banana, coconut] [banana, coconut]

// fruit2.names = [];
// fruit2.addName("apple");

// console.log("29:", fruit1.names, fruit2.names); // 29: [banana, coconut] [apple]

// console.log("31:", Fruit.prototype);
// console.log("32:", Fruit.prototype.constructor);
// console.log("33:", Fruit.prototype.constructor.prototype);
// console.log("34:", Fruit.prototype.constructor.prototype.prototype);

import React from "react";

const Task37 = () => {
  return <div>Task37</div>;
};

export default Task37;

/*
Код демонстрирует работу с прототипами в JavaScript, включая разделение свойств между экземплярами класса и влияние `Object.assign` на прототип. Класс `Fruit` пустой, но его прототип расширяется свойствами и методами. Важные нюансы:
- **Прототипные свойства**: `color`, `names` и `addName` добавлены в `Fruit.prototype` с помощью `Object.assign`. Это значит, что все экземпляры `Fruit` наследуют эти свойства, если у них нет собственных.
- **Разделение ссылок**: `names: []` — это один и тот же массив-объект в прототипе, поэтому изменения через один экземпляр влияют на всех, пока не будет установлено собственное свойство.
- **Собственные vs. прототипные свойства**: Когда вы устанавливаете `fruit1.color = 'yellow'`, это создаёт собственное свойство, переопределяющее прототипное. Метод `addName` использует `this.names`, что сначала ищет `names` у экземпляра, а затем в прототипе.
- **delete**: `delete fruit2.names` пытается удалить собственное свойство, но его нет, так что ничего не меняется.
- **Прототипная цепочка**: В конце кода исследуется цепочка прототипов через `constructor` и `prototype`.

### Предсказанные результаты консольных выводов

- **console.log('20:', fruit1.color, fruit2.color) // yellow red**
  - `fruit1.color` — собственное свойство ('yellow'), переопределяющее прототипное ('red').
  - `fruit2.color` — наследует из прототипа ('red').

- **console.log('21:', fruit1.names, fruit2.names) // ['banana', 'coconut'] ['banana', 'coconut']**
  - Оба экземпляра ссылаются на один прототипный массив `names: []`.
  - `fruit1.addName` пушит в этот общий массив.

- **console.log('24:', fruit2.names, Fruit.prototype.names) // ['banana', 'coconut'] ['banana', 'coconut']**
  - `delete fruit2.names` не удаляет ничего (собственного свойства нет), так что `fruit2.names` всё ещё ссылается на прототипный массив.
  - Прототипный массив не изменился.

- **console.log('29:', fruit1.names, fruit2.names) // ['banana', 'coconut'] ['apple']**
  - `fruit2.names = []` создаёт собственное свойство `names` для `fruit2` (новый пустой массив).
  - `fruit2.addName('apple')` пушит в собственный массив `fruit2`.
  - `fruit1.names` остаётся прототипным (неизменённым).

- **console.log('31:', Fruit.prototype) // {color: 'red', names: ['banana', 'coconut'], addName: f}**
  - Выводит объект прототипа с текущими значениями (массив изменён предыдущими вызовами).

- **console.log('32:', Fruit.prototype.constructor) // [Function: Fruit]**
  - `constructor` прототипа указывает на функцию-конструктор `Fruit`.

- **console.log('33:', Fruit.prototype.constructor.prototype) // {color: 'red', names: ['banana', 'coconut'], addName: f}**
  - `Fruit.prototype` — это прототип конструктора `Fruit`.

- **console.log('34:', Fruit.prototype.constructor.prototype.prototype) // {} (или Object.prototype с методами как toString)**
  - `Fruit.prototype` наследуется от `Object.prototype`, так что это базовый прототип объектов.
*/
