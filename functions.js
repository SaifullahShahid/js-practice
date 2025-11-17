// function printGreet (){
//     console.log("Hello")
// }
// function printName(name){
//     console.log("Name is",name)
// }
// const add = function(a,b){
//     console.log(a+b)
// }
// const subtract = (a,b) => {
//     console.log(a,"-",b,"is")
//     console.log(a-b)
// }
// // printGreet()
// // printName("Saif")
// // add(2,5)
// // subtract(5,3)

// const numbers = [1,2,3,4,5]
// const doubled = numbers.map(num => {
//     const d= num*2
//     return d
// })
// console.log(doubled)

// const squared = numbers.map(num => {
//     const d = num*num
//     return d
// })
// console.log(squared)

const arr = [
    {name:"Saif",age:21,salary:"50,000"},
    {name:"Dev",age:49,salary:"600,000",title:"SDE"}
]
const names = arr.map(obj => obj.name)
console.log(names)

const adults = arr.filter(obj => obj.age>30)
console.log(adults)