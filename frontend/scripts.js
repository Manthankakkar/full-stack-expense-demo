document.getElementById('signupForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  
  let name = document.getElementById('name').value.trim();
  let email = document.getElementById('email').value.trim();
  let password = document.getElementById('password').value.trim();
  let alertMsg = document.getElementById('alertMsg');

  if (!name || !email || !password) {
    alertMsg.classList.remove('d-none');
  } else {
    alertMsg.classList.add('d-none');
    
    alert("Signup successful!");
  }


try{
    const res=await axios.post("http://localhost:3000/api/user/signup",{
        name,email,password
    })
    alert(res.data.message)
    document.getElementById("signupForm").reset()



}catch(err){
    alert("some error occured")

}
})


