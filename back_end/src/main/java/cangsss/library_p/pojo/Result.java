package cangsss.library_p.pojo;

public class Result<T> {
    private boolean success;
    private String message;
    private T data;
    private String token;

    // 成功时的静态构造方法
    public static <T> Result<T> success(T data) {
        Result<T> result = new Result<>();
        result.setSuccess(true);
        result.setMessage("操作成功");
        result.setData(data);
        return result;
    }
    public static <T> Result<T> success() {
        Result<T> result = new Result<>();
        result.setSuccess(true);
        result.setMessage("操作成功");
        return result;
    }
    public static <T> Result<T> success(T data, String token){
        Result<T> result = new Result<>();
        result.setSuccess(true);
        result.setToken(token);
        result.setMessage("操作成功");
        result.setData(data);
        return result;
    }

    // 失败时的静态构造方法
    public static <T> Result<T> error(String message) {
        Result<T> result = new Result<>();
        result.setSuccess(false);
        result.setMessage(message);
        return result;
    }

    // Getter 和 Setter (或者使用 Lombok @Data)
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public T getData() { return data; }
    public void setData(T data) { this.data = data; }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }
}
