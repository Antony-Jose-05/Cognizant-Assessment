package com.cognizant.greet.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class GreetController {

    @GetMapping("/greet")
    public Map<String, String> greet() {
        return Map.of("message", "Hello World");
    }
}
