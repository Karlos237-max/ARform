const showPopupBtn = document.querySelector(".login-btn");
const formPopup = document.querySelector(".form-popup")
const hidePopupBtn = document.querySelector(".form-popup .close-btn");
const loginSignupLink = document.querySelectorALL(".form-box .bottom-link a");

// Show form-popup 
showPopupBtn.addEventListener("click", () => {
    document.body.classList.toggle("show-popup");
});

// Hide form-popup
hidePopupBtn.addEventListener("click", () => showPopupBtn.click());


loginSignupLinkLink.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        formPopup.classList[link.id === "signup-link"? 'add' : 'remove']("show-signup");

        // console.log(link.id)
        formPopup.classList[link.id === "signup-link"? 'add' : 'remove']("show-signup");
    });
});

