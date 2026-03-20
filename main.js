function checkAge(){
    let age = document.getElementById("userAge").value;
    
    if (Number(age)>=18){
        document.getElementById("statusAns").innerHTML="Status: You're elgible to vote";
    } else {
        document.getElementById("statusAns").innerHTML="Status: You're ineligble to vote";
    }
}