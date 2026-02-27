package cangsss.library_p.Until;

import cangsss.library_p.repository.RecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class CleanUpTask {

    @Autowired
    private RecordRepository recordRepository;

    // cron 表达式：每天凌晨 0 点执行一次
    @Scheduled(cron = "0 0 0 * * ?")
    public void cleanOldRecords() {
        // 计算 3 天前的时间点
        LocalDateTime threeDaysAgo = LocalDateTime.now().minusDays(3);

        // 执行删除
        recordRepository.deleteRecordsOlderThan(threeDaysAgo);

        System.out.println("清理任务执行完毕，已删除 " + threeDaysAgo + " 之前的记录");
    }
}