console.log('render')
const btn1 = document.getElementById('btn1')
const btn2 = document.getElementById('btn2')
const input = document.getElementById('input')


btn1.onclick = ()=>{
    alert(myAPI.version)
}

btn2.onclick = ()=>{
    myAPI.saveFile(input.value)
}