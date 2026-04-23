function saveData() {
  // Get values
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let practice = document.getElementById("practice").value;
  let description = document.getElementById("description").value;

  // Create object for one entry
  let formData = {
    name: name,
    email: email,
    phone: phone,
    practice: practice,
    description: description
  };

  // Get existing data (array) or create empty array
  let allData = JSON.parse(localStorage.getItem("formList")) || [];

  // Add new entry
  allData.push(formData);

  // Save back to localStorage
  localStorage.setItem("formList", JSON.stringify(allData));

  alert("Data saved successfully!");

  // Optional: clear form after submit
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("practice").selectedIndex = 0;
  document.getElementById("description").value = "";
}