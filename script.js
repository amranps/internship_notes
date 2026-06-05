console.log("Gmrngg");

var a =10;
console.log(a)
var a =20;
console.log(a)
var a =30;
console.log(a)
a=30;
console.log(a)
let num = 35;
console.log(num)
num=38;
console.log(num)
const pi = 3.14;
console.log(pi)

for(let i=0; i<5; i++){
    console.log(i);
}
let j = 0;
while(j<5){
    console.log(j);
    j++;
}
let k = 0;
do{
    console.log(k);
    k++;
}while(k<5)


    let age=18;
if(age <= 18){
    console.log("vote")
}else{
    console.log("Note Vote")
}
let marks = 85;
if(marks >= 90){
    console.log("Grade A")
}else if(marks >= 80){
    console.log("Grade B")
}else if(marks >= 70){
    console.log("Grade C")
}else{
    console.log("Grade D")
}

let day = 8;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wedneday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
}


let arr = [1,2,3,4,5];
console.log(arr);
console.log(arr.length);
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);
console.log(arr[4]);

for(let i=0; i < arr.length; i++){
    console.log(arr[i]);
}

arr.push(6);
console.log(arr);
arr.pop();
console.log(arr);
arr.shift();
console.log(arr);
arr.unshift(0);
console.log(arr);
arr.splice(2,0,10);
console.log(arr);
arr.splice(2,1);
console.log(arr);


function add(a,b){
    return a+b;
}
console.log(add(10,20));
console.log(add(5,15));

let subtract = function(a,b){
    return a-b;
}
console.log(subtract(20,10));
console.log(subtract(15,5));

let multiply = (a,b) => {
    return a*b;   
}
console.log(multiply(10,20));
console.log(multiply(5,15));

let divide = (a,b) => a/b;
console.log(divide(20,10));
console.log(divide(15,5));

function greet(name,callback){
    console.log("Hello" + name);
    callback();
}
function sayGoodbye(){
    console.log("Goodbye");
}
greet("abc", sayGoodbye);

let person ={
    name: "Arun",
    age : 25,
    city: "Chennai"
}
console.log(person);

let student ={
    name: "Arun",
    age : 25,
    city: "Chennai",
    marks:{
        maths:90,
        science:85,
        english:80
    }
}
console.log(student);



let employee ={
    name: "Arun",
    age : 25,
    city: "Chennai",
    getDetails: function(){
        return this.name +"is"+
    this.age+"years old and lives in"
    +this.city;
    }
}

console.log(employee);
console.log(employee.getDetails());


employee.salary = 50000;

console.log(employee);
employee.age = 26;
console.log(employee);
delete employee.city;
console.log(employee);

setTimeout(function(){
    console.log("This is a delayed message");
},2000);

let count = 0;
let interval = setInterval(function(){
    console.log("Count:" + count);
    count++;
    if(count > 5){
        clearInterval(interval);
    }
},1000);


let numbers = [1,2,3,4,5];
let squares = numbers.map(function(num){
    return num * num;
});
console.log(squares);


let evenNumbers = numbers.filter(function(num){
    return num % 2 === 0;
});
console.log(evenNumbers);


let sum = numbers.reduce(function(total, num){
    return total + num;
}, 0);
console.log(sum);