/*
EcoTrack AI
Carbon Footprint Awareness Platform

Developer: Aditya Kumar Jha
Copyright © 2026
*/


// Smooth scroll to calculator

function scrollToCalculator(){

    document
    .getElementById("calculator")
    .scrollIntoView({
        behavior:"smooth"
    });

}



// Carbon Footprint Calculator

function calculateCarbon(){


    let travel =
    Number(document.getElementById("travel").value);


    let electricity =
    Number(document.getElementById("electricity").value);


    let food =
    Number(document.getElementById("food").value);



    if(
        travel === 0 ||
        electricity === 0
    ){

        alert(
            "Please enter your lifestyle details first 🌱"
        );

        return;

    }



    /*
    Simple carbon estimation formula

    Transport:
    0.12 kg CO2 per km

    Electricity:
    0.82 kg CO2 per unit

    Food:
    Based on lifestyle choice

    */


    let transportEmission =
    travel * 365 * 0.12;



    let energyEmission =
    electricity * 12 * 0.82;



    let foodEmission =
    food * 400;



    let totalCarbon =
    (
        transportEmission +
        energyEmission +
        foodEmission
    ) / 1000;



    let ecoScore;



    if(totalCarbon < 3){

        ecoScore = 90;

    }

    else if(totalCarbon < 5){

        ecoScore = 75;

    }

    else if(totalCarbon < 8){

        ecoScore = 60;

    }

    else{

        ecoScore = 40;

    }




    let suggestion = "";



    if(travel > 20){

        suggestion +=
        "🚲 Reduce private vehicle usage and try public transport.<br>";

    }



    if(electricity > 200){

        suggestion +=
        "💡 Save electricity by using efficient appliances.<br>";

    }



    if(food >= 3){

        suggestion +=
        "🥗 Try adding more plant-based meals.<br>";

    }



    if(suggestion === ""){

        suggestion =
        "🌱 Great job! Maintain your sustainable lifestyle.";

    }




    let result =
    document.getElementById("result");



    result.style.display="block";



    result.innerHTML = `

    <h3>
    🌍 Your Carbon Analysis
    </h3>


    <br>


    <p>
    Estimated Annual Carbon Footprint:
    </p>


    <h2>
    ${totalCarbon.toFixed(2)}
    Tons CO₂/year
    </h2>


    <br>


    <p>
    Eco Score:
    </p>


    <h2>
    ${ecoScore}/100 🌱
    </h2>


    <br>


    <h3>
    🤖 AI Recommendations
    </h3>


    <p>
    ${suggestion}
    </p>


    `;



}