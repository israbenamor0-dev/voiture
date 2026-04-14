let menu = document.querySelector('#menu-btn');
let navbar = document.querySelector('.navbar');
let loginBtn = document.querySelector('#login-btn');
let loginForm = document.querySelector('.login-form-container');
let closeBtn = document.querySelector('#close-login-form');
// menu toggle
menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
}
// open login
loginBtn.onclick = () => {
    loginForm.classList.add('active');
}
// close login
closeBtn.onclick = () => {
    loginForm.classList.remove('active');
}
// close when click outside
window.onclick = (e) => {
    if (e.target == loginForm) {
        loginForm.classList.remove('active');
    }
}
// PARALLAX EFFECT
document.querySelector('.home').onmousemove = (e) => {
    document.querySelectorAll('.home-parallax').forEach(el => {
        let speed = el.getAttribute('data-speed');
        let x = (window.innerWidth - e.pageX * speed) / 90;
        let y = (window.innerHeight - e.pageY * speed) / 90;
        el.style.transform = 'translateX(${x}px) translateY(${y}px)';
    });
};