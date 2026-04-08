var container=document.querySelector('#container')
var btn=document.querySelector('#btn')
var con2=document.querySelector('#con2')
var count=1
btn.addEventListener('click',()=>{
    let pEle=document.createElement('p')
    pEle.textContent=`Paragraph - ${count}`
    con2.appendChild(pEle)
    count+=1
})