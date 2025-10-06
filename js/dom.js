// dom manipulation ---used in selecting elements from html and make new
// changes to the web page

// in dom manipulation, you type codes on the html page. 
//give the element a class or id name then go to javascript and dictate
// what kind of styling you want to effect on the code

// in dom manipulation you can use either let or const



// single element selector ---- selects just one item at a time and its 
//target at selecting only ID
let header = document.getElementById('header')
const container = document.getElementById('container')


// query selector ----selects both element  eg h2,  a class eg java 
//and id at thesame time

let h2 = document.querySelector('h2')
let just = document.querySelector('.java')
let jilt = document.querySelector("#june")

// this set of lines of codes here is the second step in implementing the 
//first statements that has to do with let or const

header.style.color = 'blue'
header.style.background = "black"
header.style.padding = "20px"
header.style.textAlign = "center"
header.style.marginTop = "0"

container.style.display = "flex"

h2.style.fontSize = "50px"

jilt.style.background = "red"

just.style.color = "yellow"




 // query selector all----- multiple element selector
//  const para = document.querySelectorAll('.p')
//  para.style.color = "red"


const jen = document.querySelector('ul')

// creating an element---- if you want to add another element into ana
// existing element

let jab = document.createElement('li')
jab.textContent = "services"
jen.appendChild(jab)

// adding attributes ----the attribute that was added is list. 
//an attribute is a class or id name. in this line of code all we 
//did here was to create an id name called list. this id name is not on 
//the html page. so if you create AN ID OR CLASS NAME ON JAVASCRIPT YOU 
//CAN ACTUALLY CALL IT ON CSS AND IT WILL IMPLEMENT THE Necessary sstyling

jab.setAttribute("id", 'list')

// adding a class ---here you give a class name in a css page first. 
//meanwhile this class name does not exist on the html page so while 
//using java script you can call the class name on css and it will answer
// based on the styling on css
const fact = document.querySelector('h5')
fact.classList.add("min")


// // removing a class
// fact.remove('min')----- this is the code to input if you want to
// remove a class



// displaying result in the dom

const tip = document.querySelector('#print')
let num1 = 20
let num2 = 30

let total = num1 + num2

tip.textContent = total

// EVENT LISTENERS

//how to make when you click on a button something pops up 
const today = document.querySelector('#event')

today.addEventListener("click", function(){
    alert("wOW you just clicked me")
})

// how to make once you hover on a button something pops up
const tomorrow = document.querySelector('#evente')

tomorrow.addEventListener("mouseover", function(){
    alert("wOW you just clicked me")
})

// how to target a button and it will highlight a text that is on its own 
const put = document.querySelector('#fact')

put.addEventListener("mouseover", function(){
})

const jet = document.querySelector('#truth')

put.addEventListener("mouseover", function(){
    jet.style.color= "red"
})

// how to change a text content in a button
const bat = document.querySelector('#stop')
bat.addEventListener("mouseover", function(){

bat.textContent = "I was just moused over"
})


// onclick --performs one function at a time

// this is used to change the background colour of a button
function test(){
    document.querySelector("#unstop").style.background = "blue"
}


