---
title: 在电脑上用 Git 管这个仓库
date: 2026-11-30 21:00:00 +0800
tags: [随笔, 工具]
description: 改简介、加论文、发文章、换图片，全部在本地一个文件夹里完成，然后推上去。这套流程我用了半天摸清楚，记下来免得下次再查。
---

这个站最早是在网页上直接改 HTML 的。改两行字要滚半天，改错了只能再提交一次修正，一个月下来提交记录里全是「Update index.html」。后来换成 Astro，文件拆成十几个，网页编辑器彻底不够用了，只能回到本地用 Git。

下面是我现在实际在用的流程，全部在 `D:\GitHub\wushuai.github.io` 这一个文件夹里完成。

## 先分清四个区

Git 只干一件事：把本地的改动一层层送到 GitHub。

```
工作区（你改的文件）
   ↓ git add      放进待提交清单
暂存区
   ↓ git commit   打包成一个版本，存进本地历史
本地仓库（.git）
   ↓ git push     上传到 GitHub
```

日常只要记四条：**add → commit → push**，外加随时 `git status` 看清自己在哪一步。`git status` 的输出其实就是在告诉你下一步该敲什么：出现「untracked files」是新建文件还没加，出现「Changes not staged」是改了还没暂存。

## 改一次东西的完整动作

以改首页简介为例。

```powershell
cd D:\GitHub\wushuai.github.io
code .                      # 用 VS Code 打开

git status                  # 看哪些文件动了
git diff                    # 逐行看改了什么
git add -A                  # 全部改动进暂存区，包括新增和删除
git commit -m "调整首页简介措辞"
git push
```

推送成功会打印一行 `385d730..1b85087  main -> main`，两头是提交号。看到这行就说明 GitHub 收到了，Actions 会在一两分钟内自动构建上线。

`git commit -am "说明"` 能把 add 和 commit 合成一步，但它只对**已经跟踪的文件**有效。新建的文件仍然要先 `git add`，新手在这上面翻过车，所以我一律写全。

## 加内容

**文章**：在 `src/content/blog/` 新建 `2026-12-01-short-name.md`。文件名就是网址里的 slug，必须英文或拼音；中文标题写在头部。三个字段缺一不可，缺了构建直接报错：

```markdown
---
title: 文章标题
date: 2026-12-01 20:00:00 +0800
description: 一句话摘要，列表页显示这句
tags: [随笔]
featured: false
---

正文从这里开始。
```

**图片**：放进 `public/assets/`，但 md 里引用要带子路径前缀——`/wushuai.github.io/assets/lab.jpg`，不能写 `/assets/lab.jpg`。因为站点部署在子目录下，少了前缀就去账号根目录找，图会裂。

**项目**：编辑 `src/data/projects.ts`，照着已有对象加一条，`index`、`title`、`englishTitle`、`summary`、`tags` 五项填齐，`accent` 只能选 `blue`、`rust`、`green`。

## 删内容

两种写法，效果一样：

```powershell
git rm src/content/blog/2026-11-30-git-notes.md   # 删文件并记进暂存区
# 或者你在资源管理器里删掉，然后
git add -A
```

删掉已发布的文章要留个心：它的网址会变成 404。有外链过去的话，最好在新文章里交代一句去向。

## 推之前先拉

只要在 GitHub 网页上改过文件，本地就落后了。这时候直接 push 会被拒：`! [rejected] main -> main (non-fast-forward)`。

顺序永远是**先拉再推**：

```powershell
git pull
git push
```

我把 `pull.rebase` 设成了 true，`git pull` 会自动变基，不会多出一个「Merge branch」的提交。真撞上冲突，文件里会出现 `<<<<<<< HEAD` 和 `>>>>>>> origin/main` 三行标记，留一份、删标记，然后 `git add 文件`、`git rebase --continue`。

## 撤销

- 改了没 add：`git restore 文件名`
- add 了没 commit：`git restore --staged 文件名`，改动还留着
- commit 了没 push：`git reset --soft HEAD~1`，提交撤掉，改动回到工作区
- 已经 push 了想撤：`git revert 提交号`，生成一个反向提交，历史保留

**唯一不做的事是 `git push --force`。** 它会直接覆盖远端历史，网页上改的东西和本地推的东西可能一起没了。撤已推送的改动，`revert` 就够了。

## 这台机器上踩的三件事

一、**新仓库第一次提交会失败**，因为没有全局身份。配一次就好：

```powershell
git config --global user.name "wudgsfd"
git config --global user.email "wudgsfd@users.noreply.github.com"
git config --global credential.helper manager
```

`credential.helper manager` 让 Windows 凭据管理器记住密码，以后 push 不再弹窗。

二、**网络**。某段时间 push 一直卡住，最后报 `Connection was reset`。查明是代理 7897 端口开着但转发失效，干脆走直连反而通了。真要报连接错误，临时挂上代理重试：

```powershell
git -c http.proxy=http://127.0.0.1:7897 -c https.proxy=http://127.0.0.1:7897 push
```

三、**`RPC failed` / `unexpected disconnect`**。加一个请求头绕过去：`-c "http.extraHeader=Expect:"`。这条我已经写进全局配置，正常不用管。

## 一条规矩

改版式之前先 `npm run dev` 看一眼：浏览器打开 `http://localhost:4321/wushuai.github.io/`，注意带上子路径。看着没问题再 commit，比推上去等构建失败了再回滚省事得多。

推送只是把改动交出去，回滚的成本远高于看一眼预览。这条比上面所有命令都值钱。
