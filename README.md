# dsh-session-rename-tool

DeepSeek Harness（DSH）的会话改名插件，附一个配套 skill：让智能体根据当前对话内容，给当前会话起一个短标题。

## 包含什么

| 路径 | 说明 |
| --- | --- |
| `index.js` | Host 插件：注册智能体工具 `rename_session(title)` |
| `skills/session-title/SKILL.md` | Skill：根据当前对话内容提炼标题并调用 `rename_session` |
| `cordis.patch.yml` | 插件 bundle 的 loader patch |
| `locale/`、`icon.svg` | 插件管理页的显示元数据与图标 |

## 工作原理

`rename_session` 调用 DSH 官方的 `ctx.sessionTitle.rename(session, title)`，向当前会话日志追加一条
`session/title` 事件，来源为 `user`。效果和侧栏会话行菜单里的「重命名」相同：标题在恢复、翻页后
仍然保留，自动命名也不会再覆盖它。插件不联网、不读写文件，只注册这一个工具。

## 安装插件

- **Plugin Manager**：添加插件，填入 `github:O-C-C-O/dsh-session-rename-tool`
- **命令行**：`dsh plugin --profile <你的 profile> add github:O-C-C-O/dsh-session-rename-tool`，然后重启 DSH
- **本地目录**：clone 后把仓库目录填进 Plugin Manager 的插件安装框

## 安装 skill

把 `skills/session-title/` 整个目录复制到用户级 skill 目录：

```
~/.dsh/skills/session-title/SKILL.md
```

Windows 上是 `C:\Users\<你>\.dsh\skills\session-title\SKILL.md`。放好后在当前版本里无需重启即可生效。

## 用法

- 直接说「按当前对话内容改个名」「起个标题」，匹配到场景后会自动加载 skill；
- 或者显式调用：`session-title`。

skill 会读当前对话、起一个 6–16 字的标题、只调用一次 `rename_session`，并回报结果。

## 要求与限制

- 需要 DSH 版本带有 `sessionTitle` 服务（`rename(session, title)` 返回带 `title` 的快照）。已在
  2026-11-18 构建的 DSH Desktop 上验证。
- 只能改工具调用所在的那个会话，不接受会话 ID 参数。
- 标题会被 Host 规范化并受 `maxTitleBytes` 限制（默认 80 字节，约 26 个汉字）。
- 如果没有 `rename_session` 工具，skill 会提示用侧栏会话行菜单或改名快捷键（Windows Desktop 为
  `Ctrl+Alt+G`）手动改名，不会假装改名成功。

## License

[MIT](LICENSE)
