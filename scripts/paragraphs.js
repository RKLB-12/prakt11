document.addEventListener('DOMContentLoaded', function () {

    const textElements = document.querySelectorAll('.text');
    const specialElement = document.querySelector('.special');
    specialElement.style.color = 'red';

    if(textElements.length >= 3){
        textElements[2].style.backgroundColor = 'lightgreen';
    }

    const container = document.getElementById('container');

    if (container) {
        container.style.border = '2px solid';
        container.style.padding = '10px';
    }
});
