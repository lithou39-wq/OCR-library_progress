package cangsss.library_p.control;

import cangsss.library_p.service.IApiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ApiController {
    @Autowired
    IApiService apiService;

    @GetMapping("/deepseekApi")
    public ResponseEntity<?> getDeepseekApi() {
        String apiUrl = apiService.getDeepseekApi();
        return ResponseEntity.ok(apiUrl);
    }
}
