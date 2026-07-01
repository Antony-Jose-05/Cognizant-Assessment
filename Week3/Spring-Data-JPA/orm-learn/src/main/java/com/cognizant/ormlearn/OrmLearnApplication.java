package com.cognizant.ormlearn;

import java.time.LocalDate;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.cognizant.ormlearn.model.Country;
import com.cognizant.ormlearn.model.Employee;
import com.cognizant.ormlearn.model.Stock;
import com.cognizant.ormlearn.service.CountryService;
import com.cognizant.ormlearn.service.EmployeeService;
import com.cognizant.ormlearn.service.StockService;

@SpringBootApplication
public class OrmLearnApplication {
    private static final Logger LOGGER = LoggerFactory.getLogger(OrmLearnApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(OrmLearnApplication.class, args);
        LOGGER.info("Inside main");
    }

    @Bean
    CommandLineRunner runDemo(CountryService countryService, StockService stockService, EmployeeService employeeService) {
        return args -> {
            LOGGER.info("Start country demo");
            List<Country> countries = countryService.getAllCountries();
            LOGGER.debug("countries={}", countries);
            LOGGER.debug("find by code={}", countryService.getCountry("IN"));

            Country france = new Country("FR", "France");
            countryService.addCountry(france);
            countryService.updateCountry(new Country("FR", "France Republic"));
            LOGGER.debug("search contains 'ou'={}", countryService.searchByPartialName("ou"));
            LOGGER.debug("search starts with Z={}", countryService.searchByStart("Z"));

            LOGGER.info("Start stock demo");
            List<Stock> septemberFb = stockService.getFacebookSeptember2019(LocalDate.of(2019, 9, 1), LocalDate.of(2019, 9, 30));
            LOGGER.debug("September FB={}", septemberFb);
            LOGGER.debug("Google above 1250={}", stockService.getGoogleAbove1250());
            LOGGER.debug("Top volume={}", stockService.getTop3VolumeDays());
            LOGGER.debug("Netflix low days={}", stockService.getNetflixLowestDays());

            LOGGER.info("Start employee demo");
            Employee employee = employeeService.get(1);
            LOGGER.debug("Employee={}", employee);
            LOGGER.debug("Department={}", employee.getDepartment());
            LOGGER.debug("Skills={}", employee.getSkillList());
            LOGGER.debug("Permanent Employees={}", employeeService.getAllPermanentEmployees());
            LOGGER.debug("Average salary in department 1={}", employeeService.getAverageSalary(1));
            LOGGER.debug("Native employees={}", employeeService.getAllEmployeesNative());
        };
    }
}
