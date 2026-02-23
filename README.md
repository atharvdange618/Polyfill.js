# Polyfill.js

A collection of custom polyfills for essential JavaScript Array methods.

This repository explores the internal workings of built-in JavaScript functions by implementing them from scratch. It serves as an educational resource to deeply understand how methods like `map`, `filter`, `reduce`, and others operate under the hood.

> 📖 **Read the deep dive:** Check out my blog post on [JavaScript Polyfills, Prototypes, and Method Binding: Recreating Array Methods](https://blog.atharvdangedev.in/posts/javascript-polyfills-prototypes-and-method-binding-recreating-array-methods) for in-depth explanations of the code provided in this repository.

## Implemented Methods

- `Array.prototype.myForEach`
- `Array.prototype.myMap`
- `Array.prototype.myFilter`
- `Array.prototype.myReduce`
- `Array.prototype.mySome`
- `Array.prototype.myEvery`
- `Array.prototype.myFlat`

## Getting Started

You can run the `index.js` file using Node.js or Bun to test out the polyfills:

```bash
bun index.js
# or
node index.js
```

## Example Usage

### `myForEach`

```javascript
const fruits = ["apple", "banana", "cherry"];
fruits.myForEach((fruit, index) => {
  console.log(`${index}: ${fruit}`);
});
// Output:
// 0: apple
// 1: banana
// 2: cherry
```

### `myMap`

```javascript
const numbers = [1, 2, 3];
const doubled = numbers.myMap((num) => num * 2);

console.log(doubled);
// Output: [2, 4, 6]
```

### `myFilter`

```javascript
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.myFilter((num) => num % 2 === 0);

console.log(evens);
// Output: [2, 4]
```

### `myReduce`

```javascript
const numbers = [1, 2, 3, 4];
const sum = numbers.myReduce((acc, curr) => acc + curr, 0);

console.log(sum);
// Output: 10
```

### `myFlat`

```javascript
const nestedArray = [1, [2, [3, 4]]];
const flattened = nestedArray.myFlat(2);

console.log(flattened);
// Output: [1, 2, 3, 4]
```
