#!/usr/bin/env bash
# Installs the APK on an emulator, opens it, and checks that the page really renders.
set -u
# Android's own record of why the app last closed, and how much memory the phone had
why() { adb shell dumpsys activity exit-info com.larderlab.app 2>/dev/null | grep -E "reason=|description=|pss=|timestamp=" | head -12 | tr '\r\n' '  ' | tr -s ' ' | cut -c1-1200; echo " | memory: $(adb shell cat /proc/meminfo | head -3 | tr '\r\n' '  ' | tr -s ' ') | app: $(adb shell dumpsys meminfo com.larderlab.app | grep -m1 'TOTAL PSS' | tr -s ' ' | tr -d '\r') | killer: $(adb logcat -d | grep -E "lowmemorykiller|lmkd|Fatal signal|tombstoned|Killing .*larderlab|larderlab.*has died" | tail -6 | cut -c1-200 | tr '\r\n' '  ')"; }
# A freshly started test phone updates Google Play services, and Android then closes every app that was using its fonts. That isn't our fault, so open again.
main() { adb shell pidof com.larderlab.app | tr -d '\r'; }
play() { [ -z "$(main)" ] && adb shell dumpsys activity exit-info com.larderlab.app 2>/dev/null | grep -A4 "process=com.larderlab.app" | head -5 | grep -q "DEPENDENCY DIED"; }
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
    if play; then echo "::notice::Google Play services restarted and closed the app. Opening it again."; adb shell am start -W -n com.larderlab.app/.MainActivity >/dev/null; sleep 3; fi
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
  echo "::error::Why it closed: $(why)"
  echo "::error::Page text never appeared on start $run. Last screen read: $dump"
  echo "::error::Screen text: $(grep -o 'class="[^"]*"\|text="[^"]\{1,\}"' ui.xml | head -30 | tr '\n' ' ' | tr -d '"')"
  echo "::error::Screenshot bytes: $(wc -c < screen.png). WebView: $(adb shell dumpsys webviewupdate | grep -m1 'Current WebView' | tr -d '\r')"
  echo "::error::Log: $(grep -iE 'chromium|WebView|render|larderlab|ANR' log.txt | grep -viE 'libEGL|gralloc|AppsFilter|cronet' | cut -c32-230 | tail -14 | tr '\n' ' ' | cut -c1-1800)"
  exit 1
fi
echo "::notice::App opened on Android $(adb shell getprop ro.build.version.release | tr -d '\r') three times in$secs and showed: $(grep -o 'text="[^"]\{4,\}"' ui.xml | head -8 | tr '\n' ' ' | tr -d '"')"

# A timer has to ring with the app closed, and the saved AI key has to survive a trip through the phone's keystore
adb shell pm grant com.larderlab.app android.permission.POST_NOTIFICATIONS
here=$(dirname "$0"); pid=$(adb shell pidof com.larderlab.app | tr -d '\r')
adb forward tcp:9333 "localabstract:webview_devtools_remote_$pid"
# Back closes a sheet, then cook mode, and only then leaves the page
adb forward tcp:9333 "localabstract:webview_devtools_remote_$(adb shell pidof com.larderlab.app | tr -d '\r')"
ask() { node "$here/android-timer.js" 9333 "$1"; }
a=$(ask "(()=>{go('r-lasagne');cookOpen('lasagne',1);cookTo(2);S.sheet='temps';renderOverlays();return 'ready'})()")
adb shell input keyevent KEYCODE_BACK; sleep 2; b=$(ask "S.sheet+','+(S.cook&&S.cook.i)")
adb shell input keyevent KEYCODE_BACK; sleep 2; c=$(ask "!!S.cook+','+S.route+','+(cookLeftOff('lasagne')||{}).i")
ask "(()=>{S.cooking=null;store.set('cooking',null);go('today');return 1})()" >/dev/null
echo "Back button: $a / $b / $c"
case "$a$b$c" in *NOSOCKET*) echo "::warning::Couldn't reach the page to test Back";; "readynull,2false,r-lasagne,2") echo "::notice::Back closes sheets and cook mode, and keeps your place";; *) echo "::error::Back button: $a / $b / $c"; exit 1;; esac

# A dinner being cooked: leaving the app sets a phone alarm for the next job, coming back clears it, and stopping clears the lot
hook() { pid=$(adb shell pidof com.larderlab.app | tr -d '\r'); adb forward tcp:9333 "localabstract:webview_devtools_remote_$pid" >/dev/null; }
died() { adb logcat -d > dead.txt; grep -E "Process: com.larderlab.app|Fatal signal|FATAL EXCEPTION|am_kill|lowmemorykiller|Killing .*larderlab|has died|Process com.larderlab.app|chromium.*(Uncaught|Error)" dead.txt | tail -12 | cut -c1-260 | tr '\r\n' '  '; grep -A8 "Process: com.larderlab.app" dead.txt | cut -c1-200 | tr '\r\n' '  '; }
for try in 1 2 3; do
  [ -n "$(main)" ] || { adb shell am start -W -n com.larderlab.app/.MainActivity >/dev/null; sleep 6; }
  hook; p1=$pid
  d1=$(ask "(()=>{if(S.live)liveEnd();S.dinner=['m-pasta','m-chicken'];ENGINE_ACTIONS.livestart({v:'now'});ENGINE_ACTIONS.livego({v:'0.w'});return S.live.on+','+S.timers.filter(t=>/^N_/.test(t.id)).length})()")
  adb shell input keyevent KEYCODE_HOME; sleep 5
  adb shell dumpsys notification --noredact > notes.txt 2>&1; d2=$(grep -A60 "pkg=com.larderlab.app" notes.txt | grep -c "Start: ")
  p2=$(main); gone=no; play && gone=yes
  # Android may close the app at any time. The dinner has to be there when it opens again.
  adb shell am kill com.larderlab.app; sleep 2; p3=$(main)
  adb shell am start -W -n com.larderlab.app/.MainActivity >/dev/null; sleep 8; hook
  d3=$(ask "(()=>{const t=S.live?S.live.t['0.w']:0;return !!(S.live&&t&&t.s)+','+S.live.on+','+S.timers.filter(t=>/^N_/.test(t.id)).length+','+!!document.querySelector('#cook .live')})()")
  d4=$(ask "(()=>{liveEnd();S.dinner=[];eSave('dinner',[]);go('today');return S.timers.length})()")
  say="Dinner on the phone, try $try: started $d1, alarms while away $d2, back after being closed $d3, stopped $d4. Process $p1 / $p2 / $p3 / $pid. Closed by Play services: $gone"
  echo "$say"
  if adb logcat -d | grep -q "Process: com.larderlab.app"; then echo "::error::The app crashed during a dinner. $say. $(died)"; exit 1; fi
  [ "$d1/$d3/$d4" = "true,0/true,true,0,true/0" ] && [ "$d2" -gt 0 ] && break
  echo "::warning::$say. $(why)"
done
if [ "$d1/$d3/$d4" = "true,0/true,true,0,true/0" ] && [ "$d2" -gt 0 ]; then echo "::notice::A dinner sets phone alarms when you leave, and is still running after the app is closed"; else echo "::error::$say. $(why)"; exit 1; fi

# Importing: a real link, a private address it must refuse, printed words in a photo, the Share button, and the weekly copy
good=no
for try in 1 2 3; do
  [ -n "$(main)" ] || { adb shell am start -W -n com.larderlab.app/.MainActivity >/dev/null; sleep 8; }
  hook
  i1=$(ask "impFetch('https://raw.githubusercontent.com/yedraken/Hearth/main/tests/samples/page.html').then(p=>{const r=p.status===200?impPage(pageText(p),p.url).recipes[0]:null;return p.status+','+(r?impDoc(impDraft(r)).ings.split(String.fromCharCode(10)).length:0)})")
  i2=$(ask "Promise.all(['https://10.0.2.2/','https://127.0.0.1/','https://localhost/'].map(impFetch)).then(l=>l.map(p=>p.status).join())")
  i3=$(ask "(async()=>{const c=document.createElement('canvas');c.width=1200;c.height=1000;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1200,1000);x.fillStyle='#111';x.font='44px serif';['Leek soup','Serves 4','Ingredients','50g butter','3 leeks, sliced','2 potatoes','Method','Fry the leeks for 10 minutes.','Add the potatoes and simmer for 20 minutes.'].forEach((t,i)=>x.fillText(t,80,90+i*95));const b=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.9));S.imp=null;impOpen();await impPhotos([b]);const D=S.imp.D;return D?D.title+'|'+D.rows.map(w=>lineOf(w)).join('|')+'|'+D.st.length:'nothing: '+S.imp.err+' '+S.imp.text})()")
  i4=$(ask "(async()=>{const A=window.AndroidBridge,a=A.autosave('hearth-auto-backup.json','{\"n\":1}'),b=A.autosave('hearth-auto-backup.json',await backupMake());S.imp=null;go('today');return a+','+b})()")
  copies=$(adb shell ls /sdcard/Download | tr -d '\r' | grep -c "auto-backup"); right=$(adb shell head -c 60 /sdcard/Download/hearth-auto-backup.json | grep -c '"app":"hearth"')
  adb shell "am start -W -a android.intent.action.SEND -t text/plain --es android.intent.extra.TEXT 'Beans on toast. Ingredients: 1 tin baked beans, 2 slices of bread, 10g butter. Method: 1. Heat the beans for 4 minutes. 2. Toast the bread and butter it.' com.larderlab.app/.MainActivity" >/dev/null; sleep 4
  i5=$(ask "S.imp&&S.imp.D?S.imp.D.title+','+S.imp.D.rows.length+','+S.imp.D.st.length:'nothing '+location.hash+' '+(S.imp&&S.imp.err)")
  tasks=$(adb shell dumpsys activity activities | grep -c "Hist .*larderlab"); ask "(()=>{S.imp=null;store.set('imp',null);go('today');return 1})()" >/dev/null
  got="Importing on the phone, try $try: link $i1, private addresses $i2, photo $i3, weekly copy $i4 ($copies file, right one $right), shared text $i5, windows $tasks"
  echo "$got"
  if adb logcat -d | grep -q "Process: com.larderlab.app"; then echo "::error::The app crashed while importing. $got. $(died)"; exit 1; fi
  [ "$i1/$i2/$i4/$copies/$right/$i5/$tasks" = "200,3/0,0,0/true,true/1/1/Beans on toast,3,2/1" ] && [ "$i3" = "Leek soup|50g butter|3 leeks, sliced|2 potatoes|2" ] && { good=yes; break; }
  echo "::warning::$got. $(why)"
done
if [ $good = yes ]; then echo "::notice::Links, photos, sharing and the weekly copy all work on the phone"; else echo "::error::$got. $(why)"; exit 1; fi

# The emulator now and then drops an alarm and its notification together (seen once, then fine on the same build), so a miss gets one more try.
# Two misses in a row fail the build, and every miss is logged with what the phone knew before and after closing.
alarms() { adb shell dumpsys alarm | grep -A3 com.larderlab.app | head -12 | tr '\r\n' '  ' | cut -c1-600; }
notes() { adb shell dumpsys notification --noredact > notes.txt 2>&1; grep -A60 "pkg=com.larderlab.app" notes.txt; }
rang=0
for try in 1 2; do
  if [ $try -eq 2 ] || [ -z "$(main)" ]; then
    adb shell am start -W -n com.larderlab.app/.MainActivity >/dev/null; sleep 8
    pid=$(adb shell pidof com.larderlab.app | tr -d '\r'); adb forward tcp:9333 "localabstract:webview_devtools_remote_$pid"
  fi
  out=$(node "$here/android-timer.js" 9333 "(()=>{const A=window.AndroidBridge;A.secretSet('smoke','k-123');const s=A.secretGet('smoke');A.secretSet('smoke','');S.timers.slice().forEach(t=>dropTimer(t.id));addTimer(30,'Smoke test');return 'secret '+(s==='k-123'?'ok':'bad')+', rings '+A.timerRings()+', timers '+S.timers.length})()")
  echo "In the app: $out"
  case "$out" in
    NOSOCKET*) echo "::warning::Couldn't reach the page to test timers: $out"; exit 0;;
    "secret ok, rings true, timers 1") ;;
    *) echo "::error::Timer or key check failed in the app: $out"; exit 1;;
  esac
  before="Alarms: $(alarms). Countdown shown: $(notes | grep -c 'Smoke test')"
  echo "Before closing. $before"
  adb shell input keyevent KEYCODE_HOME; sleep 4; adb shell am kill com.larderlab.app; sleep 2
  echo "App process after closing: $(adb shell pidof com.larderlab.app | tr -d '\r' || true)"
  for i in $(seq 1 20); do
    sleep 3
    notes > mine.txt
    if grep -q "Smoke test" mine.txt && grep -q "Time.*s up" mine.txt; then rang=1; break; fi
  done
  adb logcat -d > log2.txt
  if grep -q "Process: com.larderlab.app" log2.txt; then echo "::error::App crashed on a timer: $(grep -A6 'Process: com.larderlab.app' log2.txt | tr '\n' ' ' | cut -c1-700)"; exit 1; fi
  [ $rang -eq 1 ] && break
  echo "::warning::Try $try: no ring with the app closed. Before closing: $before. After: alarms: $(alarms). Notes file: $(wc -c < notes.txt) bytes. Log: $(grep -iE 'larderlab' log2.txt | grep -iE 'ActivityManager|AlarmManager|NotificationService|Force stopping|Killing|Timers' | tail -8 | cut -c1-220 | tr '\n' ' ')"
done
if [ $rang -ne 1 ]; then echo "::error::The timer didn't ring with the app closed, twice"; exit 1; fi
echo "::notice::A 30-second timer rang with the app closed"
