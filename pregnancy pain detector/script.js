
function kmtomiles(km){
    var miles = km * 0.621371
    console.log(miles)

}
kmtomiles(100)


function degreetofahrenheit(degree){
    let fahrenheit = (degree * 9/5) + 32
    console.log(fahrenheit)
}
degreetofahrenheit(30)
    

function kgstopounds(kg){
    let pounds = kg * 2.20462
    console.log(pounds)
}
kgstopounds(77)

function simpleinteresttocalculator(p, r, t){
    let simpleinterest = (p * r * t) / 100
    console.log(simpleinterest)
}
simpleinteresttocalculator(100, 5, 3)

function calculateBMI(weight, height) {
    let bmi = weight / (height * height);
    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    return "BMI: " + bmi.toFixed(2) + " | Category: " + category;
}
console.log(calculateBMI(45, 1.6));


function calculateAge(age) {
  return {
    years: age,
    months: age * 12,
    days: age * 365,
    hours: age * 365 * 24
  };
}

let result = calculateAge(20);
console.log(result);

