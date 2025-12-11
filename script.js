// Задание 1
let number = prompt("Введите число: ");
if(number > 10) {
console.log("Число больше 10");
}
else {
   console.log("Число меньше или равно 10");
};


// Задание 2

let userConfirmed = confirm("Вы уверены, что хотите удалить?");
if (userConfirmed) {
   console.log("Файл удален.");
} else {
   console.log("Удаление отменено.");
};


// Задание 3
let age = prompt("Введите ваш возраст: ");
if(age < 18) {
    console.log ("Вы еще подросток")
};
if(age <= 35) {
    console.log ("Вы молодой взрослый")
};
if (age > 35) {
    console.log ("Вы взрослый")
};

// Задание 4
let number4 = Number(prompt("Введите число:"));
if (number % 2) {
    result = "Четное число";
} else {
    result = "Нечетное число";
}
console.log(result);

// Задание 5
let day = prompt("Введите день недели от 1 до 7:");
let today;
switch(day) {
    case "1":
    today = "Понедельник";
    break;
    case "2":
    today = "Вторник";
    break;
    case "3":
    today = "Среда";
    break;
    case "4":
    today = "Четверг";
    break;
    case "5":
    today = "Пятница";
    break;
    case "6":
    today = "Суббота";
    break;
    case "7":
    today = "Воскресенье";
    break;
    default:
    today = "Некорректное значение.";
}
console.log(today);

// Задание 6
let a = prompt("Введите первое число:");
let b = prompt("Введите второе число:");

if (a === b) {
  console.log("Числа равны");
} else {
  console.log(a > b ? "Первое число больше" : "Второе число больше");
}

// Задание 7
let seasons = prompt("Введите номер месяцы от 1 до 12:");
let season;
switch(seasons) {
    case "12":
    season = "Зима";
    break;
    case "1":
    season = "Зима";
    break;
    case "2":
    season = "Зима";
    break;

    case "3":
    season = "Весна";
    break;
    case "4":
    season = "Весна";
    break;
    case "5":
    season = "Весна";
    break;

    case "6":
    season = "Лето";
    break;
    case "7":
    season = "Лето";
    break;
    case "8":
    season = "Лето";
    break;


    case "9":
    season = "Осень";
    break;
    case "10":
    season = "Осень";
    break;
    case "11":
    season = "Осень";
    break;
    
    default:
    season = "Некорректное значение.";
}
console.log(season);