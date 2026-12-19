var sL=`
  <dl class="keys">
    <div><dt>切换队员</dt><dd>按住 <kbd>Tab</kbd>，移向头像后松开。右键切换留守或跟随</dd></div>
    <div><dt>冷链抢运</dt><dd>长按 <kbd>E</kbd> 互动或救援，<kbd>F</kbd> 乘坐或选择支线。车上可开火，空格制动</dd></div>
    <div><dt>移动</dt><dd><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></dd></div>
    <div><dt>视角</dt><dd>鼠标</dd></div>
    <div><dt>切换视角</dt><dd><kbd>B</kbd> 第一人称 / 第三人称</dd></div>
    <div><dt>左右换肩</dt><dd>第三人称时按 <kbd>Z</kbd>，可在「常用」调节跟随距离</dd></div>
    <div><dt>开火</dt><dd>鼠标左键</dd></div>
    <div><dt>瞄准</dt><dd>鼠标右键</dd></div>
    <div><dt>装填</dt><dd><kbd>R</kbd></dd></div>
    <div><dt>切换武器</dt><dd><kbd>Q</kbd> 或滚轮切换。小队按 <kbd>1</kbd> 用标配，<kbd>2</kbd> 用自选装备。单人任务和固守另有 3 / 4 / 0</dd></div>
    <div><dt>相位榴弹</dt><dd><kbd>H</kbd> 发射相位榴弹，每人三枚，补给箱可补满</dd></div>
    <div><dt>投掷物</dt><dd>按 <kbd>5</kbd> 至 <kbd>9</kbd> 选择，<kbd>T</kbd> 轮换。按住 <kbd>G</kbd> 预览，松开投出，<kbd>X</kbd> 取消</dd></div>
    <div><dt>补充</dt><dd>绿箱补满投掷物，切断中继或守完一波后每种补 1 个</dd></div>
    <div><dt>拾取弹药</dt><dd>靠近金色弹药盒自动拾取。优先补当前枪，备弹全满时保留盒子</dd></div>
    <div><dt>切断中继</dt><dd>长按 <kbd>E</kbd></dd></div>
    <div><dt>跳跃</dt><dd><kbd>Space</kbd></dd></div>
    <div><dt>冲刺</dt><dd><kbd>Shift</kbd></dd></div>
    <div><dt>蹲伏</dt><dd><kbd>C</kbd> 或 <kbd>Ctrl</kbd></dd></div>
    <div><dt>近战</dt><dd><kbd>F</kbd></dd></div>
    <div><dt>暂停</dt><dd><kbd>Esc</kbd> 或 <kbd>P</kbd></dd></div>
  </dl>`,oL=`
  <dl class="keys">
    <div><dt>移动 \xB7 视角</dt><dd>左摇杆 \xB7 右摇杆</dd></div>
    <div><dt>切换队员</dt><dd>按住 <kbd>View</kbd>，右摇杆选人，松开接手</dd></div>
    <div><dt>冷链抢运</dt><dd>长按 <kbd>X</kbd> 互动或救援，按下右摇杆乘坐或选择支线。车上可开火，按 <kbd>A</kbd> 制动</dd></div>
    <div><dt>左右换肩</dt><dd>第三人称时按 <kbd>View</kbd> / <kbd>Select</kbd>，视角可在「常用」切换</dd></div>
    <div><dt>开火 \xB7 瞄准</dt><dd><kbd>RT</kbd> \xB7 <kbd>LT</kbd></dd></div>
    <div><dt>装填</dt><dd>步行按 <kbd>X</kbd>，车上按 <kbd>B</kbd></dd></div>
    <div><dt>相位榴弹</dt><dd><kbd>LB</kbd> 发射相位榴弹，补给箱可补满</dd></div>
    <div><dt>投掷物</dt><dd>方向键上下选择，按住 <kbd>RB</kbd> 预览，松开投出。预览时按上或下取消</dd></div>
    <div><dt>补充</dt><dd>绿箱补满投掷物，切断中继或守完一波后每种补 1 个</dd></div>
    <div><dt>拾取弹药</dt><dd>靠近金色弹药盒自动拾取。优先补当前枪，备弹全满时保留盒子</dd></div>
    <div><dt>切断中继</dt><dd>在中继处长按 <kbd>X</kbd></dd></div>
    <div><dt>切换武器</dt><dd><kbd>Y</kbd></dd></div>
    <div><dt>跳跃</dt><dd><kbd>A</kbd></dd></div>
    <div><dt>蹲伏</dt><dd><kbd>B</kbd>，没有下挂技能时也可按 <kbd>LB</kbd></dd></div>
    <div><dt>冲刺</dt><dd>按下左摇杆</dd></div>
    <div><dt>近战</dt><dd>按下右摇杆</dd></div>
    <div><dt>暂停</dt><dd><kbd>Start</kbd></dd></div>
  </dl>`,rL=`
  <dl class="keys">
    <div><dt>切换队员</dt><dd>点头像接手，长按头像切换留守或跟随</dd></div>
    <div><dt>冷链抢运</dt><dd>点「上车」让队友驾驶，长按则自驾。车上可开火。长按金色键互动或救援，点青色选项接支线</dd></div>
    <div><dt>移动</dt><dd>左下拖动摇杆，默认跟随手指</dd></div>
    <div><dt>疾跑</dt><dd>向上推到底，提示变金后松手锁定。再碰摇杆或点「停止疾跑」解除</dd></div>
    <div><dt>转向</dt><dd>在右侧空白区滑动</dd></div>
    <div><dt>镜头</dt><dd>点雷达旁的视角键切换人称。点「左肩」或「右肩」换肩</dd></div>
    <div><dt>开火</dt><dd>按住任一开火键，上下左右滑动调整准星。滑出按键仍可转向，松手停止开火</dd></div>
    <div><dt>开镜</dt><dd>默认点按切换，也能改为按住。两种方式都能拖动</dd></div>
    <div><dt>换枪</dt><dd>点底部图标或弹量直接换枪。金色短线表示当前选择</dd></div>
    <div><dt>动作</dt><dd>点按跳跃、蹲下或换弹。再点蹲下可起身</dd></div>
    <div><dt>相位榴弹</dt><dd>切到下挂款，轻点「榴弹」。补给箱可补满</dd></div>
    <div><dt>投掷物</dt><dd>点「选择」切换。轻点球图标投出，按住拖动查看落点，松手投出。滑到「取消」再松手可收回</dd></div>
    <div><dt>补充</dt><dd>绿箱补满投掷物，切断中继或守完一波后每种补 1 个</dd></div>
    <div><dt>拾取弹药</dt><dd>靠近金色弹药盒自动拾取。优先补当前枪，备弹全满时保留盒子</dd></div>
    <div><dt>互动</dt><dd>靠近中继或补给箱后，长按亮起的互动键</dd></div>
    <div><dt>布局</dt><dd>在「触屏」选双指、三指或自定义。开启左手模式后两侧对调</dd></div>
  </dl>
`;
// A single stack on the left keeps the port visible across screen sizes.
// Use a path wordmark for consistent proportions across system fonts.
function slTitleStack(){
 const glyph={
   ig:'M5 13 2 11V8l5-5h10l5 5v3l-3 2 M5 7l3 3h8l3-3M9 5h6M4 12l2 2v3l4 4h4l4-4v-3l2-2M9 14l3 1 3-1m-3 1v3',
   controls:'M8 6h8c2.8 0 4 2 4.6 5l1 5c.6 3.8-2.2 5-4.4 2.5L15 16H9l-2.2 2.5c-2.2 2.5-5 1.3-4.4-2.5l1-5C4 8 5.2 6 8 6Z M6 11h4M8 9v4 M15 12h.3M17 10h.3',
   settings:'M9.5 2h5l.8 2.8 2.2 1.3 2.7-.6 2.4 4.2-2 2v1l2 2-2.4 4.1-2.8-.7-2.1 1.3-.8 2.6h-5l-.8-2.6-2.1-1.3-2.8.7-2.4-4.1 2-2v-1l-2-2 2.4-4.2 2.7.6 2.2-1.3ZM16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0',
   crew:'M7 2h3l1.2 3h1.6L14 2h3l4.6 7-2.6 5v6l-7 2-7-2v-6L2.4 9ZM5.6 9 12 12l6.4-3M12 12v6',
   deploy:'M4 5l7 7-7 7M13 5l7 7-7 7',
   map:'M2.5 5.5 9 3l6 2.5L21.5 3v15.5L15 21l-6-2.5L2.5 21Z M9 3v15.5M15 5.5V21',
   mode:'M2 8l10-6 10 6-10 6ZM2 12l10 6 10-6M2 16l10 6 10-6',
   level:'M3 20h4v-6H3Zm7 0h4V9h-4Zm7 0h4V4h-4Z',
   sky:'M2 6h7m4 0h9M2 12h13m4 0h3M2 18h3m4 0h13 M9 4v4m10 2v4M5 16v4',
   arrow:'M9 5l7 7-7 7'
 };
 const icon=id=>`<svg class="sl-mark sl-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyph[id]}"/></svg>`;
 const nav=(id,label)=>`<button class="btn" data-act="${id}" aria-label="${label}">${icon(id)}<span>${label}</span></button>`;
 const tools=`<header class="sl-title-head">
   <button class="m-env-bar" data-act="settings-adv"><time class="m-dim"></time><b data-f="envsum"></b>${icon('sky')}<span>环境</span></button>
   <nav class="sl-home-nav" aria-label="主页工具">${nav('ig',slEnemyGuideTitle)}${nav('controls','操作')}${nav('settings','设置')}
    <button id="sl-expand" type="button" hidden>全屏</button></nav>
 </header>`;
 const word=`<svg viewBox="0 0 756 132" fill="currentColor" aria-hidden="true"><use href="#sl-wordmark"/></svg><span>盐线</span>`;
 function brief(scenario,mode){
   if(mode==='cold')return '运回冷链箱，接通岸电，点亮引航灯后登船。';
   if(mode==='holdout')return '守住泊位，抵御连续进攻，波次间可补给。';
   return scenario==='classic'?'切断四处中继，返回码头，登船撤离。':
     '切断五处中继，击败指挥官，登船撤离。';
 }
 return {tools,word,icon,brief};
}
function hT(n,e){let t=document.getElementById("ui"),i=iL(n.params),s=document.createElement("div");
if(n.params?.q&&fT.some(v=>v[0]===n.params.q))i.quality=n.params.q;
const home=slTitleStack(),symbol=home.icon;
s.className="menu",s.dataset.screen="none",s.innerHTML=`
    <div class="m-veil"></div>
    <div class="m-bars"><i></i><i></i></div>

    <section class="m-screen m-title" data-s="title" aria-label="Saltline">
      ${home.tools}
      <div class="m-title-main">
        <h1 class="m-word" aria-label="SALTLINE 盐线">${home.word}</h1>
        <div class="sl-brief-line"><p class="m-premise"></p><button type="button" data-act="lineup" aria-haspopup="dialog">编队</button></div>
        <div class="m-pick">
          <label id="l-ts">${symbol('map')}场景</label><div class="seg" role="group" aria-labelledby="l-ts">${scT.map(W=>`<button data-sc="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div>
          <label id="l-tm">${symbol('mode')}模式</label><div class="seg" role="group" aria-labelledby="l-tm">${uT.map(W=>`<button data-m="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div>
          <label id="l-td">${symbol('level')}难度</label><div class="seg" role="group" aria-labelledby="l-td">${ab.map(W=>`<button data-d="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div>
          <div class="m-pick-note" data-f="modenote"></div><div class="reef-note" data-f="reefnote"></div>
        </div>
        <div class="m-actions">
          <button class="btn primary" data-act="deploy">开始行动${symbol('deploy')}</button>
          <button class="btn ig-enter" data-act="bt-room">${symbol('crew')}<span>角色配装<small data-f="title-role">${slRoleIndex.get(slHeroSelected()).name}</small></span>${symbol('arrow')}</button>
        </div>
      </div>
      <aside class="m-legend" aria-label="\u64cd\u4f5c\u4e00\u89c8">
        <div><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 移动</span><span><kbd>Mouse</kbd> 视角</span><span><kbd>LMB</kbd> 开火</span><span><kbd>RMB</kbd> 瞄准</span><span><kbd>R</kbd> 装填</span></div>
        <div><span><kbd>Q</kbd> 换枪</span><span><kbd>E</kbd> 切断中继</span><span><kbd>Space</kbd> 跳跃</span><span><kbd>Shift</kbd> 冲刺</span><span><kbd>C</kbd> 蹲伏</span><span><kbd>Esc</kbd> 暂停</span></div>
        <div class="lg-pad"><em>手柄</em><span>摇杆移动与视角</span><span><kbd>RT</kbd> 开火</span><span><kbd>LT</kbd> 瞄准</span><span><kbd>X</kbd> 装填 / 切断</span><span><kbd>Y</kbd> 副武器</span><span><kbd>A</kbd> 出击</span></div>
        <div class="lg-touch"><em>触屏</em><span>左手移动 · 右手转向</span><span>点枪图标直接切换</span><span>设置里可切换双指或三指布局</span></div>
      </aside>
      <aside class="m-callout" aria-label="来自 Felix 的说明" hidden>
        <button class="m-callout-tab" data-act="note" aria-expanded="false">来自 Felix 的说明</button>
        <div class="m-callout-body">
          <button class="m-callout-x" data-act="note" aria-label="关闭此说明">&times;</button>
          <p>你好，我是 Felix。网上不少人都对这款游戏的一次成型版本印象深刻——Claude Fable 5.2 在没有任何人工反馈的情况下就把东西做得相当不错。不过我还是想修一修武器模型、音效和一些玩法细节，于是又多花了两个小时来改进。</p>
          <p>如果你想看没有经过任何人工反馈的初版，请点这里：</p>
          <button class="btn small" data-act="legacy" style="width:100%">加载内置初版（本地离线）</button>
        </div>
      </aside>
    </section>

    <section class="m-screen sl-pause" data-s="paused" aria-label="行动暂停">
      <div class="sl-pause-body">
        <svg class="sl-mission-brand" fill="currentColor" stroke="none" aria-hidden="true" viewBox="0 0 756 132"><use href="#sl-wordmark"/></svg>
        <h2>行动暂停</h2>
        <nav aria-label="暂停菜单">
          <button class="btn primary" data-act="resume">${sysIcon('play')}继续行动${symbol('deploy')}</button>
          <button class="btn" data-act="settings">${symbol('settings')}游戏设置${symbol('arrow')}</button>
          <button class="btn" data-act="controls">${symbol('controls')}操作指南${symbol('arrow')}</button>
          <button class="btn" data-act="restart" data-confirm>${sysIcon('restart')}重新开始</button>
          <button class="btn" data-act="totitle" data-confirm>${sysIcon('leave')}返回首页</button>
        </nav>
      </div>
      <aside class="sl-report" aria-label="本局进度">
        <header>${symbol('map')}<strong data-f="brief-map"></strong><time data-f="brief-time"></time></header>
        <figure class="sl-port-chart" data-f="brief-port"></figure>
        <div><span data-f="brief-mode"></span><span data-f="brief-task"></span></div>
        <div class="sl-progress" data-f="brief-progress" aria-hidden="true"></div>
      </aside>
      <span hidden data-f="lookmode"></span>
    </section>

    <section class="m-screen m-card m-dead" data-s="dead" aria-label="信号中断">
      <div class="m-k" data-f="failed-location">行动失败</div>
      <h2 class="m-h">信号中断</h2>
      <dl class="m-stats"><div><dt>存活时间</dt><dd data-f="dead-time">00:00</dd></div><div data-only="mission"><dt data-f="dead-label">已切断中继</dt><dd data-f="dead-relays">0/3</dd></div><div data-only="holdout"><dt>已清波次</dt><dd data-f="dead-wave">0</dd></div><div data-only="holdout"><dt>已击毁机械</dt><dd data-f="dead-kills">0</dd></div><div data-only="holdout"><dt>得分</dt><dd data-f="dead-score">0</dd></div><div data-only="holdout"><dt>最佳</dt><dd data-f="dead-best">0</dd></div></dl>
      <div class="m-actions col"><button class="btn primary" data-act="retry">重试</button><button class="btn" data-act="totitle">返回首页</button></div>
    </section>

    <section class="m-screen m-card m-debrief" data-s="complete" aria-label="战后简报">
      <div class="m-k" data-f="complete-location">战后简报</div>
      <h2 class="m-h">盐线断网</h2>
      <div class="m-rating"><span>评级</span><b data-f="rating">干净</b></div>
      <dl class="m-stats">
        <div><dt>用时</dt><dd data-f="time">00:00</dd></div>
        <div><dt>命中率</dt><dd data-f="acc">0%</dd></div>
        <div><dt>已击毁机械</dt><dd data-f="kills">0</dd></div>
        <div><dt>重试次数</dt><dd data-f="retries">0</dd></div>
      </dl>
      <div class="m-actions col"><button class="btn primary" data-act="redeploy">再次出击</button><button class="btn" data-act="totitle">返回首页</button></div>
    </section>

    <div class="panel sl-system" role="dialog" aria-modal="true" aria-label="设置与操作" tabindex="-1" hidden>
      <header class="panel-h">
        <div class="sl-options-name"><svg viewBox="0 0 756 132" fill="currentColor" stroke="none" aria-hidden="true"><use href="#sl-wordmark"/></svg><h2>游戏设置</h2></div>
        <div class="tabs" role="tablist" aria-label="设置分类" aria-orientation="vertical">
          <button class="tab" role="tab" data-tab="settings" aria-selected="true">${sysIcon('display')}<span>常用</span></button>
          <button class="tab" role="tab" data-tab="environment" aria-selected="false">${sysIcon('sun')}<span>环境</span></button>
          <button class="tab" role="tab" data-tab="touch" aria-selected="false">${sysIcon('touch')}<span>触屏</span></button>
          <button class="tab" role="tab" data-tab="advanced" aria-selected="false">${symbol('sky')}<span>进阶</span></button>
          <button class="tab" role="tab" data-tab="controls" aria-selected="false">${symbol('controls')}<span>操作<i>指南</i></span></button>
        </div>
        <button class="btn small" data-act="close-panel">${sysIcon('back')}返回</button>
      </header>
      <div class="panel-b" data-pane="settings">
        <div class="row sl-visual">
          <div class="sl-qhead p-grp"><span class="sl-qtitle">${sysIcon('display')}画面与视角</span><span data-f="qlive" aria-live="polite"></span><button class="sl-eye" type="button" data-act="qpreview" aria-pressed="false">${sysIcon('eye')}<span>实景预览</span></button></div>
          <label id="l-q">画质</label>
          <div class="seg" role="group" aria-labelledby="l-q">${fT.map(W=>`<button data-q="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div></div>
        <div class="row sl-framing">
          <div class="sl-framing-line"><label id="l-perspective">视角</label>
            <div class="seg" role="group" aria-labelledby="l-perspective">
              <button data-camera="first">第一人称</button><button data-camera="left">左肩</button><button data-camera="right">右肩</button>
            </div>
          </div>
          <div class="sl-framing-line"><label id="l-distance">跟随距离</label>
            <div class="seg" role="group" aria-labelledby="l-distance">
              <button data-follow="near">近景</button><button data-follow="standard">标准</button><button data-follow="far">远景</button>
            </div>
          </div>
        </div>
        <div class="p-grp">${sysIcon("sound")}声音与操作</div>
        <div class="row"><label for="s-vol">主音量</label><div class="slider"><input id="s-vol" type="range" min="0" max="100" step="1"><output data-o="vol"></output></div></div>
        <div class="row"><label for="s-sens">视角灵敏度</label><div class="slider"><input id="s-sens" type="range" min="0.2" max="3" step="0.05"><output data-o="sens"></output></div></div>
        <div class="row" data-row="fs"><label id="l-fs">显示模式</label><button class="btn small" data-act="fullscreen" aria-labelledby="l-fs fs-t">${sysIcon("expand")}<span id="fs-t">进入全屏</span></button></div>
        <p class="panel-note" data-f="qnote"></p>
        <div class="p-foot sl-status-line"><span data-f="options-save" role="status">更改即时生效</span><button class="btn small" data-act="reset-settings" data-confirm>${sysIcon('restart')}恢复默认</button></div>
      </div>
      <div class="panel-b" data-pane="environment" hidden>
        <div class="sl-weather-line"><time data-f="env-clock"></time><span><b data-f="env-scene"></b><small data-f="env-weather"></small></span></div>
        <div class="p-grp">${sysIcon('sun')}港区环境</div>
        <div class="row"><label id="l-tod">时段</label>
          <div class="seg" role="group" aria-labelledby="l-tod">${todT.map(W=>`<button data-tod="${W[0]}" aria-pressed="false">${sysIcon(W[0]==="noon"?"sun":W[0])}${W[1]}</button>`).join("")}</div></div>
        <div class="row"><label id="l-wx">天气</label>
          <div class="seg" role="group" aria-labelledby="l-wx">${wxT.map(W=>`<button data-wx="${W[0]}" aria-pressed="false">${sysIcon(W[0]==="clear"?"sun":W[0])}${W[1]}</button>`).join("")}</div></div>
        <div class="row"><label id="l-dn">敌群密度</label>
          <div class="seg" role="group" aria-labelledby="l-dn">${dnT.map(W=>`<button data-dn="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div></div>
        <div class="p-grp">${symbol('mode')}行动偏好</div>
        <div class="row"><label id="l-pre">快捷预设</label>
          <div class="seg" role="group" aria-labelledby="l-pre">
            <button data-preset="default" aria-pressed="false">推荐</button>
            <button data-preset="perf" aria-pressed="false">流畅</button>
            <button data-preset="hardcore" aria-pressed="false">硬核</button>
          </div></div>
        <div class="row"><label id="l-d">难度</label>
          <div class="seg" role="group" aria-labelledby="l-d">${ab.map(W=>`<button data-d="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div></div>
        <p class="panel-note" data-f="round-note"></p>
        <span class="p-toast" data-f="ptast" role="status"></span>
      </div>
      <div class="panel-b" data-pane="advanced" hidden>
        <div class="p-grp">${symbol("sky")}操作手感</div>
        <div class="row"><label id="l-wf">武器手感</label>
          <div class="seg" role="group" aria-labelledby="l-wf">${wfT.map(W=>`<button data-wf="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div></div>
        <div class="row"><label id="l-aa">辅助瞄准</label>
          <div class="seg" role="group" aria-labelledby="l-aa">${aaT.map(W=>`<button data-aa="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div></div>
        <div class="row"><label id="l-as">开镜灵敏度</label>
          <div class="seg" role="group" aria-labelledby="l-as">${asT.map(W=>`<button data-as="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div></div>
        <div class="p-grp">${sysIcon("eye")}视野与镜头</div>
        <div class="row"><label id="l-v">武器位置</label>
          <div class="seg" role="group" aria-labelledby="l-v">${cT.map(W=>`<button data-v="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div></div>
        <div class="row"><label for="s-fov">视野范围</label><div class="slider"><input id="s-fov" type="range" min="60" max="95" step="1"><output data-o="fov"></output></div></div>
        <div class="row"><label id="l-inv">反转 Y 轴</label><button class="toggle" data-act="invert" aria-labelledby="l-inv" aria-pressed="false"><i></i><span>关</span></button></div>
      </div>
      <div class="panel-b sl-touch-options" data-pane="touch" hidden>
        <div class="p-grp">${sysIcon("touch")}按键与手势</div>
        <div class="row"><label id="tp-grip">操作布局</label>
         <div class="seg" role="group" aria-labelledby="tp-grip"><button data-grip="duo">双指</button><button data-grip="claw">三指</button><button data-grip="custom">自定义</button></div></div>
        <p class="panel-note" data-f="gripnote"></p>
        <div class="row"><label id="l-layout">按键位置</label><div class="seg" role="group" aria-labelledby="l-layout"><button data-act="layout-edit">拖动调整</button><button data-act="layout-reset" data-confirm>恢复默认</button></div></div>
        <div class="row"><label id="tp-stick">移动摇杆</label><div class="seg" role="group" aria-labelledby="tp-stick"><button data-stick="float">跟随手指</button><button data-stick="fixed">固定位置</button></div></div>
        <div class="row"><label id="tp-ads">开镜方式</label><div class="seg" role="group" aria-labelledby="tp-ads"><button data-scope="tap">点击切换</button><button data-scope="hold">按住开镜</button></div></div>
        <div class="row"><label id="l-tsize">按键大小</label>
          <div class="seg" role="group" aria-labelledby="l-tsize">${tsT.map(W=>`<button data-tsize="${W[0]}" aria-pressed="false">${W[1]}</button>`).join("")}</div></div>
        <div class="row"><label id="l-lefty">左手模式</label><button class="toggle" data-act="lefty" aria-labelledby="l-lefty" aria-pressed="false"><i></i><span>关</span></button></div>
        <div class="p-grp">${symbol("sky")}触控灵敏度</div>
        <div class="row"><label for="s-tsens">触屏灵敏度</label><div class="slider"><input id="s-tsens" type="range" min="0.4" max="2.5" step="0.05"><output data-o="tsens"></output></div></div>
        <div class="row"><label for="s-gsens">陀螺仪灵敏度</label><div class="slider"><input id="s-gsens" type="range" min="0.3" max="3" step="0.05"><output data-o="gsens"></output></div></div>

      </div>
      <div class="panel-b" data-pane="controls" aria-label="操作指南" tabindex="0" hidden>
        <div class="sl-guide-head">
          <div class="p-grp">${symbol('controls')}操作指南</div>
          <div class="seg" role="group" aria-label="选择操作设备">
            <button data-guide="keys">${sysIcon('keys')}键鼠</button>
            <button data-guide="touch">${sysIcon('touch')}触屏</button>
            <button data-guide="pad">${symbol('controls')}手柄</button>
          </div>
        </div>
        <section data-device="keys" aria-label="键盘和鼠标">${sL}
          <p class="panel-note">鼠标未锁定时，可用方向键或 <kbd>I</kbd><kbd>J</kbd><kbd>K</kbd><kbd>L</kbd> 转向，按 <kbd>Enter</kbd> 开火。</p>
        </section>
        <section data-device="touch" aria-label="触屏">${rL}</section>
        <section data-device="pad" aria-label="手柄">${oL}
          <p class="panel-note">用十字键或左摇杆移动选择，<kbd>A</kbd> 确认，<kbd>B</kbd> 返回。若没有声音，请点一下画面。</p>
        </section>
      </div>
      <div class="sl-scroll" aria-hidden="true" hidden><i></i></div>
    </div>

    <div class="sl-confirm" role="alertdialog" aria-modal="true" aria-labelledby="sl-confirm-title" aria-describedby="sl-confirm-msg" hidden>
      <section>
        <h2 id="sl-confirm-title"></h2><p id="sl-confirm-msg"></p>
        <div><button data-act="decline">取消</button><button data-act="confirm"></button></div>
      </section>
    </div>

    <div class="loc-card" aria-hidden="true"><i></i><b>盐线要塞 \xB7 7 号防波堤 \xB7 18:17</b><span>港务局破袭小队 \u2014 黄昏风暴突入，无支援</span></div>
  `,t.appendChild(s);
  let o=W=>s.querySelector(W),r=W=>[...s.querySelectorAll(W)],a=o(".panel"),l=o(".loc-card"),c=W=>s.querySelector(`[data-f="${W
  }"]`),u=o("#s-sens"),f=o("#s-vol"),h=o("#s-fov"),p="none",d=null;
  function sysIcon(id){
    const shapes={
      dawn:'M2 18h20M5 21h14M6 18a6 6 0 0 1 12 0M12 9V2m-3 3 3-3 3 3M3 10l2 2m14 0 2-2',
      dusk:'M2 18h20M5 21h14M6 18a6 6 0 0 1 12 0M12 2v7M9 6l3 3 3-3M3 10l2 2m14 0 2-2',
      night:'M20 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11 12ZM17 3v6m-3-3h6',
      drizzle:'M6 15a4 4 0 0 1-.4-8 6.2 6.2 0 0 1 12 1 3.6 3.6 0 0 1 0 7M9 14l-2 5m7-5-3 7m7-3-1 2',
      storm:'M5 15a4 4 0 0 1 .6-8 6.2 6.2 0 0 1 12 1 3.6 3.6 0 0 1 .9 7M13 11l-4 5h5l-4 6M5 18l-1 2m15-2-1 2',
      fog:'M4 6h10m3 0h3M2 10h4m3 0h13M4 14h14M2 18h10m3 0h6',
      display:'M3 4h18v13H3ZM8 21h8m-4-4v4',
      expand:'M3 9V4h6M15 4h6v5M3 15v5h6m6 0h6v-5',
      sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0Z',
      sound:'M3 9h4l5-4v14l-5-4H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
      keys:'M2 5h20v14H2Zm4 4h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15h8',
      play:'M6 4l13 8-13 8Z',restart:'M4 4v6h6 M4 10a8.5 8.5 0 1 1 .6 6',
      leave:'M14 6V3H4v18h10v-3 M10 12h11m-4-4 4 4-4 4',
      touch:'M8 3h8l2 2v14l-2 2H8l-2-2V5Z M10.5 6h3 M12 18h.1',
      advanced:'M12 2 21 7l-9 5-9-5Z M3 12l9 5 9-5 M3 17l9 5 9-5',
      back:'M10 5l-7 7 7 7 M3 12h18',
      eye:'M2 12s3.5-6.5 10-6.5 10 6.5 10 6.5-3.5 6.5-10 6.5S2 12 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="'+shapes[id]+'"/></svg>'
  }
  function pauseReport(){
    const run=n.game?.run;
    if(!run)return;
    const defense=run.mode==='holdout',count=run.relays?.length||0;
    c('brief-map').textContent=run.mode==='cold'?'外港冷链线':run.scenario==='classic'?'经典泊位':'扩展要塞';
    c('brief-time').textContent=Z(run.time);
    slDrawChart(c('brief-port'),n);
    c('brief-mode').textContent=(defense?'固守':'任务')+' · '+lb[i.difficulty].label;
    c('brief-task').textContent=run.mode==='cold'?n.squad?.objective:defense?'第 '+(run.wave||1)+' 波 · '+(run.score||0)+' 分':
      run.allCut?(run.bossAlive?'击毁铁卫指挥官':'登上接应船'):'已切断中继 '+(run.cut||0)+' / '+count;
    if(run.mode==='cold')c('brief-mode').textContent='冷链抢运 · '+lb[i.difficulty].label;
    const progress=c('brief-progress');
    progress.hidden=defense||!count;
    progress.innerHTML=Array.from({length:count},(_,j)=>j<run.cut?'<i class="done"></i>':'<i></i>').join('')
  }
  // Modal actions must require their own click, including when a controller
  // activated the menu item. Back returns to the originating control.
  const dialog=o('.sl-confirm');
  let pending=null;
  function ask(button){
    const copy={
      restart:['重新开始本局？','当前进度将清空，保留场景和设置。','重新开始'],
      totitle:['退出本局？','返回首页后将失去本局进度。','返回首页'],
      'layout-reset':['恢复默认布局？','自定义按键位置将被清除。','恢复布局'],
      'reset-settings':['恢复默认设置？','将重置画面、音量、操作和自定义布局。','恢复默认']
    }[button.dataset.act];
    pending=button;
    o('#sl-confirm-title').textContent=copy[0];
    o('#sl-confirm-msg').textContent=copy[1];
    o('[data-act=confirm]').textContent=copy[2];
    dialog.hidden=false;
    o('[data-act=decline]').focus({preventScroll:true})
  }
  function dismiss(){
    const button=pending;
    pending=null;dialog.hidden=true;
    button?.focus({preventScroll:true});
    return button
  }
  // Keep native keyboard and controller ranges. On touch, vertical gestures
  // scroll the panel. Only a deliberate lateral drag or a step button edits.
  for(const input of r('.panel .slider input')){
    const label=o('label[for="'+input.id+'"]').textContent;
    const track=document.createElement('span');
    track.className='sl-meter';
    input.before(track);track.append(input);
    const stepBy=(amount)=>input.id==='s-vol'?amount*5:amount;
    for(const delta of [-1,1]){
      const button=document.createElement('button');
      button.type='button';button.className='sl-step';button.textContent=delta<0?'−':'+';
      button.setAttribute('aria-label',(delta<0?'降低':'提高')+label);
      button.addEventListener('click',()=>{
        input.stepUp(stepBy(delta));
        input.dispatchEvent(new Event('input',{bubbles:true}))
      });
      if(delta<0)track.before(button);else track.after(button)
    }
    if(!n.display?.phone)continue;
    let drag=null;
    track.addEventListener('pointerdown',ev=>{
      if(drag||ev.button!==0)return;
      drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,value:+input.value};
      track.setPointerCapture(ev.pointerId)
    });
    track.addEventListener('pointermove',ev=>{
      if(drag?.id!==ev.pointerId)return;
      const dx=ev.clientX-drag.x;
      if(!drag.active){
        const dy=Math.abs(ev.clientY-drag.y);
        if(dy>6&&dy>=Math.abs(dx)){drag=null;return}
        if(Math.abs(dx)<8||Math.abs(dx)<dy*1.3)return
      }
      drag.active=true;
      input.value=String(drag.value+dx*(input.max-input.min)/Math.max(1,track.clientWidth-14));
      input.dispatchEvent(new Event('input',{bubbles:true}))
    });
    track.addEventListener('pointercancel',ev=>{
      if(drag?.id!==ev.pointerId)return;
      if(drag.active){input.value=String(drag.value);input.dispatchEvent(new Event('input',{bubbles:true}))}
      drag=null
    });
    track.addEventListener('lostpointercapture',ev=>{if(drag?.id===ev.pointerId)drag=null})
  }
  for(const tab of r('.panel .tab')){
    const pane=o('[data-pane="'+tab.dataset.tab+'"]');
    tab.id='sl-tab-'+tab.dataset.tab;pane.id='sl-pane-'+tab.dataset.tab;
    tab.setAttribute('aria-controls',pane.id);
    pane.setAttribute('role','tabpanel');pane.setAttribute('aria-labelledby',tab.id)
  }
  if(typeof matchMedia==='function'){
    const narrow=matchMedia('(orientation:portrait) and (max-width:760px)');
    const updateTabs=()=>o('.panel .tabs').setAttribute('aria-orientation',narrow.matches?'horizontal':'vertical');
    updateTabs();narrow.addEventListener?.('change',updateTabs)
  }
  // A persistent thumb helps players discover the rest of a mobile pane.
  let syncScroll=()=>{};
  if(n.display?.phone&&typeof ResizeObserver==='function'){
    const bar=o('.sl-scroll'),thumb=bar.querySelector('i');
    const updateBar=pane=>{
      if(pane.hidden||!pane.clientHeight)return;
      const {scrollHeight,clientHeight,scrollTop}=pane;
      bar.hidden=scrollHeight<=clientHeight+1;
      thumb.style.height=100*clientHeight/scrollHeight+'%';
      thumb.style.top=100*Math.max(0,Math.min(scrollTop,scrollHeight-clientHeight))/scrollHeight+'%';
      pane.classList.toggle('sl-more',scrollHeight>scrollTop+clientHeight+2);
    };
    syncScroll=()=>{const pane=o('.panel-b:not([hidden])');if(pane)updateBar(pane)};
    const observer=new ResizeObserver(list=>list.forEach(item=>updateBar(item.target)));
    for(const pane of r('.panel-b')){
      observer.observe(pane);
      pane.addEventListener('scroll',()=>updateBar(pane),{passive:true})
    }
  }
  function m(W){
    if((!W||W==="sens")&&(n.input.sensitivity=i.sens),(!W||W==="invertY")&&(n.input.invertY=i.invertY),(!W||W==="aimAssist")&&(n.input.aimAssist=i.aimAssist||"mid"),(!W||W==="adsSens")&&(n.input.adsScale=({
      low:.42,mid:.62,high:.82,sync:1
    })[i.adsSens]||.62,n.player&&n.player.tuning&&(n.player.tuning.adsLook=n.input.adsScale)),(!W||W==="weaponFeel")&&(n._weaponFeel=slWf[i.weaponFeel]||slWf.tactical),(!W||W==="touchSize")&&(document.documentElement.dataset.touchSize=i.touchSize||"md"),(!W||W==="lefty")&&window.__sl&&window.__sl.setLefty&&window.__sl.setLefty(!!i.lefty),(!W||W==="touchSens")&&window.__sl&&window.__sl.setTouchSens&&window.__sl.setTouchSens(i.touchSens||1),(!W||W==="gyroSens")&&window.__sl&&window.__sl.setGyroSens&&window.__sl.setGyroSens(i.gyroSens||1),(!W||W==="layout"||W==="touchSize"||W==="lefty")&&window.__sl?.setPad?.(i),(!W||W==="tod"||W==="weather")&&slApplyEnv(n,i),!W||W==="volume")try{
      n.audio&&n.audio.setVolume&&n.audio.setVolume(i.volume)
    }catch(J){
      console.error(J)
    }
    if(!W||W==="view")try{
      n.weapon&&n.weapon.setView&&n.weapon.setView(i.view)
    }catch(J){
      console.error(J)
    }
    if((!W||W==="fov")&&n.player&&n.player.setFov&&n.player.setFov(i.fov),W==="quality"||!W&&!n.params.shot&&i.quality!==(n.render?.stats?.().mode||i.quality)){
      let J=i.quality==="auto"?UM():jr[i.quality];
      if(J)try{
        n.render&&n.render.setQuality?n.render.setQuality({
          ...J
        },i.quality):n.quality={
          ...J
        }
      }catch(G){
        console.error("[game] setQuality failed",G)
      }
    }
  }
  function syncCamera(){
    const rig=n.hero12;
    if(!rig)return;
    const value=rig.enabled?rig.side:'first';
    for(const btn of r('[data-camera]'))btn.setAttribute('aria-pressed',String(btn.dataset.camera===value));
    for(const btn of r('[data-follow]')){
      btn.setAttribute('aria-pressed',String(btn.dataset.follow===rig.distance));
      btn.disabled=!rig.enabled;
    }
  }
  function x(){
    syncCamera();
    c("options-save").textContent="更改即时生效";
    let W=i.quality;
    for(let G of r(".seg button[data-q]"))G.setAttribute("aria-pressed",String(G.dataset.q===W));
    for(let G of r(".seg button[data-d]")){
 G.setAttribute("aria-pressed",String(G.dataset.d===i.difficulty));
 const d=lb[G.dataset.d];if(d){G.title=d.brief;G.setAttribute("aria-label",d.label+"，"+d.brief)}
}
    for(let G of r(".seg button[data-v]"))G.setAttribute("aria-pressed",String(+G.dataset.v===i.view));
    for(let G of r(".seg button[data-aa]"))G.setAttribute("aria-pressed",String(G.dataset.aa===(i.aimAssist||"mid")));
    for(let G of r(".seg button[data-as]"))G.setAttribute("aria-pressed",String(G.dataset.as===(i.adsSens||"mid")));
    for(let G of r(".seg button[data-wf]"))G.setAttribute("aria-pressed",String(G.dataset.wf===(i.weaponFeel||"tactical")));
for(let btn of r(".seg button[data-grip]"))btn.setAttribute("aria-pressed",String(btn.dataset.grip===(i.manual?"custom":i.grip)));
for(let btn of r(".seg button[data-stick]"))btn.setAttribute("aria-pressed",String(btn.dataset.stick===i.stickMode));
for(let btn of r(".seg button[data-scope]"))btn.setAttribute("aria-pressed",String(btn.dataset.scope===i.adsMode));
let gripNote=c("gripnote");
if(gripNote)gripNote.textContent=i.manual?"正在使用已保存的位置。切换预设后仍可点「自定义」找回。":i.grip==="claw"?(i.lefty?"右":"左")+"手食指按住上方开火键也能滑动转向，拇指可同时走位。":(i.lefty?"右手移动，左手滑动转向。":"左手移动，右手滑动转向。")+"按住任一开火键滑动，边开火边调整准星。";
for(let G of r(".seg button[data-tsize]"))G.setAttribute("aria-pressed",String(G.dataset.tsize===(i.touchSize||"md")));
    let slLy=o("[data-act=lefty]");
    slLy&&(slLy.setAttribute("aria-pressed",String(!!i.lefty)),slLy.querySelector("span").textContent=i.lefty?"开":"关");
    let slTs=o("#s-tsens"),slGs=o("#s-gsens");
    slTs&&(slTs.value=i.touchSens||1,o("[data-o=tsens]").textContent=(i.touchSens||1).toFixed(2)+"×");
    slGs&&(slGs.value=i.gyroSens||1,o("[data-o=gsens]").textContent=(i.gyroSens||1).toFixed(2)+"×");
    for(let G of r(".seg button[data-sc]"))G.setAttribute("aria-pressed",String(G.dataset.sc===(i.scenario||"expanded")));
    for(let G of r(".seg button[data-m]"))G.setAttribute("aria-pressed",String(G.dataset.m===i.mode));
    for(let G of r(".seg button[data-tod]"))G.setAttribute("aria-pressed",String(G.dataset.tod===(i.tod||"dusk")));
    for(let G of r(".seg button[data-wx]"))G.setAttribute("aria-pressed",String(G.dataset.wx===(i.weather||"storm")));
    for(let G of r(".seg button[data-dn]"))G.setAttribute("aria-pressed",String(G.dataset.dn===(i.density||"normal")));
    s.dataset.mode=i.mode;
    const homeMap=o('.m-title button[data-sc="classic"]');
    if(homeMap)homeMap.textContent=i.mode==="cold"?"外港冷链线":"经典泊位";
    const size=i.mode==="cold"?(i.coldCrew??4):(i.crew??1);
    const setup=o('[data-act="lineup"]');
    if(setup)setup.textContent=(size===1?"单人":size+" 人队")+"  ›";
    let _sc=i.scenario==="classic"?"classic":"expanded",_pr=s.querySelector(".m-premise"),_lb=l.querySelector("b"),_ls=l.querySelector("span");
    const locationName=i.mode==='cold'?'外港冷链线':_sc==='classic'?'4 号泊位':'盐线要塞';
    c('failed-location').textContent=locationName+' · 行动失败';
    c('complete-location').textContent=locationName+' · 战后简报';
    let _tp=slTod[i.tod]||slTod.dusk,_wp=slWx[i.weather]||slWx.storm,_dp=slDn[i.density]||slDn.normal,_dim=s.querySelector(".m-dim");
    if(_dim)_dim.textContent=_tp.clock;
    c("env-clock").textContent=_tp.clock;
    c("env-scene").textContent=i.mode==="cold"?"外港冷链线":_sc==='classic'?'经典泊位':'扩展要塞';
    c("env-weather").textContent=_tp.label+" · "+_wp.label;
    c("round-note").textContent=lb[i.difficulty].brief;
    let _es=c("envsum");
    _es&&(_es.textContent=`${_tp.label
    } · ${_wp.label
    } · ${_dp.label
    }敌群`);
    let _pre=i.difficulty==="brutal"&&i.weaponFeel==="raw"&&i.aimAssist==="off"&&i.density==="high"?"hardcore":i.quality==="low"&&i.weather==="clear"&&i.tod==="noon"&&i.density==="normal"?"perf":i.quality===tL.quality&&i.difficulty===tL.difficulty&&i.tod===tL.tod&&i.weather===tL.weather&&i.density===tL.density&&i.weaponFeel===tL.weaponFeel&&i.aimAssist===tL.aimAssist?"default":"";
    for(let G of r(".seg button[data-preset]"))G.setAttribute("aria-pressed",String(G.dataset.preset===_pre));
    _pr&&(_pr.textContent=home.brief(_sc,i.mode)),_lb&&(_lb.textContent=(i.mode==="cold"?"4 号泊位 · 外港冷链线":_sc==="classic"?"4 号泊位 · 经典泊位":"盐线要塞 · 7 号防波堤")+` · ${_tp.clock
    } · ${_wp.label
    }`),_ls&&(_ls.textContent=(i.mode==="cold"?"冷链抢运 · 运送首箱后可选第二箱":i.mode==="holdout"?"固守泊位，抵御机械编队":scLoc[_sc][1])+`（敌群：${_dp.label
    }）`),c("modenote").textContent=(_sc==="classic"?nLC:nL)[i.mode]||"",c("reefnote").textContent=lb[i.difficulty].brief+"  ·  "+lb[i.difficulty].player.regenDelay+" 秒后回血",u.value=i.sens,f.value=Math.round(i.volume*100),h.value=i.fov,o('[data-o="sens"]').textContent=i.sens.toFixed(2)+"\xD7",o('[data-o="vol"]').textContent=Math.round(i.volume*100)+"%",o('[data-o="fov"]').textContent=Math.round(i.fov)+"\xB0";
    let J=o('[data-act="invert"]');
    J.setAttribute("aria-pressed",String(i.invertY)),J.querySelector("span").textContent=i.invertY?"开":"关",slStatus()
  }
function slStatus(){
 let v=n.render?.stats?.()||{},tier=n.quality?.name||"medium",name=({low:"流畅",medium:"均衡",high:"高清",ultra:"极高",test:"测试"})[tier]||"默认";
 let auto=i.quality==="auto",live=c("qlive");
 if(live)live.textContent=auto?"当前 · "+name:"";
 const note=n.display?.phone?"湿地使用柔和反光，减少移动时的亮斑。":{low:"简化倒影和雨雾，优先保证流畅度。",medium:"开启水面倒影与接触阴影。",high:"加强地面反射、云层和物体边缘细节。",ultra:"精细阴影与高分辨率倒影，耗电较高。"}[tier]||"";
 let q=c("qnote");
 if(q)q.textContent=(auto&&v.adaptive?"画质随帧率调整。":"")+(v.advanced===false?"当前为基础渲染。":note);
 if(p==='paused')pauseReport();
 for(const input of r('.panel .slider input'))
   input.style.setProperty('--level',(100*(input.value-input.min)/(input.max-input.min))+'%');
}
function slPreview(show){
 s.classList.toggle("sl-qpeek",show);
 const btn=o('[data-act="qpreview"]');
 if(btn){btn.setAttribute("aria-pressed",String(show));btn.querySelector('span').textContent=show?"返回设置":"实景预览"}
 slStatus()
}
n.events.on("quality:size",()=>{if(!a.hidden)slStatus()});
n.events.on("quality:surface",({pending})=>{s.classList.toggle("sl-loading",pending>0)});
u.addEventListener("input",()=>{
    i.sens=+u.value,m("sens"),x(),cc(i)
  }),f.addEventListener("input",()=>{
    i.volume=+f.value/100,m("volume"),x(),cc(i)
  }),h.addEventListener("input",()=>{
    i.fov=+h.value,m("fov"),x(),cc(i)
  });
  let slTs2=o("#s-tsens"),slGs2=o("#s-gsens");
  slTs2&&slTs2.addEventListener("input",()=>{
    i.touchSens=+slTs2.value,m("touchSens"),x(),cc(i)
  });
  slGs2&&slGs2.addEventListener("input",()=>{
    i.gyroSens=+slGs2.value,m("gyroSens"),x(),cc(i)
  });
  let slTries=0,slWait=setInterval(function(){
    slTries++;
    if(window.__sl&&window.__sl.setLefty){
      clearInterval(slWait);
      try{
        window.__sl.onLayoutSave=function(L){
          i.layout=slSanLayout(L);
          i.customGrip=i.grip;
          i.customLefty=!!i.lefty;
          i.manual=!!i.layout;
          cc(i);
          x()
        };
        window.__sl.onEditDone=function(){
          if(!a.hidden){
            x();syncScroll();
            o('[data-act="layout-edit"]')?.focus?.({preventScroll:true})
          }
        };
        window.__sl.setLefty(!!i.lefty);
        window.__sl.setTouchSens(i.touchSens||1);
        window.__sl.setGyroSens(i.gyroSens||1);
        window.__sl.setPad(i)
      }catch(err){}
    }else if(slTries>200)clearInterval(slWait)
  },120);
  let v=o('[data-row="fs"]'),y=o("#fs-t"),b=()=>document.fullscreenElement||document.webkitFullscreenElement||null,g=document.getElementById("app")||document.documentElement;
  g&&(g.requestFullscreen||g.webkitRequestFullscreen)&&document.fullscreenEnabled!==!1&&document.webkitFullscreenEnabled!==!1||(v.hidden=!0);
  function M(){
    y.textContent="此处无法进入全屏"
  }
  function _(){
    try{
      if(b()){
        (document.exitFullscreen||document.webkitExitFullscreen).call(document);
        return
      }
      if(n.display?.phone)return n.display.enter();
      let W=(g.requestFullscreen||g.webkitRequestFullscreen).call(g);
      W&&W.catch&&W.catch(M)
    }catch{
      M()
    }
  }
  let T=()=>{
    y.textContent=b()?"退出全屏":"进入全屏"
  };
  document.addEventListener("fullscreenchange",T),document.addEventListener("webkitfullscreenchange",T);
  T();n.display?.sync();
  function w(W){
    syncCamera();
    d=document.activeElement,a.hidden=!1,slPreview(false),s.classList.add("panel-open"),R(W||"settings");
    try{
      a.focus({
        preventScroll:!0
      })
    }catch{}
  }
  function S(){
    if(pending){dismiss();return true}
    return a.hidden?!1:(slPreview(false),a.hidden=!0,s.classList.remove("panel-open"),d&&d.focus&&s.contains(d)?d.focus():z(),!0)
  }
  function selectGuide(device){
    for(const key of r('[data-guide]'))key.setAttribute('aria-pressed',String(key.dataset.guide===device));
    for(const page of r('.sl-system [data-device]'))page.hidden=page.dataset.device!==device;
    o('[data-pane="controls"]').scrollTop=0;syncScroll()
  }
  function R(W){
    a.dataset.section=W;
    if(W==='controls')selectGuide(n.input.device==='pad'?'pad':n.display?.phone||n.input.touch?'touch':'keys');
    for(let J of r(".tab")){
      J.setAttribute("aria-selected",String(J.dataset.tab===W));
      J.tabIndex=J.dataset.tab===W?0:-1
    }
    for(let J of r(".panel-b")){
      J.hidden=J.dataset.pane!==W;
      if(!J.hidden)J.scrollTop=0
    }
    syncScroll()
  }
  function z(){
    if(pending||!a.hidden)return;
    let W=s.querySelector(`.m-screen[data-s="${p
    }"] .btn.primary`);
    if(W)try{
      W.focus({
        preventScroll:!0
      })
    }catch{}
  }
  let I=s.querySelector(".m-callout"),L=I.querySelector(".m-callout-tab"),U="saltline.note";
  function k(W,J){
    if(I.classList.toggle("open",W),L.setAttribute("aria-expanded",String(W)),J)try{
      localStorage.setItem(U,W?"1":"0")
    }catch{}
  }{
    let W=null;
    try{
      W=localStorage.getItem(U)
    }catch{}
    k(W?W==="1":typeof matchMedia=="function"&&matchMedia("(min-width: 1100px) and (min-height: 600px)").matches,!1),I.hidden=!rT()
  }
  s.addEventListener("click",W=>{
    let J=W.target.closest("button");
    if(!J||!s.contains(J))return;
    if(pending){
      if(J.dataset.act==='decline'){dismiss();return}
      if(J.dataset.act!=='confirm')return;
      J=dismiss()
    }else if(J.dataset.confirm!==undefined){ask(J);return}
    if(!J.dataset.preset)c("ptast").textContent="";
    if(J.dataset.act==="bt-room"){
      openBlackTide(n,J);
      return
    }
    if(J.dataset.act==="ig"){
      n.studio?.open();
      return
    }
    if(J.dataset.act==="qpreview"){
      slPreview(!s.classList.contains("sl-qpeek"));
      return
    }
    if(n.events.emit("ui:click",{}),J.dataset.q){
      i.quality=J.dataset.q,m("quality"),x(),cc(i);
      return
    }
    if(J.dataset.v){
      i.view=+J.dataset.v,m("view"),x(),cc(i);
      return
    }
    if(J.dataset.camera||J.dataset.follow){
      if(J.dataset.camera)n.hero12?.select(J.dataset.camera);
      else n.hero12?.setDistance(J.dataset.follow);
      syncCamera();
      return
    }
    if(J.dataset.aa){
      i.aimAssist=J.dataset.aa,m("aimAssist"),x(),cc(i);
      return
    }
    if(J.dataset.as){
      i.adsSens=J.dataset.as,m("adsSens"),x(),cc(i);
      return
    }
    if(J.dataset.wf){
      i.weaponFeel=J.dataset.wf,m("weaponFeel"),x(),cc(i);
      return
    }
if(J.dataset.grip){
 let custom=J.dataset.grip==="custom";
 if(custom&&!i.layout){window.__sl?.setEdit(true);return}
 i.manual=custom;i.grip=custom?i.customGrip:J.dataset.grip;m("layout");x();cc(i);return
}
if(J.dataset.stick||J.dataset.scope){
 if(J.dataset.stick)i.stickMode=J.dataset.stick;else i.adsMode=J.dataset.scope;
 m("layout");x();cc(i);return
}
if(J.dataset.tsize){
      i.touchSize=J.dataset.tsize,m("touchSize"),x(),cc(i);
      return
    }
    if(J.dataset.act==="lineup"){n.squad?.lineup(x);return}
    if(J.dataset.sc){
      if(i.mode==="cold"&&J.dataset.sc!=="classic")i.mode="mission";
      i.scenario=J.dataset.sc,e.scenario&&e.scenario(i.scenario,i.mode==="cold"),x(),cc(i);
      return
    }
    if(J.dataset.m){
      if(J.dataset.m==="cold"&&i.scenario!=="classic"){i.scenario="classic";e.scenario(i.scenario,true)}
      i.mode=J.dataset.m,x(),cc(i);
      return
    }
    if(J.dataset.d){
      i.difficulty=J.dataset.d,e.difficulty&&e.difficulty(i.difficulty),x(),cc(i);
      return
    }
    if(J.dataset.tod){
      i.tod=J.dataset.tod,m("tod"),x(),cc(i);
      return
    }
    if(J.dataset.wx){
      i.weather=J.dataset.wx,m("weather"),x(),cc(i);
      return
    }
    if(J.dataset.dn){
      i.density=J.dataset.dn,e.difficulty&&e.difficulty(i.difficulty),x(),cc(i);
      return
    }
    if(J.dataset.preset){
      let pr=J.dataset.preset,tm=c("ptast");
      if(pr==="default"){
        Object.assign(i,{
          quality:tL.quality,weather:tL.weather,tod:tL.tod,difficulty:tL.difficulty,
          density:tL.density,aimAssist:tL.aimAssist,weaponFeel:tL.weaponFeel
        });
        tm&&(tm.textContent="已使用推荐配置")
      }else if(pr==="perf"){
        Object.assign(i,{
          quality:"low",weather:"clear",tod:"noon",density:"normal"
        });
        tm&&(tm.textContent="流畅画质 · 正午晴天 · 标准敌群")
      }else if(pr==="hardcore"){
        Object.assign(i,{
          difficulty:"brutal",weaponFeel:"raw",aimAssist:"off",density:"high"
        });
        tm&&(tm.textContent="残酷难度 · 密集敌群")
      }
      m(),e.difficulty&&e.difficulty(i.difficulty),x(),cc(i);
      return
    }
    if(J.dataset.guide){selectGuide(J.dataset.guide);return}
    if(J.dataset.tab){
      R(J.dataset.tab);
      return
    }
    let G=J.dataset.act;
    if(G==="reset-settings"&&n.hero12){
      n.hero12.select('right');
      n.hero12.setDistance('standard');
    }
    G==="settings"?w("settings"):G==="settings-adv"?w("environment"):G==="reset-settings"?(Object.assign(i,{
      ...tL,mode:i.mode,scenario:i.scenario
    }),m(),e.difficulty&&e.difficulty(i.difficulty),x(),cc(i),(c("options-save").textContent="已恢复默认设置")):G==="controls"?w("controls"):G==="close-panel"?S():G==="invert"?(i.invertY=!i.invertY,m("invertY"),x(),cc(i)):G==="lefty"?(i.lefty=!i.lefty,m("lefty"),x(),cc(i)):G==="layout-edit"?(window.__sl&&window.__sl.setEdit&&window.__sl.setEdit(!0)):G==="layout-reset"?(i.layout=null,i.manual=false,i.grip="duo",m("layout"),x(),cc(i),c("gripnote").textContent="已恢复默认按键布局"):G==="fullscreen"?_():G==="note"?(k(!I.classList.contains("open"),!0),(I.classList.contains("open")?I.querySelector(".m-callout-x"):L).focus()):G==="legacy"?(J.disabled=!0,J.textContent="正在加载内置初版…",requestAnimationFrame(()=>setTimeout(()=>aT(n),30))):G&&e[G]&&e[G](W)
  });
  s.addEventListener("mouseover",W=>{
    let J=W.target.closest("button");
    J&&W.relatedTarget&&!J.contains(W.relatedTarget)&&n.events.emit("ui:hover",{})
  }),s.addEventListener("keydown",W=>{
    if(pending){
      if(W.code==='Escape'){dismiss();W.stopPropagation();W.preventDefault()}
      else if(W.code==='Tab'||W.code==='ArrowLeft'||W.code==='ArrowRight'){
        A(W.shiftKey||W.code==='ArrowLeft'?-1:1);W.preventDefault()
      }else if(W.repeat&&(W.code==='Enter'||W.code==='Space'))W.preventDefault();
      return
    }
    if(!W.altKey&&!W.ctrlKey&&!W.metaKey&&W.target.matches('.m-title .m-pick button')&&
       ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(W.code)){
      const group=W.target.parentElement,items=[...group.querySelectorAll('button:enabled')];
      const i=items.indexOf(W.target);
      W.preventDefault();W.stopPropagation();
      if(W.code==='ArrowUp'||W.code==='ArrowDown'){
        const rows=r('.m-title .m-pick .seg'),next=rows.indexOf(group)+(W.code==='ArrowUp'?-1:1);
        rows[next]?.querySelector('[aria-pressed=true]')?.focus();return
      }
      const next=W.code==='Home'?0:W.code==='End'?items.length-1:(i+(W.code==='ArrowLeft'?-1:1)+items.length)%items.length;
      if(!W.repeat){
        items[next].focus();if(items[next].getAttribute('aria-pressed')!=='true')items[next].click()
      }
      return
    }
    if(!a.hidden&&W.target.dataset?.tab&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(W.code)){
      const tabs=r('.panel .tab'),dir=W.code==='ArrowDown'||W.code==='ArrowRight'?1:-1;
      const index=W.code==='Home'?0:W.code==='End'?tabs.length-1:(tabs.indexOf(W.target)+dir+tabs.length)%tabs.length;
      W.preventDefault();R(tabs[index].dataset.tab);tabs[index].focus();return
    }
    if(W.code==="Escape"&&!a.hidden&&(s.classList.contains("sl-qpeek")?slPreview(false):S(),W.stopPropagation(),W.preventDefault()),W.code==="Tab"&&!a.hidden){
      let J=C().filter(oe=>oe.tabIndex!==-1);
      if(!J.length)return;
      let G=J[0],te=J[J.length-1];
      W.shiftKey&&(document.activeElement===G||document.activeElement===a)?(te.focus(),W.preventDefault()):!W.shiftKey&&document.activeElement===te&&(G.focus(),W.preventDefault())
    }
  });
  let C=()=>{
    let W=pending?dialog:a.hidden?s.querySelector(`.m-screen[data-s="${p
    }"]`):a;
    return W?[...W.querySelectorAll('button, input, [data-pane="controls"][tabindex="0"]')].filter(J=>!J.disabled&&J.offsetParent!==null&&getComputedStyle(J).visibility!=='hidden'):[]
  };
  function A(W){
    let J=C();
    if(!J.length)return;
    s.classList.add("pad-nav");
    let G=J.indexOf(document.activeElement);
    G=G<0?W>0?0:J.length-1:(G+W+J.length)%J.length;
    try{
      J[G].focus({
        preventScroll:!1
      }),J[G].scrollIntoView&&J[G].scrollIntoView({
        block:"nearest"
      })
    }catch{}
    n.events.emit("ui:hover",{})
  }
  function F(W){
    let J=document.activeElement;
    if(J&&J.tagName==="INPUT"&&J.type==="range"&&s.contains(J)){
      let G=(+J.step||1)*(J.id==="s-vol"?5:J.id==="s-sens"?2:1);
      J.value=String(Math.min(+J.max,Math.max(+J.min,+J.value+W*G))),J.dispatchEvent(new Event("input",{
        bubbles:!0
      }))
    }else A(W)
  }
  function H(){
    if(!a.hidden||pending)return;
    let W=s.querySelector(`.m-screen[data-s="${p
    }"] .btn.primary`);
    W&&W.click()
  }
  function N(){
    let W=document.activeElement;
    if(W?.tagName==="BUTTON"&&C().includes(W))W.click();
    else if(a.hidden)H()
  }
  s.addEventListener("mousemove",()=>{
    s.classList.toggle("pad-nav",!1)
  },{
    passive:!0
  });
  let Z=W=>(W=Math.max(0,Math.floor(W)),String(Math.floor(W/60)).padStart(2,"0")+":"+String(W%60).padStart(2,"0")),Q={
    root:s,settings:i,fmtTime:Z,get screen(){
      return p
    },get panelOpen(){
      return!a.hidden
    },closePanel:S,nav:A,adjust:F,accept:N,primary:H,show(W){
      if(W!==p&&pending)dismiss();
      W!==p&&(p=W,s.dataset.screen=W,S(),s.classList.toggle("open",W!=="none"),W!=="none"?(x(),setTimeout(z,30)):document.activeElement&&s.contains(document.activeElement)&&document.activeElement.blur())
    },locationCard(W){
      l.classList.toggle("on",!!W)
    },setLookMode(W){
      c("lookmode").textContent=W||""
    },setDead({
      time:W,relays:J,total:G,holdout:te
    }){
      const cold=n.game?.run.mode==="cold";
      const retry=o('[data-act="retry"]');
      c("dead-label").textContent=cold?"已交付货箱":"已切断中继";
      if(cold){J=n.squad.delivered;G=2}
      if(retry)retry.textContent=cold&&n.squad?.checkpoint?"从检查点继续":"重试";
      const titleNode=o(".m-dead .m-h");
      if(titleNode)titleNode.textContent=cold?"全员倒地":n.squad?.enabled?"全队失去行动能力":"信号中断";
      c("dead-time").textContent=Z(W),c("dead-relays").textContent=`${J
      }/${G
      }`,te&&(c("dead-wave").textContent=String(te.waves),c("dead-kills").textContent=String(te.kills),c("dead-score").textContent=te.score.toLocaleString("en-US"),c("dead-best").textContent=te.best.toLocaleString("en-US")+(te.record?"  新纪录":""))
    },setDebrief({
      time:W,accuracy:J,kills:G,retries:te,rating:oe
    }){
      const heading=o(".m-debrief .m-h");
      if(heading)heading.textContent=n.game?.run.mode==="cold"?(n.squad.delivered===2?"全数送达":"冷链抢运完成"):"盐线断网";
      c("time").textContent=Z(W),c("acc").textContent=J==null?"\u2014":Math.round(J*100)+"%",c("kills").textContent=String(G),c("retries").textContent=String(te),c("rating").textContent=oe
    },applySettings:m
  };
  return x(),Q
}
