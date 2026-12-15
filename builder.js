(() => {
  const studio = document.querySelector('.studio');
  const board = studio.querySelector('.board');
  const byId = id => document.getElementById(id);
  const score = byId('score'), play = byId('play');
  const cols = 10, size = 50;
  let mode = 'maze', brush = 'star', state = 'edit';
  let player, tiles, total, points, timer;
  const rain = () => mode === 'rain';
  function initial(game) {
    const map = Array(size).fill('empty');
    if (game === 'maze') {
      [3,5,11,13,16,21,24,25,26,32,34,42,47].forEach(i => map[i] = 'wall');
      [7,18,35].forEach(i => map[i] = 'star');
    } else {
      [2,13,24,35].forEach(i => map[i] = 'star');
    }
    return map;
  }
  const levels = { maze: initial('maze'), rain: initial('rain') };
  const labels = {pilot:'Робот',wall:'Стена',star:'Звезда',empty:'Пусто'};
  const cells = Array.from({length:size}, (_,i) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.addEventListener('click', () => {
      if (state !== 'edit' || i === player || (rain() && i >= 40)) return;
      tiles[i] = tiles[i] === brush ? 'empty' : brush;
      score.textContent = '';
      draw();
    });
    board.append(cell);
    return cell;
  });
  function draw() {
    cells.forEach((cell,i) => {
      const kind = i === player ? 'pilot' : tiles[i];
      cell.className = kind;
      cell.disabled = state !== 'edit' || i === player || (rain() && i >= 40);
      cell.setAttribute('aria-label', (Math.floor(i/cols)+1) + ', ' + (i%cols+1) + '. ' + labels[kind]);
    });
  }
  function choose(action, value) {
    studio.parentNode.querySelectorAll('[data-'+action+']').forEach(button => {
      button.setAttribute('aria-pressed',String(button.dataset[action] === value));
    });
  }
  function showState(next) {
    state = next;
    clearInterval(timer);
    byId('brushes').hidden = state !== 'edit';
    byId('pad').hidden = state !== 'play';
    byId('restore').textContent = state === 'edit' ? 'Сбросить' : 'В редактор';
    play.textContent = {edit:'Играть',play:'Заново',done:'Ещё раз'}[state];
    byId('task').textContent = rain() ? 'Поймайте звёзды' : 'Соберите все звёзды';
    byId('guide').textContent = state === 'edit'
      ? (rain() ? 'Расставьте звёзды на поле. Нижние упадут первыми. За ход робот сдвигается на одну клетку.' : 'Выберите предмет и нажмите на клетку. Оставьте роботу проход к каждой звезде.')
      : (rain() ? 'Передвигайте робота влево и вправо стрелками.' : 'Ведите робота стрелками на экране или клавиатуре.');
    score.textContent = state === 'edit' ? '' : 'Собрано ' + points + ' из ' + total;
    draw();
  }
  function edit() {
    player = rain() ? 45 : 40;
    tiles = levels[mode];
    brush = 'star';
    choose('game',mode);
    choose('brush',brush);
    document.querySelector('[data-brush="wall"]').hidden = rain();
    ['Up','Down'].forEach(dir => document.querySelector('[data-move="'+dir+'"]').hidden = rain());
    showState('edit');
  }
  function target(i,dir) {
    if (dir === 'Left' && i%cols) return i-1;
    if (dir === 'Right' && i%cols < cols-1) return i+1;
    if (dir === 'Up' && i >= cols) return i-cols;
    if (dir === 'Down' && i < size-cols) return i+cols;
    return i;
  }
  const directions = ['Left','Up','Down','Right'];
  function unreachable(map) {
    const reach = new Set([40]);
    for (const pos of reach) {
      directions.forEach(dir => {
        const next = target(pos,dir);
        if (map[next] !== 'wall') reach.add(next);
      });
    }
    return map.some((kind,i) => kind === 'star' && !reach.has(i));
  }
  function collect() {
    if (tiles[player] === 'star') {
      tiles[player] = 'empty';
      points++;
    }
    draw();
    if (points === total || (rain() && !tiles.includes('star'))) {
      showState('done');
      if (points === total) score.textContent = 'Победа! Все звёзды собраны.';
      play.focus({preventScroll:true});
    } else score.textContent = 'Собрано ' + points + ' из ' + total;
  }
  function start() {
    const map = levels[mode];
    total = map.filter(v => v === 'star').length;
    if (!total) { score.textContent = 'Добавьте хотя бы одну звезду.'; return; }
    if (!rain() && unreachable(map)) { score.textContent = 'Путь перекрыт. Сотрите лишние стены.'; return; }
    points = 0;
    player = rain() ? 45 : 40;
    tiles = map.slice();
    showState('play');
    board.focus({preventScroll:true});
    if (rain()) timer = setInterval(() => {
      tiles = Array(cols).fill('empty').concat(tiles.slice(0,-cols));
      collect();
    }, 1200);
  }
  function move(dir) {
    if (state !== 'play' || (rain() && ['Up','Down'].includes(dir))) return;
    const next = target(player,dir);
    if (tiles[next] === 'wall') return;
    player = next;
    collect();
  }
  document.querySelectorAll('[data-game]').forEach(b => b.onclick = () => { mode = b.dataset.game; edit(); });
  document.querySelectorAll('[data-brush]').forEach(b => b.onclick = () => { brush = b.dataset.brush; choose('brush',brush); });
  document.querySelectorAll('[data-move]').forEach(b => b.onclick = () => move(b.dataset.move));
  studio.addEventListener('keydown', e => {
    if (state === 'play' && e.key.startsWith('Arrow')) {
      e.preventDefault();
      move(e.key.slice(5));
    }
  });
  byId('restore').onclick = () => {
    if (state === 'edit') levels[mode] = initial(mode);
    edit();
  };
  play.onclick = start;
  edit();
  studio.hidden = false;
})();
