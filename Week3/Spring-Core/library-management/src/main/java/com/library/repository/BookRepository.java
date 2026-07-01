package com.library.repository;

import java.util.ArrayList;
import java.util.List;

public class BookRepository {
    private final List<String> bookNames = new ArrayList<>();

    public BookRepository() {
        bookNames.add("Clean Code");
        bookNames.add("Spring in Action");
        bookNames.add("Java Concurrency in Practice");
    }

    public List<String> getBooks() {
        return new ArrayList<>(bookNames);
    }

    public void addBook(String name) {
        bookNames.add(name);
    }

    public String findBookByName(String name) {
        for (String book : bookNames) {
            if (book.equalsIgnoreCase(name)) {
                return book;
            }
        }

        return null;
    }
}
