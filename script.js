var container = document.querySelector('#container')
var btn = document.querySelector('#btn')
var count=1

btn.addEventListener('click',()=>{
    let btnEle = document.createElement('Button')
    btnEle.innerHTML='Button -'+count
    count+=1

    btnEle.addEventListener('click',()=>{
        btnEle.remove()
    })
    container.appendChild(btnEle)
})