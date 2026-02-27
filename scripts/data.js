document.addEventListener('DOMContentLoaded', function () {
    const itemElements = document.querySelectorAll('.item');

    const activeItem = document.querySelector('.item.active');

    if (activeItem) {
        activeItem.classList.add('highlight');
    }   

    let full_price = 0; 
    let maximum_price = 0; 
    let maximum_name = 0; 
    itemElements.forEach((item) => {
        const price = Number(item.dataset.price);

        if(price>maximum_price){
            maximum_price = price;
            maximum_name = item.textContent;
        }

        full_price = full_price + price;

    });

    const p_full_price = document.createElement('p');
    const p_maximum = document.createElement('p');
    p_full_price.textContent = 'Общая сумма: ' + full_price;
    p_maximum.textContent = 'Самый дорогой товар это ' + maximum_name + " за "+maximum_price;


    const el3 = itemElements[2];
    el3.after(p_maximum);
    p_maximum.after(p_full_price);

    console.log('Общая сумма:', full_price);

});