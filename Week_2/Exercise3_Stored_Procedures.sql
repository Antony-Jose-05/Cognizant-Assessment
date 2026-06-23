SET SERVEROUTPUT ON;

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Accounts';
EXCEPTION
    WHEN OTHERS THEN
        IF SQLCODE != -942 THEN
            RAISE;
        END IF;
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Employees';
EXCEPTION
    WHEN OTHERS THEN
        IF SQLCODE != -942 THEN
            RAISE;
        END IF;
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Customers';
EXCEPTION
    WHEN OTHERS THEN
        IF SQLCODE != -942 THEN
            RAISE;
        END IF;
END;
/

CREATE TABLE Customers (
    CustomerID NUMBER PRIMARY KEY,
    Name VARCHAR2(100),
    DOB DATE,
    Balance NUMBER(12,2),
    LastModified DATE
);

CREATE TABLE Accounts (
    AccountID NUMBER PRIMARY KEY,
    CustomerID NUMBER,
    AccountType VARCHAR2(20),
    Balance NUMBER(12,2),
    LastModified DATE,
    CONSTRAINT fk_acc_customer FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

CREATE TABLE Employees (
    EmployeeID NUMBER PRIMARY KEY,
    Name VARCHAR2(100),
    Position VARCHAR2(50),
    Salary NUMBER(12,2),
    Department VARCHAR2(50),
    HireDate DATE
);

INSERT INTO Customers VALUES (1, 'John', TO_DATE('1985-05-15', 'YYYY-MM-DD'), 1000, SYSDATE);
INSERT INTO Customers VALUES (2, 'Jane', TO_DATE('1990-07-20', 'YYYY-MM-DD'), 1500, SYSDATE);
INSERT INTO Customers VALUES (3, 'Asha', TO_DATE('1979-03-11', 'YYYY-MM-DD'), 2400, SYSDATE);

INSERT INTO Accounts VALUES (101, 1, 'Savings', 10000, SYSDATE);
INSERT INTO Accounts VALUES (102, 2, 'Savings', 6000, SYSDATE);
INSERT INTO Accounts VALUES (103, 3, 'Checking', 4000, SYSDATE);

INSERT INTO Employees VALUES (1, 'Alice', 'Manager', 70000, 'HR', TO_DATE('2015-06-15', 'YYYY-MM-DD'));
INSERT INTO Employees VALUES (2, 'Bob', 'Developer', 60000, 'IT', TO_DATE('2017-03-20', 'YYYY-MM-DD'));
INSERT INTO Employees VALUES (3, 'Neha', 'Tester', 52000, 'IT', TO_DATE('2019-08-12', 'YYYY-MM-DD'));

COMMIT;

CREATE OR REPLACE PROCEDURE ProcessMonthlyInterest(
    p_rate IN NUMBER,
    p_rows OUT NUMBER
) IS
    dummy_id Accounts.AccountID%TYPE;
BEGIN
    SELECT AccountID
    INTO dummy_id
    FROM Accounts
    WHERE AccountType = 'Savings'
      AND ROWNUM = 1;

    UPDATE Accounts
    SET Balance = Balance + (Balance * p_rate / 100),
        LastModified = SYSDATE
    WHERE AccountType = 'Savings';

    p_rows := SQL%ROWCOUNT;
    DBMS_OUTPUT.PUT_LINE('Interest done for ' || p_rows || ' savings accounts');
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        p_rows := 0;
        DBMS_OUTPUT.PUT_LINE('No savings account found');
    WHEN OTHERS THEN
        p_rows := 0;
        DBMS_OUTPUT.PUT_LINE('Problem in ProcessMonthlyInterest: ' || SQLERRM);
END;
/

CREATE OR REPLACE PROCEDURE UpdateEmployeeBonus(
    p_dept IN VARCHAR2,
    p_bonus_pct IN NUMBER,
    p_rows OUT NUMBER
) IS
    dummy_emp Employees.EmployeeID%TYPE;
BEGIN
    SELECT EmployeeID
    INTO dummy_emp
    FROM Employees
    WHERE Department = p_dept
      AND ROWNUM = 1;

    UPDATE Employees
    SET Salary = Salary + (Salary * p_bonus_pct / 100)
    WHERE Department = p_dept;

    p_rows := SQL%ROWCOUNT;
    DBMS_OUTPUT.PUT_LINE('Bonus updated in dept ' || p_dept || ' for ' || p_rows || ' employees');
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        p_rows := 0;
        DBMS_OUTPUT.PUT_LINE('No employee found in dept ' || p_dept);
    WHEN OTHERS THEN
        p_rows := 0;
        DBMS_OUTPUT.PUT_LINE('Problem in UpdateEmployeeBonus: ' || SQLERRM);
END;
/

CREATE OR REPLACE PROCEDURE TransferFunds(
    p_from_acc IN NUMBER,
    p_to_acc IN NUMBER,
    p_amt IN NUMBER,
    p_msg OUT VARCHAR2
) IS
    from_bal NUMBER(12,2);
    to_bal NUMBER(12,2);
BEGIN
    SELECT Balance
    INTO from_bal
    FROM Accounts
    WHERE AccountID = p_from_acc
    FOR UPDATE;

    SELECT Balance
    INTO to_bal
    FROM Accounts
    WHERE AccountID = p_to_acc
    FOR UPDATE;

    IF p_amt <= 0 THEN
        RAISE_APPLICATION_ERROR(-20002, 'Amount should be positive');
    END IF;

    IF from_bal < p_amt THEN
        RAISE_APPLICATION_ERROR(-20001, 'Insufficient funds');
    END IF;

    UPDATE Accounts
    SET Balance = Balance - p_amt,
        LastModified = SYSDATE
    WHERE AccountID = p_from_acc;

    UPDATE Accounts
    SET Balance = Balance + p_amt,
        LastModified = SYSDATE
    WHERE AccountID = p_to_acc;

    p_msg := 'Transfer completed';
    COMMIT;
    DBMS_OUTPUT.PUT_LINE(p_msg || ' from ' || p_from_acc || ' to ' || p_to_acc);
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        p_msg := 'One of the accounts was not found';
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE(p_msg);
    WHEN OTHERS THEN
        p_msg := 'Transfer failed: ' || SQLERRM;
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE(p_msg);
END;
/

VAR interest_rows NUMBER;
EXEC ProcessMonthlyInterest(1, :interest_rows);
PRINT interest_rows;

VAR bonus_rows NUMBER;
EXEC UpdateEmployeeBonus('IT', 8, :bonus_rows);
PRINT bonus_rows;

VAR transfer_msg VARCHAR2(100);
EXEC TransferFunds(101, 103, 500, :transfer_msg);
PRINT transfer_msg;

EXEC TransferFunds(101, 102, 50000, :transfer_msg);
PRINT transfer_msg;

SELECT AccountID, AccountType, Balance FROM Accounts ORDER BY AccountID;
SELECT EmployeeID, Name, Salary, Department FROM Employees ORDER BY EmployeeID;
