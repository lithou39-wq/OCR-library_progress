package cangsss.library_p.service;

import cangsss.library_p.Until.JwtUtils;
import cangsss.library_p.pojo.Entity.Books;
import cangsss.library_p.pojo.Entity.Records;
import cangsss.library_p.pojo.dto.BookDto;
import cangsss.library_p.repository.BookRepository;
import cangsss.library_p.repository.RecordRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookService implements IBookService{

    @Autowired
    BookRepository bookRepository;
    @Autowired
    RecordRepository recordRepository;
    @Autowired
    private JwtUtils jwtUtils;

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
            Integer addQuantity = book.getChangeQuantity();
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
                bookPojo.setQuantity(book.getChangeQuantity());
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
    public boolean updateBookQuantity(BookDto bookDto) {
        // 1. 根据书名和作者查出数据库中现有的书籍实体（假设你有一个相应的方法）
        // 注意：一定要操作从数据库里查出来的这个 'existingBook'
        Books existingBook = bookRepository.findByTitleAndAuthor(bookDto.getTitle(), bookDto.getAuthor());

        if (existingBook == null) {
            return false; // 书籍不存在
        }

        // 2. 计算新库存 (使用数据库里的真实库存 existingBook.getBookCount())
        int currentStock = existingBook.getQuantity();
        int change = bookDto.getChangeQuantity();
        int newQuantity;

        if (bookDto.isStatus()) {
            newQuantity = currentStock + change;
        } else {
            newQuantity = currentStock - change;
        }

        if (newQuantity < 0) {
            return false; // 库存不足
        }

        // 3. 将新数量设置回从数据库查出来的对象中
        existingBook.setQuantity(newQuantity);

        // 4. 保存这个带有主键 ID 的对象，JPA 就会自动执行 UPDATE
        bookRepository.save(existingBook);

        // 同步更新 DTO 供后续逻辑（如日志保存）使用
        bookDto.setQuantity(newQuantity);
        return true;
    }

    //保存用户操作
    @Override
    public boolean tosave(BookDto recordDto){
        Records records = new Records();

        BeanUtils.copyProperties(recordDto, records);
        records.setCreateTime(LocalDateTime.now());
        records.setAlterval(recordDto.getPrice() * recordDto.getChangeQuantity());
        records.setUsername(jwtUtils.getUsernameFromToken(recordDto.getUsername()));

        recordRepository.save(records);
        return true;
    }


}
