-- ZedNet.zm PostgreSQL Production Database Schema
-- Prepared for Cloud SQL / PostgreSQL 15+

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    nrc VARCHAR(30) UNIQUE NOT NULL,
    selected_network VARCHAR(30) DEFAULT 'Airtel',
    biometric_enabled BOOLEAN DEFAULT TRUE,
    mobile_money_balance DECIMAL(15, 2) DEFAULT 1000.00,
    airtime_balance DECIMAL(15, 2) DEFAULT 50.00,
    data_balance_mb DECIMAL(15, 2) DEFAULT 1500.00,
    voice_balance_mins INT DEFAULT 30,
    sms_balance INT DEFAULT 100,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bundles (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    network VARCHAR(30) NOT NULL, -- Airtel, MTN, Zamtel
    type VARCHAR(30) NOT NULL, -- Daily, Weekly, Monthly
    price DECIMAL(10, 2) NOT NULL,
    data_mb DECIMAL(12, 2) NOT NULL,
    minutes INT NOT NULL,
    validity_days INT NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS transactions (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- RECHARGE, BUY_BUNDLE, SEND_MONEY, RECEIVE_MONEY, LOAN_PAYOUT
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'ZMW',
    recipient_phone VARCHAR(20),
    description TEXT,
    blockchain_hash VARCHAR(64) UNIQUE, -- Audit compliance tracing
    date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS loans (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    nrc VARCHAR(30) NOT NULL,
    requested_amount DECIMAL(15, 2) NOT NULL,
    owed_amount DECIMAL(15, 2) NOT NULL,
    interest_rate DECIMAL(5, 2) NOT NULL,
    status VARCHAR(30) DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED, PAID
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    repayment_due TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS system_logs (
    id SERIAL PRIMARY KEY,
    method VARCHAR(10) NOT NULL,
    route VARCHAR(255) NOT NULL,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    status_code INT NOT NULL,
    details TEXT,
    client_ip VARCHAR(45),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index optimization for real-time mobile lookup
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_bundles_network ON bundles(network);
CREATE INDEX IF NOT EXISTS idx_loans_user_id ON loans(user_id);

-- Trigger for updated_at tracking
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_modtime
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE PROCEDURE update_modified_column();

-- Seed initial master bundles data matching Zambian baseline rates
INSERT INTO bundles (id, name, network, type, price, data_mb, minutes, validity_days, description) VALUES
('art-d1', 'Airtel Daily Lite', 'Airtel', 'Daily', 5.00, 150.00,  5, 1, 'Airtel daily starter pack'),
('art-d2', 'Airtel Daily Super', 'Airtel', 'Daily', 10.00, 500.00, 12, 1, 'High speed surf pack'),
('art-w1', 'Airtel Weekly Social', 'Airtel', 'Weekly', 35.00, 2500.00, 45, 7, 'Weekly social media hub'),
('art-m1', 'Airtel Monthly Executive', 'Airtel', 'Monthly', 150.00, 12000.00, 220, 30, 'Monthly premium enterprise bundle'),

('mtn-d1', 'MTN Daily Spark', 'MTN', 'Daily', 6.00, 200.00, 6, 1, 'Everyday connection'),
('mtn-d2', 'MTN Daily Max', 'MTN', 'Daily', 11.00, 600.00, 10, 1, 'Stream all day'),
('mtn-w1', 'MTN Weekly Freedom', 'MTN', 'Weekly', 40.00, 3000.00, 40, 7, 'Unlimited style weekly data'),
('mtn-m1', 'MTN Monthly Infinite', 'MTN', 'Monthly', 160.00, 15000.00, 180, 30, 'Absolute monthly freedom package'),

('zam-d1', 'Zamtel Easy Daily', 'Zamtel', 'Daily', 4.00, 250.00, 10, 1, 'Unmatched daily cost leader'),
('zam-d2', 'Zamtel Daily Value', 'Zamtel', 'Daily', 8.00, 750.00, 20, 1, 'The local choice saver log'),
('zam-w1', 'Zamtel Weekly Saver', 'Zamtel', 'Weekly', 30.00, 3500.00, 60, 7, 'Massive savings weekly bundle'),
('zam-m1', 'Zamtel Monthly Supreme', 'Zamtel', 'Monthly', 130.00, 18000.00, 350, 30, 'Supreme state value allowance monthly')
ON CONFLICT (id) DO NOTHING;
