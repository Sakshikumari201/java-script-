// function expression
const fnc=function(){
  console.log("hello");
}
fnc();
//arrow function
const add=()=>{
  console.log("Arrow function");
}
add();
// argument and parameter in function
function hello(name){
  console.log(`hello ${name}`);
}
hello("sakshi");
hello("bhavni");
// default parameter
function defa(val1=1,val2=3){
  console.log(val1+val2);
}
defa(1,1)// if pass from call then it take call arg not default
// spread(...) 
function res(...val){
  console.log(val);
}
res(1,2,3,4,5,6,7);
// when you have to pass multiple arg then you need to make multiple parameter .. spread or rest solve this problem you only use ...val to get all arg

// first class function -> function ko values ki trh treat kr skte ho in one word you can treat function as a value
function ab(val){
  val();
}
ab(function (){
  console.log("hey");
});
// high order function is a function which return function or accept function as a parameter
// pure and impure function
// pure function can not change the value of outer var
// impure function chnage the val of outer var
// clousure=> a function which return another function and return function always use the variable of parent function 
function par(){
  const a=12;
  return function(){
    console.log(a);
  }
}
// lexical scoping






// Hoisting => you can call a function before declaration  you cant do hoisting in function expression 
hos();
function hos(){
  console.log("hoisting concept");
}