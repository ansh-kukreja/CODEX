CREATE DATABASE college;

CREATE DATABASE IF NOT EXISTS temp;


DROP DATABASE temp;

SHOW DATABASES;


USE college;

SHOW TABLES;


--// Creating Table inside a Database

-- CREATE TABLE table_name (
--     col1 datatype constraint,
--     col2 datatype constraint
-- );

CREATE TABLE student (
    rollno INT,
    name VARCHAR(40),
    age INT
);

INSERT INTO student VALUES
(101, "SeedheMaut", 26),
(102, "UlteMaut", 27),
(103, "ErrorBhai", 20),
(039, "Ansh", 23);

SELECT * FROM student;




