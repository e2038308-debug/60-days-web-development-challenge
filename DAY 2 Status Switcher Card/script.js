let card= document.getElementById("container");
let text= document.getElementById("t1");
let button1=document.getElementById("btn1");
button1.addEventListener("click",function(){
    card.classList.toggle("active-theme");
    // text.textContent="dark theme";
    // console.log(text);
    if(card.classList.contains("active-theme")){
    text.textContent="dark theme";
    console.log(text);  
    }
    else
   {text.textContent="light theme";
    console.log(text); }
});

let status1=document.getElementById("t2");
let button2=document.getElementById("btn2");
button2.addEventListener("click", function(){
    if(status1.textContent==="Active"){
        status1.textContent="Inactive";
        console.log(status1);
    }
    else{
        status1.textContent="Active";
        console.log(status1);}
});