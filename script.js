let counter = 0;



function changeTheme(mode){

    document.body.className = mode;

}



function welcome(){

    let name = prompt("Enter Your Name");

    document.getElementById("name").innerHTML =
    "Welcome " + name;

}



function countClick(){

    counter++;

    document.getElementById("counter").innerHTML = counter;

}



document.addEventListener("keydown", function(event){

    document.getElementById("key").innerHTML =
    event.key;

});


window.addEventListener("scroll", function(){

    document.getElementById("scrollMsg").innerHTML =
    "You are scrolling";

});



function windowInfo(){

    document.getElementById("window").innerHTML =
    "Inner Height: " + window.innerHeight +
    "<br>Outer Height: " + window.outerHeight;

}