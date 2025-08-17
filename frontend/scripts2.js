const div=document.getElementById("container2")
const btn=document.getElementById("button")
const form=document.getElementById("loginform")



btn.addEventListener("click", async function (e){
    const email=document.getElementById("email").value.trim()
    const password=document.getElementById("password").value.trim()

    e.preventDefault();
    if (email=="" || password==""){
        div.innerText=""
    const p=document.createElement("p")
    p.innerText="fields cant be empty"
    p.style.color="red"
    div.appendChild(p)
    return
    
    
    
    
}
try{
    const res=await axios.post("http://localhost:3000/api/user/login",{
        email,
        password
    })
    
    const p=document.createElement("p")
    p.innerText="login successful"
    p.style.color="green"
    div.appendChild(p)
    localStorage.setItem("token",res.data.token)
    
    form.reset()
    setTimeout(()=>{
        window.location.href="expense.html"
    },1000)
     

}catch(err){

    const p=document.createElement("p")
    p.innerText="login failed please try again"
    p.style.color="red"
    div.appendChild(p)
    
}






})
