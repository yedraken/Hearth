/* Talks to the page inside the emulator's WebView. Usage: node android-timer.js <port> "<javascript>" */
const [,,port,code]=process.argv;(async()=>{const l=await (await fetch(`http://127.0.0.1:${port}/json`)).json(),t=l.find(x=>x.type==='page'&&x.webSocketDebuggerUrl);if(!t)throw new Error('no page');
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=()=>no(new Error('socket refused'))});
ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id===1){const r=d.result||{};console.log(r.exceptionDetails?'THREW '+JSON.stringify(r.exceptionDetails).slice(0,300):String(r.result&&r.result.value));process.exit(0)}};
ws.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:code,awaitPromise:true,returnByValue:true}}))})().catch(e=>{console.log('NOSOCKET '+e.message);process.exit(3)});setTimeout(()=>{console.log('NOSOCKET timeout');process.exit(3)},60000);
