package cangsss.library_p.SSH_key;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.PropertySource;
import org.springframework.stereotype.Component;


@Component
@PropertySource("classpath:security.properties")
public class Key {
    @Value("${admin.SSH_Key}")
    private String key;

    public String getKey() {
        return key;
    }

    @Value("${admin.Token_Key}")
    private String tokenKey;

    public String getTokenKey() {
        return tokenKey;
    }

    @Value("${admin.DeepSeek_Api}")
    private String deepSeekApi;
    public String getDeepSeekApi() { return deepSeekApi; }
}
