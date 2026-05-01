 
// 🍔 ვინ ყიდულობს ლანჩს?
  
function whoPays () {
const youPay =  ["Angela", "Ben", "Jenny", "Michael", "Chloe"];
let whoPays = Math.floor(Math.random() * youPay.length);
let namePays = youPay[whoPays];
console.log(`${namePays} is going to buy lunch today!`);
}
whoPays();


//while loop:
//https://www.99-bottles-of-beer.net/lyrics.html

function beer () {

let bier = 99;
while (bier > 1){
    console.log(`${bier} bottles of beer on the wall, ${bier} bottles of beer on the wall.`); 
      
bier--; 

if (bier > 1) {
    console.log(`Take one down and pass it around, ${bier} bottles of beer on the wall.`);
}
else if (bier > 0){
    console.log(`${bier} bottle of beer on the wall, 1 bottle of beer.
Take one down and pass it around, no more bottles of beer on the wall.`);
    
}
else {
    console.log(`
Take one down and pass it around, no more bottles of beer on the wall.`)
}
 
}
console.log(`No more bottles of beer on the wall, no more bottles of beer.
Go to the store and buy some more, 99 bottles of beer on the wall.`);
}

beer();


//ფიბონაჩის მიმდევრობა:
//https://drive.google.com/file/d/1g8vVtqhSj44vcElfc-HK0nMbecteW8Yg/view

function fibonacciGenerator (n) {


}

finonacciGenerator (3);

