if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "login.html";
}

let cars = JSON.parse(localStorage.getItem("cars")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

function showSection(id) {
  document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// سيارات
function addCar() {
  let n = carName.value;
  let p = carPrice.value;
  if (!n || !p) return;

  cars.push({ name: n, price: p });
  localStorage.setItem("cars", JSON.stringify(cars));
  renderCars();
}

function renderCars() {
  carList.innerHTML = "";
  cars.forEach((c, i) => {
    carList.innerHTML += `
    <div class="card">
      ${c.name} - ${c.price}
      <button onclick="deleteCar(${i})">حذف</button>
    </div>`;
  });
}

function deleteCar(i) {
  cars.splice(i, 1);
  localStorage.setItem("cars", JSON.stringify(cars));
  renderCars();
}

// شراء
function buyCar() {
  let n = buyName.value;
  let c = buyCar.value;

  if (!n || !c) return;

  orders.push({ n, c });
  localStorage.setItem("orders", JSON.stringify(orders));

  alert("تم الشراء");
}

// بيع
function sellCar() {
  let c = sellCar.value;
  let p = sellPrice.value;

  if (!c || !p) return;

  cars.push({ name: c, price: p });
  localStorage.setItem("cars", JSON.stringify(cars));
  renderCars();
}

// تقارير
function generateReport() {
  reportData.innerHTML =
    "عدد السيارات: " + cars.length + "<br>" +
    "عدد الطلبات: " + orders.length;
}

renderCars();