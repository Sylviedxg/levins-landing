# Levins Landing

Levins 营销落地页：**Hero 产品 Demo**、核心能力、流程说明、案例与数据、定价与积分补充包、支付方式与常见问题等模块的单页站点。

仓库：[github.com/Sylviedxg/levins-landing](https://github.com/Sylviedxg/levins-landing)

## 技术栈

| 类别 | 说明 |
|------|------|
| 框架 | React 18 |
| 语言 | TypeScript |
| 构建 | Vite 6 |
| 样式 | Tailwind CSS v4（`@tailwindcss/vite`） |
| 动效 | Motion（原 Framer Motion） |
| 组件 | Radix UI（Accordion、Tooltip 等）、Lucide 图标 |
| 地图 | react-simple-maps（全球数据墙） |

## 本地开发

```bash
npm install
npm run dev
```

默认通过 Vite 开发服务器访问终端里提示的本地地址（一般为 `http://localhost:5173`）。

## 构建与预览

```bash
npm run build
npm run preview
```

构建产物输出到 `dist/`，可部署到任意静态托管（如 GitHub Pages、Vercel、Netlify 等）。

## 目录结构（简要）

```
├── app/                 # 页面与业务组件（含 App.tsx 主布局）
├── components/          # 部分独立组件（如 TrueFocus）
├── public/              # 静态资源
├── styles/              # 全局样式与 Tailwind 入口
├── index.html
├── main.tsx
├── vite.config.ts
└── tsconfig.json
```

`app/components/ui/` 下为 shadcn 风格的 UI 原语，供 Accordion、表单等复用。

## 资源与占位

设计稿中的 `figma:asset/...` 在本地由 `vite.config.ts` 中的插件映射为 `public/figma-placeholder.svg`，便于无 Figma 资源时仍能构建与预览。

## 许可证

代码为项目私有用途；如需对外开源请自行补充 LICENSE 并调整本说明。
