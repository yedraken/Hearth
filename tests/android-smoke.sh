#!/usr/bin/env bash
# Installs the APK on an emulator, opens it, and checks that the page really renders.
set -u
adb install -r "$1" || { echo "::error::APK did not install"; exit 1; }
adb logcat -c
adb shell am start -W -n com.larderlab.app/.MainActivity
ok=0
for i in $(seq 1 20); do
  sleep 5
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1
  adb pull /sdcard/ui.xml ui.xml >/dev/null 2>&1
  if grep -q "Recipes" ui.xml && grep -q "Learn" ui.xml; then ok=1; break; fi
done
adb logcat -d > log.txt
if grep -q "FATAL EXCEPTION" log.txt; then echo "::error::App crashed: $(grep -A4 'FATAL EXCEPTION' log.txt | tr '\n' ' ' | cut -c1-600)"; exit 1; fi
if grep -E "chromium.*(Uncaught|SyntaxError|TypeError|ReferenceError)" log.txt; then echo "::error::Page error: $(grep -E 'chromium.*(Uncaught|Error)' log.txt | head -2 | cut -c1-500)"; exit 1; fi
if [ $ok -ne 1 ]; then echo "::error::Page text never appeared: $(tr -d '\n' < ui.xml | cut -c1-400)"; exit 1; fi
echo "::notice::App opened on Android $(adb shell getprop ro.build.version.release | tr -d '\r') and showed: $(grep -o 'text="[^"]\{4,\}"' ui.xml | head -8 | tr '\n' ' ' | tr -d '"')"
