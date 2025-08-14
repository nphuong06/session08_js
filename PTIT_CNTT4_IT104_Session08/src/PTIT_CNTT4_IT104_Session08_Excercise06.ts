function findElement<T>(arr: T[], value: T): T | undefined {
    return arr.find(item => item === value);
}

const numList = [1, 3, 5, 7, 9];
const foundNumber = findElement(numList, 5);
console.log("Tìm số 5:", foundNumber); 

const names = ["Alice", "Bob", "Charlie"];
const foundName = findElement(names, "Bob");
console.log("Tìm tên 'Bob':", foundName); 

const notFound = findElement(numList, 8);
console.log("Tìm số 8:", notFound); 
