const brands = [
  "Toyota",
  "BMW",
  "Tesla",
  "Porsche",
  "Ford",
  "Audi",
  "Mercedes",
  "Nissan",
  "Ferrari",
  "Lamborghini",
];
const types = ["Fuel", "Electric", "Hybrid"];

const brandImages = {
  Toyota:
    "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=900&q=80",
  BMW: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
  Tesla:
    "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=900&q=80",
  Porsche:
    "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=900&q=80",
  Ford: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=80",
  Audi: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
  Mercedes:
    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
  Nissan:
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80",
  Ferrari:
    "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=80",
  Lamborghini:
    "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=900&q=80",
};

const cars = [];

for (let i = 1; i <= 500; i++) {
  const brand = brands[(i - 1) % brands.length];
  const type = i % 4 === 0 ? "Electric" : "Fuel";
  const horsepower = Math.floor(Math.random() * 700) + 200;
  const torque = Math.floor(Math.random() * 800) + 300;
  const topSpeed = Math.floor(Math.random() * 120) + 210;
  const acceleration = parseFloat((Math.random() * 4.0 + 2.0).toFixed(1));
  const durability = Math.floor(Math.random() * 20) + 80;
  const weight = Math.floor(Math.random() * 900) + 1300;
  const year = Math.floor(Math.random() * 6) + 2019;
  const price = Math.floor(Math.random() * 150000) + 35000;
  const efficiency =
    type === "Electric"
      ? `${(Math.random() * 8 + 15).toFixed(1)} kWh/100km`
      : `${(Math.random() * 6 + 7).toFixed(1)} L/100km`;
  const effValue =
    type === "Electric" ? parseFloat(efficiency) * 0.3 : parseFloat(efficiency);
  const image = brandImages[brand];

  cars.push({
    name: `${brand} Model ${i}`,
    brand: brand,
    type: type,
    horsepower: horsepower,
    torque: torque,
    topSpeed: topSpeed,
    acceleration: acceleration,
    durability: durability,
    efficiency: efficiency,
    effValue: effValue,
    weight: weight,
    year: year,
    price: price,
    image: image,
  });
}

let garage = JSON.parse(localStorage.getItem("dreamGarage")) || [];

function init() {
  const select1 = document.getElementById("car1Select");
  const select2 = document.getElementById("car2Select");

  cars.forEach((car, index) => {
    const icon = car.type === "Electric" ? "Electric" : "Fuel";
    select1.innerHTML += `<option value="${car.name}">${icon} ${car.name}</option>`;
    select2.innerHTML += `<option value="${car.name}" ${index === 1 ? "selected" : ""}>${icon} ${car.name}</option>`;
  });

  renderGarage();
}

function searchCar() {
  const query = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();
  const resultDiv = document.getElementById("searchResult");

  if (!query) {
    resultDiv.innerHTML = `<p style="color:#f87171; margin-top:10px;">Please enter a search term.</p>`;
    return;
  }

  const foundCar = cars.find(
    (c) =>
      c.name.toLowerCase() === query ||
      c.brand.toLowerCase() === query ||
      c.name.toLowerCase().includes(query),
  );

  if (foundCar) {
    const badge = foundCar.type === "Electric" ? "Electric" : " Fuel";
    resultDiv.innerHTML = `
<div style="margin-top: 15px;">
<h3>${foundCar.name} (${badge})</h3>
<img src="${foundCar.image}" class="vehicle-img" alt="${foundCar.name}" onerror="this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'">
<div class="specs-grid">
<div class="spec-box"> Horsepower: <strong>${foundCar.horsepower} HP</strong></div>
<div class="spec-box"> Torque: <strong>${foundCar.torque} Nm</strong></div>
<div class="spec-box"> Top Speed: <strong>${foundCar.topSpeed} km/h</strong></div>
<div class="spec-box"> 0-100 km/h: <strong>${foundCar.acceleration}s</strong></div>
<div class="spec-box"> Efficiency: <strong>${foundCar.efficiency}</strong></div>
<div class="spec-box"> Durability: <strong>${foundCar.durability}/100</strong></div>
<div class="spec-box"> Weight: <strong>${foundCar.weight} kg</strong></div>
<div class="spec-box"> Year: <strong>${foundCar.year}</strong></div>
<div class="spec-box"> Price: <strong>$${foundCar.price.toLocaleString()}</strong></div>
</div>
<button onclick="addToGarage('${foundCar.name}')"> Save to Dream Garage</button>
</div>
`;
  } else {
    resultDiv.innerHTML = `<p style="color:#f87171; margin-top:10px;">Vehicle not found. Try searching for 'Audi Model 2', 'Porsche Model 4', etc.</p>`;
  }
}

function addToGarage(carName) {
  if (!garage.includes(carName)) {
    garage.push(carName);
    localStorage.setItem("dreamGarage", JSON.stringify(garage));
    renderGarage();
  } else {
    alert(carName + " is already in your Dream Garage!");
  }
}

function removeFromGarage(carName) {
  garage = garage.filter((item) => item !== carName);
  localStorage.setItem("dreamGarage", JSON.stringify(garage));
  renderGarage();
}

function renderGarage() {
  const garageList = document.getElementById("garageList");
  document.getElementById("garageCount").textContent = garage.length;

  if (garage.length === 0) {
    garageList.innerHTML = `<p style="color:#94a3b8;">No vehicles saved yet. Search for a car above to add it!</p>`;
    return;
  }

  garageList.innerHTML = "";
  garage.forEach((carName) => {
    garageList.innerHTML += `
<div class="garage-item">
<span> <strong>${carName}</strong></span>
<button class="btn-remove" onclick="removeFromGarage('${carName}')">Remove</button>
</div>
`;
  });
}

function compareCars() {
  const name1 = document.getElementById("car1Select").value;
  const name2 = document.getElementById("car2Select").value;

  const carA = cars.find((c) => c.name === name1);
  const carB = cars.find((c) => c.name === name2);

  if (carA.name === carB.name) {
    document.getElementById("compareResult").innerHTML =
      `<p style="color:#f87171; margin-top:10px; text-align:center;">Please select two different vehicles.</p>`;
    return;
  }

  function getWinner(valA, valB, lowerIsBetter = false) {
    if (valA === valB) return ["", ""];
    if (lowerIsBetter) {
      return valA < valB ? ["winner-cell", ""] : ["", "winner-cell"];
    }
    return valA > valB ? ["winner-cell", ""] : ["", "winner-cell"];
  }

  const hpWin = getWinner(carA.horsepower, carB.horsepower);
  const tqWin = getWinner(carA.torque, carB.torque);
  const spdWin = getWinner(carA.topSpeed, carB.topSpeed);
  const accWin = getWinner(carA.acceleration, carB.acceleration, true);
  const durWin = getWinner(carA.durability, carB.durability);
  const effWin = getWinner(carA.effValue, carB.effValue, true);
  const wgtWin = getWinner(carA.weight, carB.weight, true);
  const prcWin = getWinner(carA.price, carB.price, true);

  document.getElementById("compareResult").innerHTML = `
<table class="comparison-table">
<tr>
<th>Specification</th>
<th>${carA.name}</th>
<th>${carB.name}</th>
</tr>
<tr>
<td><strong>Powertrain</strong></td>
<td>${carA.type === "Electric" ? " Electric" : " Fuel"}</td>
<td>${carB.type === "Electric" ? " Electric" : " Fuel"}</td>
</tr>
<tr>
<td><strong>Horsepower</strong></td>
<td class="${hpWin[0]}">${carA.horsepower} HP</td>
<td class="${hpWin[1]}">${carB.horsepower} HP</td>
</tr>
<tr>
<td><strong>Torque</strong></td>
<td class="${tqWin[0]}">${carA.torque} Nm</td>
<td class="${tqWin[1]}">${carB.torque} Nm</td>
</tr>
<tr>
<td><strong>Top Speed</strong></td>
<td class="${spdWin[0]}">${carA.topSpeed} km/h</td>
<td class="${spdWin[1]}">${carB.topSpeed} km/h</td>
</tr>
<tr>
<td><strong>0–100 km/h</strong></td>
<td class="${accWin[0]}">${carA.acceleration}s</td>
<td class="${accWin[1]}">${carB.acceleration}s</td>
</tr>
<tr>
<td><strong>Efficiency</strong></td>
<td class="${effWin[0]}">${carA.efficiency}</td>
<td class="${effWin[1]}">${carB.efficiency}</td>
</tr>
<tr>
<td><strong>Durability</strong></td>
<td class="${durWin[0]}">${carA.durability}/100</td>
<td class="${durWin[1]}">${carB.durability}/100</td>
</tr>
<tr>
<td><strong>Weight</strong></td>
<td class="${wgtWin[0]}">${carA.weight} kg</td>
<td class="${wgtWin[1]}">${carB.weight} kg</td>
</tr>
<tr>
<td><strong>Production Year</strong></td>
<td>${carA.year}</td>
<td>${carB.year}</td>
</tr>
<tr>
<td><strong>Price</strong></td>
<td class="${prcWin[0]}">$${carA.price.toLocaleString()}</td>
<td class="${prcWin[1]}">$${carB.price.toLocaleString()}</td>
</tr>
</table>
`;
}

init();
