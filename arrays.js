const [x,...y] = [1,2,3,4]
console.log(x)
console.log(y)
y.push(5)
console.log(x.toString())

y.unshift(1)
console.log(y)


const z = [...y,6,7,8,]
console.log(z)

for (let i=0; i<z.length;i++){
    console.log(z[i])
}
