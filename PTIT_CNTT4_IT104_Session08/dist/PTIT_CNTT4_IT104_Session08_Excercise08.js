function partialUpdate(obj, updates) {
    return Object.assign(Object.assign({}, obj), updates);
}
const person1 = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person1, { age: 31 }));
const person2 = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person2, { name: 'Bob', job: 'Designer' }));
