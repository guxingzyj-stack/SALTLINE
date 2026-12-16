#!/usr/bin/env node
'use strict';

// node tests/stream-check.cjs [游戏 HTML 路径]
// 直接调用离线游戏的场景和 Three.js。验证提交范围，不把 CPU 模拟当成显卡帧率。
const assert = require('node:assert/strict');
const { T, v_, fv, Pg, UM, su, BM, Sr } = require('./smoke.cjs').loadGame();

function snapshot(mesh) {
  const { index, attributes: { position } } = mesh.geometry;
  const count = (index || position).count;
  const source = index?.usage === T.DynamicDrawUsage ? index.array.slice() : null;
  // 按首顶点串起原始索引。检查活动区间没有拼错三角面，也没有重复提交。
  const head = source && new Int32Array(position.count).fill(-1);
  const next = source && new Int32Array(count / 3);
  const seen = source && new Int16Array(count / 3);
  const probes = [], a = new T.Vector3(), b = new T.Vector3();
  for (let i = 0; i < count; i += 3) {
    const first = index ? index.array[i] : i;
    if (source) {
      next[i / 3] = head[first];
      head[first] = i / 3;
    }
    if (probes.length >= 8) continue;
    a.fromBufferAttribute(position, first);
    b.fromBufferAttribute(position, index ? index.array[i + 1] : i + 1);
    // 取长度超过一米的边，它们不属于可按距离隐藏的小装饰。
    if (a.distanceToSquared(b) > 1) {
      const mid = a.clone().lerp(b, .5), mirror = mid.clone();
      mirror.y *= -1;
      probes.push({ triangle: i / 3, mid, mirror });
    }
  }
  return { mesh, count, source, head, next, seen, probes };
}

function verify(entry, frame, frustum, reflect) {
  const { mesh, count, source, head, next, seen, probes } = entry;
  const { index, drawRange } = mesh.geometry;
  let main = 0, shadow = 0, end = 0;
  if (mesh.visible) {
    assert.equal(drawRange.start, 0);
    main = end = drawRange.count;
    if (mesh.castShadow) {
      mesh.onBeforeShadow();
      shadow = drawRange.count;
      assert(drawRange.start >= 0 && drawRange.start <= main && drawRange.start % 3 === 0);
      end = Math.max(main, drawRange.start + shadow);
      mesh.onAfterShadow();
      assert.equal(drawRange.start, 0);
      assert.equal(drawRange.count, main, '阴影绘制后主画面范围未恢复');
    }
    assert(main >= 0 && main % 3 === 0 && shadow >= 0 && shadow % 3 === 0 && end <= count);
    if (source) {
      const values = index.array;
      for (let i = 0; i < end; i += 3) {
        let k = head[values[i]];
        while (k >= 0 && (Math.abs(seen[k]) === frame ||
            source[k * 3 + 1] !== values[i + 1] || source[k * 3 + 2] !== values[i + 2])) k = next[k];
        if (!(k >= 0)) assert.fail('分区切换后出现重复或无效三角面');
        seen[k] = i < main ? frame : -frame;
      }
    }
  }
  for (const p of probes) {
    if (frustum.containsPoint(p.mid) || (reflect && frustum.containsPoint(p.mirror))) {
      assert(main && (!source || seen[p.triangle] === frame), '画面或地面倒影内的大物件被误剔除');
    }
  }
  return [main / 3, shadow / 3];
}

function check(scenario) {
  const n = { THREE: T, params: {}, quality: UM('low'), rng: su(4207), events: BM(),
    scene: new T.Scene(), mats: Sr.mats() };
  n.physics = v_(n);
  n.props = fv(n);
  const cold=scenario==='cold';
  n.level = Pg(n, cold?'classic':scenario, cold);
  const { stream, root } = n.level, { stats } = stream;
  const entries = root.getObjectByName('level-merged').children.map(snapshot);
  const camera = new T.PerspectiveCamera(74, 16 / 9, .08, 900);
  const frustum = new T.Frustum(), matrix = new T.Matrix4();
  let reduced = 0;
  for (let i = 0; i < 32; i++) {
    const angle = i * Math.PI / 16, tier = ['low', 'medium', 'high', 'ultra'][i % 4];
    camera.position.set((cold?-57:-23) + Math.cos(angle) * (cold?78:49), i % 3 ? 1.6 : 28, Math.sin(angle) * (cold?98:52));
    camera.lookAt(Math.sin(angle * 2) * 19, 2 + Math.sin(angle * 6) * 4, Math.cos(angle * 3) * 26);
    camera.updateMatrixWorld(true);
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    stream.update(camera, tier);
    let visible = 0, shadows = 0;
    for (const entry of entries) {
      const [main, shadow] = verify(entry, i + 1, frustum, tier !== 'low');
      visible += main;
      shadows += shadow;
      entry.mesh.geometry.index?.clearUpdateRanges();
    }
    assert.equal(visible, stats.visibleTris);
    assert.equal(shadows, stats.shadowTris);
    assert(visible > 0 && shadows > 0);
    if (visible < stats.tris && shadows < stats.tris) reduced++;
    stream.update(camera, tier);
    assert.equal(stats.uploadedBytes, 0, '静止画面重复更新索引');
    if (i === 7 || i === 23) {
      stream.fullView();
      assert.equal(stats.visibleTris, stats.tris);
      for (const { mesh, count, source } of entries) {
        assert(mesh.visible);
        assert.equal(mesh.geometry.drawRange.count, count);
        if (source) assert.deepEqual(mesh.geometry.index.array, source, '环境探针未恢复原始索引');
      }
    }
  }
  assert(reduced > 0, '分区未降低可见面和阴影面数量');
  console.log('通过   ' + scenario + ' 32 个地面与空中视角、四档画质、主画面与阴影索引、倒影和立方探针恢复');
}

check('classic');
check('expanded');
check('cold');
