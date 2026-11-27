# ptbems-web

实践教学基地设备管理系统的 Web 前端，基于 [vue-element-admin](https://github.com/PanJiaChen/vue-element-admin) 模板改造，对接后端项目 [ptbems-api](https://github.com/jdeng1999/ptbems-api)（默认 `http://localhost:8081`）。

界面面向实践教学基地的管理员和普通用户，主要完成设备台账维护、设备借用与审批、用户管理、操作日志查询、个人资料维护等工作。

## 技术栈

| 类别 | 技术 |
| --- | --- |
| 核心框架 | Vue 2.6.10、Vue Router 3.0.2、Vuex 3.x |
| UI 组件 | Element UI 2.13.2 |
| 网络请求 | Axios 0.18.1 |
| 图表 | ECharts 5.x |
| 构建工具 | Vue CLI 4.4.4、Webpack 4 |
| 样式 | Sass 1.26.2 |
| 其他 | js-cookie、nprogress、screenfull、sortablejs、vuedraggable、xlsx、file-saver、jszip、tui-editor |
| 运行环境 | Node.js（当前使用 24.16.0 验证）、npm 12.x |

## 项目结构

```text
ptbems-web/
├─ src/
│  ├─ api/                 后端接口封装
│  │  ├─ user.js           登录、用户、角色分配、修改密码
│  │  ├─ equipment.js      设备、借用申请、审批、归还、入库、维修、报废
│  │  ├─ table.js          用户/设备/日志分页、实践室、角色、分类字典
│  │  ├─ performance.js    借用统计、使用方向评分、计分策略
│  │  ├─ role.js           角色与菜单相关接口
│  │  └─ qiniu.js          七牛云上传凭证
│  ├─ assets/              图片、Logo、头像等静态资源
│  ├─ components/          通用组件（PanThumb、分页、上传、图表等）
│  ├─ layout/              整体布局：侧边栏、导航栏、标签页
│  ├─ router/              路由定义与动态路由模块
│  ├─ store/               Vuex：用户、权限、应用状态、标签页
│  ├─ styles/              全局样式
│  ├─ utils/               request 封装、token、权限校验等
│  └─ views/
│     ├─ login/            登录页
│     ├─ table/            设备列表、用户列表等业务表格
│     ├─ operate-log/      操作日志
│     ├─ profile/          个人资料、修改密码、头像
│     ├─ permission/       角色与权限相关页面
│     └─ ...               模板保留的示例页面（图表、Excel、编辑器等）
├─ mock/                   模板自带的 mock 数据，仅用于示例接口
├─ public/                 静态入口文件
├─ build/                  构建相关脚本
├─ vue.config.js           开发端口、代理、Webpack 配置
└─ package.json
```

## 核心功能

### 登录与权限路由

- 登录成功后保存 token，后续请求由 `src/utils/request.js` 统一在请求头 `token` 中携带。
- 登录后调用 `/getUserVOInfo` 获取当前用户信息和角色。
- `src/store/modules/permission.js` 根据角色过滤异步路由；`SUPERADMIN` 可访问全部业务路由，`ADMIN`、`VISITOR` 按路由 `meta.roles` 展示。
- 统一处理业务响应码，非 `20000` 时给出错误提示；登录失效会清理 token 并回到登录页。

### 设备台账

对应页面：`src/views/table/equ-table.vue`

- 按设备分类、实践室、设备状态、关键字等条件查询设备。
- 新增、编辑、删除设备，查看设备详情和负责人。
- 维护设备编号、名称、分类、型号、品牌、价格、数量、入库时间、状态、备注等信息。
- 支持设备列表导出。

### 借用、审批与归还

- 普通用户提交设备借用申请：借用数量、使用方向、使用时间、借用天数、备注。
- 管理员查看待审批申请，执行通过、拒绝、重新申请、取消等操作。
- 支持开始使用、归还设备。
- 管理员对归还设备执行全部/部分入库、维修、报废，并查看已归还、已入库、维修中、已报废记录。
- 借用流程与后端 `equApproval` 系列接口对应。

### 用户管理

对应页面：`src/views/table/member-table.vue`

- 按关键字、角色、实践室等条件查询用户。
- 新增、编辑、删除用户，分配角色和所属实践室。
- 支持用户列表导出、头像展示和头像上传。

### 操作日志

对应页面：`src/views/operate-log/index.vue`

- 分页查询系统操作日志。
- 展示操作人、操作对象、操作内容和操作时间。

### 个人中心

对应页面：`src/views/profile/index.vue`

- 查看和修改个人资料。
- 修改登录密码。
- 上传/更换头像。
- 页面包含活动、时间线、账户、修改密码等标签页。

### 借用统计与计分策略

- `src/api/performance.js` 对接后端借用总次数、借用总数量、使用方向评分、计分策略查询与保存接口。
- 对应界面位于 `src/views/components-demo/count-to.vue`，可查看和配置设备绩效计分规则。

### 模板示例页面

项目保留了 vue-element-admin 的图表、Excel 导入导出、富文本、Markdown、PDF、拖拽表格等示例页面，便于参考组件用法，不属于设备管理核心业务。

## 运行说明

### 环境要求

- Node.js（项目原始要求 `>= 8.9`，当前在 Node 24.16.0 下验证通过）
- 后端 `ptbems-api` 已启动，默认地址 `http://localhost:8081`
- 后端依赖的 MySQL、Redis 已正常运行

### 安装依赖

项目包含 `tui-editor` 的 Git 依赖，新版 npm 需要显式允许拉取：

```bash
npm install --legacy-peer-deps --allow-git=all
```

### 启动开发环境

```bash
# Windows PowerShell
$env:NODE_OPTIONS='--openssl-legacy-provider'
npm run dev
```

`NODE_OPTIONS=--openssl-legacy-provider` 用于兼容 Vue CLI 4 / Webpack 4 在较新 Node.js 下的 OpenSSL 限制。

启动后访问：`http://localhost:9527`

### 构建生产包

```bash
npm run build:prod
```

构建产物输出到 `dist/`。

### 接口地址说明

- 业务接口地址直接写在 `src/api/` 下的各个文件中，默认均为 `http://localhost:8081`。
- 如果后端端口或地址变化，需要同步修改 `src/api/user.js`、`equipment.js`、`table.js`、`performance.js`、`role.js`、`qiniu.js` 中的 URL。
- `.env.development` 中的 `VUE_APP_BASE_API=/dev-api` 主要供模板自带 mock 示例使用；业务请求使用完整 URL，不受该变量影响。
- `vue.config.js` 中注册了 `mock/mock-server.js`，仅拦截模板示例的 `/dev-api` 请求，不会代理真实业务接口。

### 测试账号

使用后端数据库脚本中的演示账号，密码均为 `654321a`：

| 账号 | 角色 |
| --- | --- |
| djosimon | 超级管理员 |
| tom666 | 实践室管理员 |
| jerry666 | 普通用户 |

> 登录表单要求密码同时包含字母和数字，长度为 6–18 位，纯数字密码无法通过前端校验。

## 其他命令

```bash
npm run lint        # ESLint 检查
npm run test:unit   # 单元测试
```

## 相关项目

- 后端 API：`ptbems-api`
- 项目基于 vue-element-admin 4.4.0 模板二次开发
