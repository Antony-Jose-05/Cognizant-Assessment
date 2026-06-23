SET SERVEROUTPUT ON;

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Loans';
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
    IsVIP VARCHAR2(5),
    LastModified DATE
);

CREATE TABLE Loans (
    LoanID NUMBER PRIMARY KEY,
    CustomerID NUMBER,
    LoanAmount NUMBER(12,2),
    InterestRate NUMBER(5,2),
    StartDate DATE,
    EndDate DATE,
    CONSTRAINT fk_loan_customer FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

INSERT INTO Customers VALUES (1, 'Raman', TO_DATE('1958-02-14', 'YYYY-MM-DD'), 12000, 'FALSE', SYSDATE);
INSERT INTO Customers VALUES (2, 'Mira', TO_DATE('1988-09-25', 'YYYY-MM-DD'), 9800, 'FALSE', SYSDATE);
INSERT INTO Customers VALUES (3, 'Joseph', TO_DATE('1961-06-10', 'YYYY-MM-DD'), 25000, 'FALSE', SYSDATE);
INSERT INTO Customers VALUES (4, 'Kavi', TO_DATE('1995-11-05', 'YYYY-MM-DD'), 4300, 'FALSE', SYSDATE);

INSERT INTO Loans VALUES (101, 1, 500000, 9.50, ADD_MONTHS(SYSDATE, -20), TRUNC(SYSDATE) + 10);
INSERT INTO Loans VALUES (102, 2, 220000, 10.25, ADD_MONTHS(SYSDATE, -8), TRUNC(SYSDATE) + 45);
INSERT INTO Loans VALUES (103, 3, 150000, 8.75, ADD_MONTHS(SYSDATE, -15), TRUNC(SYSDATE) + 5);
INSERT INTO Loans VALUES (104, 4, 300000, 11.10, ADD_MONTHS(SYSDATE, -4), TRUNC(SYSDATE) + 22);

COMMIT;

DECLARE
    v_age NUMBER;
BEGIN
    FOR rec IN (
        SELECT c.CustomerID, c.Name, c.DOB, l.LoanID, l.InterestRate
        FROM Customers c
        JOIN Loans l ON l.CustomerID = c.CustomerID
        ORDER BY c.CustomerID
    ) LOOP
        v_age := TRUNC(MONTHS_BETWEEN(SYSDATE, rec.DOB) / 12);

        IF v_age > 60 THEN
            UPDATE Loans
            SET InterestRate = InterestRate - 1
            WHERE LoanID = rec.LoanID;

            DBMS_OUTPUT.PUT_LINE('1% discount given for ' || rec.Name || ', age ' || v_age);
        ELSIF v_age >= 55 THEN
            DBMS_OUTPUT.PUT_LINE(rec.Name || ' checked, almost in senior slab');
        ELSE
            DBMS_OUTPUT.PUT_LINE('No rate change for ' || rec.Name);
        END IF;
    END LOOP;

    COMMIT;
END;
/

DECLARE
    vipTxt Customers.IsVIP%TYPE;
BEGIN
    FOR c IN (
        SELECT CustomerID, Name, Balance
        FROM Customers
        ORDER BY CustomerID
    ) LOOP
        vipTxt := CASE
                    WHEN c.Balance > 10000 THEN 'TRUE'
                    ELSE 'FALSE'
                  END;

        UPDATE Customers
        SET IsVIP = vipTxt,
            LastModified = SYSDATE
        WHERE CustomerID = c.CustomerID;

        DBMS_OUTPUT.PUT_LINE(c.Name || ' VIP set to ' || vipTxt);
    END LOOP;

    COMMIT;
END;
/

BEGIN
    FOR x IN (
        SELECT c.Name,
               l.LoanID,
               l.EndDate,
               TRUNC(l.EndDate - SYSDATE) AS days_left
        FROM Customers c
        JOIN Loans l ON l.CustomerID = c.CustomerID
        WHERE l.EndDate BETWEEN TRUNC(SYSDATE) AND TRUNC(SYSDATE) + 30
        ORDER BY l.EndDate
    ) LOOP
        CASE
            WHEN x.days_left <= 7 THEN
                DBMS_OUTPUT.PUT_LINE('Urgent reminder for ' || x.Name || ' loan ' || x.LoanID || ' due in ' || x.days_left || ' days');
            WHEN x.days_left <= 15 THEN
                DBMS_OUTPUT.PUT_LINE('Reminder for ' || x.Name || ' loan ' || x.LoanID || ' due pretty soon');
            ELSE
                DBMS_OUTPUT.PUT_LINE('Heads up to ' || x.Name || ' loan ' || x.LoanID || ' due this month');
        END CASE;
    END LOOP;
END;
/

SELECT CustomerID, Name, Balance, IsVIP FROM Customers ORDER BY CustomerID;
SELECT LoanID, CustomerID, InterestRate, EndDate FROM Loans ORDER BY LoanID;
