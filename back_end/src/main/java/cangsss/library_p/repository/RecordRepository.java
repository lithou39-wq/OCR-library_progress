package cangsss.library_p.repository;


import cangsss.library_p.pojo.Entity.Records;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface RecordRepository extends JpaRepository<Records,Integer> {
    @Modifying
    @Transactional
    // MySQL 的语法：删除 create_time 早于某个时间点的记录
    @Query(value = "DELETE FROM Library_record WHERE create_Time < ?1", nativeQuery = true)
    void deleteRecordsOlderThan(LocalDateTime threshold);

    // Spring Data JPA 会根据方法名自动生成 SQL：
    // SELECT * FROM Library_record WHERE create_Time >= ? ORDER BY create_Time DESC
    List<Records> findByCreateTimeAfterOrderByCreateTimeDesc(LocalDateTime time);
    List<Records> findByCreateTimeAfterAndUsernameOrderByCreateTimeDesc(LocalDateTime time, String username);
}
