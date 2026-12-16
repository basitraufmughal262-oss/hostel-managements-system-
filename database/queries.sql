USE hostel_management;

-- 1. Room occupancy summary
SELECT room_number, capacity, occupied_beds, (capacity - occupied_beds) AS free_beds, status
FROM rooms
ORDER BY room_number;

-- 2. Students with pending fee payments
SELECT s.id, s.full_name, s.phone, f.billing_month, f.amount
FROM fee_payments f
JOIN students s ON s.id = f.student_id
WHERE f.status = 'pending'
ORDER BY f.billing_month DESC;

-- 3. Unresolved complaints with student & room info
SELECT c.id, c.title, c.status, s.full_name, r.room_number, c.created_at
FROM complaints c
JOIN students s ON s.id = c.student_id
LEFT JOIN rooms r ON r.id = s.room_id
WHERE c.status <> 'resolved'
ORDER BY c.created_at DESC;
