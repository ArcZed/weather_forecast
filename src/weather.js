let key = "Z264L688M27C4KGK7AFYHF9LG";
import {WeekData, DayData} from "./format.js"

async function getData (location, key) {
    let response;
    let data;

    data = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/
    ${location}/next7days?unitGroup=metric&key=${key}&contentType=json`);
    response = await data.json();

    return response;
}

export async function getInput (location) {
    let data;
    try{

        data = await getData(`${location}`,key);
        console.log(data)
    }
    catch(error){
        console.log(error)
        return error
    }
        let weatherData =  new WeekData(data);
        let daysData = []
        weatherData.days.forEach((day,index) => {
            daysData.push(new DayData(weatherData.days[index])) 
            
        })
        let dayData = daysData[0]

        return {weatherData, daysData, dayData}
}
