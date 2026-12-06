let addElem=document.getElementById("add");
let subElem=document.getElementById("sub");
let mulElem=document.getElementById("mul");
let divElem=document.getElementById("div");
let input1Elem=document.getElementById("input1");
let input2Elem=document.getElementById("input2");
let calElem=document.getElementById("calculate");
let outputElem=document.getElementById("output");
let selectedElem=null;
let selectedOperator='';
addElem.addEventListener("click", function(){
    if(selectedElem){
        addElem.style.backgroundColor="";
        addElem.style.color=""; 
    }
    selectedElem=addElem;
    selectedOperator=addElem.textContent;
    addElem.style.backgroundColor="blue";
    addElem.style.color="white";
})
subElem.addEventListener("click", function(){
    if(selectedElem){
        subElem.style.backgroundColor="";
        subElem.style.color=""; 
    }
    selectedElem=subElem;
    selectedOperator=subElem.textContent;
    subElem.style.backgroundColor="blue";
    subElem.style.color="white";
})
mulElem.addEventListener("click", function(){
    if(selectedElem){
        mulElem.style.backgroundColor="";
        mulElem.style.color=""; 
    }
    selectedElem=mulElem;
    selectedOperator=mulElem.textContent;
    mulElem.style.backgroundColor="blue";
    mulElem.style.color="white";
})
divElem.addEventListener("click", function(){
    if(selectedElem){
        divElem.style.backgroundColor="";
        divElem.style.color=""; 
    }
    selectedElem=divElem;
    selectedOperator=divElem.textContent;
    divElem.style.backgroundColor="blue";
    divElem.style.color="white";
})
calElem.addEventListener("click",function(){
    let valone=Number(input1Elem.value);
    let valtwo=Number(input2Elem.value);
    let ans;
    if(!valone||!valtwo){
        alert("Enter both numbers first");
        return;
    }
    switch(selectedOperator){
        case '+':
            ans=valone+valtwo;
            break;
        case '/':
            if(valtwo===0){
                outputElem.textContent("Cannot divide by zero");
                break;
            }
        outputElem.textContent=ans;
    }
})