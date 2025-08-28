// program 1
var age = 23;
var name1 = "vijay";
var mobile = "7207541493";
var bool = true;
var gender = "male";
console.log(name1, age, mobile, gender);
//program 2
function calculateArea(length, width) {
    if (width != undefined) {
        return length * width;
    }
    else {
        return length * length;
    }
}
var L = 10;
var W = 12;
console.log(calculateArea(L, W));
// program 3
function getFactorial(num) {
    if (num == 1) {
        return 1;
    }
    return num * getFactorial(num - 1);
}
var num = 5;
console.log(getFactorial(num));
// program 4
function getGrade(score) {
    if (score >= 90 && score <= 100) {
        return "A";
    }
    else if (score >= 75 && score <= 89) {
        return "B";
    }
    else if (score >= 50 && score <= 74) {
        return "C";
    }
    else
        return "D";
}
var score = 86;
console.log(getGrade(score));
