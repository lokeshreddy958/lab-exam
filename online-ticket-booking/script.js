document.addEventListener('DOMContentLoaded', function() {
    const movieSelect = document.getElementById('movie-select');
    const showtimeSelect = document.getElementById('showtime-select');
    const seatsContainer = document.getElementById('seats-container');
    const bookingForm = document.getElementById('booking-form-element');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    let selectedSeats = [];
    let occupiedSeats = JSON.parse(localStorage.getItem('occupiedSeats')) || {};

    function generateSeats() {
        const movie = movieSelect.value;
        const showtime = showtimeSelect.value;
        const key = `${movie}-${showtime}`;

        seatsContainer.innerHTML = '';
        selectedSeats = [];

        if (!movie || !showtime) return;

        const occupied = occupiedSeats[key] || [];

        for (let i = 1; i <= 50; i++) {
            const seat = document.createElement('div');
            seat.classList.add('seat');
            seat.textContent = i;
            seat.dataset.seatNumber = i;

            if (occupied.includes(i)) {
                seat.classList.add('occupied');
            } else {
                seat.addEventListener('click', toggleSeat);
            }

            seatsContainer.appendChild(seat);
        }
    }

    function toggleSeat(e) {
        const seat = e.target;
        const seatNumber = parseInt(seat.dataset.seatNumber);

        if (seat.classList.contains('selected')) {
            seat.classList.remove('selected');
            selectedSeats = selectedSeats.filter(s => s !== seatNumber);
        } else {
            seat.classList.add('selected');
            selectedSeats.push(seatNumber);
        }
    }

    function bookTickets(e) {
        e.preventDefault();

        const movie = movieSelect.value;
        const showtime = showtimeSelect.value;
        const name = nameInput.value;
        const email = emailInput.value;

        if (!movie || !showtime || selectedSeats.length === 0 || !name || !email) {
            alert('Please fill in all fields and select at least one seat.');
            return;
        }

        const key = `${movie}-${showtime}`;
        if (!occupiedSeats[key]) occupiedSeats[key] = [];
        occupiedSeats[key] = [...occupiedSeats[key], ...selectedSeats];

        localStorage.setItem('occupiedSeats', JSON.stringify(occupiedSeats));

        const booking = {
            movie,
            showtime,
            seats: selectedSeats,
            name,
            email,
            date: new Date().toISOString()
        };

        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        alert('Booking successful!');
        selectedSeats = [];
        generateSeats();
        bookingForm.reset();
    }

    movieSelect.addEventListener('change', generateSeats);
    showtimeSelect.addEventListener('change', generateSeats);
    bookingForm.addEventListener('submit', bookTickets);
});
