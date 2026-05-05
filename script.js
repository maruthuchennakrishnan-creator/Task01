function toggleMenu(){
  document.getElementById("menu").classList.toggle("active");
}

function goPage(page){
  if(page){
    window.location.href = page;
  } else {
    window.location.href = "404.html";
  }
}

// FORM VALIDATION
const form = document.getElementById("form");

if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let msg = document.getElementById("msg").value;

    if(!name || !email || !msg){
      window.location.href = "404.html";
    } else {
      alert("Message Sent Successfully!");
    }
  });
}