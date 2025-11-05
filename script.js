const buttons = document.querySelectorAll('.card-button');

buttons.forEach(button => {
    button.addEventListener('click', function(event) {
        const symbol = document.createElement('div');

        symbol.classList.add('click-effect-symbol');
        symbol.innerHTML = ':3';
        symbol.style.display = 'block';
        symbol.style.userSelect = 'none';

        document.body.appendChild(symbol);

        const x = event.clientX - symbol.offsetWidth / 2;
        const y = event.clientY - symbol.offsetHeight / 2;
        symbol.style.left = `${x}px`;
        symbol.style.top = `${y}px`;

        setTimeout(() => {
            symbol.remove();
        }, 1000);
    });
});