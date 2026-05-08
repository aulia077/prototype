function login(){

    document.getElementById("loginPage").style.display = "none";

    document.getElementById("dashboard").style.display = "flex";

}

function logout(){

    alert("Logout Berhasil");

    location.reload();

}

function showPage(pageId){

    let pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

}