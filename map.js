const map = new Map()
map.set("Key","value")
map.set("age",21)
map.set(1,"one")
console.log(map.get("age"))
map.delete(1)
console.log(map.size)

for (const values in map){
    console.log(values)
}