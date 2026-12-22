#!/usr/bin/env bash
# Installs the APK on an emulator, opens it, and checks that the page really renders.
set -u
adb install -r "$1" || { echo "::error::APK did not install"; exit 1; }
adb logcat -c
# The emulator's own home screen sometimes freezes, and its pop-up covers the app. Our own app freezing still fails, below.
adb shell settings put global hide_error_dialogs 1
adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS >/dev/null 2>&1
# Three cold starts, so a page that only sometimes appears is caught
secs=""
for run in 1 2 3; do
  adb shell am force-stop com.larderlab.app
  adb shell am start -W -n com.larderlab.app/.MainActivity
  ok=0; begin=$SECONDS
  for i in $(seq 1 20); do
    sleep 3
    rm -f ui.xml; adb shell rm -f /sdcard/ui.xml
    dump=$(adb shell uiautomator dump /sdcard/ui.xml 2>&1 | tr -d '\r' | tr '\n' ' ')
    adb pull /sdcard/ui.xml ui.xml >/dev/null 2>&1
    if grep -q "Recipes" ui.xml && grep -q "Learn" ui.xml && grep -q "shall we cook" ui.xml; then ok=1; break; fi
  done
  secs="$secs $((SECONDS-begin))s"
  [ $ok -eq 1 ] || break
done
adb logcat -d > log.txt
if grep -q "ANR in com.larderlab.app" log.txt; then echo "::error::App froze: $(grep -A6 'ANR in com.larderlab.app' log.txt | tr '\n' ' ' | cut -c1-600)"; exit 1; fi
if grep -qE "Process: com.larderlab.app|Fatal signal.*larderlab|[Rr]ender(er)? process.*(crash|gone)" log.txt; then echo "::error::App crashed: $(grep -E -B1 -A5 'Process: com.larderlab.app|Fatal signal.*larderlab|[Rr]ender(er)? process.*(crash|gone)' log.txt | tr '\n' ' ' | cut -c1-700)"; exit 1; fi
if grep -E "chromium.*(Uncaught|SyntaxError|TypeError|ReferenceError)" log.txt; then echo "::error::Page error: $(grep -E 'chromium.*(Uncaught|Error)' log.txt | head -2 | cut -c1-500)"; exit 1; fi
if [ $ok -ne 1 ]; then
  touch ui.xml; adb exec-out screencap -p > screen.png
  echo "::error::Page text never appeared on start $run. Last screen read: $dump"
  echo "::error::Screen text: $(grep -o 'class="[^"]*"\|text="[^"]\{1,\}"' ui.xml | head -30 | tr '\n' ' ' | tr -d '"')"
  echo "::error::Screenshot bytes: $(wc -c < screen.png). WebView: $(adb shell dumpsys webviewupdate | grep -m1 'Current WebView' | tr -d '\r')"
  echo "::error::Log: $(grep -iE 'chromium|WebView|render|larderlab|ANR' log.txt | grep -viE 'libEGL|gralloc|AppsFilter|cronet' | cut -c32-230 | tail -14 | tr '\n' ' ' | cut -c1-1800)"
  exit 1
fi
echo "::notice::App opened on Android $(adb shell getprop ro.build.version.release | tr -d '\r') three times in$secs and showed: $(grep -o 'text="[^"]\{4,\}"' ui.xml | head -8 | tr '\n' ' ' | tr -d '"')"
