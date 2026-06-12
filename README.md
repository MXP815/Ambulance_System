# 急救系统

> 企业级急救调度管理系统

## 项目简介

急救系统是一个企业级的急救调度管理系统，支持急救呼叫、智能调度、实时跟踪等功能。系统集成了AI技术，能够进行病情分析和智能调度推荐。

## 技术栈

### 前端
- React 18 + Ant Design + Vite
- Taro 3.6（小程序）
- Zustand（状态管理）
- Axios（HTTP客户端）

### 后端
- Spring Boot 3.x + Spring Cloud Alibaba
- MyBatis-Plus
- Spring Security + JWT
- MySQL 8.0 + Redis 7
- Liquibase（数据库管理）

### AI
- Python 3.10 + Flask
- PyTorch/sklearn

### DevOps
- Docker + Docker Compose
- Nginx
- Maven

## 核心功能

- ✅ 用户认证与授权（JWT + RBAC）
- ✅ 调度管理（创建调度、派车、状态更新）
- ✅ 车辆管理（车辆信息、实时位置）
- ✅ 医院管理（医院信息、位置管理）
- ✅ 日志管理（操作日志、日志查询）
- ✅ AI功能（病情分析、智能调度、时间预测）

## 快速开始

### 环境要求

- Docker 20.10+
- Docker Compose 2.0+
- JDK 17（本地开发）
- Node.js 18+（本地开发）

### Docker部署

```bash
# 克隆项目
git clone <repository-url>
cd ambulance-system

# 启动所有服务
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f
```

### 访问地址

- 前端页面: http://localhost
- 后端API: http://localhost:8080
- API文档: http://localhost:8080/swagger-ui.html
- AI服务: http://localhost:5000

### 默认账号

- 管理员: `admin` / `123456`
- 调度员: `dispatcher` / `123456`
- 司机: `driver` / `123456`

## 项目结构

```
ambulance-system/
├── ambulance-server/          # 后端服务
│   ├── ambulance-common/      # 公共模块
│   └── ambulance-modules/     # 业务模块
│       └── user-service/      # 用户服务
├── ambulance-web/             # 管理后台
├── ambulance-mini/            # 小程序
├── ambulance-ai/              # AI服务
├── docker/                    # Docker配置
│   ├── mysql/
│   └── nginx/
├── docs/                      # 文档
└── docker-compose.yml         # 容器编排
```

## 文档

- [用户手册](docs/用户手册.md)
- [部署文档](docs/部署文档.md)
- [项目总结](docs/项目总结.md)

## 开发指南

### 后端开发

```bash
cd ambulance-server

# 编译项目
mvn clean package -DskipTests

# 启动服务
cd ambulance-modules/user-service
java -jar target/user-service-1.0.0.jar
```

### 前端开发

```bash
cd ambulance-web

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 小程序开发

```bash
cd ambulance-mini

# 安装依赖
npm install

# 启动开发服务器
npm run dev:weapp
```

### AI服务开发

```bash
cd ambulance-ai

# 安装依赖
pip install -r requirements.txt

# 启动服务
python app.py
```

## 测试

```bash
# 运行单元测试
mvn test

# 运行集成测试
mvn verify
```

## 常见问题

### 1. 数据库连接失败
检查MySQL容器是否正常运行，数据库连接配置是否正确。

### 2. AI服务调用失败
检查AI服务是否正常运行，服务URL配置是否正确。

### 3. 前端页面无法访问
检查Nginx配置是否正确，静态文件是否正确挂载。

更多问题请查看[部署文档](docs/部署文档.md)。

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

- 技术支持: support@ambulance.com
- 项目地址: https://github.com/ambulance-system

## 致谢

感谢所有为本项目做出贡献的开发者！