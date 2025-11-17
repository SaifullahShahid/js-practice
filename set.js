// const mySet = new Set()
// const arr = [2,3,4]
// mySet.add(1)
// mySet.add(...arr)
// console.log(mySet.has(1))

// const arr3 = Array.from(mySet)
// console.log(arr3)

// console.log(arr3.includes(2))

const array = []
for (let i=0; i<1000000; i++){
    array[i] = i
}
console.time("Array");

console.log (array.includes(999999))

console.timeEnd("Array")



const set = new Set();
for (let i = 0; i < 1000000; i++) {
    set.add(i);
}
console.time("set");

console.log(set.has(999999)); // true

console.timeEnd("set");
