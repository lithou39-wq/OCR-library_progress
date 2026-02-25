package cangsss.library_p.pojo.Entity;

import jakarta.persistence.*;

@Entity
//将代码映射成一个表
@Table(name = "Library_books_1")
public class Books {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    @Column(name="book_id")
    private Integer bookId;

    @Column(name="book_name")
    private String title;

    @Column(name="authors")
    private String author;

    @Column(name="scources")
    private String publisher;

    @Column(name="book_count")
    private Integer quantity;

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    @Column(name = "price")
    private Double price;

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getPublisher() {
        return publisher;
    }

    public void setPublisher(String publisher) {
        this.publisher = publisher;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}
