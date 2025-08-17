let currentUserId;

async function fetchCurrentUser() {
  try {
    const res = await axios.get("http://localhost:3000/api/user/me", {
      headers: { Authorization: `Bearer ${token}` }
    });
    currentUserId = res.data.id; // save userId
    // Optional: show premium highlight
    if (res.data.isPremium) {
      const username = document.getElementById("username");
      const p = document.createElement("p");
      p.innerText = "🌟 Premium User";
      p.style.color = "gold";
      p.style.fontWeight = "bold";
      username.appendChild(p);
    }
  } catch (err) {
    console.error("Error fetching user data:", err);
  }
}

window.onload = fetchCurrentUser;

    
    
    const token = localStorage.getItem("token");

if (!token) {
  alert("Please log in first");
  window.location.href = "login.html";
}



const btn = document.getElementById("button");
const div = document.getElementById("expenses");
const form = document.getElementById("form");


btn.addEventListener("click", async (e) => {
    e.preventDefault();

    const expenseamount = document.getElementById("expense").value.trim();
    const description = document.getElementById("description").value.trim();
    const category = document.getElementById("category").value.trim();

    if (expenseamount === "" || description === "" || category === "") {
        div.innerHTML = "";
        const p = document.createElement("p");
        p.innerText = "Fields cannot be empty";
        p.style.color = "red";
        div.appendChild(p);
        return;
    }

    try {
        
        const res = await axios.post("http://localhost:3000/api/expense", {
            expenseamount,
            description,
            category
        }, {
      headers: { Authorization: `Bearer ${token}` }
    });

        div.innerHTML = "";
        const p = document.createElement("p");
        p.innerText = res.data.mess || "Expense added successfully";
        p.style.color = "green";
        div.appendChild(p);

        form.reset()
        loadExpenses();
    } catch (err) {
        console.error("Error occurred:", err);
        div.innerHTML = "";
        const p = document.createElement("p");
        p.innerText = "Failed to add expense. Please try again.";
        p.style.color = "red";
        div.appendChild(p);
    }
});


let allExpenses = [];   // store all fetched expenses
let currentPage = 1;
const itemsPerPage = 10;

// 🔹 Modified loadExpenses with pagination
async function loadExpenses(page = 1) {
  try {
    const response = await axios.get("http://localhost:3000/api/expense", {
      headers: { Authorization: `Bearer ${token}` }
    });

    allExpenses = response.data; // save all
    renderPage(page); // show only current page

  } catch (error) {
    console.error("Error loading expenses:", error);
  }
}

// 🔹 Render a single page
function renderPage(page) {
  const list = document.getElementById("expenselist");
  list.innerHTML = "";

  if (!allExpenses || allExpenses.length === 0) {
    list.innerHTML = "<li>No expenses yet.</li>";
    return;
  }

  const totalPages = Math.ceil(allExpenses.length / itemsPerPage);

  // bounds check
  if (page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  currentPage = page;

  // slice expenses for this page
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const pageExpenses = allExpenses.slice(start, end);

  pageExpenses.forEach(exp => {
    const li = document.createElement("li");
    li.textContent = `${exp.description} - ₹${exp.expenseamount}`;

    const payBtn = document.createElement("button");
    payBtn.innerText = "💳 Pay Now";
    payBtn.style.marginLeft = "10px";
    payBtn.addEventListener("click", () => {
      initiatePayment(exp.expenseamount, exp.description, exp.category);
    });

    const deletebtn = document.createElement("button");
    deletebtn.innerText = "❌";
    deletebtn.addEventListener("click", () => {
      axios.delete(`http://localhost:3000/api/expense/${exp.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(() => {
        li.remove();
        // reload pagination view
        loadExpenses(currentPage);
      })
      .catch(err => console.log(err));
    });

    li.appendChild(payBtn);
    li.appendChild(deletebtn);
    list.appendChild(li);
  });

  renderPagination(totalPages);
}

// 🔹 Create pagination controls
function renderPagination(totalPages) {
  let paginationDiv = document.getElementById("pagination");

  if (!paginationDiv) {
    paginationDiv = document.createElement("div");
    paginationDiv.id = "pagination";
    paginationDiv.style.marginTop = "15px";
    document.body.appendChild(paginationDiv);
  }

  
  document.getElementById("prevBtn").addEventListener("click", () => renderPage(currentPage - 1));
  document.getElementById("nextBtn").addEventListener("click", () => renderPage(currentPage + 1));
  document.getElementById("lastBtn").addEventListener("click", () => renderPage(totalPages));
}



  const initiatePayment = async (expenseamount, description, category) => {
  try {
    
    const res = await axios.post(
      "http://localhost:3000/api/payments/create-order",
      {
        orderAmount: expenseamount,
        orderCurrency: "INR",
        orderId: `ORDER_${Date.now()}`,
        customerId: "1",               // your logged in user id
        customerPhone: "7404217801",   // dynamic later
        customerEmail: "user@test.com",
        customerName: "Test User"
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const { payment_session_id } = res.data;

    if (!payment_session_id) {
      alert("Payment session not created");
      return;
    }

    // ✅ Load Cashfree Checkout
    const cashfree = new Cashfree({ mode: "sandbox" }); // or "production"
    cashfree.checkout({
      paymentSessionId: payment_session_id,
      redirectTarget: "_self",
      onSuccess: async function() {
          await axios.post(
            "http://localhost:3000/api/payments/success",
            {}, 
            { headers: { Authorization: `Bearer ${token}` } }
          );
          alert("You are now a Premium user!");
          window.location.reload();
        } 
    });

  } catch (err) {
    console.error("Payment initiation failed", err);
    alert("Payment failed, please try again.");
  }
};


const button=document.getElementById("premium")
button.addEventListener("click",async()=>{
  try{ 
    const res=await axios.post("http://localhost:3000/api/payments/create-premium-order",{userId:currentUserId},{
       headers: { Authorization: `Bearer ${token}` }
    })
    const sessionId=res.data.paymentSessionId
    if (sessionId){
      const cashfree=new Cashfree({mode:"sandbox"})
      cashfree.checkout({
        paymentSessionId:sessionId,
      redirectTarget:"_self",
    onSuccess:   async function () {
          // call backend to mark user premium
          await axios.post(
            "http://localhost:3000/api/payments/success",
            {},
            { headers: { Authorization: `Bearer ${token}` } }
          );
          alert("You are now a Premium user!");
          window.location.reload(); // refresh highlight
        }
  
  
  
  })
    }else{
      console.log("payment session not created")
      alert("error occured try again")
    }



  }catch(err){
    console.log("some error occured")
    alert("something went wrong")


  }


})

const reportbtn=document.getElementById("reports")
reportbtn.addEventListener("click",()=>{
  window.location.href="expense-income-dashboard.html"
})