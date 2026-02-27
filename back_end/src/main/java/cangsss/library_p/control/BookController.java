package cangsss.library_p.control;

import cangsss.library_p.pojo.Entity.Books;
import cangsss.library_p.pojo.ResponseMessage;
import cangsss.library_p.pojo.Result;
import cangsss.library_p.pojo.dto.BookDto;
import cangsss.library_p.service.IBookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/book")
public class BookController {
    @Autowired
    IBookService bookService;

    //添加
    @PostMapping("/add")
    public ResponseEntity<?> add(@RequestBody BookDto bookDto, @RequestHeader("Authorization") String authHeader) {
        bookDto.setUsername(authHeader);
        bookDto.setStatus(true);
        // 逻辑处理
        boolean savedBook = (bookService.add(bookDto) && bookService.tosave(bookDto));

        // 返回更丰富的信息
        return ResponseEntity.ok(new ResponseMessage(200, savedBook,"图书添加成功"));
    }

    //查找
    @PostMapping("/find")
    public Result<List<BookDto>> find(@RequestBody BookDto bookDto) {
        String title = bookDto.getTitle();

        // 逻辑判断
        if (title == null || title.trim().isEmpty()) {
            return Result.error("查询书名不能为空");
        }

        // 获取数据
        List<BookDto> results = bookService.findAll(title);

        // 返回包装后的结果
        return Result.success(results);
    }
    // 查看书是否存在
    @PostMapping("/check")
    public Result<Books> checkBookExists(@RequestBody Map<String, String> params) {
        String title = params.get("title");
        String author = params.get("author");
        Books book = bookService.changeBook(title, author);
        if(book == null){
            return Result.error("书籍不存在");
        } else{
            return Result.success(book);
        }
    }
    // 更新书籍数量
    @PostMapping("/updateQuantity")
    public Result<Books> changeBookQuantity(@RequestBody BookDto bookDto, @RequestHeader("Authorization") String authHeader) {
        String title = bookDto.getTitle();
        String author = bookDto.getAuthor();

        bookDto.setUsername(authHeader);
        Books book = bookService.changeBook(title, author);
        bookDto.setQuantity(book.getQuantity());

        if (bookDto.getChangeQuantity() < 0) {
            // 负数代表出库（借书）
            bookDto.setStatus(false);
            bookDto.setChangeQuantity(Math.abs(bookDto.getChangeQuantity()));// 转为正数处理
        } else {
            // 正数代表入库（还书/新增）
            bookDto.setStatus(true);
        }
        boolean updated = bookService.updateBookQuantity(bookDto);
        if (!updated) {
            return Result.error("更新失败,库存数量不足！");
        }

        bookService.tosave(bookDto);
        return Result.success();
    }
}
