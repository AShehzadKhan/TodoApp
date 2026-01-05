const inputBox = document.querySelector("#input-box");
const listContainer = document.querySelector("#list-container");
const addButton = document.querySelector("#add-button");

addButton.addEventListener("click", function(){
    if(inputBox.value === ""){
        alert("You must enter something");
    } else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
});

listContainer.addEventListener("click", function(evt){
    if(evt.target.tagName === "LI"){
        evt.target.classList.toggle("checked");
    } else if(evt.target.tagName === "SPAN"){
        evt.target.parentElement.remove();
    }
},false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}