const correct_answer = document.querySelectorAll(".correct")
const wrong_answer = document.querySelectorAll(".wrong")

//Button
const next_1 = document.querySelector("#next_1")
const next_2 = document.querySelector("#next_2")
const done = document.querySelector("#done")

//Questions
const Q1 = document.querySelector(".question_1")
const Q2 = document.querySelector(".question_2")
const Q3 = document.querySelector(".question_3")


//Result
const result_page = document.querySelector(".result_page")

let result = document.querySelector("#result")

let score = 0

correct_answer.forEach(btn => {
    btn.addEventListener("click", () => {
        btn.style.backgroundColor = "#386641"; 
        score++;
        // result.textContent=`Score : ${score}/3`
        
        const parent = btn.closest("div");
        parent.querySelectorAll(".correct, .wrong").forEach(b => b.disabled = true);
    }, {once : true});
});

wrong_answer.forEach(btn =>{
    btn.addEventListener("click" , () =>{
        btn.style.backgroundColor = "#bf0603"; 
        // result.textContent = `Score : ${score}/3`

         const parent = btn.closest("div");
        parent.querySelectorAll(".correct, .wrong").forEach(b => b.disabled = true);
    },{once : true})
})

next_1.addEventListener("click" , () =>{
    Q1.style.display = "none"
    Q2.style.display = "block"
})

next_2.addEventListener("click" , () =>{
    Q2.style.display = "none"
    Q3.style.display = "block"
})

done.addEventListener("click" , () =>{
    Q3.style.display = "none"
    result_page.style.display = "block"
    
    result.textContent = `Score : ${score}/3`
})