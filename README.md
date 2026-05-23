# 毕业论文材料格式检测与校对

这是一个可部署到 Vercel 的静态网页端检测工具。用户打开网址后上传 `.docx` 文件，浏览器会在本地解析 Word 内容并生成格式问题清单。

## Vercel 发布内容

发布到 Vercel 时只需要这些核心文件：

- `index.html`
- `styles.css`
- `app.js`
- `package.json`
- `vercel.json`

`.vercelignore` 已排除本地说明、启动脚本、模板 Word 文件和单文件离线版，避免发布包过大。

## 隐私说明

检测过程在用户自己的浏览器中完成，上传的论文文件不会发送到服务器，也不会被 Vercel 保存。

## 本地预览

直接打开 `index.html` 或 `毕业论文格式检测_双击打开.html` 即可预览。正式发布建议使用 Vercel 生成的网址。

## 部署方式

1. 将本目录上传到 GitHub 仓库。
2. 在 Vercel 中导入该仓库。
3. Framework Preset 选择 `Other`。
4. Build Command 使用 `npm run build`。
5. Output Directory 使用 `.`。
6. 部署完成后，将 Vercel 生成的网址发给用户即可。
