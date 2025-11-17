const obj = {
    name: "Saif",
    age : 21,
    sayHello : function (){
        const a = 21
        return "Hello from Saif "+a.toString()
    },
    career: {}
}


const obj2 = {...obj}
obj2.name = "Dev"
obj2.age = 30
obj2.sayHello = function sayHello(){console.log("Hello from Dev")}
console.log(obj,obj2)
obj2.sayHello()
obj2.career.Job = "SDE"
console.log(obj,obj2)

const obj3 = JSON.parse(JSON.stringify(obj))
obj3.career.Job = "SQA"
obj3.Salary = 50000
console.log(obj3)
console.log(obj)
console.log(obj2)

for (let key in obj3){
    console.log(key,":",obj3[key])
}