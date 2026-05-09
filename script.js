const input = document.getElementById('input')
// const submit_btn = document.getElementById('btn')
const ul = document.getElementById("todos")

const count = document.getElementById('count')


    const todos = JSON.parse(localStorage.getItem("todo")) || []

function renderTodos(){
    ul.innerHTML =""

    for(let i = 0; i < todos.length; i++){
            const li =document.createElement('li')
    const checkbox =document.createElement('input')
    checkbox.type ='checkbox' 
    checkbox.checked = todos[i].completed

    const p = document.createElement('p')
    p.textContent = todos[i].task
    p.classList.toggle("completed", todos[i].completed)  

    checkbox.addEventListener('input', () => {
    p.classList.toggle('completed')

    todos[i].completed = !todos[i].completed
            localStorage.setItem("todo", JSON.stringify(todos))


    renderTodos()
    }) 

    const btn = document.createElement('button')
    btn.classList.add('delete-btn')
    const crossImg = document.createElement('img')
    crossImg.setAttribute('src', './images/icon-cross.svg')
    btn.type = 'button'
    btn.appendChild(crossImg)
    btn.addEventListener('click', () => {

        todos.splice(i, 1)

        localStorage.setItem("todo", JSON.stringify(todos))

        renderTodos()
    })
    
    li.append(checkbox, p, btn)
    ul.append(li)
    
        count.textContent = todos.length  + "items left"
}

 }
    renderTodos()


    function AddTodo () {
            const trimmed = input.value.trim()

    if(trimmed.length === 0) { 
        return
    }
    
    todos.push({
        task:trimmed,
        completed:false
    })

    localStorage.setItem('todo', JSON.stringify(todos))

    renderTodos()

    input.value = ""
    }


// submit_btn.addEventListener('click', () => {
//     AddTodo()
// })


input.addEventListener('keypress', (event) => {
    if(event.key === "Enter"){
        AddTodo()

    }
})