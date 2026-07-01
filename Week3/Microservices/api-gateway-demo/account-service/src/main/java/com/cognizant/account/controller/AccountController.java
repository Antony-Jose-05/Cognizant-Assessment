package com.cognizant.account.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.cognizant.account.model.AccountDetails;

@RestController
public class AccountController {

    @GetMapping("/accounts/{number}")
    public AccountDetails getAccount(@PathVariable String number) {
        return new AccountDetails(number, "savings", 234343);
    }
}
