let a = 10;
let b = 20;
console.log("Hello Saif");
let sum = a + b;
console.log("sum of a and b is "+sum);
let message = "sum of a and b is";
a = 20;
sum = a + b;
console.log(message+sum)

const name = "Saif"

var c;
c = 30;
console.log(c)

console.error("Error")
console.warn("warning")

console.log(`my name is ${name} and my age is 21`)


function test (){
    console.log(x)
    var x = 10
    console.log(x)
}


function typeCoercion(){
    const x = "123"
    const y = 4
    const res = x+y;
    if (Number.isNaN(res)){
        console.log("Not a number")
    }
    else{
        console.log(res)
    }
    
}

function typeConversion(){
    const x = "1"
    const y = 123.23
    const z = true
    console.log(Number(x)+y+Number(z))
}

typeConversion()

console.log(1==="1")