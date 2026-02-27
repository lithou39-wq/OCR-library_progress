package cangsss.library_p.pojo.Entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "Library_record")
public class Records {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    @Column(name = "record_id")
    private Integer id;
    @Column(name = "create_Time")
    private java.time.LocalDateTime createTime;
    @Column(name = "username")
    private String username;
    @Column(name = "book_Title")
    private String title;
    @Column(name = "status")
    private Boolean status;
    @Column(name = "quantity")
    private Integer changeQuantity;
    @Column(name = "alter_val")
    private Double alterval;

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Boolean getStatus() {
        return status;
    }

    public void setStatus(Boolean status) {
        this.status = status;
    }

    public Integer getChangeQuantity() {
        return changeQuantity;
    }

    public void setChangeQuantity(Integer changeQuantity) {
        this.changeQuantity = changeQuantity;
    }

    public Double getAlterval() {
        return alterval;
    }

    public void setAlterval(Double alterval) {
        this.alterval = alterval;
    }
}
