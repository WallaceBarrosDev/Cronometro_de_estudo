USE study_timer;

-- Create a sample user
INSERT INTO users (name, email, password) VALUES ('Test User', 'test@example.com', 'password');

-- Get the ID of the sample user
SET @user_id = (SELECT id FROM users WHERE email = 'test@example.com');

-- Insert some sample sessions
INSERT INTO sessions (user_id, start_time, end_time, duration, status) VALUES
(@user_id, '2023-10-26 10:00:00', '2023-10-26 10:50:00', 3000, 'stopped'),
(@user_id, '2023-10-25 14:00:00', '2023-10-25 15:30:00', 5400, 'stopped'),
(@user_id, '2023-10-24 09:00:00', '2023-10-24 11:00:00', 7200, 'stopped');

-- Initialize the stats cache for the sample user
INSERT INTO stats_cache (user_id) VALUES (@user_id);
