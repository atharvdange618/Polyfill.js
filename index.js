// You can read in-depth explainations on my blog
// https://blog.atharvdangedev.in/posts/javascript-polyfills-prototypes-and-method-binding-recreating-array-methods

/**
 * A polyfill is code that implements a feature on browsers that don't support
 * it natively. It's like creating a substitute ingredient when you're missing
 * something in your kitchen it should taste the same, even if made differently.
 */

// Universal Polyfill Pattern that I feel everyone should follow

Object.defineProperty(Array.prototype, "myMethod", {
  value: function (callback, thisArg) {
    // 1. Validate context
    if (this == null) {
      throw new TypeError("Called on null or undefined");
    }

    // 2. Validate callback
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    // 3. Convert to object
    const arr = Object(this);

    // 4. Iterate with proper handling
    for (let i = 0; i < arr.length; i++) {
      // Skip holes in sparse arrays
      if (i in arr) {
        callback.call(thisArg, arr[i], i, arr);
      }
    }
  },
  enumerable: false, // native methods are non-enumerable
  writable: true,
  configurable: true,
});

// forEach()

Object.defineProperty(Array.prototype, "myForEach", {
  value: function (callback, thisArg) {
    if (this == null) {
      throw new TypeError(
        "Cannot read property 'myForEach' of null or undefined",
      );
    }

    if (typeof callback !== "function") {
      throw new TypeError(callback + " is not a function");
    }

    const arr = Object(this);

    for (let i = 0; i < arr.length; i++) {
      if (i in arr) {
        callback.call(thisArg, arr[i], i, arr);
      }
    }
  },
  enumerable: false,
  writable: true,
  configurable: true,
});

// Usage Example:
// const fruits = ["apple", "banana", "cherry"];
// fruits.myForEach((fruit, index) => {
//   console.log(`${index}: ${fruit}`);
// });
// Output:
// 0: apple
// 1: banana
// 2: cherry

// Map()

Object.defineProperty(Array.prototype, "myMap", {
  value: function (callback, thisArg) {
    if (this == null) {
      throw new TypeError("Cannot read property 'myMap' of null or undefined");
    }

    if (typeof callback !== "function") {
      throw new TypeError(callback + " is not a function");
    }

    const arr = Object(this);
    const result = [];

    for (let i = 0; i < arr.length; i++) {
      if (i in arr) {
        result[i] = callback.call(thisArg, arr[i], i, arr);
      }
    }

    return result;
  },
  enumerable: false,
  writable: true,
  configurable: true,
});

// Usage Example:
// const numbers = [1, 2, 3];
// const doubled = numbers.myMap((num) => num * 2);
// console.log(doubled); // [2, 4, 6]

// Filter()

Object.defineProperty(Array.prototype, "myFilter", {
  value: function (callback, thisArg) {
    if (this == null) {
      throw new TypeError(
        "Cannot read property 'myFilter' of null or undefined",
      );
    }

    if (typeof callback !== "function") {
      throw new TypeError(callback + " is not a function");
    }

    const arr = Object(this);
    const result = [];

    for (let i = 0; i < arr.length; i++) {
      if (i in arr) {
        if (callback.call(thisArg, arr[i], i, arr)) {
          result.push(arr[i]);
        }
      }
    }

    return result;
  },
  enumerable: false,
  writable: true,
  configurable: true,
});

// Usage Example:
// const numbers = [1, 2, 3, 4, 5];
// const evens = numbers.myFilter((num) => num % 2 === 0);
// console.log(evens); // [2, 4]

// Reduce()

Object.defineProperty(Array.prototype, "myReduce", {
  value: function (callback, initialValue) {
    if (this == null) throw new TypeError();
    if (typeof callback !== "function") throw new TypeError();

    const arr = Object(this);
    let accumulator;
    let startIndex;

    if (arguments.length > 1) {
      accumulator = initialValue;
      startIndex = 0;
    } else {
      if (arr.length === 0) {
        throw new TypeError("Reduce of empty array with no initial value");
      }
      accumulator = arr[0];
      startIndex = 1;
    }

    for (let i = startIndex; i < arr.length; i++) {
      if (i in arr) {
        accumulator = callback(accumulator, arr[i], i, arr);
      }
    }

    return accumulator;
  },
  enumerable: false,
  writable: true,
  configurable: true,
});

// Usage Example:
// const numbers = [1, 2, 3, 4];
// const sum = numbers.myReduce((acc, curr) => acc + curr, 0);
// console.log(sum); // 10

// Some()

Object.defineProperty(Array.prototype, "mySome", {
  value: function (callback, thisArg) {
    if (this == null) throw new TypeError();
    if (typeof callback !== "function") throw new TypeError();

    const arr = Object(this);

    for (let i = 0; i < arr.length; i++) {
      if (i in arr) {
        if (callback.call(thisArg, arr[i], i, arr)) {
          return true;
        }
      }
    }

    return false;
  },
  enumerable: false,
  writable: true,
  configurable: true,
});

// Usage Example:
// const numbers = [1, 2, 3, 4];
// const hasNegative = numbers.mySome((num) => num < 0);
// console.log(hasNegative); // false

// Every()

Object.defineProperty(Array.prototype, "myEvery", {
  value: function (callback, thisArg) {
    if (this == null) throw new TypeError();
    if (typeof callback !== "function") throw new TypeError();

    const arr = Object(this);

    for (let i = 0; i < arr.length; i++) {
      if (i in arr) {
        if (!callback.call(thisArg, arr[i], i, arr)) {
          return false;
        }
      }
    }

    return true;
  },
  enumerable: false,
  writable: true,
  configurable: true,
});

// Usage Example:
// const numbers = [2, 4, 6];
// const allEven = numbers.myEvery((num) => num % 2 === 0);
// console.log(allEven); // true

// Flat()

Object.defineProperty(Array.prototype, "myFlat", {
  value: function (depth = 1) {
    if (this == null) throw new TypeError();

    const flatten = (arr, currentDepth) => {
      const result = [];

      for (let i = 0; i < arr.length; i++) {
        if (!(i in arr)) continue;
        const value = arr[i];

        if (Array.isArray(value) && currentDepth > 0) {
          result.push(...flatten(value, currentDepth - 1));
        } else {
          result.push(value);
        }
      }

      return result;
    };

    return flatten(Object(this), depth);
  },
  enumerable: false,
  writable: true,
  configurable: true,
});

// Usage Example:
// const nestedArray = [1, [2, [3, 4]]];
// const flattened = nestedArray.myFlat(2);
// console.log(flattened); // [1, 2, 3, 4]
