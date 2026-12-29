function rectangle(length,breadth){
    return length*breadth 
}
    console.log(rectangle(4,5))
2
function checkprofit(revenue,expenses)
{
    if(revenue>expenses)
        return "profitable"
    else
        return"not profitable"
}
console.log(checkprofit(2000,5000))
3
function checkcharacter(string)
{
    if(string>="a"&&string<="b")
        return "small letter"
    else if(string>="A"&&string<="B")
        return "capital letter"
    else
        return "not a character"
}
console.log(checkcharacter("a"))
4
function checktype(value)
{
    if(typeof value=="number")
        return "number"
    else if(typeof value=="string")
        return "string"
    else
        return "neither number or string"
}
console.log(checktype(7))
5
function isprime(n)
{
    if(typeof n !="number")
        return "enter a primenumber"
    else if(n<=1)
        return "not a prime number"
let count=0
for(let i=1;i<=n;i++)
{
    if(n % i == 0){
        count++}
}
if(count == 2)
    return"prime"
else 
    return "not a prime"
 
}
console.log(isprime(7))
6
function typefinder(value)
{
    return typeof(value)
}
console.log(typefinder("a"))
7
function triangl(height,breadth){
     return 1/2*breadth*height
 }
     console.log(triangl(4,5))
function greatnumber(a,b)
{
    if(a==b)
        return"they are equal"
    else if(a>b)
        return "a is greater"
    else
        return "b is greater"
}
console.log(greatnumber(4,5))
8
function add()
{
    console.log(add.name)
}
add()
function sub()
 {
   return "hellow"
 }
 console.log(sub.name)
10
function arrowfunction(name){
    return "hellow name"

}
console.log(arrowfunction("mouni"))
function isEven(num) {
        return num % 2 === 0}
        console.log(isEven(4))
function add(a,b)
{
    return a + b
    
}
function sub(a,b)
{
    return a - b
    
}
function mul(a,b)
{
    return a * b
    
}
function performOperation(a,b,operation)
{

        return operation(a,b)
   }
console.log(performOperation(5, 3, add))      // 8
console.log(performOperation(5, 3, sub)) // 2
console.log(performOperation(5, 3, mul)) // 15

