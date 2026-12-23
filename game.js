/* ===== MD 游戏 - ROM 自选版 ===== */

let emulator = null;
let currentFile = null;

const $ = id => document.getElementById(id);

/* 启动 / 切换游戏 */
function startGame(file) {
  if (!file) return;

  // 已有实例先关掉
  if (emulator) {
    try { emulator.exit(); } catch (e) {}
    emulator = null;
    $('game').innerHTML = '';
  }

  currentFile = file;

  // 隐藏选择面板
  $('rom-picker').style.display = 'none';

  // 启用工具栏按钮
  $('btn-reset').disabled = false;
  $('btn-full').disabled = false;

  // 显示文件名
  $('rom-name').textContent = file.name;

  // 启动模拟器
  emulator = new EmulatorJS({
    target: $('game'),
    system: 'genesis_plus_gx',
    gameUrl: URL.createObjectURL(file),
    gameName: file.name,
    volume: 0.7,
    defaultVolume: 0.7,
    hardReset: true,
    saveStateOnExit: true,
    aspectRatio: 'auto',
    controls: {
      1: {
        1: 'a', 2: 'b', 3: 'x', 4: 'y',
        5: 'l', 6: 'r',
        8: 'start',
        14: 'up', 15: 'down', 16: 'left', 17: 'right'
      }
    }
  });
}

/* 文件选择 */
$('rom-input').addEventListener('change', e => {
  const file = e.target.files[0];
  if (file) startGame(file);
  e.target.value = '';   // 允许重复选同一个文件
});

/* 重启 */
$('btn-reset').addEventListener('click', () => {
  if (currentFile) startGame(currentFile);
});

/* 全屏 */
$('btn-full').addEventListener('click', () => {
  const el = $('game-container');
  if (!document.fullscreenElement) {
    el.requestFullscreen && el.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

/* 拖拽导入 */
const container = $('game-container');

container.addEventListener('dragover', e => {
  e.preventDefault();
  container.classList.add('dragging');
});

container.addEventListener('dragleave', () => {
  container.classList.remove('dragging');
});

container.addEventListener('drop', e => {
  e.preventDefault();
  container.classList.remove('dragging');
  const file = e.dataTransfer.files[0];
  if (file) startGame(file);
});

/* 阻止浏览器默认打开拖入的文件 */
window.addEventListener('dragover', e => e.preventDefault());
window.addEventListener('drop', e => e.preventDefault());
