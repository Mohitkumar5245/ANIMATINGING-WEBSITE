const animatedElements = document.querySelectorAll('.animate');

animatedElements.forEach((el, index) => {
    el.style.animationDelay = `${index * 0.3}s`;
});
