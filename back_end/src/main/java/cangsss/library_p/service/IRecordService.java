package cangsss.library_p.service;

import cangsss.library_p.pojo.Entity.Records;

import java.util.List;

public interface IRecordService {
    List<Records> getRecentRecords(int days, String username);
}
