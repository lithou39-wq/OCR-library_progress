package cangsss.library_p.service;

import cangsss.library_p.pojo.Entity.User;
import cangsss.library_p.pojo.dto.UserDto;

public interface IUserService {


    /**
     * 添加用户
     */
    User add(UserDto user);


    //检查用户名是否存在
    boolean checkUsernameExists(String username);

    //验证登录
    boolean verifyUser(String username, String password);

    //修改密码
    boolean updatePassword(String username, String oldPassword, String newPassword);

    //判断密钥
    boolean checkKey(String key);

    //更新密码
    boolean createpassword(String username, String passwoed);



//    ResponseMessage<Object> delete(Integer userId);


}
