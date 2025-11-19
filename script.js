function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + (days*24*60*60*1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    name = name + "=";
    for(let c of ca) {
        while (c.charAt(0) === ' ') c = c.substring(1);
        if (c.indexOf(name) === 0) return c.substring(name.length, c.length);
    }
    return "";
}

window.onload = function() {
    let username = getCookie("username");
    if (username === "") {
        username = prompt("Please enter your name:");
        if (username !== "" && username != null) {
            setCookie("username", username, 7);
        }
    }
    if (username !== "") {
        document.getElementById("cookieMessage").innerHTML =
            "Your cookie is saved. Good to see you are back, " + username;
    }
};