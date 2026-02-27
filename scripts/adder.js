document.addEventListener('DOMContentLoaded', function () {
    const h1 = document.createElement('h1');
    h1.textContent = "Список пользователей";
    document.body.append(h1);



    const ul = document.createElement('ul');
    const li1 = document.createElement('li');
    const li2 = document.createElement('li');
    const li3 = document.createElement('li');

    li1.textContent = "Анна";
    li2.textContent = "Борис";
    li3.textContent = "Виктор";

    ul.appendChild(li1);
    ul.appendChild(li2);
    ul.appendChild(li3);

    document.body.append(ul);

    const btn = document.createElement('button')
    btn.textContent = "Добавить пользователя";
    document.body.append(btn);


    btn.addEventListener('click', function (event) {
        const li_temp = document.createElement('li');
        li_temp.textContent = "Новый пользователь";
        ul.appendChild(li_temp);
    });
});