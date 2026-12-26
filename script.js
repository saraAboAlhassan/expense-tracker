 


// class names the CSS already styles:
// li     -> "expense-item"
// button -> "delete-btn"
// body   -> "dark" (for dark mode)

let formEl = document.querySelector("#expense-form")
let inputTitle = document.querySelector("#title")
let inputAmount = document.querySelector("#amount")
let categorySel = document.querySelector("#category")
let addBtn = document.querySelector("#add-btn")
let total = document.querySelector("#total")
let filterSelect = document.querySelector("#filter")
let ul = document.querySelector("#expense-list")
let clearBtn = document.querySelector("#clear-btn")
let themeBtn = document.querySelector("#theme-btn")
let array = JSON.parse(localStorage.getItem("expenses"))  || []

function createExpense(data) {
  let newEle = document.createElement("li")
  let newBtn = document.createElement("button")
  
  newEle.textContent = `${data.title} - ${data.amount} EGP - ${data.category}`
  newEle.classList = "expense-item"
  newEle.dataset.id = data.id
  newEle.dataset.category = data.category 
  newBtn.textContent = "Delete"
  newBtn.classList = "delete-btn"
   newBtn.addEventListener("click", function () {
    let parentEle = this.parentElement
    let getId = Number(parentEle.dataset.id)
    let fil = array.filter(i =>{
      return i.id !== getId
    })

  array = fil  
  localStorage.setItem("expenses", JSON.stringify(array))
    parentEle.remove()
  updateTotal()
  })
  updateTotal()

newEle.appendChild(newBtn)
ul.appendChild(newEle)
}


array.forEach(element => {
  createExpense(element)
});

addBtn.addEventListener("click", function (e) {
  e.preventDefault()
  if(inputTitle.value.trim() === "" || inputAmount.value <= 0){
    return
  }
  let obj = {
    id: Date.now(),
    title: inputTitle.value ,
    amount: Number(inputAmount.value),
    category: categorySel.value,
    
  }
  array.push(obj)
  localStorage.setItem("expenses", JSON.stringify(array))
  
createExpense(obj)
inputTitle.value = ""
inputAmount.value = ""
filterSelect.value = "All"

 let lis = document.querySelectorAll(".expense-item")
  lis.forEach(ele => {
    ele.classList.remove("hidden")
  })
  localStorage.setItem("filter", filterSelect.value)
})

if (localStorage.getItem("filter")) {
  filterSelect.value = localStorage.getItem("filter")
   applyFilter()
}

function applyFilter() {
   let lis = document.querySelectorAll(".expense-item")
  lis.forEach(ele => {
   
   if (filterSelect.value === "All" || ele.dataset.category === filterSelect.value) {
    ele.classList.remove("hidden")
   } else {
    ele.classList.add("hidden")
   }
   
  })
}

filterSelect.addEventListener("change",  () => {
  applyFilter()
  localStorage.setItem("filter", filterSelect.value)
})

clearBtn.addEventListener("click", () => {
  if (confirm("Clear all expenses?")) {
    array = []
    localStorage.removeItem("expenses")
    total.textContent = 0
    ul.innerHTML = ""
  }
})


function updateTotal() {
  let sum = 0
  array.forEach(el => {
  sum += el.amount
 
});
total.textContent =  sum
}


if (localStorage.getItem("mood")) {
 document.body.classList.add("dark") 
  
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark")
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("mood", "dark")
  } else {
    localStorage.removeItem("mood")
  }
})