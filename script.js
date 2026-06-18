 




const clock = document.getElementById("clock");

const showTime = () => {
    let time = new Date();

    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();

    let am_pm = "AM";

    if (hours >= 12) {
        am_pm = "PM";

        if (hours > 12) {
            hours -= 12;
        }
    }

    if (hours === 0) {
        hours = 12;
    }

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    let currentTime =
        hours + ":" + minutes + ":" + seconds + " " + am_pm;

    clock.innerHTML = currentTime;
};

showTime();
setInterval(showTime, 1000);