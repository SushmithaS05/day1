let firstname='Sushmitha';
let lastname='Shettigar';
console.log(firstname+lastname)

console.log(firstname.toLowerCase())
console.log(lastname.toLowerCase())
console.log(firstname.replace('Sushmitha','sush'))
console.log(firstname[0])
console.log(firstname.substring(0,4))

let fruits=['apple','banana','mango','orange','cherry','litchi','fig']

console.log(fruits)

fruits.push('pinapple')
console.log(fruits)

fruits.pop();
console.log(fruits)
fruits.shift()
fruits=fruits.filter((fruit)=>fruit !='banana')
console.log(fruits)
fruits=fruits.map((fruit)=>fruit!='cherry')
console.log(fruits)