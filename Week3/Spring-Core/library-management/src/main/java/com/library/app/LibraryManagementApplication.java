package com.library.app;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.library.service.BookService;

public class LibraryManagementApplication {

    public static void main(String[] args) {
        ApplicationContext context = new ClassPathXmlApplicationContext("applicationContext.xml");
        BookService service = context.getBean("bookService", BookService.class);

        service.showLibraryStatus();
        service.addSampleBook("Effective Java");
        System.out.println(service.getBookInfo("Effective Java"));
        System.out.println(service.getBookInfo("Refactoring"));

        ((ClassPathXmlApplicationContext) context).close();
    }
}
