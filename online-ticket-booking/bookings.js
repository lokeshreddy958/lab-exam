document.addEventListener('DOMContentLoaded', function() {
    const bookingsContainer = document.getElementById('bookings-container');

    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];

    if (bookings.length === 0) {
        bookingsContainer.innerHTML = '<p>No bookings found.</p>';
        return;
    }

    bookings.forEach(booking => {
        const bookingDiv = document.createElement('div');
        bookingDiv.classList.add('booking');
        bookingDiv.innerHTML = `
            <h3>${booking.movie}</h3>
            <p><strong>Showtime:</strong> ${booking.showtime}</p>
            <p><strong>Seats:</strong> ${booking.seats.join(', ')}</p>
            <p><strong>Name:</strong> ${booking.name}</p>
            <p><strong>Email:</strong> ${booking.email}</p>
            <p><strong>Booked on:</strong> ${new Date(booking.date).toLocaleString()}</p>
        `;
        bookingsContainer.appendChild(bookingDiv);
    });
});
