package cangsss.library_p.service;


import cangsss.library_p.pojo.Entity.Records;
import cangsss.library_p.repository.RecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
public class RecordService implements IRecordService {
    @Autowired
    private RecordRepository recordRepository;

    @Override
    public List<Records> getRecentRecords(int days,String username) {
        // 1. 业务逻辑校验：强制限制在 1-3 天内
        if (days <= 0) days = 1;
        if (days > 3) days = 3;

        // 2. 计算起始时间
        // minusDays(days - 1) 配合 atStartOfDay()
        // 可以获取从“前天”凌晨 00:00:00 开始到现在的记录
        LocalDateTime startTime = LocalDateTime.now()
                .minusDays(days - 1)
                .with(LocalTime.MIN);

        // 3. 调用 Repository 查询并返回
        return recordRepository.findByCreateTimeAfterAndUsernameOrderByCreateTimeDesc(startTime, username);
    }
}
