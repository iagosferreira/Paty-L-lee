const menuLinks = document.querySelectorAll('.nav-links a[href^="#"]');

function getDistanceFromTop(element) {
    const id = element.getAttribute("href");
   return document.querySelector(id).offsetTop;
}

function nativeScroll(DistanceFromTheTop){
    window.scroll({
        top: DistanceFromTheTop,
        behavior: "smooth"
    });
}

function scrollToSection(event) {
    event.preventDefault();
    const DistanceFromTheTop = getDistanceFromTop(event.currentTarget) - 92;
    nativeScroll(DistanceFromTheTop);
    const element = event.currentTarget;
    const id = element.getAttribute("href");
    const section = document.querySelector(id);
    console.log(section.offsetTop);

}

menuLinks.forEach((link) => {
    link.addEventListener("click", scrollToSection);
});