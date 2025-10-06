// to make an effect happen, something like a transform effect in which
// when you click on the button the write up zooms out
//check dom.html for line of code
const pet = document.querySelector(".contain")
const pat = document.querySelector("#click")

pat.addEventListener("mouseover" , function(){
    pet.classList.add("active")
})

// that place that .add was written if you replace it with .toggle it will
// make the write up to zoom out and zoom in on its own

// how to create a button that when you click on it will take you to the 
//top of the screen
//check dom.css and dom.html for linking code
const tag = document.querySelector("#to-top")
tag.onclick = e =>{
    window.scrollTo(0,0)
}

window.addEventListener("scroll", function(){
    if(window.pageYOffset> 100){
        tag.classList.add("false")
    }else{
        tag.classList.remove("false")
    }
})