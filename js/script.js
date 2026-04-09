const services = {
  manicure: [
    {name:"Gel Manicure", price:799},
    {name:"Spa Manicure", price:999},
    {name:"French Manicure", price:899},
    {name:"Luxury Manicure", price:1299}
  ],
  pedicure: [
    {name:"Spa Pedicure", price:999},
    {name:"Luxury Pedicure", price:1299},
    {name:"Chocolate Pedicure", price:1499},
    {name:"French Pedicure", price:1199}
  ],
  nailart: [
    {name:"3D Nail Art", price:799},
    {name:"Bridal Nail Art", price:1499},
    {name:"Glitter Art", price:999},
    {name:"Stone Art", price:1299}
  ]
};

let selected = [];
let advanceDone = false;
let remainingType = null;
let otpVerified = false;
let tempOtp = "";

// Populate sub-services
document.getElementById("mainService").addEventListener("change", function(){
  const sub = document.getElementById("subService");
  sub.innerHTML = "";
  if(!this.value){ sub.style.display="none"; return; }
  sub.style.display = "block";
  services[this.value].forEach(s=>{
    const opt = document.createElement("option");
    opt.value = s.name + "|" + s.price;
    opt.textContent = s.name + " ₹" + s.price;
    sub.appendChild(opt);
  });
});

// Add service
function addService(){
  const val = document.getElementById("subService").value;
  if(!val) return;
  let [name, price] = val.split("|");
  selected.push({name, price:parseInt(price)});
  renderSummary();
}

// Render summary
function renderSummary(){
  const summary = document.getElementById("summary");
  const selectedDiv = document.getElementById("selectedServices");
  let total=0;
  selected.forEach(s=> total+=s.price );
  
  const advance=200;
  const remaining=total-advance;

  selectedDiv.innerHTML = selected.length===0?"No services added yet.":selected.map(s=>s.name+" - ₹"+s.price).join("<br>");
  
  summary.innerHTML = selected.length===0?"No services selected yet.":`
    <strong>Selected Services:</strong><br>
    ${selected.map(s=>s.name+" - ₹"+s.price).join("<br>")}<br><br>
    <strong>Total:</strong> ₹${total}<br>
    <strong>Advance:</strong> ₹${advance}<br>
    <strong>Remaining:</strong> ₹${remaining>0?remaining:0}`;
}

// Time picker
for(let i=1;i<=12;i++) hour.innerHTML+=`<option>${i}</option>`;
for(let i=0;i<60;i++) minute.innerHTML+=`<option>${i.toString().padStart(2,'0')}</option>`;

// Phone input
document.getElementById("userPhone").addEventListener("input",function(){
  const val = this.value;
  if(/^\d{10}$/.test(val)){
    document.getElementById("otpContainer").style.display="block";
    tempOtp = Math.floor(1000 + Math.random()*9000).toString();
    document.getElementById("otpMessage").textContent = "Your OTP is: " + tempOtp;
  } else {
    document.getElementById("otpContainer").style.display="none";
    otpVerified=false;
    document.getElementById("confirmBtn").disabled=true;
  }
});

// Verify OTP
function verifyOtp(){
  const otp = document.getElementById("otpInput").value;
  if(otp===tempOtp){
    otpVerified=true;
    alert("OTP Verified!");
  } else {
    alert("Invalid OTP!");
    otpVerified=false;
    document.getElementById("confirmBtn").disabled=true;
  }
}

// Advance selection
function selectAdvance(type){
  if(!otpVerified){ alert("Please verify your phone first!"); return; }
  advanceDone=true;
  remainingType=null;
  document.querySelectorAll('.payment-card').forEach(c=>c.classList.remove('selected'));
  event.target.classList.add('selected');
  document.getElementById("remainingBox").style.display="block";
  document.getElementById("confirmBtn").disabled=true;
}

// Remaining selection
function selectRemaining(type){
  if(!otpVerified){ alert("Please verify your phone first!"); return; }
  remainingType=type;
  document.querySelectorAll('#remainingBox .payment-card').forEach(c=>c.classList.remove('selected'));
  event.target.classList.add('selected');
  if(type==='store' && !advanceDone){
    alert("You must pay advance first!");
    remainingType=null;
    document.getElementById("confirmBtn").disabled=true;
  } else {
    document.getElementById("confirmBtn").disabled=false;
  }
}

// Back button
function goBack(){ window.history.back(); }

function submitBooking(){
  const name=document.getElementById("userName").value;
  const phone=document.getElementById("userPhone").value;
  if(!name || !phone || selected.length===0 || !otpVerified){
    alert("Please fill all details, select services, and verify OTP.");
    return;
  }

  const modal = document.getElementById("thankYouModal");
  modal.style.display="flex";  // Show modal
  document.getElementById("confirmBtn").style.display="none";

  startConfetti(); // Confetti background

  setTimeout(()=>{
    stopConfetti(); 
    window.location.href="index.html"; // redirect after 3s
  }, 3000);
}

// Submit booking
function submitBooking(){
  const name=document.getElementById("userName").value;
  const phone=document.getElementById("userPhone").value;
  if(!name || !phone || selected.length===0 || !otpVerified){
    alert("Please fill all details, select services, and verify OTP.");
    return;
  }

  const modal = document.getElementById("thankYouModal");
  modal.style.display="flex";
  document.getElementById("confirmBtn").style.display="none";

  // Redirect to main page after 3 seconds
  setTimeout(()=>{ window.location.href="index.html"; }, 3000);
}