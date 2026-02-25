package cangsss.library_p.service;

import cangsss.library_p.SSH_key.Key;
import cangsss.library_p.pojo.Entity.User;
import cangsss.library_p.pojo.dto.UserDto;
import cangsss.library_p.repository.UserRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service    //spring的bean

public class UserService implements IUserService{

    @Autowired
    private Key keyComponent;

    @Autowired
    private UserRepository userRepository;

    //注册
    @Override
    public User add(UserDto user){

        User userPojo  = new User();

        BeanUtils.copyProperties(user,userPojo);

        return userRepository.save(userPojo);
        //调用数据访问类
    }
    //检查用户名是否存在
    @Override
    public boolean checkUsernameExists(String username){
        return userRepository.existsByUsername(username);
    }

    //登录
    @Override
    public boolean verifyUser(String username, String password) {
        // 直接返回数据库的检查结果
        return userRepository.existsByUsernameAndPassword(username, password);
    }

    //修改密码

    @Override
    public boolean updatePassword(String username, String oldPassword, String newPassword) {
        // 1. 查找用户
        User user = userRepository.findByUsername(username);

        // 2. 检查用户是否存在，以及旧密码是否正确
        if (user != null && user.getPassword().equals(oldPassword)) {
            // 3. 设置新密码
            user.setPassword(newPassword);
            // 4. 保存回数据库（save方法在ID存在时会自动执行更新操作）
            userRepository.save(user);
            return true;
        }

        return false; // 用户不存在或旧密码错误
    }

    //判断密钥
    @Override
    public boolean checkKey(String inputKey){
        // 建议加上 trim() 防止空格干扰，加上 null 判断防止崩溃
        if (inputKey == null || keyComponent.getKey() == null) return false;

        String cleanKey = inputKey.replace("\"", "");
        return cleanKey.equals(keyComponent.getKey());
    }

    //更新密码
    @Override
    public boolean createpassword(String username, String password){
        if(userRepository.findByUsername(username) == null){
            return false;
        } else{
            User user = userRepository.findByUsername(username);
            user.setPassword(password);
            userRepository.save(user);
            return true;
        }
    }


}
