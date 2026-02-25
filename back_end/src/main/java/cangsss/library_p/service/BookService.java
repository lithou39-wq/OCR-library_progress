package cangsss.library_p.service;

import cangsss.library_p.pojo.Entity.Books;
import cangsss.library_p.pojo.dto.BookDto;
import cangsss.library_p.repository.BookRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookService implements IBookService{

    @Autowired
    BookRepository bookRepository;

    @Override
    @Transactional // 开启事务保证数据一致性
    public boolean add(BookDto book) {
        // 1. 查找现有书籍
        Books existingBook = bookRepository.findByTitleAndAuthor(book.getTitle(), book.getAuthor());

        if (existingBook != null) {
            // 2. 核心修正：处理数据库中数量为 null 的情况
            Integer currentQuantity = existingBook.getQuantity();
            if (currentQuantity == null) {
                currentQuantity = 0;
            }

            // 处理前端传来的数量可能为 null 的情况
            Integer addQuantity = book.getQuantity();
            if (addQuantity == null) {
                addQuantity = 0;
            }

            existingBook.setQuantity(currentQuantity + addQuantity);
            bookRepository.save(existingBook);
        } else {
            // 3. 不存在则新增
            Books bookPojo = new Books();
            BeanUtils.copyProperties(book, bookPojo);
            // 同样建议在保存前确保数量不为 null
            if (bookPojo.getQuantity() == null) {
                bookPojo.setQuantity(0);
            }
            bookRepository.save(bookPojo);
        }
        return true;
    }

    @Override
    public List<BookDto> findAll(String title) {
        // 1. 从数据库获取实体列表
        List<Books> bookList = bookRepository.findByTitle(title);

        // 2. 将 List<Books> 转换为 List<BookDto>
        return bookList.stream().map(book -> {
            BookDto dto = new BookDto();
            // 开始转换赋值
            dto.setTitle(book.getTitle());
            dto.setAuthor(book.getAuthor());
            dto.setPublisher(book.getPublisher());
            dto.setQuantity(book.getQuantity());
            dto.setPrice(book.getPrice());
            return dto;
        }).collect(Collectors.toList());
    }

    //精准判断是否存在该书籍
    @Override
    public Books changeBook(String title, String author){
        return bookRepository.findByTitleAndAuthor(title, author);
    }

    //改变书籍数量
    @Override
    public boolean updateBookQuantity(Books book, Integer quantity) {
        double updeteprice = book.getPrice() * quantity;

        quantity = book.getQuantity() + quantity;
        if(quantity < 0) {
            return false; // 数量不能为负数
        } else{
            book.setQuantity(quantity);
            bookRepository.save(book);
            return true;
        }

    }


}
