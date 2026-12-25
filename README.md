# 拾光札记

一个不依赖构建工具、托管在 `jingzhipei.github.io` 的中文个人博客。页面使用纯 HTML、CSS 和 JavaScript，文章数据集中放在 `posts.js`，无需安装依赖。

## 本地预览

在项目目录运行：

```sh
python3 -m http.server 8000
```

打开 <http://localhost:8000>。

## GitHub Pages

将文件推送到 `jingzhipei.github.io` 仓库的 `main` 分支后，在仓库 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch**，分支选 `main`，目录选 `/(root)` 并保存。发布后访问 <https://jingzhipei.github.io/>。之后推送到 `main` 会自动更新网站。

GitHub Pages 为公开仓库免费提供静态网站托管；不需要购买域名，也不需要配置服务器。

## 写新文章

编辑 `posts.js` 中的 `window.blogPosts` 数组，添加一篇文章：

```js
{
  id: "my-new-post",
  title: "文章标题",
  excerpt: "列表页摘要。",
  date: "2026-06-20",
  category: "随想",
  readTime: "3 分钟",
  tone: "sage",
  body: ["文章第一段。", "文章第二段。"]
}
```

可选插画色调：`sage`、`clay`、`blue`、`yellow`、`pink`、`lavender`。保存并推送后，网站会自动更新。RSS 订阅源在 `feed.xml`。
