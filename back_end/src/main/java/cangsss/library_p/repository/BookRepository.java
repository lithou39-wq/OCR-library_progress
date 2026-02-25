package cangsss.library_p.repository;
import cangsss.library_p.pojo.Entity.Books;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Books, Integer> {
    // 根据书籍名称和作者查找书籍
    Books findByTitleAndAuthor(String bookname, String author);
    // 根据书籍名来search书籍
    List<Books> findByTitle(String bookTitle);
}
