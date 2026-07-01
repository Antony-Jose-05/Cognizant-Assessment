package com.cognizant.springlearn.dao;

import java.util.ArrayList;
import java.util.List;

import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.stereotype.Repository;

import com.cognizant.springlearn.model.Employee;

@Repository
public class EmployeeDao {
    private static List<Employee> employeeList;

    @SuppressWarnings("unchecked")
    public EmployeeDao() {
        if (employeeList == null) {
            try (ClassPathXmlApplicationContext context = new ClassPathXmlApplicationContext("employee.xml")) {
                employeeList = context.getBean("employeeList", ArrayList.class);
            }
        }
    }

    public List<Employee> getAllEmployees() {
        return employeeList;
    }
}
