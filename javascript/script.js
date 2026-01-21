console.log("Hello students")

//array

// let arr=[123,4545,57,64,34,23, "hello"]  //contiguous way to store data

// let obj={  //object
//     name:"Alex",
//     age:43,
//     location:"Sydney"
// }

// let obj2={  //object
//     name:"Bob",
//     age:43,
//     location:"Sydney"
// }

// obj.name="John"
// console.log(obj.name)

// console.log(document)


// const para=document.getElementById("para"); //return single element
// para.textContent="This is updated one"
// para.style.color="green"

const para=document.getElementsByClassName("para"); //return HTML Collection
// para[0].textContent="This is updated one"
// para[1].style.color="green"
console.log(para)
// const para=document.querySelector(".para"); //return single element
// para.textContent="This is updated one"
// para.style.color="green"

// const para2=document.querySelectorAll(".para"); //return NodeList
// para2[0].innerText="This is updated one"
// para2[1].style.color="green"
// console.log(para2)

// const arr=[12,345,56,4,34,5,32]

// const newArr=arr.forEach((ele)=>console.log(ele))


// const container=document.querySelector(".container")
// container.innerHTML="<h1>This is a heading</h1>"
// container.style.backgroundColor="gray"
// console.log(container)

// function popup(){
//     alert("You have clicked the button")
// }

// const btn=document.querySelector("button")
// btn.classList.add("btn")
// // btn.classList.remove("btn")
// btn.addEventListener('click',popup)

// function showMessage(event){
//     console.log(event.type)
//     alert("Button clicked!")
// }

// const button=document.getElementById("btn")
// const StopButton=document.getElementById("stop")

// button.addEventListener('click',showMessage)

// StopButton.addEventListener('click',function(){
//     button.removeEventListener('click',showMessage)
// })


// function popup(event){
//     console.log(event.key)
//     alert("You have clicked the button")
// }

// const btn=document.querySelector("button")
// btn.classList.add("btn")
// // btn.classList.remove("btn")
// // btn.addEventListener('keydown',popup)
// btn.addEventListener('keyup',popup)

// const form=document.querySelector("form")
// form.addEventListener('submit',function(event){
//     event.preventDefault()
//     console.log("Form Submitted")
// })

// const div=document.querySelector(".container")
// const div2=document.querySelector(".outer")
// const btn=document.querySelector("button")


// div.addEventListener('click',()=>{console.log("Div")},true)
// div2.addEventListener('click',()=>{console.log("Div2")},true)
// btn.addEventListener('click',()=>{console.log("Button")},true)

console.log("New Code")

