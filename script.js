//1
 
let field1 = "Hello";
let field2 = "world";
if (field1 && field2 ) {
    console.log("Обидва поля заповнені");
} else {
    console.log("Не всі поля заповнені");
}

//2

let number1 = "20";
let number2 = "2";
let add = number1 + number2;
if (add >10) {
   console.log("Сума більша за 10");
} else {
    console.log("Сума менша або дорівнює 10");
}

//3

let text = "Da";
if (text.includes("JavaScript")) {
    console.log("Текст містить слово JavaScript");
} else {
    console.log("Текст не містить слово JavaScript");
}

//4

let number = 2;
if (number >10 && number<20) {
    console.log("Число входить в діапазон від 10 до 20");
} else {
    console.log("Число не входить в діапазон від 10 до 20");
}

//5

let name = "dada";
let gmail = "example@gmail.com";
let password = "1234567890";

let nameValid = name.length >=3;
let gmailValid = gmail.includes('@') && gmail.indexOf('.');
let passwordValid = password.length >=6;

if (nameValid && gmailValid && passwordValid){
    console.log("Перенаправлення на іншу сторінку");
} else {
    console.log("Помилка: неправильне заповнення");
}