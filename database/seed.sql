USE hostel_management;

INSERT INTO rooms (room_number, capacity, occupied_beds, monthly_rent, status) VALUES
  ('A-101', 2, 1, 12000.00, 'available'),
  ('A-102', 3, 2, 10000.00, 'available'),
  ('B-201', 2, 0, 13000.00, 'available');

INSERT INTO students (full_name, email, phone, room_id) VALUES
  ('Ali Raza', 'ali.raza@example.com', '0300-1112233', 1),
  ('Usman Khan', 'usman.khan@example.com', '0301-2223344', 2),
  ('Bilal Ahmed', 'bilal.ahmed@example.com', '0302-3334455', 2);

INSERT INTO fee_payments (student_id, amount, billing_month, status, paid_at) VALUES
  (1, 12000.00, '2026-12', 'paid', NOW()),
  (2, 10000.00, '2026-12', 'pending', NULL),
  (3, 10000.00, '2026-12', 'paid', NOW());

INSERT INTO complaints (student_id, title, description, status) VALUES
  (1, 'Wi-Fi Slow in Block A', 'Internet connection drops frequently in the evening.', 'open'),
  (2, 'Water Tap Leakage', 'Bathroom tap in room A-102 needs replacement.', 'in_progress');

INSERT INTO staff (full_name, role, phone, email) VALUES
  ('Tariq Mehmood', 'Hostel Warden', '0333-4445566', 'warden@example.com');
