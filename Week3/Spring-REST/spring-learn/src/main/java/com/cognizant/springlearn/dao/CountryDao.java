package com.cognizant.springlearn.dao;

import java.util.List;

import org.springframework.stereotype.Repository;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.cognizant.springlearn.model.Country;

@Repository
public class CountryDao {
    private static Country india;
    private static List<Country> countryList;

    @SuppressWarnings("unchecked")
    public CountryDao() {
        if (countryList == null || india == null) {
            try (ClassPathXmlApplicationContext context = new ClassPathXmlApplicationContext("country.xml")) {
                india = context.getBean("country", Country.class);
                countryList = context.getBean("countryList", List.class);
            }
        }
    }

    public Country getIndia() {
        return india;
    }

    public List<Country> getAllCountries() {
        return countryList;
    }
}
