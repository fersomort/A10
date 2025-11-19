
function cookieSetter(name, value, days){
    const date = new Date();
    date.setTime(date.getTime() + (days*24*60*60*1000));
    let expires = "expires: " + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name){
    let decodedCookie = decodeURIComponent(document.cookie);
    let cookies = decodedCookie.split(';');

    name = name + "=";

    for(let c of cookies){
        c = c.trim();
        if(c.indexOf(name) === 0){
            return c.substring(name.length, c.length);
        }
    }

    return null;
}

window.onload=function(){
    let cookieV = getCookie("cookies");

    if(cookieV){
        document.getElementById("cookiesDisplay").textContent = cookieV;
    }
};

document.getElementById("cookieSetter").addEventListener("click", function(){
    cookieSetter("cookies", "A10Cookies",7);
    alert("The cookie is set. Reload to load cookie.");
});