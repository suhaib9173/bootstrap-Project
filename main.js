const span=document.querySelector("h2 span");
const data=localStorage.getItem("name");
if(localStorage.getItem("name")!=null){
    span.textContent=data;
}else{
    span.textContent="user";
}