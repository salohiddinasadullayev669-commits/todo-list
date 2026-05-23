let input = document.querySelector("#input"),
btn = document.querySelector("#btn"),
lists = document.querySelector("ul"),
title = document.querySelector("h1");


btn.addEventListener("click", () => {

    if (!input.value ) return

    let li = document.createElement("li"),
        span = document.createElement("span"),
        button = document.createElement("button");

    span.textContent = input.value
    button.textContent = "X"

    
    li.append(span, button)
    lists.appendChild(li)

    input.value = ""
    input.focus()

    button.addEventListener("click", () => {
        li.remove()
    });

});



