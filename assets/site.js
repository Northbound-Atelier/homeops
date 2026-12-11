// HomeOps site — header state, scroll reveal, and the three playground demos.
(function () {
  "use strict";

  /* ---------- Header & reveal ---------- */

  var header = document.querySelector("[data-header]");

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  var SVG_NS = "http://www.w3.org/2000/svg";

  function el(name, attrs, text) {
    var node = document.createElementNS(SVG_NS, name);
    Object.keys(attrs || {}).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    if (text != null) node.textContent = text;
    return node;
  }

  /* ---------- Demo 01: topology ---------- */

  var TOPO_NODES = [
    { id: "internet", name: "互联网", sub: "宽带出口 · 500M", x: 740, y: 90, w: 128,
      status: "在线", latency: "延迟 8.2 ms",
      metrics: [["下行速率", "412 Mbps", 82], ["上行速率", "36 Mbps", 36], ["丢包", "0.0%", 2]],
      note: "家庭对外的唯一出口。HomeOps 每分钟从这里探测一次外网质量，晚高峰的抖动也记录在案。" },
    { id: "router", name: "RT-AX86U", sub: "OpenWrt 主路由", x: 610, y: 200, w: 140,
      status: "在线", latency: "延迟 0.4 ms",
      metrics: [["CPU", "18%", 18], ["内存", "42%", 42], ["连接数", "1,204", 55]],
      note: "全家的流量管家。DNS、DHCP 和防火墙规则都归它管，每一次变更都要经过审批才会下发。" },
    { id: "switch", name: "2.5G 交换机", sub: "8 口 · 汇聚层", x: 390, y: 200, w: 140,
      status: "在线", latency: "延迟 0.2 ms",
      metrics: [["端口使用", "6 / 8", 75], ["背板流量", "1.8 Gbps", 45], ["温度", "41℃", 41]],
      note: "书房设备的有线汇聚。NAS、服务器和 AI 工作站都挂在这里，走 2.5G 内网。" },
    { id: "nas", name: "NAS · DS923+", sub: "家庭存储 · 4 盘位", x: 210, y: 90, w: 140,
      status: "在线", latency: "延迟 0.6 ms",
      metrics: [["存储池", "68%", 68], ["CPU", "12%", 12], ["磁盘最温", "38℃", 38]],
      note: "照片、备份和影音库都在这。SMART 数据每天采集，坏道会在你察觉之前先被告警。" },
    { id: "pve", name: "服务器 · PVE", sub: "虚拟化宿主机", x: 210, y: 300, w: 140,
      status: "在线", latency: "延迟 0.5 ms",
      metrics: [["CPU", "34%", 34], ["内存", "61%", 61], ["虚拟机", "12 台", 60]],
      note: "家里的大部分服务跑在这台宿主机的虚拟机和容器里。它与 QEMU、LXC、虚拟网桥的关系都在拓扑里。" },
    { id: "gpu", name: "AI 工作站", sub: "RTX 4090 · Ollama", x: 390, y: 370, w: 150,
      status: "在线", latency: "GPU 62℃",
      metrics: [["GPU 占用", "47%", 47], ["显存", "14.2 / 24 GB", 59], ["驻留模型", "3 个", 30]],
      note: "本地大模型的家。qwen3 和 nomic-embed 常驻显存，全家的 AI 请求都由推理网关转发到这里。" },
    { id: "mesh", name: "Mesh 节点", sub: "书房 · 有线回程", x: 620, y: 350, w: 140,
      status: "在线", latency: "延迟 1.1 ms",
      metrics: [["接入设备", "7 台", 47], ["信道利用率", "23%", 23], ["漫游/天", "14 次", 28]],
      note: "覆盖书房和阳台。昨晚它自动更新重启过一次——就是演示 03 里那次「断网」的原因。" },
    { id: "mac", name: "MacBook Pro", sub: "笔记本 · Wi-Fi 6", x: 790, y: 310, w: 138,
      status: "在线", latency: "信号 -58 dBm",
      metrics: [["信号强度", "-58 dBm", 72], ["协商速率", "866 Mbps", 87], ["今日流量", "9.4 GB", 40]],
      note: "你的主力机。HomeOps 把它当作普通节点管理：在线状态、链路质量和流量一目了然。" },
    { id: "phone", name: "旧手机", sub: "阳台 · 传感器节点", warn: true, x: 790, y: 440, w: 144,
      status: "在线 · 电池 83%", latency: "已服役 214 天",
      metrics: [["电量", "83%", 83], ["环境温度", "14.5℃", 30], ["在线率", "99.2%", 99]],
      note: "退役的 Pixel 5，现在是阳台温湿度传感器兼监控屏。吃灰设备接入 HomeOps 后的第二种人生。" }
  ];

  var TOPO_LINKS = [
    ["internet", "router"], ["router", "switch"], ["switch", "nas"],
    ["switch", "pve"], ["switch", "gpu"], ["router", "mesh"],
    ["mesh", "mac"], ["mesh", "phone"]
  ];

  function initTopo() {
    var svg = document.querySelector("[data-topo]");
    if (!svg) return;
    var linksLayer = svg.querySelector("[data-topo-links]");
    var nodesLayer = svg.querySelector("[data-topo-nodes]");
    var byId = {};
    TOPO_NODES.forEach(function (n) { byId[n.id] = n; });

    TOPO_LINKS.forEach(function (pair) {
      var a = byId[pair[0]], b = byId[pair[1]];
      linksLayer.appendChild(el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y }));
    });

    var panel = {
      name: document.querySelector("[data-panel-name]"),
      role: document.querySelector("[data-panel-role]"),
      dot: document.querySelector("[data-panel-dot]"),
      status: document.querySelector("[data-panel-status]"),
      metrics: document.querySelector("[data-panel-metrics]"),
      note: document.querySelector("[data-panel-note]")
    };

    function select(node) {
      nodesLayer.querySelectorAll(".topo-node").forEach(function (g) {
        g.classList.toggle("is-active", g.getAttribute("data-id") === node.id);
      });
      panel.name.textContent = node.name;
      panel.role.textContent = node.sub;
      panel.status.textContent = node.status + " · " + node.latency;
      panel.dot.classList.toggle("warn", !!node.warn);
      panel.metrics.innerHTML = "";
      node.metrics.forEach(function (m) {
        var row = document.createElement("div");
        row.className = "metric";
        var top = document.createElement("div");
        top.className = "metric-top";
        var label = document.createElement("span");
        label.textContent = m[0];
        var value = document.createElement("span");
        value.textContent = m[1];
        top.appendChild(label);
        top.appendChild(value);
        var bar = document.createElement("div");
        bar.className = "metric-bar";
        var fill = document.createElement("i");
        bar.appendChild(fill);
        row.appendChild(top);
        row.appendChild(bar);
        panel.metrics.appendChild(row);
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { fill.style.width = m[2] + "%"; });
        });
      });
      panel.note.textContent = node.note;
    }

    TOPO_NODES.forEach(function (n) {
      var g = el("g", {
        "class": "topo-node", "data-id": n.id, tabindex: "0",
        role: "button", "aria-label": n.name + "，" + n.sub,
        transform: "translate(" + n.x + " " + n.y + ")"
      });
      g.appendChild(el("rect", { x: -n.w / 2, y: -26, width: n.w, height: 52, rx: 10 }));
      g.appendChild(el("circle", { "class": "node-dot" + (n.warn ? " warn" : ""), cx: -n.w / 2 + 16, cy: 0, r: 4 }));
      g.appendChild(el("text", { "class": "node-name", x: -n.w / 2 + 28, y: -3 }, n.name));
      g.appendChild(el("text", { "class": "node-sub", x: -n.w / 2 + 28, y: 14 }, n.sub));
      g.addEventListener("click", function () { select(n); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(n); }
      });
      nodesLayer.appendChild(g);
    });

    select(byId.gpu);
  }

  /* ---------- Demo 02: incident walkthrough ---------- */

  var INCIDENT_SCRIPT = [
    { time: "21:47:03", cls: "log-bad", tag: "告警", text: "探测失败 ping nas.home · 连续 3 次超时" },
    { time: "21:47:05", cls: "log-dim", tag: "验证", text: "交叉探测 DNS ✓ · 网关 ✓ · 外网 ✓" },
    { time: "21:47:05", cls: "log-warn", tag: "定位", text: "NAS 主机离线（链路正常，非宽带问题）" },
    { time: "21:47:06", cls: "log-ok", tag: "归并", text: "3 条相似告警已去重，并入工单 #0042" },
    { time: "21:51:58", cls: "", tag: "你", text: "“电源线被猫碰掉了，已重新接好。”" },
    { time: "21:52:10", cls: "log-ok", tag: "复测", text: "同一条件再测 ping ✓ · SMB ✓ · SMART ✓" },
    { time: "21:52:10", cls: "log-ok", tag: "关闭", text: "工单 #0042 已闭环 · 历时 5 分 07 秒" }
  ];

  function initIncident() {
    var box = document.querySelector("[data-incident]");
    if (!box) return;
    var log = box.querySelector("[data-incident-log]");
    var btn = box.querySelector("[data-incident-run]");
    var running = false;

    function appendLine(item) {
      var p = document.createElement("p");
      p.className = "log-line " + item.cls;
      var time = document.createElement("span");
      time.className = "log-time";
      time.textContent = item.time;
      var tag = document.createElement("span");
      tag.className = "log-tag " + item.cls;
      tag.textContent = item.tag;
      p.appendChild(time);
      p.appendChild(tag);
      p.appendChild(document.createTextNode(item.text));
      log.appendChild(p);
    }

    btn.addEventListener("click", function () {
      if (running) return;
      running = true;
      btn.disabled = true;
      btn.textContent = "推演进行中…";
      log.innerHTML = "";
      INCIDENT_SCRIPT.forEach(function (item, i) {
        setTimeout(function () {
          appendLine(item);
          if (i === INCIDENT_SCRIPT.length - 1) {
            running = false;
            btn.disabled = false;
            btn.textContent = "再推演一次";
          }
        }, 650 * (i + 1));
      });
    });
  }

  /* ---------- Demo 03: AI diagnosis ---------- */

  var AI_ANSWER =
    "02:13，书房 Mesh 节点发生了一次 47 秒的漫游中断；同一时段主路由和客厅节点都正常。" +
    "固件日志显示它在 02:12 自动更新并重启——大概率就是原因。" +
    "建议把 Mesh 的自动更新窗口挪到凌晨 4 点，要我现在起草一条变更申请吗？";

  function initAi() {
    var box = document.querySelector("[data-ai]");
    if (!box) return;
    var btn = box.querySelector("[data-ai-run]");
    var answer = box.querySelector("[data-ai-answer]");
    var cursor = box.querySelector("[data-ai-cursor]");
    var running = false;

    btn.addEventListener("click", function () {
      if (running) return;
      running = true;
      btn.disabled = true;
      btn.textContent = "本地推理中…";
      answer.textContent = "";
      answer.appendChild(cursor);
      var i = 0;
      var timer = setInterval(function () {
        i += 1 + Math.floor(Math.random() * 2);
        answer.textContent = AI_ANSWER.slice(0, i);
        answer.appendChild(cursor);
        if (i >= AI_ANSWER.length) {
          clearInterval(timer);
          running = false;
          btn.disabled = false;
          btn.textContent = "再问一次";
        }
      }, 34);
    });
  }

  initTopo();
  initIncident();
  initAi();
})();
