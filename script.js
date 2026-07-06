

function showMessage(){

    setTimeout(function(){

        document.getElementById("msg1").innerHTML =
        "Hello! 3 Seconds Passed.";

    },3000);

}




let timeoutID;

function startTimeout(){

    document.getElementById("msg2").innerHTML="Waiting...";

    timeoutID = setTimeout(function(){

        document.getElementById("msg2").innerHTML =
        "5 Seconds Finished.";

    },5000);

}

function cancelTimeout(){

    clearTimeout(timeoutID);

    document.getElementById("msg2").innerHTML =
    "Timeout Cancelled.";

}




let count = 0;
let intervalID;

function startCounter(){

    clearInterval(intervalID);

    intervalID = setInterval(function(){

        count++;

        document.getElementById("counter").innerHTML = count;

    },1000);

}

function stopCounter(){

    clearInterval(intervalID);

}