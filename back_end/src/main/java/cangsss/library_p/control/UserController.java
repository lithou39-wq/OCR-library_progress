package cangsss.library_p.control;



import cangsss.library_p.Until.JwtUtils;
import cangsss.library_p.pojo.ResponseMessage;
import cangsss.library_p.pojo.Result;
import cangsss.library_p.pojo.Entity.User;
import cangsss.library_p.pojo.dto.UserDto;
import cangsss.library_p.service.IUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
@RestController
@RequestMapping("/user")
public class UserController {
    @Autowired
    IUserService userService;
    @Autowired
    private JwtUtils jwtUtils;

    //Rest接口集
    // 增加
    @PostMapping("/add")  //前端请求地址URL: localhost:8080/user    method: post
    //@RequestBody 传进来的是一个json文本，他会帮我转成代码
    //@Validated  实现我加的@NotBlank方法（非空格）
    public ResponseMessage<User> add(@Validated @RequestBody UserDto user){  //帮我们自动转成对象
        String username = user.getUsername();
        if(userService.checkUsernameExists(username)){
            return ResponseMessage.error(400,"注册失败! 用户名已存在");
        }
        else {
            User userNew = userService.add(user);
            return ResponseMessage.success(userNew);
        }
    }

    //修改密码
    @PostMapping("/update-password")
    public ResponseEntity<?> changePassword(@RequestBody Map<String, String> data) {
        String username = data.get("username");
        String oldPwd = data.get("oldPassword");
        String newPwd = data.get("newPassword");

        boolean isSuccess = userService.updatePassword(username, oldPwd, newPwd);

        if (isSuccess) {
            return ResponseEntity.ok("密码修改成功");
        } else {
            return ResponseEntity.status(400).body("修改失败：旧密码错误或用户不存在");
        }
    }


    /**
     * 验证用户登录接口
     * 对应前端：api.post('/user/verify', { username: '...', password: '...' })
     */
    @PostMapping("/verify")
    public ResponseEntity<?> verifyUser(@RequestBody Map<String, String> loginData) {
        // 2. 从前端传来的 JSON 包裹里取出账号密码
        String username = loginData.get("username");
        String password = loginData.get("password");

        // 3. 调用 Service 层那个 existsBy... 的方法
        boolean isValid = userService.verifyUser(username, password);

        // 4. 根据结果给前端不同的回信
        if (isValid) {
            // 登录成功，返回 200 状态码
            String token = jwtUtils.generateToken(username);
            Map<String, String> response = new HashMap<>();
            response.put("token", token);
            response.put("message", "登录成功");

            return ResponseEntity.ok(response);
        } else {
            // 登录失败，返回 401 状态码（表示未授权）
            return ResponseEntity.status(401).body("账号或密码错误");
        }
    }

    //判断密钥
    @PostMapping("/checkKey")
    public Result<Boolean> checkKey(@RequestBody String rawKey) {
        // 调用注入了 keyComponent 的 service
        boolean isValid = userService.checkKey(rawKey);
        return isValid ? Result.success(true) : Result.error("密钥错误");
    }
    //覆盖密码
    @PostMapping("/createpassword")
    public Result<Boolean> createPassword(@RequestBody Map<String, String> data) {
        String username = data.get("username");
        String password = data.get("password");
        boolean isSuccess = userService.createpassword(username, password);
        if(isSuccess){
            return Result.success(true);
        } else{
            return Result.error("用户不存在！");
        }
    }

}
