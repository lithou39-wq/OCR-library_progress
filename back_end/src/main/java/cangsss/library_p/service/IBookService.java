package cangsss.library_p.service;

import cangsss.library_p.pojo.Entity.Books;

import cangsss.library_p.pojo.dto.BookDto;

import java.util.List;

public interface IBookService {

    boolean add(BookDto book);

    List<BookDto> findAll(String title);

    Books changeBook(String title, String author);


    //改变书籍数量
    boolean updateBookQuantity(Books book, Integer quantity);
}
