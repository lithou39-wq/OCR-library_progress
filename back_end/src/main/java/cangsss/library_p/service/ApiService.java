package cangsss.library_p.service;

import cangsss.library_p.SSH_key.Key;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ApiService implements IApiService {
    @Autowired
    Key key;
    @Override
    public String getDeepseekApi() {
        return key.getDeepSeekApi();
    }
}
