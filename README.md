# 向西，直到天山

一个用新疆旅行照片制作的静态影像日志。网站采用章节式大图叙事，包含 5 个地点、36 张精选照片、响应式布局、滚动动效和全屏照片查看器。

## 本地预览

在仓库根目录运行：

```bash
python3 -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 更新网页图片

原片保留在各中文目录中，网站使用 `assets/photos` 里的网页尺寸副本。修改 `scripts/optimize-images.sh` 中的选片清单后运行：

```bash
zsh scripts/optimize-images.sh
```

## 部署到 GitHub Pages

仓库已包含 `.github/workflows/deploy-pages.yml`。第一次部署前，必须先在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions**。随后推送到 `main`，工作流会自动发布网站。

本仓库的设置入口：<https://github.com/Moreda313/Trip2Xinjiang/settings/pages>
