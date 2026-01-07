// question 01
// var multiDimensional = [];
// multiDimensional[0] = [1,2,3];
// multiDimensional[1] = [4,5,6];
// multiDimensional[2] = [7,8,9];
// console.log(multiDimensional);

// question 02
// var multiArray = [];
// multiArray[0] = [0,1,2,3];
// multiArray[1] = [1,0,1,2];
// multiArray[2] = [2,1,0,1];
// console.log(multiArray);

// question 03
// for (var i = 1; i<=10; i++ ) {
//     console.log(i);
// }



// question 04
// var numberTable = parseInt(prompt("Enter any number you want a table of"));
// var lengthOfTable = parseInt(prompt("enter the length of table"));
// for (var i = 1; i <= lengthOfTable; i++) {
//     var result = numberTable * i;
//     console.log(numberTable + " x " + i + " = " + result);
// }

// question 05
// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// for (var i = 0; i < fruits.length; i++) {
//         console.log("ELements at index " + i + " is " + fruits[i]);
// }

// question 06

// a
// for (var i = 0; i <= 15; i++) {
//     console.log(i);
// }

// b
// for (var i = 15; i >= 0; i-- ) {
//     console.log(i);   
// }

// c
// for (var i = 0; i <= 20; i++ ) {
//     if ( i % 2 === 0) {
//     console.log(i); }
// }

// d
// for (var i = 0; i < 20; i++) {
//     i = i+1
//     console.log(i);
// }

// e
// for ( i = 2; i <= 20; i++  )
//     if (i % 2 === 0) {
//         console.log(i+"k");
// }

// question 07
// var bakeryItem = ["cake", "apple pie", "cookie", "chips", "patties"];
// var askUser = prompt("Welcome to ABC bakery \n" + bakeryItem , "Tell us what you want sir?");
// if (bakeryItem.includes(askUser)) {
//     var index = bakeryItem.indexOf(askUser);
//     console.log(askUser + "is available at index " + index + " in our bakery");
// } else {
//     console.log("We are sorry", askUser , "is not available in our bakery");
// }

// question 08
// var array = [24, 53, 78, 91, 12];
// var largest = array[0];

// for (var i = 1; i < array.length; i++ ) {
//     if ( array[i] > largest) {
//       largest = array[i]
//     }
// }
// console.log("The largest number is " + largest);

// question 09
// var array = [24, 53, 78, 91, 12];
// var smallest = array[0];

// for (var i = 1; i < array.length; i++ ) {
//     if ( array[i] < smallest) {
//       smallest = array[i]
//     }
// }
// console.log("The smallest number is " + smallest);

// question 10
// for (var i = 5; i<=100; i++) {
//     if (i % 5 == 0) {
//         console.log(i);
        
//     }
// }