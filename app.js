/* =========================================================
   今天吃什么 —— 全部逻辑
   三块内容：
     1. 内置菜库（想加菜就直接往数组里写一行）
     2. 按时段给建议
     3. 抽签动画 + 自己加菜
   ========================================================= */

/* =========================================================
   1. 内置菜库
   kind 是类型，spicy 表示辣不辣。想加菜就照着格式加一行。
   ========================================================= */
const BUILTIN = [
  /* ---- 米面 ---- */
  { name: "牛肉面", kind: "米面", spicy: false },
  { name: "兰州拉面", kind: "米面", spicy: false },
  { name: "炸酱面", kind: "米面", spicy: false },
  { name: "番茄鸡蛋面", kind: "米面", spicy: false },
  { name: "重庆小面", kind: "米面", spicy: true },
  { name: "酸辣粉", kind: "米面", spicy: true },
  { name: "螺蛳粉", kind: "米面", spicy: true },
  { name: "桂林米粉", kind: "米面", spicy: false },
  { name: "卤肉饭", kind: "米面", spicy: false },
  { name: "黄焖鸡米饭", kind: "米面", spicy: true },
  { name: "蛋炒饭", kind: "米面", spicy: false },
  { name: "扬州炒饭", kind: "米面", spicy: false },
  { name: "猪肉白菜饺子", kind: "米面", spicy: false },
  { name: "馄饨", kind: "米面", spicy: false },
  { name: "小笼包", kind: "米面", spicy: false },
  { name: "生煎包", kind: "米面", spicy: false },

  /* ---- 荤菜 ---- */
  { name: "红烧肉", kind: "荤菜", spicy: false },
  { name: "糖醋排骨", kind: "荤菜", spicy: false },
  { name: "宫保鸡丁", kind: "荤菜", spicy: true },
  { name: "鱼香肉丝", kind: "荤菜", spicy: true },
  { name: "回锅肉", kind: "荤菜", spicy: true },
  { name: "麻婆豆腐", kind: "荤菜", spicy: true },
  { name: "水煮鱼", kind: "荤菜", spicy: true },
  { name: "酸菜鱼", kind: "荤菜", spicy: true },
  { name: "可乐鸡翅", kind: "荤菜", spicy: false },
  { name: "白切鸡", kind: "荤菜", spicy: false },
  { name: "黑椒牛柳", kind: "荤菜", spicy: false },
  { name: "辣子鸡", kind: "荤菜", spicy: true },
  { name: "蒜香排骨", kind: "荤菜", spicy: false },
  { name: "干锅花菜", kind: "荤菜", spicy: true },

  /* ---- 素菜 ---- */
  { name: "清炒时蔬", kind: "素菜", spicy: false },
  { name: "蒜蓉西兰花", kind: "素菜", spicy: false },
  { name: "干煸豆角", kind: "素菜", spicy: true },
  { name: "地三鲜", kind: "素菜", spicy: false },
  { name: "手撕包菜", kind: "素菜", spicy: true },
  { name: "凉拌黄瓜", kind: "素菜", spicy: false },
  { name: "西红柿炒蛋", kind: "素菜", spicy: false },
  { name: "醋溜土豆丝", kind: "素菜", spicy: false },
  { name: "上汤娃娃菜", kind: "素菜", spicy: false },
  { name: "香菇青菜", kind: "素菜", spicy: false },

  /* ---- 汤 ---- */
  { name: "番茄蛋汤", kind: "汤", spicy: false },
  { name: "紫菜蛋花汤", kind: "汤", spicy: false },
  { name: "冬瓜排骨汤", kind: "汤", spicy: false },
  { name: "玉米排骨汤", kind: "汤", spicy: false },
  { name: "酸辣汤", kind: "汤", spicy: true },
  { name: "味噌汤", kind: "汤", spicy: false },

  /* ---- 小吃 / 其他 ---- */
  { name: "麻辣烫", kind: "小吃", spicy: true },
  { name: "火锅", kind: "小吃", spicy: true },
  { name: "烧烤", kind: "小吃", spicy: true },
  { name: "麻辣香锅", kind: "小吃", spicy: true },
  { name: "关东煮", kind: "小吃", spicy: false },
  { name: "煎饺", kind: "小吃", spicy: false },
  { name: "炸鸡", kind: "小吃", spicy: false },
  { name: "薯条", kind: "小吃", spicy: false },
  { name: "鸡蛋灌饼", kind: "小吃", spicy: false },
  { name: "手抓饼", kind: "小吃", spicy: false },
  { name: "肉夹馍", kind: "小吃", spicy: false },
  { name: "煎饼果子", kind: "小吃", spicy: false },
  { name: "汉堡", kind: "小吃", spicy: false },
  { name: "披萨", kind: "小吃", spicy: false },
  { name: "三明治", kind: "小吃", spicy: false },
  { name: "便利店饭团", kind: "小吃", spicy: false },
  { name: "皮蛋瘦肉粥", kind: "小吃", spicy: false },
  { name: "豆浆油条", kind: "小吃", spicy: false },
  { name: "燕麦牛奶", kind: "小吃", spicy: false },
  { name: "酸奶配水果", kind: "小吃", spicy: false },
];

const KINDS = ["米面", "荤菜", "素菜", "汤", "小吃"];

const STORAGE_CUSTOM = "meal-custom";
const STORAGE_RECENT = "meal-recent";
const STORAGE_HIDDEN = "meal-hidden";
const RECENT_LIMIT = 8; // 最近抽到过的 8 道，暂时不再抽到


/* =========================================================
   2. 读存储 + 状态
   ========================================================= */

function loadList(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    return [];
  }
}

function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (err) {
    // 隐私模式可能禁止存储，存不了也不影响当前使用
  }
}

let custom = loadList(STORAGE_CUSTOM); // 自己加的菜
let recent = loadList(STORAGE_RECENT); // 最近抽到的菜名
let hiddenNames = loadList(STORAGE_HIDDEN); // 被藏起来的内置菜名
let filterKind = "all";                // 当前筛选的类型
let avoidSpicy = false;                // 是否避开辣
let rolling = false;                   // 是否正在滚动，防止连点


/* =========================================================
   3. 页面元素
   ========================================================= */

const clockEl = document.getElementById("clock");
const tipEl = document.getElementById("tip");
const slotLabelEl = document.getElementById("slot-label");
const slotNameEl = document.getElementById("slot-name");
const slotTagsEl = document.getElementById("slot-tags");
const drawBtn = document.getElementById("draw-btn");
const poolCountEl = document.getElementById("pool-count");
const chipsEl = document.getElementById("chips");
const noSpicyEl = document.getElementById("no-spicy");
const addForm = document.getElementById("add-form");
const addNameEl = document.getElementById("add-name");
const addKindEl = document.getElementById("add-kind");
const addSpicyEl = document.getElementById("add-spicy");
const addHintEl = document.getElementById("add-hint");
const mineEl = document.getElementById("mine");
const mineEmptyEl = document.getElementById("mine-empty");
const editSearchEl = document.getElementById("edit-search");
const editListEl = document.getElementById("edit-list");
const editCountEl = document.getElementById("edit-count");
const restoreAllBtn = document.getElementById("restore-all");


/* =========================================================
   4. 按时段给建议
   ========================================================= */

function mealSlot(hour) {
  if (hour >= 5 && hour < 10) {
    return { label: "早餐时间", tip: "吃点热的，垫一垫再说。" };
  }
  if (hour >= 10 && hour < 11) {
    return { label: "早午餐时间", tip: "早饭没吃的话，现在补还来得及。" };
  }
  if (hour >= 11 && hour < 14) {
    return { label: "午饭时间", tip: "别拖到两点，越拖越难选。" };
  }
  if (hour >= 14 && hour < 17) {
    return { label: "下午加餐时间", tip: "有点饿了吧？来点小的就行。" };
  }
  if (hour >= 17 && hour < 21) {
    return { label: "晚饭时间", tip: "今天最重要的一顿，值得认真选。" };
  }
  if (hour >= 21 && hour < 24) {
    return { label: "夜宵时间", tip: "吃可以，别吃到撑。" };
  }
  return { label: "这个点还没睡？", tip: "想吃就吃点，明天再减。" };
}

function renderClock() {
  const now = new Date();
  const hour = now.getHours();
  const minute = String(now.getMinutes()).padStart(2, "0");
  const slot = mealSlot(hour);

  clockEl.textContent = "现在是 " + hour + ":" + minute + " · " + slot.label;
  tipEl.textContent = slot.tip;
  slotLabelEl.textContent = slot.label;
}


/* =========================================================
   5. 筛选：类型 chips + 不吃辣
   ========================================================= */

function renderChips() {
  chipsEl.textContent = "";

  const options = [{ value: "all", label: "全部" }].concat(
    KINDS.map(function (k) { return { value: k, label: k }; })
  );

  options.forEach(function (opt) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (filterKind === opt.value ? " is-active" : "");
    btn.textContent = opt.label;
    btn.setAttribute("aria-pressed", String(filterKind === opt.value));
    btn.addEventListener("click", function () {
      filterKind = opt.value;
      renderChips();
      resetSlot();
      renderPoolCount();
    });
    chipsEl.appendChild(btn);
  });
}

// 拿到当前可选的所有菜
function getPool() {
  const all = BUILTIN.concat(custom);
  return all.filter(function (dish) {
    const kindOk = filterKind === "all" || dish.kind === filterKind;
    const spicyOk = !avoidSpicy || !dish.spicy;
    const notHidden = hiddenNames.indexOf(dish.name) === -1;
    return kindOk && spicyOk && notHidden;
  });
}

function renderPoolCount() {
  const count = getPool().length;
  if (count === 0) {
    poolCountEl.textContent = "这个条件下没有菜，换个类型，或者自己加一道。";
  } else {
    poolCountEl.textContent = "当前可选 " + count + " 道";
  }
}


/* =========================================================
   6. 抽签
   ========================================================= */

// 显示一道菜（withTags 为 false 时只显示名字，滚动时用）
function showDish(dish, withTags) {
  slotNameEl.textContent = dish.name;
  slotTagsEl.textContent = "";

  if (!withTags) return;

  const kindTag = document.createElement("span");
  kindTag.className = "tag";
  kindTag.textContent = dish.kind;
  slotTagsEl.appendChild(kindTag);

  if (dish.spicy) {
    const spicyTag = document.createElement("span");
    spicyTag.className = "tag spicy";
    spicyTag.textContent = "辣";
    slotTagsEl.appendChild(spicyTag);
  }
}

function resetSlot() {
  slotNameEl.textContent = "?";
  slotTagsEl.textContent = "";
  drawBtn.textContent = "帮我决定";
}

// 从可选的菜里挑一个：先避开最近抽过的，避免"怎么又是它"
function pickDish(pool) {
  const fresh = pool.filter(function (dish) {
    return recent.indexOf(dish.name) === -1;
  });
  const source = fresh.length > 0 ? fresh : pool;
  return source[Math.floor(Math.random() * source.length)];
}

function rememberDish(name) {
  recent = [name].concat(recent).slice(0, RECENT_LIMIT);
  saveList(STORAGE_RECENT, recent);
}

function draw() {
  if (rolling) return;

  const pool = getPool();
  if (pool.length === 0) {
    poolCountEl.textContent = "这个条件下没有菜，换个类型，或者自己加一道。";
    return;
  }

  rolling = true;
  drawBtn.disabled = true;
  slotNameEl.classList.add("rolling");

  const finalDish = pickDish(pool);
  const totalSteps = 16;
  let step = 0;

  // 一步一步地换名字，间隔越来越长，就有了"减速停下"的感觉
  function nextFrame() {
    if (step < totalSteps) {
      const randomDish = pool[Math.floor(Math.random() * pool.length)];
      showDish(randomDish, false);
      step = step + 1;

      // 前面的间隔短，后面的间隔长：0.25 次方大概是个舒服的减速曲线
      const delay = 45 + Math.pow(step / totalSteps, 3) * 300;
      window.setTimeout(nextFrame, delay);
      return;
    }

    // 停下来了
    slotNameEl.classList.remove("rolling");
    slotNameEl.classList.add("pop");
    showDish(finalDish, true);
    window.setTimeout(function () {
      slotNameEl.classList.remove("pop");
    }, 420);

    rememberDish(finalDish.name);

    rolling = false;
    drawBtn.disabled = false;
    drawBtn.textContent = "再来一次";
  }

  nextFrame();
}


/* =========================================================
   7. 我的菜单：添加 / 删除
   ========================================================= */

function renderMine() {
  mineEl.textContent = "";

  custom.forEach(function (dish) {
    const li = document.createElement("li");
    li.className = "mine-item";

    const name = document.createElement("span");
    name.className = "mine-name";
    name.textContent = dish.name;

    const kind = document.createElement("span");
    kind.className = "mine-kind";
    kind.textContent = dish.kind + (dish.spicy ? " · 辣" : "");

    const del = document.createElement("button");
    del.type = "button";
    del.className = "del-btn";
    del.textContent = "×";
    del.setAttribute("aria-label", "删除：" + dish.name);
    del.addEventListener("click", function () {
      custom = custom.filter(function (d) { return d !== dish; });
      saveList(STORAGE_CUSTOM, custom);
      renderMine();
      renderPoolCount();
      resetSlot();
      addHintEl.textContent = "已删除「" + dish.name + "」。";
    });

    li.append(name, kind, del);
    mineEl.appendChild(li);
  });

  mineEmptyEl.hidden = custom.length > 0;
}

addForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = addNameEl.value.trim();
  if (!name) return;

  // 重名检查：内置的和自己加的都不许重复
  const exists = BUILTIN.concat(custom).some(function (dish) {
    return dish.name === name;
  });

  if (exists) {
    addHintEl.textContent = "已经有「" + name + "」了，换一个名字吧。";
    return;
  }

  custom.push({
    name: name,
    kind: addKindEl.value,
    spicy: addSpicyEl.checked,
  });

  saveList(STORAGE_CUSTOM, custom);
  addNameEl.value = "";
  addSpicyEl.checked = false;
  addNameEl.focus();

  addHintEl.textContent = "已添加「" + name + "」。";
  renderMine();
  renderPoolCount();
  resetSlot();
});


/* =========================================================
   8. 编辑内置菜单：藏起来 / 恢复
   藏起来 = 记下菜名，抽签时跳过它。菜本身还在代码里，随时能放回来。
   ========================================================= */

function isHidden(name) {
  return hiddenNames.indexOf(name) !== -1;
}

function renderEditList() {
  const keyword = editSearchEl.value.trim().toLowerCase();

  editListEl.textContent = "";

  const items = BUILTIN.filter(function (dish) {
    return keyword === "" || dish.name.toLowerCase().indexOf(keyword) !== -1;
  });

  if (items.length === 0) {
    const none = document.createElement("li");
    none.className = "empty";
    none.textContent = "没有匹配的菜名。";
    editListEl.appendChild(none);
  }

  items.forEach(function (dish) {
    const hidden = isHidden(dish.name);

    const li = document.createElement("li");
    li.className = "edit-item" + (hidden ? " is-hidden" : "");

    const name = document.createElement("span");
    name.className = "mine-name";
    name.textContent = dish.name;

    const kind = document.createElement("span");
    kind.className = "mine-kind";
    kind.textContent = dish.kind + (dish.spicy ? " · 辣" : "");

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "edit-btn" + (hidden ? " is-restore" : "");
    btn.textContent = hidden ? "恢复" : "隐藏";
    btn.setAttribute("aria-label", (hidden ? "恢复：" : "隐藏：") + dish.name);

    btn.addEventListener("click", function () {
      if (isHidden(dish.name)) {
        hiddenNames = hiddenNames.filter(function (n) { return n !== dish.name; });
      } else {
        hiddenNames = hiddenNames.concat(dish.name);
      }
      saveList(STORAGE_HIDDEN, hiddenNames);
      renderEditList();
      renderPoolCount();
      resetSlot();
    });

    li.append(name, kind, btn);
    editListEl.appendChild(li);
  });

  editCountEl.textContent = "内置 " + BUILTIN.length + " 道，已隐藏 " + hiddenNames.length + " 道";
  restoreAllBtn.hidden = hiddenNames.length === 0;
}


/* =========================================================
   9. 事件绑定 + 初始化
   ========================================================= */

drawBtn.addEventListener("click", draw);

noSpicyEl.addEventListener("change", function () {
  avoidSpicy = noSpicyEl.checked;
  renderPoolCount();
  resetSlot();
});

editSearchEl.addEventListener("input", renderEditList);

restoreAllBtn.addEventListener("click", function () {
  hiddenNames = [];
  saveList(STORAGE_HIDDEN, hiddenNames);
  renderEditList();
  renderPoolCount();
  resetSlot();
});

renderClock();
renderChips();
renderMine();
renderEditList();
renderPoolCount();
resetSlot();

// 每 30 秒更新一次时间显示（跨过饭点时会自动换提示）
window.setInterval(renderClock, 30 * 1000);
