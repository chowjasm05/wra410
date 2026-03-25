// the hourly forecast API 
const url = "https://api.weather.gov/gridpoints/GRR/82,39/forecast/hourly";

// the html container
const container = document.querySelector(".weather");


// immediately call the function that runs all the other functions
weatherApp();




// the main weatherApp() function
async function weatherApp() {
	console.log("Hi there, I'm the weather app!");
	// get the data
	const data = await getData(url);
	// process the data
	const result = processData(data);
	// put it into the HTML
	container.innerHTML = result;
}



function processData(dataArray) {

	const today = dataArray.properties.periods[0];
	
	let style;

	if (today.temperature <= 32) {
		style = "cold";
	}
	else if (today.temperature > 32 && today.temperature <= 70) {
		style = "warm";
	}
	else {
		style = "hot";
	}

	const output = `
	<div class ="${style}">
		Temp is ${today.temperature}${today.temperatureUnit} and the forecast is ${today.shortForecast}
	</div>
	`;

	return(output)

}



// this gets the data, you can ignore this
async function getData(dataUrl) {
	const response = await fetch(dataUrl);
	if (!response.ok) {
		throw new Error(`An error has occured: ${response.status}`)
	}
	const json = await response.json();
	console.log("Hi I am getData(), I did my job");
	return json; 
}

