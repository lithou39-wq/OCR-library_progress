package cangsss.library_p.control;

import cangsss.library_p.Until.JwtUtils;
import cangsss.library_p.pojo.Entity.Records;
import cangsss.library_p.service.RecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/record")
public class RescordController {
    @Autowired
    private RecordService recordService;
    @Autowired
    private JwtUtils jwtUtils;

    @GetMapping("/recent")
    public ResponseEntity<List<Records>> getRecent(@RequestParam int days, @RequestHeader("Authorization") String authHeader) {
        String username = jwtUtils.getUsernameFromToken(authHeader);
        List<Records> list = recordService.getRecentRecords(days,username);
        return ResponseEntity.ok(list);
    }
}
