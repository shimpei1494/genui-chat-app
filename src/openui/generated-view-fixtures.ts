export type GeneratedViewFixture = {
  id: string;
  title: string;
  description: string;
  source: string;
};

export const generatedViewFixtures: GeneratedViewFixture[] = [
  {
    id: "static-html",
    title: "Static HTML",
    description: "HTMLだけを描画する最小ケースです。",
    source: `root = GeneratedView("<main><h1>GeneratedView is working</h1><p>この文章が見えれば、iframeとsrcdocの基本描画は正常です。</p></main>", 280, "Static HTML")`,
  },
  {
    id: "inline-css",
    title: "Inline CSS",
    description: "CSP下でインラインstyleが適用されることを確認します。",
    source: `root = GeneratedView("<style>.panel{min-height:220px;padding:24px;border-radius:20px;background:linear-gradient(135deg,#312e81,#7c3aed);color:white}.panel h1{margin:0 0 10px}.panel p{margin:0;opacity:.8}</style><main class='panel'><h1>Inline CSS</h1><p>グラデーションが表示されればstyle-srcの設定は正常です。</p></main>", 320, "Inline CSS")`,
  },
  {
    id: "inline-script",
    title: "Inline JavaScript",
    description: "sandbox内でボタン操作とDOM更新が動くことを確認します。",
    source: `root = GeneratedView("<style>.counter{display:grid;place-items:center;gap:16px;min-height:220px;background:#0f172a;color:#e2e8f0;border-radius:20px}.value{font-size:48px;font-weight:800}.counter button{padding:10px 18px;border:0;border-radius:999px;background:#818cf8;color:white;cursor:pointer}</style><main class='counter'><div id='value' class='value'>0</div><button id='increment' type='button'>カウントを増やす</button></main><script>(()=>{let count=0;const value=document.getElementById('value');document.getElementById('increment').addEventListener('click',()=>{count+=1;value.textContent=String(count)})})()</script>", 340, "Inline JavaScript")`,
  },
  {
    id: "canvas-animation",
    title: "Canvas animation",
    description:
      "添付された惑星UIと同様に、Canvas、requestAnimationFrame、操作ボタンを組み合わせたケースです。",
    source: `root = GeneratedView("<style>.space{position:relative;min-height:360px;overflow:hidden;border-radius:20px;background:radial-gradient(circle at center,#1e1b4b,#020617);color:white}.space canvas{display:block;width:100%;height:300px}.space header{display:flex;align-items:center;justify-content:space-between;padding:16px 18px}.space h1{margin:0;font-size:18px}.space button{padding:8px 14px;border:1px solid #818cf8;border-radius:999px;background:#312e81;color:white;cursor:pointer}</style><main class='space'><header><h1>惑星の公転テスト</h1><button id='toggle' type='button'>一時停止</button></header><canvas id='orbit' width='800' height='300'></canvas></main><script>(()=>{const canvas=document.getElementById('orbit');const ctx=canvas.getContext('2d');const button=document.getElementById('toggle');let running=true;let angle=0;button.addEventListener('click',()=>{running=!running;button.textContent=running?'一時停止':'再生'});function draw(){if(running)angle+=.018;const w=canvas.width;const h=canvas.height;ctx.clearRect(0,0,w,h);ctx.strokeStyle='rgba(165,180,252,.5)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(w/2,h/2,230,100,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#fbbf24';ctx.beginPath();ctx.arc(w/2,h/2,20,0,Math.PI*2);ctx.fill();ctx.fillStyle='#818cf8';ctx.beginPath();ctx.arc(w/2+Math.cos(angle)*230,h/2+Math.sin(angle)*100,12,0,Math.PI*2);ctx.fill();requestAnimationFrame(draw)}draw()})()</script>", 460, "Canvas animation")`,
  },
];
