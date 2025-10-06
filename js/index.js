// all the codes written here when you open it on live server you 
//wouldnt see anything untill you right click and then click on inspect 
//and then click on the console tab.

// JAVASCRIPT

// Introduction to javascript
// Variables
// operators
// data types


// how to display variables in js. when you want to display a variable 
//in js . you could make use of:

// let
// const
// var . though var is no longer in use. eg of var illustration is given below

// var name = "Vivian";
// console.log(name);


// Variables

// the variable "let" can be reassigned i.e you can call name1 more 
//than one and give it a different value and it will effect on the 
//console page in the inspect page. initially we gave name 1 mike and 
//then we stated that name 1 is also mike
let name1 = "Mike";
console.log(name1);

name1 = "Philip";
console.log(name1);


// Constant variables cannot be reassigned . i.e as you have given a cons 
//age of 20, you cant say let age be equal to 30. it will not effect 
//because const means that the value is constant and cannot change.
const age = "20";
console.log(age);

// Variable naming convention i.e tghere are strict rules when you want
// to name a variable

// they are

// variables cant start with a number
// variables can start with a dollar sign

// snake case naming convention. eg of snake naming convention is written below. 
let first_name = "vivian"

//  camelcase naming convention an eg is given below . the first letter is a small 
//letter but subsequent first letter in each word will have to be a capital letter
let firstNameIs = "Emmanuel"
// the code below helps in stating what type of value is within the quote 
//sign. thus Emmanuel is a string. check your console on the inspect view 
//on the webpage and it will state its a string
console.log(typeof(first_name));

// Operators

// Types of Operators

// Arithimetic operators include
// addition
// substraction
// division
// multiplication

let num1 = 20
let num2 = 30

console.log(num1 + num2)

// or

let num3 = 30
let num4 = 40

let total = num3 + num4;
console.log(total);

// Assignment operator
// = the equal to sign is ana assignment operator
// +=
// +*

// eg
let num5 = 30
let num6 = 40

num5 += num6
// is still thesame thing as what is below
num5 = num5 + num6   
// this implies that num5 will serve as a variable name as well as seen below within the console.log

console.log(num5);

// Comparison Operator

// == ----- equal to
// === ----strictly equal to
// > ---- greater than
// >= ---- greater than or equal to
// > -----  less than
//  <= ---- less than or equal to
// != ----- not equal to

let number = 50
let number2 = 60

let compare = number == number2
console.log(compare);

let number3 = 50
let number4 = 50

let compare1 = number3 == number4
console.log(compare1);


let number5 = 50
let number6 = "50"

let compare2 = number5 === number6
console.log(compare2);
// in the example above number 5 is not strictly equal to number 6 because 
//number 6 is a sting due to the quotation mark that it has. but if the 
//comparison was ust to check if num5 is equal to numb6 the answer will be 
//true becaus e they are both number 50 and we are not strictly asking if 
//its a string or boolean etc

let number7 = 70
let number8 = 50

let compare3 = number7 > number8
console.log(compare3);

// Logical Operator
// || ---- means Or
// && ---- means and


let need = "House"
let want = "Car"

let comp = need == "House" || want == "ship"

console.log(comp);
// in the example above where we are comparing if need is strictly equal
// to house or want is strictly equal to ship. the answer is true because 
//one of the options are correct which want is equql to house


//data types

//strings are those things you find within a double or single quote eg "1"
//boolean anything that shows true or false on the console/inspect page
//arrays are used in holding more than one data


//string methods how to use a string

// eg below gives an illustration on how you can convert a text within a 
//string into Capital letters or small letters

let method = "I am a programmer"

console.log(method.toUpperCase());
console.log(method.toLowerCase());

//length i.e if you want to know the length of the string i.e the total number of content in the string

console.log(method.length);

// indexOf i.e index of a particular string i.e the position of the string

console.log(method.indexOf("p")); 
// the code above means the letter p in th I am a programmer. what number is it in the whole sentence


// replace

console.log(method.replace('programmer', 'web developer'));

//arrays --- arrays holds more than one content

let programmer = ['Python', 'Java', 'Php', 'Ruby']

// array methods

//pop --- used in removing the last item

programmer.pop()

console.log(programmer);

//shift ---- used in removing the first item

programmer.shift()

console.log(programmer);

//push ----used to add an extra value from the front into the array

programmer.push('HTML')

console.log(programmer);

//unshift--- used to add an extra value from the back into the array

programmer.unshift('CSS')

console.log(programmer);

//reverse

programmer.reverse()

console.log(programmer);



//Conditional statements

// this has to do with if, else and switch

// how to use if and else
let my_age = 18;

if (my_age == 18){
console.log('Yes, thats true');
}else{
    console.log('No, its not');
}

let myAge = 19;

if (myAge == 18){
console.log('Yes, thats true');

}else if(myAge < 18){
    console.log('No, its not');
}else{
    console.log('None');
}

// the third statement in the code above which is"else in the console.log" 
//means that if the number is neither strictly equal to or greater than 18,
// then you should input whatever the else says


let weather = "Rainy"

if(weather == "Rainy"){
console.log('It is raining');
}else if(weather == 'Sunny'){
    console.log('The sun is too much')
}else if (weather == "Cloudy"){
    console.log('the weather is cool');
}else{
    console.log("None is correct");
}


//switch
// how to use switch
let wether = "rainy";

switch(wether){
    case 'rainy':
        console.log('yes its raining');
        break;
        case 'sunny':
            console.log('its hot outside');
            break;
            case 'cloudy':
                console.log('its cool');
}


let wethere = "thunder";

switch(wethere){
    case 'rainy':
        console.log('yes its raining');
        break;
        case 'sunny':
            console.log('its hot outside');
            break;
            case 'cloudy':
                console.log('its cool');
                default:
                    console.log('its neither, raianing or cloudy');
}



//DATE
// how to print out date in full eg.thursdat,25th july 2019 on console in inspect page
let date =  new Date()
console.log(date);


// how to print out todays date only. eg. 25th .it wont include month, year and all
let dated =  new Date().getDate()
console.log(dated);


//functions ----  used to create reuseable codes

function myFunc(){
    let add = 20 + 20
    return add
}
console.log(myFunc());
console.log(myFunc());

// function with parameters

function details(firstname, lastname){
    console.log("My first name is " + firstname + " My last name is " + lastname);

}

details("Michael", "Joe")
details("Ruth", "Peter")

// loops ---- used for continuity of a particular code. it never ends

// for loop ---- initialization, condition, increment
// while loop


//for loop -- the first statement which is let i=1 is called initialization . 
//the second statement i<=10 is called condition while i++ means increment . 
//this means in summary that let i be equal to 1 , then let i be greater than
// or equal to 10. then i++ means let it strt increasing or counting from 
//number 1 to 10
for(let i = 1; i<= 10; i++){
    console.log(i);
}

//while loop

let p = 0

while(p <= 10){
    console.log(p);
    p++
}

// example2

let r = 2

while(r <= 10){
    console.log( " Number " + r);   
    r++
}

// in the example 2 you will notice there is a point 
//where we wrote ("number" + r)--this is called constantination, which means 
//the joining of a variable to a string. variable is r while "number" is a
// string


// example3
// an array is used to hold so many elements in one bracket

let array = [1, 4, 5, 6, 7, 8]

for(let i = 0; i < array.length; i++){
    console.log(array[i]);
}

// in example 3, the conditional statement is that i should be less than 
//the array lenght and the array lenght means you should list all the 
//numbers in the array


// example4
let arrays = ["Emeka", "Mike", "Toli"]

for(let i = 0; i < arrays.length; i++){
    console.log(arrays[i]);
}




