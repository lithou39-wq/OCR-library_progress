# 📚 智能图书管理系统（library_progress）

一个基于 **React + TypeScript + Vite** 与 **Spring Boot + JPA + MySQL** 的前后端分离图书管理项目。
支持 JWT 登录鉴权、图书检索、拍照 AI 识图书目、手动录入、借出 / 归还库存调度，以及操作历史记录查询。

---

## ✨ 功能特性

| 模块 | 说明 |
| --- | --- |
| 🔐 用户鉴权 | 注册、登录（JWT 签发）、修改密码、忘记密码重置（需 SSH Key 校验） |
| 📥 图书录入 | **手动录入**（输入书名 / 作者 / 出版社 / 价格 / 数量）与 **拍照识别**（调用多模态大模型自动识别图书封面信息） |
| 🔍 图书检索 | 按书名模糊检索馆藏，返回作者、出版社、库存、价格 |
| 📤 资源调度 | 对已存在图书执行 **借出（数量 -）/ 归还（数量 +）**，库存不足时自动拦截 |
| 🕒 历史记录 | 按天查询当前用户最近 1~3 天的操作流水（出 / 入库、数量、金额） |
| 🧹 定时清理 | 每天 00:00 自动清理 3 天以前的历史流水 |
| 🌐 跨域支持 | 后端全局 CORS 配置，前端可直接跨域调用接口 |

---

## 🧱 技术栈

**前端**

- React 19 + TypeScript 5.8
- Vite 6（开发服务器端口 `3000`）
- React Router 7、Axios、Tailwind CSS（CDN 引入）
- `browser-image-compression`：上传前压缩图片
- `openai` SDK（兼容接口）：调用多模态模型识别图书封面

**后端**

- Spring Boot 3.5.10
- Spring Web / Spring Data JPA（Hibernate）
- MySQL 8（`mysql-connector-j`）
- JJWT 0.9.1（JWT 生成与解析）
- Lombok、Spring Validation
- Maven（自带 `mvnw` 包装器，无需单独安装 Maven）

---

## 📁 项目结构

```
library_progress/
├── back_end/                      # Spring Boot 后端
│   ├── src/main/java/cangsss/library_p/
│   │   ├── LibraryPApplication.java        # 启动类（开启定时任务）
│   │   ├── config/GlobalCorsConfig.java    # 全局跨域配置
│   │   ├── control/                        # Controller 层
│   │   │   ├── UserController.java         # /user/**  用户与鉴权
│   │   │   ├── BookController.java         # /book/**  图书
│   │   │   ├── RescordController.java      # /record/** 历史记录
│   │   │   └── ApiController.java          # /deepseekApi AI Key 下发
│   │   ├── service/                        # 业务逻辑层
│   │   ├── repository/                     # JPA 数据访问层
│   │   ├── pojo/                           # Entity / DTO / Result 统一返回体
│   │   ├── exception/                      # 全局异常处理
│   │   ├── Until/                          # JwtUtils、CleanUpTask
│   │   └── SSH_key/Key.java                # 读取 security.properties 中的密钥配置
│   ├── src/main/resources/
│   │   ├── application.properties          # 端口、数据库配置
│   │   └── security.properties             # 密钥 / 密钥校验 / API Key（需自行创建）
│   └── pom.xml
└── front_end/                     # React 前端
    ├── index.tsx / App.tsx                 # 入口与路由
    ├── context/AuthContext.tsx             # 登录态管理（localStorage）
    ├── services/                           # 接口封装（axios 实例、JWT 拦截器）
    │   ├── request.ts                      # axios 实例（baseURL: http://localhost:8080）
    │   ├── authService.ts                  # 登录 / 注册 / 改密 / 密钥校验
    │   ├── RealDataService.ts              # 图书增 / 查 / 改库存
    │   ├── bookService.ts                  # 图片压缩 + AI 识别入口
    │   ├── deepSeekService.ts              # 多模态模型识图书目
    │   └── historical.ts                   # 历史记录查询
    ├── views/                              # 页面组件
    │   ├── Login.tsx / Register.tsx
    │   ├── Home.tsx                        # 主页功能卡片
    │   ├── AddMenu.tsx → PhotoAdd.tsx / ManualAddition.tsx
    │   ├── SearchBook.tsx
    │   ├── RemoveBook.tsx / StartRemove.tsx
    │   ├── check.tsx                       # 密钥校验（注册 / 重置密码）
    │   ├── ChangePassword.tsx              # 修改密码
    │   ├── changeuserpassword.tsx          # 重置密码
    │   └── history.tsx
    └── vite.config.ts                      # 端口 3000
```

---

## 🚀 快速开始

### 1. 环境要求

| 工具 | 版本建议 |
| --- | --- |
| JDK | 17 及以上（Spring Boot 3.x 要求） |
| Maven | 使用项目自带 `mvnw` 即可 |
| Node.js | 18 及以上（推荐 20 LTS） |
| MySQL | 8.x，服务已启动 |

### 2. 准备数据库

在 MySQL 中创建数据库（表结构由 Hibernate 自动生成，`ddl-auto=update`）：

```sql
CREATE DATABASE Library_project DEFAULT CHARACTER SET utf8mb4;
```

> 项目默认连接 `localhost:3306/Library_project`，用户 `root`，密码 `123456`。
> 如与本机不一致，请修改 `back_end/src/main/resources/application.properties` 中的 `spring.datasource.username` / `password`。

### 3. 配置密钥文件

后端通过 `back_end/src/main/resources/security.properties` 读取密钥。该文件已被 `.gitignore` 忽略，需要自行创建：

```properties
# 注册 / 重置密码时校验的 SSH Key
admin.SSH_Key = THOU39SY
# JWT 过期时间（秒）
admin.jwt-token-expire-time = 3600
# JWT 签名密钥（可自定义，生产环境务必替换）
admin.Token_Key = JI45SJj872sk1H2g4jds
# 多模态模型 API Key（用于拍照识图录入）
admin.DeepSeek_Api = 你的API_KEY
```

> 拍照识别需要填写有效的 API Key；若不使用拍照识别功能，保留占位符即可启动。
> 前端通过 `GET /deepseekApi` 从后端获取该 Key。

### 4. 启动后端

```bash
cd back_end
# Windows
mvnw.cmd spring-boot:run
# macOS / Linux
./mvnw spring-boot:run
```

启动成功后服务监听 **http://localhost:8080**。

### 5. 启动前端

```bash
cd front_end
npm install
npm run dev
```

浏览器访问 **http://localhost:3000**。

### 6. 首次使用

1. 登录页点击「立即注册」→ 进入密钥校验页，输入 `security.properties` 中的 `admin.SSH_Key` 完成校验 → 注册账号。
2. 回到登录页，用注册的账号密码登录。
3. 在主页选择「添加书籍（手动录入 / 拍照识别）」「查找书籍」「调用书籍」等操作。
4. 主页左上角「历史」按钮可查看最近操作记录。

---

## 🔌 接口一览

统一前缀：`http://localhost:8080`。除用户接口外，涉及用户身份的接口需在请求头携带：

```
Authorization: Bearer <token>
```

| 方法 | 路径 | 说明 | 请求体示例 |
| --- | --- | --- | --- |
| POST | `/user/add` | 用户注册 | `{"username":"a","password":"1"}` |
| POST | `/user/verify` | 登录，返回 JWT | `{"username":"a","password":"1"}` |
| POST | `/user/update-password` | 修改密码 | `{"username":"a","oldPassword":"1","newPassword":"2"}` |
| POST | `/user/checkKey` | 校验 SSH Key | 纯文本字符串（Content-Type: text/plain） |
| POST | `/user/createpassword` | 重置密码（忘记密码） | `{"username":"a","newPassword":"2"}` |
| GET | `/deepseekApi` | 获取模型 API Key | — |
| POST | `/book/add` | 新增图书 / 累加库存 | `{"title":"x","author":"y","publisher":"z","price":10,"quantity":3,"changeQuantity":3}` |
| POST | `/book/find` | 按书名模糊查询 | `{"title":"x"}` |
| POST | `/book/check` | 精确查询（书名 + 作者） | `{"title":"x","author":"y"}` |
| POST | `/book/updateQuantity` | 出库 / 入库（负数为借出） | `{"title":"x","author":"y","changeQuantity":-1,"price":10}` |
| GET | `/record/recent?days=3` | 查询最近 n 天（1~3）本人记录 | — |

**统一返回格式**

```json
{
  "success": true,
  "message": "操作成功",
  "data": {},
  "token": null
}
```

---

## 🗄️ 数据表结构

Hibernate 自动建表（`spring.jpa.hibernate.ddl-auto=update`）：

**Library_user（用户表）**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| user_id | int | 主键，自增 |
| user_name | varchar | 用户名（唯一） |
| user_password | varchar | 密码 |
| user_email | varchar | 邮箱 |

**Library_books_1（图书表）**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| book_id | int | 主键，自增 |
| book_name | varchar | 书名 |
| authors | varchar | 作者 |
| scources | varchar | 出版社 |
| book_count | int | 库存数量 |
| price | double | 价格 |

**Library_record（操作流水表）**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| record_id | int | 主键，自增 |
| create_Time | datetime | 操作时间 |
| username | varchar | 操作人 |
| book_Title | varchar | 书名 |
| status | tinyint | true=入库，false=出库 |
| quantity | int | 变动数量 |
| alter_val | double | 金额（单价 × 数量） |

---

## 🩺 常见问题

**1. 前端报错 `Network Error` / CORS**

确认后端已在 `8080` 端口启动；前端 `services/request.ts` 与 `services/bookService.ts` 中的 `baseURL` 均为 `http://localhost:8080`。

**2. 启动后端报数据库连接失败**

检查 MySQL 是否启动、数据库 `Library_project` 是否创建，以及 `application.properties` 中的账号密码是否与本机一致。

**3. 注册时提示「密钥错误」**

校验的 Key 来自 `security.properties` 的 `admin.SSH_Key`，注意不要多输入空格。

**4. 拍照识别返回「识别失败」**

需要 `admin.DeepSeek_Api` 配置为有效 Key（接口调用 `https://api.siliconflow.cn/v1` 的视觉模型 `zai-org/GLM-4.5V`），并保证网络可访问。

**5. `npm run build` 或 `npm run lint` 失败**

先执行 `npm install`；TypeScript 检查可用 `npm run lint`（`tsc --noEmit`）。

---

## ⚠️ 说明

- 本项目为教学 / 演示用途，密码以明文形式存储，生产环境请务必使用加密（如 BCrypt）。
- `security.properties` 中的 JWT 签名密钥、SSH Key 等敏感信息请勿提交到公开仓库。
- 跨域配置当前允许所有来源，仅建议在本地调试环境使用。
