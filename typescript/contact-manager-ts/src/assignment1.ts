// program 1
let age:number = 23;
var name1:string ="vijay";
let mobile : any = "7207541493";
let bool:boolean = true;
const gender:string = "male";

console.log(name1,age,mobile,gender);

//program 2

function calculateArea(length:number, width?:number): number {
   if(width != undefined){
    return length*width;
   }
   else{
    return length*length;
   }
}
let L:number = 10;
let W:number = 12;
console.log(calculateArea(L,W));

// program 3
function getFactorial(num:number) :number{
    if(num==1){
        return 1;
    }
    return num*getFactorial(num-1);
}
let num:number = 5;
console.log(getFactorial(num));

// program 4

function getGrade(score:number):string{
    if(score >= 90 && score<=100){
        return "A";
    }
    else if(score >= 75 && score<=89){
        return "B";
    }
    else if(score >= 50 && score<=74){
        return "C";
    }
    else
        return "D";
}
let score:number = 86;
console.log(getGrade(score));