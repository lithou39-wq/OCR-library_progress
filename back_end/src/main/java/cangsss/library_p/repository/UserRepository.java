package cangsss.library_p.repository;


import cangsss.library_p.pojo.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface UserRepository extends JpaRepository<User, Integer> {
    // 根据用户名查找用户对象
    User findByUsername(String username);
    // 检查用户名是否存在
    boolean existsByUsername(String username);
    // 检查用户名和密码是否匹配
    boolean existsByUsernameAndPassword(String username, String password);
}
