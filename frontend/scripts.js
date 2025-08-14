document.getElementById('signupForm').addEventListener('submit', function(e) {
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
});
