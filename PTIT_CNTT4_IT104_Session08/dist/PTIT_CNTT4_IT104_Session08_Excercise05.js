function findFirstMatch(arr, predicate) {
    return arr.find(predicate);
}
const nums = [5, 9, 13, 20, 25];
const firstEvenNum = findFirstMatch(nums, num => num % 2 === 0);
console.log("Phiên bản 2 - Số chẵn đầu tiên:", firstEvenNum);
