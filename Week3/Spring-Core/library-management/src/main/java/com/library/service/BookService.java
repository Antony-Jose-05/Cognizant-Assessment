package com.library.service;

import com.library.repository.BookRepository;

public class BookService {
    private BookRepository bookRepository;
    private final String libraryName;

    public BookService(String libraryName) {
        this.libraryName = libraryName;
    }

    public void setBookRepository(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    public void showLibraryStatus() {
        System.out.println("Library Name : " + libraryName);
        System.out.println("Books Loaded : " + bookRepository.getBooks().size());
        System.out.println("Book List    : " + bookRepository.getBooks());
    }

    public void addSampleBook(String bookName) {
        bookRepository.addBook(bookName);
        System.out.println("Added book : " + bookName);
    }

    public String getBookInfo(String bookName) {
        String found = bookRepository.findBookByName(bookName);

        if (found == null) {
            return "Book not found";
        }

        return "Found book -> " + found;
    }
}
