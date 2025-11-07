import { getInput } from "./weather";

import humidity from './svgs/icon/humidity.png'
import { DayData } from "./format";

const formatStr = (str) => {
            

    let strArr = str.split("-")[0].split("");
    //capitalize first letter
    let firstLet = str.split("-")[0].split("")[0].toUpperCase();
    strArr.splice(0,1, firstLet);
    //replace first word
    let forStr = str.split("-")
    forStr.splice(0, 1, strArr.join(""));

    return forStr.join(" ")
}

let isError = false;


function populateInput(data) {

    let week = data.weatherData;
    let day = data.dayData;
    let days = data.daysData

    let body = document.querySelector('body');

    let date = document.querySelector(".date");
    let infoIcon = document.querySelector(".info_i");
    
    let dayDesc = document.querySelector("h3");
    let iconDay = document.querySelector('.iconDay')
    let sun = document.querySelector('.sun')
    let dayTemp = document.querySelector('.dayTemp')
    let curDay = document.querySelector(".baseInfo");

    let nav = document.querySelector(".nav")
    let wDesc = document.querySelector(".wDesc");
    let wWrapper = document.querySelector(".week-wrapper");
    let indicator = document.querySelector(".bar");
    let stat = document.querySelectorAll('.stat')
    console.log(data)

    //generate info for the day
    const generateDayCard = (dayData) => {

        let temp = document.querySelector(".temp");
        let feelLike = document.createElement("div");

        // if (dayData.icon.includes('rain') || day.icon.includes('showers')) {
        //     body.classList.add("rain");
        // }
        // else if (dayData.icon.includes('snow')){
        //     body.classList.add("snow");
        // }
        // else if (dayData.icon.includes('cloudy')){
        //     body.classList.add("cloudy");
        // }
        // else if (dayData.icon.includes("day")){
        //     body.classList.add("sunny");
        // }
        infoIcon.textContent = formatStr(dayData.icon)

        temp.textContent = dayData.temp;
        temp.appendChild(feelLike);

        date.textContent = new Date(dayData.datetime).toLocaleDateString("en-UK", {weekday: "long", day: "numeric", month: "long"});

        feelLike.textContent = `Feels like: ${dayData.feelLike}`;

        let dayCard = 
        [   "cloud","humid","wind", 'snow'   ]

        for (let i = 0; i < dayCard.length; i++){ 
            switch (dayCard[i]) {
                case "cloud":
                    stat[i].textContent = dayData.cloud
                    continue;
                case "humid":
                    stat[i].textContent = dayData.humidity
                    continue;
                case "wind":
                    stat[i].textContent = dayData.wind
                    continue;
                case "snow":
                    stat[i].textContent = dayData.snow          
                    continue;
                default:
                    break;
            }            
        }

        const sunrise = document.querySelector('.sunrise')
        const sunset = document.querySelector('.sunset')

        const tempmax = document.querySelector('.max')
        const tempmin = document.querySelector('.min')

        let e = [sunrise, sunset, tempmax, tempmin]
        
        e.forEach((ele) => {
            ele.innerHTML = `${formatStr(ele.className)}:`
        })
        dayDesc.textContent = dayData.desc
        
        let rise = document.createElement('div');
        let set = document.createElement('div');
        let max = document.createElement('div');
        let min = document.createElement('div');

        rise.textContent = dayData.sunrise
        set.textContent = dayData.sunset
        sunrise.appendChild(rise)
        sunset.appendChild(set)

        max.textContent = dayData.tempmax
        min.textContent = dayData.tempmin 
        tempmax.appendChild(max)
        tempmin.appendChild(min)

    }

    const  generateWeekNav = () => {

        let card
        let pointer = document.createElement("div");
        indicator.appendChild(pointer)
        indicator.classList.add("wIndicator");
        pointer.classList.add("pointer");

        days.forEach(async (day, index) => {
            card = document.createElement("div");
            wWrapper.appendChild(card);
            card.classList.add("weekCard");
            card.textContent = day.temp
            
            let desc = document.createElement("div");
            desc.classList.add("wcDesc");
            card.appendChild(desc);
            desc.textContent = day.date

            card.addEventListener("click", () => {
                body.className = "";
                // infoIcon.innerHTML = ""
                stat.textContent = ''
                dayDesc.textContent = day.desc;
                generateDayCard(day);
                movePointer(index)
            });   

            let icon = document.createElement("img");
            card.appendChild(icon)
            icon.setAttribute("src", await day.img)
            
        });

        const movePointer = (index) => {
            let cardWidth = window.getComputedStyle(card).width;
            pointer.style.width = cardWidth;
            pointer.style.marginLeft = `${parseFloat(cardWidth)*index}px`;
        }

        movePointer()
    }

    //icons touch ups
    let locIcon = document.querySelector(".ic");
    let locInfo = document.querySelector(".locInfo");
    //populate
    if (!isError){
        //generate base info
        curDay.style.visibility = "visible"
        locInfo.textContent = week.address;
        locIcon.classList.add("locIcon");
        //generate cards
        body.className = "";
        // infoIcon.innerHTML = ""

        stat.textContent = ''
        generateDayCard(day);
        //gen week nav
        indicator.innerHTML = "";
        wWrapper.innerHTML = "";
        wDesc.textContent = week.weekDesc;
        generateWeekNav();
    }
}

export function handleInput () {

    let input = document.querySelector("input");
    let submitBtn = document.querySelector(".submit");

    let locationInput
    let data

    let defaultIndex = 0;

    let defaultLocation = "Ho Chi Minh City"

    //default location
    window.addEventListener('load',async () => {
        isError = false;
            data = await getInput(defaultLocation,defaultIndex);
            
            if (data.weatherData === undefined){
                alert("Please enter another location")
                isError = true;
            }
            populateInput(data);
    })

    //handle input
    // input.addEventListener("keyup", () => {
    //     locationInput = `${input.value}`;
    // });

    window.addEventListener("keypress",async (event) =>{
        if(event.key === "Enter"){
            isError = false;
            data = await getInput(input.value,defaultIndex);
            
            if (data.weatherData === undefined){
                alert("Please enter another location")
                isError = true;
            }
            populateInput(data)
        }
    })

    submitBtn.addEventListener("click",async () =>{
        isError = false;
        data = await getInput(locationInput,defaultIndex);

        if (data.weatherData.address === undefined){//fix error condition
            alert("Please enter another location");
            isError = true;
        }
        populateInput(data)
    })
}