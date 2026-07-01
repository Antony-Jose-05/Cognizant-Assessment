insert into country values ('IN', 'India');
insert into country values ('US', 'United States');
insert into country values ('DE', 'Germany');
insert into country values ('JP', 'Japan');
insert into country values ('BV', 'Bouvet Island');
insert into country values ('DJ', 'Djibouti');
insert into country values ('GP', 'Guadeloupe');
insert into country values ('GS', 'South Georgia and the South Sandwich Islands');
insert into country values ('LU', 'Luxembourg');
insert into country values ('SS', 'South Sudan');
insert into country values ('TF', 'French Southern Territories');
insert into country values ('UM', 'United States Minor Outlying Islands');
insert into country values ('ZA', 'South Africa');
insert into country values ('ZM', 'Zambia');
insert into country values ('ZW', 'Zimbabwe');

insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('FB', '2019-09-03', 184.00, 182.39, 9779400);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('FB', '2019-09-04', 184.65, 187.14, 11308000);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('FB', '2019-09-05', 188.53, 190.90, 13876700);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('FB', '2019-09-06', 190.21, 187.49, 15226800);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('FB', '2019-01-31', 165.60, 166.69, 77233600);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('FB', '2018-10-31', 155.00, 151.79, 60101300);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('FB', '2018-12-19', 141.21, 133.24, 57404900);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('GOOGL', '2019-04-22', 1236.67, 1253.76, 954200);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('GOOGL', '2019-04-23', 1256.64, 1270.59, 1593400);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('GOOGL', '2019-04-24', 1270.59, 1260.05, 1169800);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('GOOGL', '2019-04-29', 1280.51, 1296.20, 3618400);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('GOOGL', '2019-10-17', 1251.40, 1252.80, 1047900);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('NFLX', '2018-12-24', 242.00, 233.88, 9547600);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('NFLX', '2018-12-21', 263.83, 246.39, 21397600);
insert into stock(st_code, st_date, st_open, st_close, st_volume) values ('NFLX', '2018-12-26', 233.92, 253.67, 14402700);

insert into department(dp_id, dp_name) values (1, 'Engineering');
insert into department(dp_id, dp_name) values (2, 'Finance');
insert into department(dp_id, dp_name) values (3, 'HR');

insert into skill(sk_id, sk_name) values (1, 'Java');
insert into skill(sk_id, sk_name) values (2, 'Spring');
insert into skill(sk_id, sk_name) values (3, 'Hibernate');
insert into skill(sk_id, sk_name) values (4, 'SQL');

insert into employee(em_id, em_name, em_salary, em_permanent, em_date_of_birth, em_dp_id)
values (1, 'Asha', 54000, true, '1998-06-12', 1);
insert into employee(em_id, em_name, em_salary, em_permanent, em_date_of_birth, em_dp_id)
values (2, 'Ravi', 62000, true, '1995-02-18', 2);
insert into employee(em_id, em_name, em_salary, em_permanent, em_date_of_birth, em_dp_id)
values (3, 'Mira', 47000, false, '2000-09-02', 1);
insert into employee(em_id, em_name, em_salary, em_permanent, em_date_of_birth, em_dp_id)
values (4, 'John', 51000, true, '1997-12-21', 3);

insert into employee_skill values (1, 1);
insert into employee_skill values (1, 2);
insert into employee_skill values (2, 2);
insert into employee_skill values (2, 4);
insert into employee_skill values (3, 3);
insert into employee_skill values (3, 4);
insert into employee_skill values (4, 1);
insert into employee_skill values (4, 3);
