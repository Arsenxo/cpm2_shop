function scrollToShop(){

document.getElementById("shop").scrollIntoView({

behavior:"smooth"

})

}



function buy(){

alert("После оплаты аккаунт будет выдан продавцом.")

}



function sendQuestion(){

let q=document.getElementById("question").value

if(q===""){

alert("Напишите вопрос")

return

}

document.getElementById("status").innerText="Ваш вопрос отправлен!"

document.getElementById("question").value=""

}