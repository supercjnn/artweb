# artweb 西方艺术史网站 · 多智能体协同与双核 SSOT 指南

> 本项目已纳入 `project-cockpit` 全盘治理与 Google Drive × GitHub 双核共享体系。

## 1. 项目定位与分级

- **项目 ID**：`artweb`
- **所属梯队**：`P2_ONLINE`（P2 线上站群）
- **安全密级**：`L2_PUBLIC_SHOWCASE`（L2 展示公开）
- **核心定位**：西方艺术史互动展示站点（Cloudflare Pages · https://johnnyfractal.top）

## 2. 双核单一事实源（SSOT）

- **GitHub 代码事实源**：https://github.com/supercjnn/artweb（`main` 分支）
- **本机工程路径**：`/Users/johnny/Dev/IDE/Projects/personal-sites/artweb`
- **Google Drive 文档中心**：`Projects_Hub/P2_Online/artweb/`
  - `01_PRD_与研究/`：艺术史研究稿、策展文案与内容规划
  - `02_工程文档镜像（只读）/`：由控制塔单向镜像同步，禁止手工编辑
  - `03_多智能体交接与交付/`：跨智能体 YAML 交接单与视觉交付件

## 3. 安全与编辑纪律

- 遵循公开站规范：禁止在仓库中硬编码 API 密钥或 `.env*` 凭证。
- 维持 `main` 主干收敛与移动端响应式体验，不做未经要求的破坏性改版。

## 4. 开工、验证与收工闭环

1. **开工前**：阅读 `Projects_Hub/P2_Online/artweb/01_PRD_与研究/` 与 `03_多智能体交接与交付/` 待处理交接单。
2. **收工验证**：执行静态构建校验并确认 `main` 分支干净：
   ```bash
   cd /Users/johnny/Dev/IDE/Projects/personal-sites/artweb && npm run build
   ```
3. **当前 DoD**：维持 Cloudflare Pages 线上（`https://johnnyfractal.top`）稳定及 `main` 分支收敛。
4. **交接闭环**：推送至 `origin main` 后更新交接单状态并同步 G Drive 文档镜像。
