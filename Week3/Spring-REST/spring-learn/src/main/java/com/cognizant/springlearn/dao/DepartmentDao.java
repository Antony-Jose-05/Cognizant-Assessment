package com.cognizant.springlearn.dao;

import java.util.ArrayList;
import java.util.List;

import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.stereotype.Repository;

import com.cognizant.springlearn.model.Department;

@Repository
public class DepartmentDao {
    private static List<Department> departmentList;

    @SuppressWarnings("unchecked")
    public DepartmentDao() {
        if (departmentList == null) {
            try (ClassPathXmlApplicationContext context = new ClassPathXmlApplicationContext("employee.xml")) {
                departmentList = context.getBean("departmentList", ArrayList.class);
            }
        }
    }

    public List<Department> getAllDepartments() {
        return departmentList;
    }
}
