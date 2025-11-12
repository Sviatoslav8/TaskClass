//Task 1

// const button = document.getElementById("click-btn");
// const info = document.querySelector(".info");
// button.addEventListener("click", (e)=>{
//     info.textContent = `Type - ${e.type}\n` + `Tag name - ${e.target.tagName}\n` + `Coordinate X - ${e.clientX}, Y - ${e.clientY}\n` + `Time - ${new Date().toLocaleTimeString()}`;
//     button.style.backgroundColor = "magenta";
// });
// button.addEventListener("dblclick", (e)=>{
//     info.textContent = `Type - ${e.type}\n` + `Tag name - ${e.target.tagName}\n` + `Coordinate X - ${e.clientX}, Y - ${e.clientY}\n` + `Time - ${new Date().toLocaleTimeString()}`;
//     button.style.backgroundColor = "maroon";
// })
// button.addEventListener("contextmenu", (e)=>{
//     info.textContent = `Type - ${e.type}\n` + `Tag name - ${e.target.tagName}\n` + `Coordinate X - ${e.clientX}, Y - ${e.clientY}\n` + `Time - ${new Date().toLocaleTimeString()}`;
//     button.style.backgroundColor = "orange";
// })
// window.addEventListener("keydown", (e)=>{
//     info.textContent = `Type - ${e.type}\n` + `Tag name - ${e.target.tagName}\n` + `Name key - ${e.key}\n` + `Time - ${new Date().toLocaleTimeString()}`;
//     button.style.backgroundColor = "red";
//     button.style.border = "none";
// })

//Task 2

// class Car{
//     constructor(brand,model,year){
//         this.brand = brand;
//         this.model = model;
//         this.year = year;
//     }
//     displayInfo(){
//         console.log(`Brand - ${this.brand}\nModel - ${this.brand}\nYear - ${this.year}`);
//     }
//     drive(){
//         console.log("Рух розпочато");
//     }
// }

// const arrCar = [
//     new Car("Dodge","Challenger",2015),
//     new Car("Dodge","Viper",2006),
//     new Car("Chevrolet","Korvete",2005),
//     new Car("Porshe","Tyrbo S",2004),
//     new Car("Porshe","Cayman",2006),
//     new Car("Ford","Mustang",2019),
//     new Car("Ford","Focus",2015),
//     new Car("Dodge","Charger",1978),
//     new Car("BMW","M3 gtr",2003),
// ];

// arrCar.forEach(car =>{
//     car.displayInfo();
//     car.drive();
// });

//Task 3

// class Student{
//     constructor(name,age,grade){
//         this.name = name;
//         this.age = age;
//         this.grade = grade;
//     }

//     study(){
//         switch(this.grade){
//             case 1:
//             case 2:
//             case 3:
//             case 4:
//             case 5: console.log(`Студент ${this.name}, ваш вік - ${this.age} років, не відовідає вашим розумовим здібностям, потрібно сильно підтягнути оцінки!`);break;
//             case 6:
//             case 7:
//             case 8:
//             case 9: console.log(`Студент ${this.name}, на ваш вік - ${this.age} років я хочу бачити кращі результати, потрібно трішки підтягнути оцінки!`);break;
//             case 10:
//             case 11:
//             case 12: console.log(`Студент ${this.name}, у вашому віці - ${this.age} ви вчитесь відмінно, молодець!`);break;
//             default:alert("Error");break;
//         }
//     }
// }

// const arrStudents = [
//     new Student("Sviatik",17, 10),
//     new Student("Oleg",30, 6),
//     new Student("Olga",20, 3),
//     new Student("Neo",22, 12),
//     new Student("Homer",15, 2),
//     new Student("Erik",19, 9),
//     new Student("Edik",24, 11),
//     new Student("Harry",29, 7)
// ];

// arrStudents.forEach(student =>{
//     student.study();
// })

//Task 4

// class Book{
//     constructor(title,author,year){
//         this.title = title;
//         this.author = author;
//         this.year = year;
//     }
//     displayInfo(){
//         switch(this.author){
//             case "Shevchenko": console.log(`Книга ${this.title} написана у ${this.year} році, автор - ${this.author}`);break;
//             case "Franko": console.log(`Книга ${this.title} написана у ${this.year} році, автор - ${this.author}`);break;
//             case "Ukrainka": console.log(`Книга ${this.title} написана у ${this.year} році, автор - ${this.author}`);break;
//             case "Sumonenko": console.log(`Книга ${this.title} написана у ${this.year} році, автор - ${this.author}`);break;
//             default:console.log("Хороша книга");break;
//         }
//     }
// }

// const arrBooks = [
//     new Book("Kobzar","Shevchenko",1840),
//     new Book("Lisova pisnia","Ukrainka",1911),
//     new Book("Moisei","Franko",1905),
//     new Book("Taemnutsi shahivnytsi","Hadinets",2019),
//     new Book("Tusha i hrim","Sumonenko",1962),
// ];


// arrBooks.forEach(book =>{
//     book.displayInfo();
// })

//Task 5

// class Color{
//     constructor(color){
//         this.color = color;
//     }

//     showInfo(){
//         console.log(`Color - ${this.color}`)
//     }
// }

// class Circle extends Color{
//     constructor(color,radius){
//         super(color);
//         this.radius = radius;
//     }
//     showInfo(){
//         super.showInfo();
//         console.log(`S = ${Math.PI * (this.radius * this.radius)}\nP = ${2 * Math.PI * this.radius}`);
//     }
// }

// class Rectangle extends Color{
//     constructor(color,a,b){
//         super(color);
//         this.a = a;
//         this.b = b;
//     }
//     showInfo(){
//         super.showInfo();
//         console.log(`S = ${this.a * this.b}\nP = ${2 * (this.a + this.b)}`);
//     }
// }

// const rectangle = new Rectangle("red", 20, 10);
// rectangle.showInfo();
// const circle = new Circle("black", 10);
// circle.showInfo();