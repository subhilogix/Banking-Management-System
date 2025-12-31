CREATE DATABASE BankingManagementSystem; 
USE BankingManagementSystem; 

SHOW DATABASES; 
CREATE TABLE Customer ( 
    CustomerID      INT AUTO_INCREMENT PRIMARY KEY, 
    Name            VARCHAR(100) NOT NULL, 
    DOB             DATE NOT NULL, 
    Address         VARCHAR(255) NOT NULL, 
    PhoneNumber     VARCHAR(15) NOT NULL, 
    Email           VARCHAR(100) UNIQUE, 
    AadharNumber    CHAR(12) UNIQUE NOT NULL, 
    Username        VARCHAR(50) UNIQUE, 
    Passkey        VARCHAR(255) NOT NULL -- This should be the hashed password 
); 
SHOW TABLES; 
DESCRIBE Customer; 
CREATE TABLE Branch ( 
    BranchID INT AUTO_INCREMENT PRIMARY KEY, 
    BranchName VARCHAR(100) NOT NULL, 
    IFSCCode VARCHAR(20) NOT NULL UNIQUE, 
    Location VARCHAR(255), 
    ManagerName VARCHAR(100) 
); 
 
CREATE TABLE Account ( 
    AccountID INT AUTO_INCREMENT PRIMARY KEY, 
    CustomerID INT NOT NULL, 
    BranchID INT NOT NULL, 
    AccountType VARCHAR(50) NOT NULL, 
    Balance DECIMAL(18,2) DEFAULT 0.00, 
    Status ENUM('Active', 'Blocked', 'Closed') DEFAULT 'Active', 
    DateCreated DATE NOT NULL, 
    FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID), 
    FOREIGN KEY (BranchID) REFERENCES Branch(BranchID) 
); 
CREATE TABLE Transaction ( 
    TransactionID INT AUTO_INCREMENT PRIMARY KEY, 
    AccountID INT NOT NULL, 
    Type ENUM('Deposit', 'Withdraw', 'Transfer') NOT NULL, 
    Amount DECIMAL(18,2) NOT NULL, 
    TransactionDate DATETIME DEFAULT CURRENT_TIMESTAMP, 
    Remarks VARCHAR(255), 
    FOREIGN KEY (AccountID) REFERENCES Account(AccountID) 
); 
CREATE TABLE Card ( 
    CardID INT AUTO_INCREMENT PRIMARY KEY, 
    AccountID INT NOT NULL, 
    CardType ENUM('Debit', 'Credit') NOT NULL, 
    CardNumber CHAR(16) NOT NULL UNIQUE, 
    CVV CHAR(3) NOT NULL, 
    IssueDate DATE NOT NULL, 
    ExpiryDate DATE NOT NULL, 
    Status ENUM('Active', 'Blocked', 'Expired') DEFAULT 'Active', 
    CardLimit DECIMAL(18,2) DEFAULT NULL, 
    CurrentOutstanding DECIMAL(18,2) DEFAULT NULL, 
    DailyLimit DECIMAL(18,2) DEFAULT NULL, 
    FOREIGN KEY (AccountID) REFERENCES Account(AccountID) 
); 
CREATE TABLE CardTransaction ( 
    CardTxnID INT AUTO_INCREMENT PRIMARY KEY, 
    CardID INT NOT NULL, 
    TxnDate DATETIME NOT NULL, 
    Amount DECIMAL(18,2) NOT NULL, 
    MerchantOrATM VARCHAR(100), 
    TxnType ENUM('POS', 'Online', 'ATM Withdrawal') NOT NULL, 
    Description VARCHAR(255), 
 FOREIGN KEY (CardID) REFERENCES Card(CardID) 
); 
CREATE TABLE CreditCardBilling ( 
    BillID INT AUTO_INCREMENT PRIMARY KEY, 
    CardID INT NOT NULL, 
    BillingStart DATE NOT NULL, 
    BillingEnd DATE NOT NULL, 
    DueDate DATE NOT NULL, 
    TotalAmount DECIMAL(18,2) NOT NULL, 
    MinimumDue DECIMAL(18,2) NOT NULL, 
    PaymentStatus ENUM('Paid', 'Unpaid', 'Overdue') DEFAULT 'Unpaid', 
 FOREIGN KEY (CardID) REFERENCES Card(CardID) 
); 
CREATE TABLE Employee ( 
    EmployeeID INT AUTO_INCREMENT PRIMARY KEY, 
    Name VARCHAR(100) NOT NULL, 
Role ENUM('Clerk', 'Manager', 'Cashier', 'Other') NOT NULL, 
BranchID INT NOT NULL, 
Username VARCHAR(50) NOT NULL UNIQUE, 
Password CHAR(64) NOT NULL,  -- assuming SHA-256 hashed password 
FOREIGN KEY (BranchID) REFERENCES Branch(BranchID) 
); 
ALTER TABLE Branch AUTO_INCREMENT = 1000; 
ALTER TABLE Customer AUTO_INCREMENT = 1000; 
ALTER TABLE Account AUTO_INCREMENT = 10000; 
INSERT INTO Branch (BranchName, IFSCCode, Location, ManagerName) VALUES 
('Chennai Central Branch', 'TNCH0001', 'No.123, Anna Salai, Chennai', 'Ravi Kumar'), 
('Coimbatore Main Branch', 'TNCO0002', 'No.45, Avinashi Road, Coimbatore', 'Lakshmi 
Narayanan'), 
('Madurai Branch', 'TNMA0003', 'No.78, Villapuram Main Rd, Madurai', 'Saraswati Devi'), 
('Tiruchirappalli Branch', 'TNTI0004', 'No.56, Thillai Nagar, Tiruchirappalli', 'Ganesh Iyer'), 
('Salem Branch', 'TNSA0005', 'No.89, Omalur Main Rd, Salem', 'Priya Rajan'); 

SELECT * FROM Branch; 
 
INSERT INTO Customer (Name, DOB, Address, PhoneNumber, Email, AadharNumber, 
Username, Passkey) VALUES 
('Ravi Kumar', '1980-05-12', '123 Anna Salai, Chennai', '9876543210', 
'ravi.kumar@example.com', '123456789012', 'ravi_kumar', 'ravi@123'), 
('Lakshmi Narayanan', '1975-08-30', '45 Avinashi Road, Coimbatore', '9876501234', 
'lakshmi.n@example.com', '123456789013', 'lakshmi_n', 'lakshmi@123'), 
('Saraswati Devi', '1990-12-15', '78 Villapuram Main Rd, Madurai', '9876512345', 
'saraswati.d@example.com', '123456789014', 'saraswati_d', 'saraswati@123'); 
INSERT INTO Account (CustomerID, BranchID, AccountType, Balance, Status, 
DateCreated) VALUES 
(1000, 1000, 'Savings', 15000.00, 'Active', '2024-01-15'), 
(1001, 1001, 'Current', 50000.00, 'Active', '2024-02-20'), 
(1002, 1002, 'Savings', 10000.00, 'Blocked', '2023-12-05'); 
INSERT INTO Transaction (AccountID, Type, Amount, TransactionDate, Remarks) VALUES 
(10000, 'Deposit', 5000.00, '2024-07-20 10:30:00', 'Initial deposit'), 
(10001, 'Withdraw', 2000.00, '2024-07-21 11:00:00', 'ATM withdrawal'), 
(10002, 'Transfer', 1000.00, '2024-07-22 12:15:00', 'Transfer to savings'); 
INSERT INTO Card (AccountID, CardType, CardNumber, CVV, IssueDate, ExpiryDate, 
Status, CardLimit, CurrentOutstanding, DailyLimit) VALUES 
(10000, 'Debit', '1111222233334444', '123', '2023-01-01', '2026-01-01', 'Active', NULL, NULL, 
25000.00), 
(10001, 'Credit', '5555666677778888', '456', '2022-05-10', '2025-05-10', 'Active', 100000.00, 
20000.00, NULL), 
(10002, 'Debit', '9999000011112222', '789', '2024-01-15', '2027-01-15', 'Blocked', NULL, 
NULL, 15000.00); 
INSERT INTO CardTransaction (CardID, TxnDate, Amount, MerchantOrATM, TxnType, 
Description) VALUES 
(1, '2024-07-20 14:30:00', 1200.00, 'BigBazaar', 'POS', 'Grocery shopping'), 
(2, '2024-07-21 16:00:00', 5000.00, 'Amazon', 'Online', 'Electronics purchase'), 
(3, '2024-07-22 10:10:00', 2000.00, 'SBI ATM', 'ATM Withdrawal', 'Cash withdrawal'); 
INSERT INTO CreditCardBilling (CardID, BillingStart, BillingEnd, DueDate, TotalAmount, 
MinimumDue, PaymentStatus) VALUES 
(2, '2024-06-01', '2024-06-30', '2024-07-15', 25000.00, 3500.00, 'Unpaid'), 
(2, '2024-05-01', '2024-05-31', '2024-06-15', 30000.00, 4000.00, 'Paid'); 
INSERT INTO Employee (Name, Role, BranchID, Username, Password) VALUES 
('Karthik Raj', 'Manager', 1000, 'karthik_r', 'kartik@123'), 
('Anjali Menon', 'Clerk', 1001, 'anjali_m', 'anjali@123'), 
('Suresh Kumar', 'Cashier', 1002, 'suresh_k', 'suresh@123');
select * from Account;
-- For Customer: rename Passkey -> password (and make VARCHAR(255))
ALTER TABLE Customer CHANGE Passkey password VARCHAR(255) NOT NULL;

-- For Employee: change CHAR(64) to VARCHAR(255) (bcrypt hashes ~60 chars)
ALTER TABLE Employee CHANGE Password password VARCHAR(255) NOT NULL;
ALTER TABLE Card 
MODIFY Status ENUM('Active', 'Blocked', 'Expired', 'Pending') DEFAULT 'Pending';

SELECT password FROM Customer;
SELECT * FROM Employee;
SELECT * FROM Customer;
SELECT * FROM Account;
SELECT * FROM CARD;
select * from Account;

-- DROP Database BankingManagementSystem;

