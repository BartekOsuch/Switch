// 1. Łapanie elementów z HTML
const room = document.getElementById('room');
const przycisk = document.getElementById('włącznik');
const statustTekst = document.getElementById('status'); // Uwaga na literówkę w nazwie zmiennej, ale jest OK!

// 2. Nasłuchiwanie na kliknięcie
przycisk.addEventListener('click', function() {
    
    // TUTAJ otworzyły się klamry funkcji kliknięcia. 
    // Wszystko poniżej wykona się za każdym razem, gdy klikniesz przycisk:

    // A. Przełączamy klasę active w divie #room
    room.classList.toggle('active');

    // B. Sprawdzamy stan i zmieniamy teksty
    if (room.classList.contains('active')) {
        statustTekst.textContent = "Jasno";
        przycisk.textContent = "Wyłącz światło";
    } else {
        statustTekst.textContent = "Ciemno";
        przycisk.textContent = "Włącz światło";
    }

}); // <--- DOPIERO TUTAJ zamykamy funkcję addEventListener