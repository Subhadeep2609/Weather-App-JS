const input = document.querySelector("input");
const btn = document.querySelector("#btn");
const output = document.querySelector("#container");
let src = "";

async function weatherFetch() {
  try {
    let inputVal = input.value.toLowerCase();
    output.innerHTML = "";

    const apiCall = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=${inputVal}&aqi=no`,
    );
    const data = await apiCall.json();
    console.log(data)
    console.log(data.location.country);
    console.log(data.current.temp_c);
    console.log(data.current.feelslike_c);
    console.log(data.current.condition.text);

    if (data.current.condition.text === "Sunny") {
      src = "./animated/cloudy-day-1.svg";
    } else if (data.current.condition.text === "Rainy") {
      src = "./animated/rainy-1.svg";
    } else if (data.current.condition.text === "Mist") {
      src = "./animated/snowy-1.svg";
    } else {
      src = "./animated/thunder.svg";
    }

    const contentDiv = document.createElement("div");
    const cityDiv = document.createElement("div")
    const countryDiv = document.createElement("div");
    const temp_cDiv = document.createElement("div");
    const feelslike_cDiv = document.createElement("div");
    const imgDiv = document.createElement("div");
    const imgElem = document.createElement("img");

    cityDiv.innerHTML = `City : ${data.location.name}`
    countryDiv.innerHTML = `Country : ${data.location.country}`;
    temp_cDiv.innerHTML = `Current temperature : ${data.current.temp_c}`;
    feelslike_cDiv.innerHTML = `Feels like : ${data.current.feelslike_c}`;
    imgElem.setAttribute("src", `${src}`);


    imgDiv.appendChild(imgElem);
    output.appendChild(imgDiv);
    contentDiv.appendChild(cityDiv);
    contentDiv.style.backgroundColor = "#E5E7EB";
    contentDiv.appendChild(countryDiv);
    contentDiv.appendChild(temp_cDiv);
    contentDiv.appendChild(feelslike_cDiv);
    output.appendChild(contentDiv)
    output.style = "border: 2px solid #16A34A;"
    input.value = "";
  } catch {
    input.value = ""
    const errorDiv = document.createElement("div")
    errorDiv.innerHTML = "Enter a valid location";
    errorDiv.style.color = "red";
    output.appendChild(errorDiv)
  }
}

btn.addEventListener("click", weatherFetch);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    weatherFetch();
  }
});
