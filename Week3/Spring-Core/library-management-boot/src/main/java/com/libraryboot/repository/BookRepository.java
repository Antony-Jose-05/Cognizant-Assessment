package com.libraryboot.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.libraryboot.model.Book;

public interface BookRepository extends JpaRepository<Book, Integer> {
}
