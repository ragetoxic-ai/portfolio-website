function welcome(){

alert("Welcome to my Portfolio Website!");

}

const btn=document.getElementById("themeBtn");

btn.onclick=function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

btn.innerHTML="☀ Light Mode";

}

else{

btn.innerHTML="🌙 Dark Mode";

}

}

document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been received.");

this.reset();

});