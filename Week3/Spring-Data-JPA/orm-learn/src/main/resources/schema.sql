create table country (
    co_code varchar(2) primary key,
    co_name varchar(50)
);

create table stock (
    st_id int auto_increment primary key,
    st_code varchar(10),
    st_date date,
    st_open numeric(10,2),
    st_close numeric(10,2),
    st_volume numeric(15,0)
);

create table department (
    dp_id int auto_increment primary key,
    dp_name varchar(50)
);

create table skill (
    sk_id int auto_increment primary key,
    sk_name varchar(50)
);

create table employee (
    em_id int auto_increment primary key,
    em_name varchar(50),
    em_salary numeric(12,2),
    em_permanent boolean,
    em_date_of_birth date,
    em_dp_id int,
    constraint fk_employee_department foreign key (em_dp_id) references department(dp_id)
);

create table employee_skill (
    es_em_id int,
    es_sk_id int,
    constraint fk_emp_skill_emp foreign key (es_em_id) references employee(em_id),
    constraint fk_emp_skill_skill foreign key (es_sk_id) references skill(sk_id)
);
