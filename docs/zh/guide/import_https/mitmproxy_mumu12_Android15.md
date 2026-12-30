# mitmproxy 版教程 (MuMu 12 / Android 15)

如果你用的是 MuMu 12 的 **Android 15** 实例，照着 [MuMu 12 那篇](./mitmproxy_mumu12.md) 做完，脚本会正常提示“证书已更新”“代理已开启”，但一进游戏就是“下载资源文件失败”。


## 怎么办

**v2.1**：

- 新建一个 **Android 12** 的实例，把 FGO 装过去，按 MuMu 12 那篇做，什么都不用搞，双击直接启动。
- 或者继续用现在 **Android 15** 的实例，按下面「手动补几步」来

## 为什么 15 上不行

安卓 14 以后，系统的证书换了个地方放。脚本还是往老位置写，写是写进去了，但系统读不到。

下面做的就是：把脚本装好的证书，挪到系统能读的地方。

## 手动补几步

### 开始之前

确认这几件事已经做完（和 MuMu 12 那篇一样）：

- MuMu 设置里 Root 权限、ADB 调试都开了，改完重启过模拟器
- 模拟器里装好了 FGO，并且登录过
- 电脑上有那个懒人包

### 第一步：先让脚本跑起来

双击 `run.bat`，等窗口里出现 `代理已开启`。

看到这行就可以了，**窗口不要关**，最小化放到一边。

### 第二步：打开命令行

按键盘上的 **Win + R**，在弹出的小框里输入 `cmd`，回车。会出来一个黑框。

在黑框里粘贴下面这行，回车：

```bat
cd /d "C:\Program Files\Netease\MuMu Player 12\nx_main"
```

如果提示“系统找不到指定的路径”，说明 MuMu 没装在默认位置。把路径换成你自己的，比如装在 D 盘就是：

```bat
cd /d "D:\Netease\MuMu Player 12\nx_main"
```

回车后黑框最前面变成 `...\nx_main>` 就对了。

### 第三步：依次执行三条命令

一条一条来，上一条出结果了再粘下一条。

**1. 获取 root**

```bat
adb root
```

等几秒钟。看到 `restarting adbd as root` 或 `adbd is already running as root` 都正常。

**2. 接入代理**

```bat
adb reverse tcp:58080 tcp:58080
```

输出 `58080` 就是好了。

**3. 移动证书**

```bat
adb shell "rm -rf /data/local/tmp/cacerts; mkdir -p /data/local/tmp/cacerts; cp /apex/com.android.conscrypt/cacerts/* /data/local/tmp/cacerts/; cp /system/etc/security/cacerts/$(ls -t /system/etc/security/cacerts | head -n 1) /data/local/tmp/cacerts/; nsenter -t $(pidof zygote64) -m -- mount -t tmpfs tmpfs /apex/com.android.conscrypt/cacerts; nsenter -t $(pidof zygote64) -m -- cp /data/local/tmp/cacerts/* /apex/com.android.conscrypt/cacerts/; echo DONE"
```

最后一行输出 `DONE` 就成功了。

### 第四步：重开游戏

回到模拟器，把 FGO 点X直接关掉嗷，再重新打开。

然后正常点到登录界面，脚本会把数据存进剪贴板，和 MuMu 12 那个一样。

抓完去 Chaldea 的 [导入] - [HTTPS抓包] - [从剪切板]。

## 常见问题

**Q：第三条报 `Permission denied`？**  
A：root 没拿到。确认 MuMu 的 Root 权限是开着的，重启模拟器后再从第一步来一遍。

**Q：报 `'adb' 不是内部或外部命令`？**  
A：第二步的 cd 没成功。看黑框开头是不是 `...\nx_main>`，不是的话重新 cd。

**Q：抓不到数据？**  
A：游戏没关干净。再关一次重开。

**Q：重启模拟器之后还要再做一遍吗？**  
A：要。上面这些每次重启模拟器都得重来。

**Q：这几条命令到底干了啥？**  
A：把脚本装好的证书复制到系统真正读取的位置，顺便把代理通道重新接一下（`adb root` 会把通道断掉）。更细的原因在 [#195](https://github.com/chaldea-center/chaldea/issues/195)。
