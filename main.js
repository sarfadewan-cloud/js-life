document.getElementById("date").innerHTML = new Date().toDateString();

setInterval( ()=>{
    document.getElementById("time").innerHTML = new Date().toLocaleTimeString();
}

)


// login

function sarfa(){
    let a = document.getElementById("uname").value;
    let b = document.getElementById("password").value;
    
    if( a !== "" && b !== ""){
        window.alert("Successful")
    }
    else{
        window.alert("Please all Fill Up")
    }

}

// signup

function text(){
    let a = document.getElementById("name").value;
    let b = document.getElementById("email").value;
    let c = document.getElementById("number").value;
    let d = document.getElementById("password").value;
    
    if( a !== "" && b !== "" && c !== "" && d !== ""){
        window.alert("Successful")
    }
    else{
        window.alert("Please all Fill Up")
    }

}