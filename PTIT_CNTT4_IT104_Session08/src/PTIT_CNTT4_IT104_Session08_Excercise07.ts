function flatten<T>(arr: T[][]): T[] {
    return arr.reduce((acc, curr) => acc.concat(curr), []);
}

const numMatrix = [[1, 2], [3, 4], [5, 6]];
console.log(flatten(numMatrix)); 

const fruitMatrix = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(fruitMatrix)); 
