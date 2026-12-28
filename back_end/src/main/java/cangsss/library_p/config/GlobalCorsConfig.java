package cangsss.library_p.config;

import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

//使项目能够接受所有的来自前端的端口请求，仅用于测试，我真的调了好半天！
@Configuration
public class GlobalCorsConfig {

    @Bean
    public FilterRegistrationBean<CorsFilter> corsFilter() {
        CorsConfiguration config = new CorsConfiguration();

        //允许任何来源 (Origin)
        // 使用 Pattern("*") 可以绕过 "allowCredentials 为 true 时不能用星号" 的限制
        config.addAllowedOriginPattern("*");

        //允许所有的请求头
        config.addAllowedHeader("*");

        //允许所有的 HTTP 方法 (GET, POST, PUT, DELETE, OPTIONS)
        config.addAllowedMethod("*");

        //允许携带凭证（如果是登录功能，这通常是必须的）
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        // 对项目下所有的接口路径生效
        source.registerCorsConfiguration("/**", config);

        FilterRegistrationBean<CorsFilter> bean = new FilterRegistrationBean<>(new CorsFilter(source));
        // 设置最高优先级，确保它在所有业务逻辑（包括拦截器）之前执行
        bean.setOrder(Ordered.HIGHEST_PRECEDENCE);
        return bean;
    }
}
