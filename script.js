//Global scope
/*var numOfDrinks = 5;

var drinks = function () {
    var tea = 6 + numOfDrinks;
    console.log(tea);
};
drinks ();

if (numOfDrinks === 5) {
    var soda = "lemon-lime";
    console.log(soda);
}*/

//Function scope
/*var drinks = function () {
    var tea = 6 + numOfDrinks;
    console.log(tea);
};

console.log(tea);*/

//Block scope
/*var numOfDrinks = 5;

if (numOfDrinks === 5) {
    var soda = "lemon-lime";
    console.log(soda);
}

soda = "cola";
console.log(soda);*/

//Let within block scope
/*var numOfDrinks = 5;

if (numOfDrinks === 5) {
    let soda = "lemon-lime";
    console.log(soda);
}

//soda = "cola";
console.log(soda);*/

/*var numOfDrinks = 5;

if (numOfDrinks === 5) {
    let soda = "lemon-lime";
    console.log(soda);
}

//soda = "cola";
console.log(soda);*/

//Const
const numOfDrinks = 5;

const drinks = function () {
    const tea = 6 + numOfDrinks;
    console.log(tea);
};

drinks();
