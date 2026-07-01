package com.cognizant.springlearn;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.cognizant.springlearn.model.Country;

@SpringBootApplication
public class SpringLearnApplication {
    private static final Logger LOGGER = LoggerFactory.getLogger(SpringLearnApplication.class);

    public static void main(String[] args) {
        ApplicationContext context = SpringApplication.run(SpringLearnApplication.class, args);
        LOGGER.info("Inside main");

        SpringLearnApplication app = context.getBean(SpringLearnApplication.class);
        app.displayDate();
        app.displayCountry();
        app.displayCountries();
    }

    public void displayDate() {
        LOGGER.info("START");
        try (ClassPathXmlApplicationContext context = new ClassPathXmlApplicationContext("date-format.xml")) {
            SimpleDateFormat format = context.getBean("dateFormat", SimpleDateFormat.class);
            Date date = format.parse("31/12/2018");
            LOGGER.debug("Date : {}", date);
        } catch (Exception ex) {
            LOGGER.error("Date parse issue", ex);
        }
        LOGGER.info("END");
    }

    public void displayCountry() {
        LOGGER.info("START");
        try (ClassPathXmlApplicationContext context = new ClassPathXmlApplicationContext("country.xml")) {
            Country country = context.getBean("country", Country.class);
            Country anotherCountry = context.getBean("country", Country.class);
            LOGGER.debug("Country : {}", country);
            LOGGER.debug("Same bean? {}", country == anotherCountry);
        }
        LOGGER.info("END");
    }

    @SuppressWarnings("unchecked")
    public void displayCountries() {
        LOGGER.info("START");
        try (ClassPathXmlApplicationContext context = new ClassPathXmlApplicationContext("country.xml")) {
            List<Country> countryList = context.getBean("countryList", List.class);
            LOGGER.debug("Country List : {}", countryList);
        }
        LOGGER.info("END");
    }
}
