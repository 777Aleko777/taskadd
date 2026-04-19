let conteiner = document.querySelector(".conteiner")
let list = document.querySelector(".list")
let chaildList = document.querySelector(".chaildlist")
let inp = document.querySelector(".inp1")
let addBtn = document.querySelector(".btn1")
let doneBtn = document.querySelector(".btn2")
let removeBtn = document.querySelector(".btn3")

addBtn.addEventListener("click", () =>{
    let newLi = document.createElement("li")

    newLi.innerHTML = '<input class = "inp1">  <button class="btn3">X</button>'

    newLi.querySelector('.btn3').addEventListener('click',() =>{
        newLi.style.display = "none"
    })
    
    list.append(newLi)
})

doneBtn.addEventListener("click", () =>{
    let text = inp.value
    let text1 = document.createElement("input")
    text1=text
    



    

    
    conteiner.append(text1)
})