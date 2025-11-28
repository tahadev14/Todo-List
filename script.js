const inputBox = document.getElementById('input-box')
const listcontainer = document.getElementById('list-contanier')
function AddTask() {
    if (inputBox.value === '') {
        alert("you must write somthin!")
    } else {
        let li = document.createElement('li')
        li.innerHTML = inputBox.value;
        listcontainer.appendChild(li)
        let span = document.createElement("span")
        span.innerHTML = '\u00d7'
        li.appendChild(span)
    }
    inputBox.value = ''
    saveData()
    // 

   
    // 
}
//  function searchOnEnter(event) {
//     if (event.key === "Enter") {   // اگر Enter دبا ہو
//         searchTodo();              // تو سرچ والا فنکشن چل جائے
//     }
// }

// function searchTodo() {
//     const query = document.getElementById("input-box").value;
//     console.log("Searching:", query);

//     // یہاں اپنی To-Do لسٹ کو فلٹر کریں
//     // مثال:
//     // const result = todos.filter(item => item.includes(query));
//     // console.log(result);
// }
listcontainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData()
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove()
        saveData()
    }
}, false);

function saveData() {
    localStorage.setItem("data", listcontainer.innerHTML)
}


function showTask() {
    listcontainer.innerHTML = localStorage.getItem("data")
}
showTask()




