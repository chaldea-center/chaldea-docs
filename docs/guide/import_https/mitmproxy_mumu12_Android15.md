# mitmproxy Tutorial (MuMu 12 / Android 15)

If you're using a MuMu 12 **Android 15** instance, after following the [MuMu 12 guide](./mitmproxy_mumu12.md) the script will report "证书已更新" and "代理已开启" as usual, but the game gets stuck on "下载资源文件失败" (failed to download resources).

## What to do

**v2.1**:

- Create a new **Android 12** instance, install FGO on it, and follow the MuMu 12 guide. Nothing else to do, just double-click and run.
- Or keep using the **Android 15** instance and follow the manual steps below.

## Why it doesn't work on Android 15

Since Android 14, the system stores its certificates somewhere else. The script still writes to the old location — the file is written, but the system doesn't read it.

What the steps below do: move the certificate the script installed to where the system can read it.

## Manual steps

### Before you start

Make sure these are done (same as the MuMu 12 guide):

- Root and ADB debugging are enabled in MuMu, and you restarted the emulator after changing them
- FGO is installed and you've logged in at least once
- You have the all-in-one package on your PC

### Step 1: Let the script run first

Double-click `run.bat` and wait until `代理已开启` appears in the window.

Once you see it, **don't close the window**, just minimize it.

### Step 2: Open the command line

Press **Win + R**, type `cmd` in the small box that pops up, and press Enter. A black window will appear.

Paste this line into the black window and press Enter:

```bat
cd /d "C:\Program Files\Netease\MuMu Player 12\nx_main"
```

If it says "系统找不到指定的路径" (the path doesn't exist), MuMu isn't installed in the default location. Replace the path with yours, e.g. on drive D:

```bat
cd /d "D:\Netease\MuMu Player 12\nx_main"
```

After pressing Enter, the prompt at the start of the line should change to `...\nx_main>`.

### Step 3: Run three commands in order

One at a time — wait for the previous one to finish before pasting the next.

**1. Get root**

```bat
adb root
```

Wait a few seconds. Seeing `restarting adbd as root` or `adbd is already running as root` is normal.

**2. Connect the proxy**

```bat
adb reverse tcp:58080 tcp:58080
```

It prints `58080` when it's done.

**3. Move the certificate**

```bat
adb shell "rm -rf /data/local/tmp/cacerts; mkdir -p /data/local/tmp/cacerts; cp /apex/com.android.conscrypt/cacerts/* /data/local/tmp/cacerts/; cp /system/etc/security/cacerts/$(ls -t /system/etc/security/cacerts | head -n 1) /data/local/tmp/cacerts/; nsenter -t $(pidof zygote64) -m -- mount -t tmpfs tmpfs /apex/com.android.conscrypt/cacerts; nsenter -t $(pidof zygote64) -m -- cp /data/local/tmp/cacerts/* /apex/com.android.conscrypt/cacerts/; echo DONE"
```

`DONE` on the last line means it worked.

### Step 4: Reopen the game

Go back to the emulator, close FGO by tapping the X, then open it again.

Then go through the login screen as usual — the script will put the data into your clipboard, same as the MuMu 12 guide.

After that, go to Chaldea's [Import] - [HTTPS Sniffing] - [from Clipboard].

## FAQ

**Q: Command 3 says `Permission denied`?**  
A: root wasn't obtained. Check that Root is enabled in MuMu, restart the emulator, then start over from step 1.

**Q: It says `'adb' 不是内部或外部命令`?**  
A: The `cd` in step 2 didn't work. Check whether the black window starts with `...\nx_main>`; if not, run `cd` again.

**Q: No data captured?**  
A: The game wasn't closed properly. Close it again and reopen.

**Q: Do I need to do this again after restarting the emulator?**  
A: Yes. Everything above has to be redone after every emulator restart.

**Q: What do these commands actually do?**  
A: They copy the certificate the script installed to where the system actually reads it, and reconnect the proxy tunnel (`adb root` breaks it). More details in [#195](https://github.com/chaldea-center/chaldea/issues/195).
