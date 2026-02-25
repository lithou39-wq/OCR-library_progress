package cangsss.library_p.control;

import cangsss.library_p.pojo.Entity.Books;
import cangsss.library_p.pojo.ResponseMessage;
import cangsss.library_p.pojo.Result;
import cangsss.library_p.pojo.dto.BookDto;
import cangsss.library_p.service.IBookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/book")
public class BookController {
    @Autowired
    IBookService bookService;

    //添加
    @PostMapping("/add")
    public ResponseEntity<?> add(@RequestBody BookDto bookDto) {
        // 逻辑处理
        boolean savedBook = bookService.add(bookDto);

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
    public Result<Books> changeBookQuantity(@RequestBody Map<String, Object> params) {

        String title = (String) params.get("title");
        String author = (String) params.get("author");
        Integer quantity = (Integer) params.get("quantity");

        Books book = bookService.changeBook(title, author);
        if (book == null) {
            return Result.error("书籍不存在");
        }

        boolean updated = bookService.updateBookQuantity(book, quantity);
        if (updated) {
            return Result.success();
        } else {
            return Result.error("更新失败,库存数量不足！");
        }
    }
}
