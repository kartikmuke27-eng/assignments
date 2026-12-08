
// primitives data types in javascript



let num = 10;
   let  num1 = 20.5;

console.log(num);
console.log(typeof num);
console.log(num1);
console.log(typeof num1);


let firstName = "kartik";
let lastName = "kumar";

console.log("The first name is "+firstName," and the last name is "+lastName);
console.log(typeof firstName);

console.log(`The first name is ${firstName} and the last name is ${lastName}`);



// Non-primitive data types in javascript


// before objects, arrays and functions are non-primitive data types in javascript

let carName = "BMW";
let carModel = "X5";
let carColor = "Black";

console.log("The car name is "+carName," and the car model is "+carModel," and the car color is "+carColor);

let car = {
    name: "BMW",
    model: "X5",
    color: "Black"
};

console.log("The car name is "+car.name," and the car model is "+car.model," and the car color is "+car.color);
console.log(typeof car);
console.log(car);


// Array is a collection of similar data types in javascript

// before arrays, objects are non-primitive data types in javascript

let meat ="chicken";
let vegetables = "carrot";
let fruits = "apple";

let price1 = 200;
let price2 = 100;
let price3 = 50;

//After arrays, objects are non-primitive data types in javascript

let items = ["chicken","carrot","apple"];
let prices = [200,100,50];
let itemsAndPrices = [["chicken",200],["carrot",100],["apple",50]];

console.log("The items are "+items[0]+", "+items[1]+" and "+items[2]);
console.log("The prices are "+prices[0]+", "+prices[1]+" and "+prices[2]);
console.log("The items and prices are "+itemsAndPrices[0][0]+" and "+itemsAndPrices[0][1]+", "+itemsAndPrices[1][0]+" and "+itemsAndPrices[1][1]+", "+itemsAndPrices[2][0]+" and "+itemsAndPrices[2][1]);



//setTimeout is a function in javascript which is used to execute a function after a specified time interval

let foodPrice = new Set();
 foodPrice.add(200);
 foodPrice.add(100);
 foodPrice.add(50); 
 console.log("The food prices are "+foodPrice);