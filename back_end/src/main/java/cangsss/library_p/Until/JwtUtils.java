package cangsss.library_p.Until;

import cangsss.library_p.SSH_key.Key;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import jakarta.annotation.PostConstruct; // 注意：如果是 Spring Boot 3，使用 jakarta
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
public class JwtUtils {
    @Autowired
    private Key keyComponent;

    // 1. 先声明变量，不要在这里直接调用 keyComponent.getTokenKey()
    private String tokenKey;

    // 2. 使用 @PostConstruct 注解
    // 这个方法会在 keyComponent 成功注入后自动执行
    @PostConstruct
    public void init() {
        this.tokenKey = keyComponent.getTokenKey();
    }

    //生成token
    public String generateToken(String username){
        return Jwts.builder()
                .setSubject(username) // 直接传 username 即可
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 86400000))
                .signWith(SignatureAlgorithm.HS256, tokenKey)
                .compact();
    }

    // 从 Token 中获取用户名
    public String getUsernameFromToken(String token) {
        if (token.startsWith("Bearer ")) {
            token = token.substring(7);
        }

        Claims claims = Jwts.parser()
                .setSigningKey(tokenKey)
                .parseClaimsJws(token)
                .getBody();

        return claims.getSubject();
    }
}