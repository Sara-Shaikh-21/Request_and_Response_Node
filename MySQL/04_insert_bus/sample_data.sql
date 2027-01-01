USE bus_booking_db;

INSERT IGNORE INTO Users (id, name, email) VALUES
  (1, 'Aarav Sharma', 'aarav.sharma@example.com'),
  (2, 'Priya Patel', 'priya.patel@example.com'),
  (3, 'Rohan Verma', 'rohan.verma@example.com'),
  (4, 'Meera Nair', 'meera.nair@example.com');

INSERT IGNORE INTO Buses (id, busNumber, totalSeats, availableSeats) VALUES
  (1, 'MH-01-AB-1234', 40, 25),
  (2, 'MH-02-CD-5678', 30, 8),
  (3, 'DL-03-EF-9012', 50, 32),
  (4, 'KA-04-GH-3456', 25, 15);

INSERT IGNORE INTO Bookings (id, seatNumber) VALUES
  (1, 12),
  (2, 18),
  (3, 7),
  (4, 22);

INSERT IGNORE INTO Payments (id, amountPaid, paymentStatus) VALUES
  (1, 450.00, 'Success'),
  (2, 450.00, 'Pending'),
  (3, 600.00, 'Success'),
  (4, 300.00, 'Failed');

SELECT id, name, email FROM Users;

SELECT id, busNumber, totalSeats, availableSeats
FROM Buses
WHERE availableSeats > 10;
