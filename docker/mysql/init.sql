-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS ambulance_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE ambulance_db;

-- 创建用户表
CREATE TABLE IF NOT EXISTS sys_user (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(255) NOT NULL COMMENT '密码',
    real_name VARCHAR(50) COMMENT '真实姓名',
    phone VARCHAR(20) COMMENT '手机号',
    email VARCHAR(100) COMMENT '邮箱',
    role_id BIGINT COMMENT '角色ID',
    status INT DEFAULT 1 COMMENT '状态 0-禁用 1-启用',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_username (username),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统用户表';

-- 创建角色表
CREATE TABLE IF NOT EXISTS sys_role (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '角色ID',
    role_name VARCHAR(50) NOT NULL UNIQUE COMMENT '角色名称',
    role_code VARCHAR(50) NOT NULL UNIQUE COMMENT '角色编码',
    description VARCHAR(200) COMMENT '角色描述',
    status INT DEFAULT 1 COMMENT '状态 0-禁用 1-启用',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_role_code (role_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='角色表';

-- 创建权限表
CREATE TABLE IF NOT EXISTS sys_permission (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '权限ID',
    permission_name VARCHAR(100) NOT NULL COMMENT '权限名称',
    permission_code VARCHAR(100) NOT NULL UNIQUE COMMENT '权限编码',
    parent_id BIGINT DEFAULT 0 COMMENT '父权限ID',
    menu_type INT DEFAULT 1 COMMENT '菜单类型 1-菜单 2-按钮',
    url VARCHAR(200) COMMENT '菜单URL',
    icon VARCHAR(100) COMMENT '图标',
    sort_order INT DEFAULT 0 COMMENT '排序',
    status INT DEFAULT 1 COMMENT '状态 0-禁用 1-启用',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_parent_id (parent_id),
    INDEX idx_permission_code (permission_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='权限表';

-- 创建角色权限关联表
CREATE TABLE IF NOT EXISTS sys_role_permission (
    role_id BIGINT NOT NULL COMMENT '角色ID',
    permission_id BIGINT NOT NULL COMMENT '权限ID',
    PRIMARY KEY (role_id, permission_id),
    INDEX idx_role_id (role_id),
    INDEX idx_permission_id (permission_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='角色权限关联表';

-- 创建医院表
CREATE TABLE IF NOT EXISTS hospital (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '医院ID',
    name VARCHAR(100) NOT NULL COMMENT '医院名称',
    address VARCHAR(200) COMMENT '医院地址',
    phone VARCHAR(20) COMMENT '联系电话',
    level VARCHAR(20) COMMENT '医院等级',
    type VARCHAR(50) COMMENT '医院类型',
    lat DECIMAL(10,7) COMMENT '纬度',
    lng DECIMAL(10,7) COMMENT '经度',
    status INT DEFAULT 1 COMMENT '状态 0-禁用 1-启用',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='医院表';

-- 创建救护车表
CREATE TABLE IF NOT EXISTS ambulance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '车辆ID',
    plate_no VARCHAR(20) NOT NULL UNIQUE COMMENT '车牌号',
    model VARCHAR(50) COMMENT '车辆型号',
    driver_name VARCHAR(50) COMMENT '司机姓名',
    driver_phone VARCHAR(20) COMMENT '司机电话',
    status INT DEFAULT 1 COMMENT '状态 0-停用 1-待命 2-出车中',
    current_lat DECIMAL(10,7) COMMENT '当前纬度',
    current_lng DECIMAL(10,7) COMMENT '当前经度',
    last_update_time DATETIME COMMENT '最后更新时间',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_plate_no (plate_no),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='救护车表';

-- 创建车辆位置表
CREATE TABLE IF NOT EXISTS ambulance_location (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '位置ID',
    ambulance_id BIGINT NOT NULL COMMENT '车辆ID',
    lat DECIMAL(10,7) NOT NULL COMMENT '纬度',
    lng DECIMAL(10,7) NOT NULL COMMENT '经度',
    location_time DATETIME NOT NULL COMMENT '定位时间',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    INDEX idx_ambulance_id (ambulance_id),
    INDEX idx_location_time (location_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='车辆位置表';

-- 创建调度单表
CREATE TABLE IF NOT EXISTS dispatch (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '调度单ID',
    dispatch_no VARCHAR(50) NOT NULL UNIQUE COMMENT '调度单号',
    patient_name VARCHAR(50) NOT NULL COMMENT '患者姓名',
    patient_phone VARCHAR(20) NOT NULL COMMENT '患者电话',
    patient_age INT COMMENT '患者年龄',
    patient_gender INT COMMENT '患者性别 1-男 2-女',
    illness_type VARCHAR(50) COMMENT '病情类型',
    illness_desc TEXT COMMENT '病情描述',
    emergency_level INT DEFAULT 1 COMMENT '紧急程度 1-一般 2-紧急 3-危重',
    call_lat DECIMAL(10,7) NOT NULL COMMENT '呼救纬度',
    call_lng DECIMAL(10,7) NOT NULL COMMENT '呼救经度',
    call_address VARCHAR(200) NOT NULL COMMENT '呼救地址',
    hospital_id BIGINT COMMENT '目标医院ID',
    ambulance_id BIGINT COMMENT '分配车辆ID',
    dispatcher_id BIGINT COMMENT '调度员ID',
    status INT DEFAULT 0 COMMENT '状态 0-待确认 1-已派车 2-已到达 3-已入院 4-已完成 5-已取消',
    dispatch_time DATETIME COMMENT '派车时间',
    arrive_time DATETIME COMMENT '到达时间',
    hospital_time DATETIME COMMENT '入院时间',
    finish_time DATETIME COMMENT '完成时间',
    ai_suggestion TEXT COMMENT 'AI分析建议',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_dispatch_no (dispatch_no),
    INDEX idx_status (status),
    INDEX idx_emergency_level (emergency_level),
    INDEX idx_create_time (create_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='调度单表';

-- 创建操作日志表
CREATE TABLE IF NOT EXISTS operation_log (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '日志ID',
    user_id BIGINT COMMENT '用户ID',
    username VARCHAR(50) COMMENT '用户名',
    operation_type VARCHAR(50) COMMENT '操作类型',
    operation_module VARCHAR(50) COMMENT '操作模块',
    operation_desc VARCHAR(200) COMMENT '操作描述',
    request_method VARCHAR(10) COMMENT '请求方法',
    request_url VARCHAR(200) COMMENT '请求URL',
    request_params TEXT COMMENT '请求参数',
    response_data TEXT COMMENT '响应数据',
    ip_address VARCHAR(50) COMMENT 'IP地址',
    user_agent TEXT COMMENT '用户代理',
    status INT COMMENT '响应状态码',
    error_message TEXT COMMENT '错误信息',
    operation_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '操作时间',
    duration BIGINT COMMENT '耗时（毫秒）',
    INDEX idx_user_id (user_id),
    INDEX idx_operation_module (operation_module),
    INDEX idx_operation_time (operation_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='操作日志表';

-- 插入初始数据
-- 角色
INSERT INTO sys_role (id, role_name, role_code, description) VALUES
(1, '超级管理员', 'admin', '系统超级管理员'),
(2, '调度员', 'dispatcher', '急救调度员'),
(3, '司机', 'driver', '救护车司机');

-- 用户（密码：123456，已加密）
INSERT INTO sys_user (id, username, password, real_name, phone, role_id, status) VALUES
(1, 'admin', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IjzqAKL9xL5jvMFVdNJHvGCgTq/VEq', '管理员', '13800138000', 1, 1),
(2, 'dispatcher', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IjzqAKL9xL5jvMFVdNJHvGCgTq/VEq', '调度员小王', '13800138001', 2, 1),
(3, 'driver', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IjzqAKL9xL5jvMFVdNJHvGCgTq/VEq', '司机老李', '13800138002', 3, 1);

-- 医院
INSERT INTO hospital (id, name, address, phone, level, type, lat, lng, status) VALUES
(1, '北京市第一人民医院', '北京市东城区东单北大街3号', '010-12345678', '三级甲等', '综合医院', 39.9142, 116.4074, 1),
(2, '北京市第二人民医院', '北京市西城区西直门外大街1号', '010-23456789', '三级甲等', '综合医院', 39.9342, 116.3574, 1),
(3, '北京市急救中心', '北京市朝阳区望京街10号', '010-34567890', '三级', '专科医院', 39.9942, 116.4774, 1);

-- 救护车
INSERT INTO ambulance (id, plate_no, model, driver_name, driver_phone, status, current_lat, current_lng) VALUES
(1, '京A12345', '奔驰Sprinter', '张师傅', '13900139001', 1, 39.9042, 116.4074),
(2, '京A12346', '大众T6', '李师傅', '13900139002', 1, 39.9142, 116.4174),
(3, '京A12347', '福特全顺', '王师傅', '13900139003', 1, 39.8942, 116.3974),
(4, '京A12348', '依维柯Daily', '赵师傅', '13900139004', 2, 39.9242, 116.4274),
(5, '京A12349', '金杯海狮', '孙师傅', '13900139005', 1, 39.8842, 116.4374);

-- 权限
INSERT INTO sys_permission (id, permission_name, permission_code, parent_id, menu_type, url, icon, sort_order) VALUES
(1, '系统管理', 'sys:manage', 0, 1, '/sys', 'setting', 1),
(2, '用户管理', 'sys:user', 1, 1, '/sys/user', 'user', 1),
(3, '角色管理', 'sys:role', 1, 1, '/sys/role', 'team', 2),
(4, '权限管理', 'sys:permission', 1, 1, '/sys/permission', 'lock', 3),
(5, '调度管理', 'dispatch:manage', 0, 1, '/dispatch', 'car', 2),
(6, '调度列表', 'dispatch:list', 5, 1, '/dispatch/list', 'list', 1),
(7, '创建调度', 'dispatch:create', 5, 2, '', '', 2),
(8, '派车操作', 'dispatch:assign', 5, 2, '', '', 3),
(9, '车辆管理', 'ambulance:manage', 0, 1, '/ambulance', 'truck', 3),
(10, '车辆列表', 'ambulance:list', 9, 1, '/ambulance/list', 'list', 1),
(11, '医院管理', 'hospital:manage', 0, 1, '/hospital', 'building', 4),
(12, '医院列表', 'hospital:list', 11, 1, '/hospital/list', 'list', 1),
(13, '日志管理', 'log:manage', 0, 1, '/log', 'file-text', 5),
(14, '操作日志', 'log:operation', 13, 1, '/log/operation', 'list', 1);

-- 角色权限关联
INSERT INTO sys_role_permission (role_id, permission_id) VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (1, 7), (1, 8), (1, 9), (1, 10), (1, 11), (1, 12), (1, 13), (1, 14),
(2, 5), (2, 6), (2, 7), (2, 8), (2, 9), (2, 10), (2, 11), (2, 12),
(3, 9), (3, 10);

COMMIT;