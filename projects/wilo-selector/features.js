/**
 * Wilo 选型工具 — 5大核心功能模块
 * 模块1: i18n 中英文切换
 * 模块2: 测算结果导出 (CSV)
 * 模块3: 计算历史记录
 * 模块4: 动态安装说明书匹配
 * 模块5: 用户反馈收集
 */

(function () {
  'use strict';

  // =============================================
  // 模块1: i18n 中英文切换
  // =============================================
  const I18N = {
    _lang: localStorage.getItem('wilo_lang') || 'zh',
    _listeners: [],

    texts: {
      zh: {
        home_title: 'Wilo 智能选型',
        home_sub: '选择产品类别，开始智能匹配',
        cat_booster: '增压泵',
        cat_booster_desc: '水压不足 · 多点供水 · 全屋增压',
        cat_circulation: '热水循环器',
        cat_circulation_desc: '即开即热 · 零冷水等待 · 节能舒适',
        cat_sewage: '污水提升设备',
        cat_sewage_desc: '地下室排水 · 卫生间厨房 · 智能选型',
        tab_home: '首页',
        tab_booster: '增压泵',
        tab_circulation: '热水循环器',
        tab_sewage: '污水提升',
        btn_calculate: '🔍 一键智能选型',
        btn_export: '📥 导出结果',
        btn_history: '📋 历史记录',
        btn_manual: '📖 安装说明书',
        btn_feedback: '💬 意见反馈',
        result_title: '选型结果',
        disclaimer: '免责声明',
        disclaimer_text: '本选型工具仅供参考，不构成专业建议。\n实际选型需结合现场工况、管道布局等因素综合评估。\n产品参数以官方技术手册为准。',
        flow: '流量',
        head: '扬程',
        power: '功率',
        noise: '噪音',
        view_detail: '产品详情',
        buy_now: '立即查看 →',
        history_empty: '暂无历史记录',
        history_clear: '清空历史',
        history_apply: '重新测算',
        manual_not_found: '暂无该型号的说明书',
        feedback_thanks: '感谢您的反馈！',
        feedback_placeholder: '请输入您的建议或问题...',
        feedback_submit: '提交反馈',
        lang_btn: 'EN',
        export_time: '导出时间',
        export_category: '选型类别',
        export_params: '输入参数',
        export_result: '推荐结果',
        based_on: '基于 GB50015-2019 标准计算',
      },
      en: {
        home_title: 'Wilo Pump Selector',
        home_sub: 'Select category to start smart matching',
        cat_booster: 'Booster Pump',
        cat_booster_desc: 'Low pressure · Multi-point · Whole-house boost',
        cat_circulation: 'Hot Water Circulator',
        cat_circulation_desc: 'Instant hot · Zero wait · Energy-saving',
        cat_sewage: 'Sewage Lifting',
        cat_sewage_desc: 'Basement drainage · Kitchen & bath · Smart selection',
        tab_home: 'Home',
        tab_booster: 'Booster',
        tab_circulation: 'Circulator',
        tab_sewage: 'Sewage',
        btn_calculate: '🔍 Smart Match',
        btn_export: '📥 Export',
        btn_history: '📋 History',
        btn_manual: '📖 Manual',
        btn_feedback: '💬 Feedback',
        result_title: 'Results',
        disclaimer: 'Disclaimer',
        disclaimer_text: 'This selector is for reference only, not professional advice.\nActual selection requires on-site assessment.\nProduct specs subject to official technical manuals.',
        flow: 'Flow',
        head: 'Head',
        power: 'Power',
        noise: 'Noise',
        view_detail: 'Details',
        buy_now: 'View Product →',
        history_empty: 'No history yet',
        history_clear: 'Clear All',
        history_apply: 'Recalculate',
        manual_not_found: 'Manual not available for this model',
        feedback_thanks: 'Thank you for your feedback!',
        feedback_placeholder: 'Enter your suggestions or questions...',
        feedback_submit: 'Submit',
        lang_btn: '中',
        export_time: 'Export Time',
        export_category: 'Category',
        export_params: 'Parameters',
        export_result: 'Recommendation',
        based_on: 'Based on GB50015-2019 Standard',
      }
    },

    get lang() { return this._lang; },

    t(key) {
      return this.texts[this._lang][key] || key;
    },

    switch(lang) {
      this._lang = lang;
      localStorage.setItem('wilo_lang', lang);
      this._apply();
      this._listeners.forEach(fn => fn(lang));
    },

    toggle() {
      this.switch(this._lang === 'zh' ? 'en' : 'zh');
    },

    onChange(fn) {
      this._listeners.push(fn);
    },

    _apply() {
      // 更新所有带 data-i18n 属性的元素
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = this.t(key);
        if (el.tagName === 'INPUT' && el.hasAttribute('data-i18n-placeholder')) {
          el.placeholder = text;
        } else {
          el.textContent = text;
        }
      });
    },

    _injectButton() {
      // 在页面右上角注入语言切换按钮
      if (document.getElementById('i18n-btn')) return;
      const btn = document.createElement('button');
      btn.id = 'i18n-btn';
      btn.textContent = this._lang === 'zh' ? 'EN' : '中';
      btn.setAttribute('style', `
        position:fixed;top:12px;right:12px;z-index:9999;
        background:var(--card,#2C2C2E);color:var(--text-primary,#fff);
        border:1px solid var(--silver,#636366);border-radius:20px;
        padding:6px 14px;font-size:13px;font-weight:600;cursor:pointer;
        backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
        transition:all 0.2s;
      `);
      btn.onclick = () => {
        this.toggle();
        btn.textContent = this._lang === 'zh' ? 'EN' : '中';
      };
      document.body.appendChild(btn);
    },

    init() {
      this._injectButton();
      this._apply();
    }
  };

  // =============================================
  // 模块2: 测算结果导出 (CSV)
  // =============================================
  const Exporter = {
    _lastData: null,

    capture(data) {
      // data = { category, params: {...}, results: [...] }
      this._lastData = data;
    },

    exportCSV() {
      if (!this._lastData) {
        alert('暂无测算结果可导出');
        return;
      }
      const d = this._lastData;
      const rows = [
        [I18N.t('export_time'), new Date().toLocaleString('zh-CN')],
        [I18N.t('export_category'), d.category],
        ['', ''],
        [I18N.t('export_params'), ''],
        ...Object.entries(d.params).map(([k, v]) => [k, String(v)]),
        ['', ''],
        [I18N.t('export_result'), ''],
        ['排名', '型号', `${I18N.t('flow')}(m³/h)`, `${I18N.t('head')}(m)`, `${I18N.t('power')}(kW)`, '匹配度'],
        ...d.results.slice(0, 3).map((r, i) => [
          i + 1,
          r.model,
          `${r.rf}-${r.mf}`,
          `${r.rh}-${r.mh}`,
          r.pw,
          `${Math.round(r.score * 100)}%`
        ])
      ];

      // BOM + CSV
      const bom = '\uFEFF';
      const csv = bom + rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Wilo选型结果_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    },

    _injectButton() {
      const results = document.getElementById('results');
      if (!results) return;

      // 在结果区域顶部插入导出按钮
      const observer = new MutationObserver(() => {
        if (results.classList.contains('show') && !document.getElementById('export-btn')) {
          const btn = document.createElement('button');
          btn.id = 'export-btn';
          btn.textContent = I18N.t('btn_export');
          btn.setAttribute('style', `
            display:block;width:calc(100% - 32px);margin:16px auto 0;
            padding:12px;background:var(--card,#2C2C2E);
            color:var(--text-primary,#fff);border:1px solid var(--wilo-green,#009B84);
            border-radius:12px;font-size:15px;font-weight:600;cursor:pointer;
            transition:all 0.2s;
          `);
          btn.onclick = () => this.exportCSV();
          results.insertBefore(btn, results.children[1] || null);
        }
      });
      observer.observe(results, { attributes: true, attributeFilter: ['class'] });
    },

    init() {
      this._injectButton();
    }
  };

  // =============================================
  // 模块3: 计算历史记录
  // =============================================
  const History = {
    KEY: 'wilo_calc_history',
    MAX: 10,

    _getAll() {
      try {
        return JSON.parse(localStorage.getItem(this.KEY)) || [];
      } catch { return []; }
    },

    _save(list) {
      localStorage.setItem(this.KEY, JSON.stringify(list.slice(-this.MAX)));
    },

    add(entry) {
      // entry = { time, category, params: {...}, results: [...] }
      const list = this._getAll();
      list.push({
        time: new Date().toISOString(),
        category: entry.category,
        params: entry.params,
        results: entry.results.slice(0, 3).map(r => ({
          model: r.model,
          score: r.score,
          pw: r.pw,
          mf: r.mf,
          mh: r.mh
        }))
      });
      this._save(list);
    },

    clear() {
      localStorage.removeItem(this.KEY);
    },

    getAll() {
      return this._getAll();
    },

    _showModal() {
      const list = this._getAll();
      const overlay = document.createElement('div');
      overlay.id = 'history-overlay';
      overlay.setAttribute('style', `
        position:fixed;inset:0;z-index:10000;
        background:rgba(0,0,0,0.6);backdrop-filter:blur(8px);
        display:flex;align-items:flex-end;justify-content:center;
        animation:fadeIn 0.2s;
      `);

      const modal = document.createElement('div');
      modal.setAttribute('style', `
        background:var(--bg,#1C1C1E);width:100%;max-width:480px;
        max-height:75vh;border-radius:20px 20px 0 0;
        overflow-y:auto;padding:24px 20px;
        animation:slideUp 0.3s;
      `);

      const header = document.createElement('div');
      header.setAttribute('style', `
        display:flex;justify-content:space-between;align-items:center;
        margin-bottom:16px;
      `);
      header.innerHTML = `
        <h3 style="color:var(--text-primary,#fff);font-size:18px;">${I18N.t('btn_history')}</h3>
        <div>
          <button id="history-clear-btn" style="background:none;border:none;color:var(--wilo-green,#009B84);font-size:13px;cursor:pointer;margin-right:12px;">${I18N.t('history_clear')}</button>
          <button id="history-close-btn" style="background:none;border:none;color:var(--text-secondary,#AEAEB2);font-size:20px;cursor:pointer;">✕</button>
        </div>
      `;

      const content = document.createElement('div');
      if (list.length === 0) {
        content.innerHTML = `<p style="text-align:center;color:var(--text-tertiary,#636366);padding:40px 0;">${I18N.t('history_empty')}</p>`;
      } else {
        content.innerHTML = list.reverse().map((h, idx) => {
          const time = new Date(h.time).toLocaleString('zh-CN');
          const top = h.results[0] || {};
          return `
            <div class="history-item" data-idx="${list.length - 1 - idx}" style="
              background:var(--card,#2C2C2E);border-radius:12px;padding:14px;margin-bottom:10px;
              cursor:pointer;transition:all 0.2s;
            ">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                <span style="color:var(--wilo-green,#009B84);font-size:13px;font-weight:600;">${h.category}</span>
                <span style="color:var(--text-tertiary,#636366);font-size:11px;">${time}</span>
              </div>
              <div style="color:var(--text-primary,#fff);font-size:15px;font-weight:600;margin-bottom:4px;">${top.model || '-'}</div>
              <div style="color:var(--text-secondary,#AEAEB2);font-size:12px;">
                ${Object.entries(h.params).slice(0, 3).map(([k, v]) => `${k}: ${v}`).join(' · ')}
              </div>
              <button class="history-apply-btn" data-idx="${list.length - 1 - idx}" style="
                margin-top:8px;background:var(--wilo-green,#009B84);color:#fff;
                border:none;border-radius:8px;padding:6px 16px;font-size:12px;
                cursor:pointer;font-weight:600;
              ">${I18N.t('history_apply')}</button>
            </div>
          `;
        }).join('');
      }

      modal.appendChild(header);
      modal.appendChild(content);
      overlay.appendChild(modal);

      // Close
      overlay.onclick = (e) => {
        if (e.target === overlay) overlay.remove();
      };

      document.body.appendChild(overlay);

      // Bind events
      document.getElementById('history-close-btn').onclick = () => overlay.remove();
      document.getElementById('history-clear-btn').onclick = () => {
        this.clear();
        overlay.remove();
        this._showModal(); // Refresh
      };

      // Apply history
      content.querySelectorAll('.history-apply-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.dataset.idx);
          const entry = this._getAll()[idx];
          if (entry && window._wiloApplyHistory) {
            overlay.remove();
            window._wiloApplyHistory(entry);
          }
        };
      });
    },

    _injectButton() {
      // 在提交按钮后面注入历史记录按钮
      const submitBtn = document.querySelector('.submit-btn');
      if (!submitBtn || document.getElementById('history-btn')) return;

      const btn = document.createElement('button');
      btn.id = 'history-btn';
      btn.textContent = I18N.t('btn_history');
      btn.setAttribute('style', `
        display:block;width:calc(100% - 32px);margin:12px auto 0;
        padding:12px;background:var(--card,#2C2C2E);
        color:var(--text-secondary,#AEAEB2);border:1px solid var(--silver,#636366);
        border-radius:12px;font-size:14px;cursor:pointer;transition:all 0.2s;
      `);
      btn.onclick = () => this._showModal();
      submitBtn.parentNode.insertBefore(btn, submitBtn.nextSibling);
    },

    init() {
      this._injectButton();
      // 注入动画样式
      if (!document.getElementById('features-anim-style')) {
        const style = document.createElement('style');
        style.id = 'features-anim-style';
        style.textContent = `
          @keyframes fadeIn { from{opacity:0} to{opacity:1} }
          @keyframes slideUp { from{transform:translateY(100%)} to{transform:translateY(0)} }
        `;
        document.head.appendChild(style);
      }
    }
  };

  // =============================================
  // 模块4: 动态安装说明书匹配
  // =============================================
  const Manuals = {
    // 映射: 型号关键词 → 说明书URL (Mock数据，待替换真实链接)
    _mapping: {
      'HiMulti 1 WiFi':  'https://wilo-selector.pages.dev/manuals/HiMulti_WiFi.pdf',
      'HiMulti 1 Plus':  'https://wilo-selector.pages.dev/manuals/HiMulti_Plus.pdf',
      'HiMulti 1 Mini':  'https://wilo-selector.pages.dev/manuals/HiMulti_Mini.pdf',
      'HiMulti 2-42':    'https://wilo-selector.pages.dev/manuals/HiMulti_2-42.pdf',
      'iCOR Pro 4-46':   'https://wilo-selector.pages.dev/manuals/iCOR_Pro_4-46.pdf',
      'iCOR Pro 7-49':   'https://wilo-selector.pages.dev/manuals/iCOR_Pro_7-49.pdf',
      'Sky-38':          'https://wilo-selector.pages.dev/manuals/Sky_38.pdf',
      'Sky-52':          'https://wilo-selector.pages.dev/manuals/Sky_52.pdf',
      'Sky-65':          'https://wilo-selector.pages.dev/manuals/Sky_65.pdf',
      'Reno-30':         'https://wilo-selector.pages.dev/manuals/Reno_30.pdf',
      'Reno-25':         'https://wilo-selector.pages.dev/manuals/Reno_25.pdf',
      'MGC-15':          'https://wilo-selector.pages.dev/manuals/MGC_15.pdf',
      'Magic Cube':      'https://wilo-selector.pages.dev/manuals/Magic_Cube.pdf',
      'CX1':             'https://wilo-selector.pages.dev/manuals/CX1.pdf',
      'SANI-XS':         'https://wilo-selector.pages.dev/manuals/SANI_XS.pdf',
    },

    findManual(modelName) {
      for (const [keyword, url] of Object.entries(this._mapping)) {
        if (modelName.includes(keyword)) return url;
      }
      return null;
    },

    addMapping(keyword, url) {
      this._mapping[keyword] = url;
    },

    injectForResults() {
      // 在每个产品卡片的"立即查看"按钮后面注入说明书按钮
      const observer = new MutationObserver(() => {
        document.querySelectorAll('.product-card').forEach(card => {
          if (card.querySelector('.manual-btn')) return;
          const nameEl = card.querySelector('.product-name');
          if (!nameEl) return;
          const model = nameEl.textContent;
          const url = this.findManual(model);

          const btn = document.createElement('a');
          btn.className = 'manual-btn';
          btn.textContent = I18N.t('btn_manual');
          if (url) {
            btn.href = url;
            btn.target = '_blank';
            btn.rel = 'noopener';
          } else {
            btn.href = 'javascript:void(0)';
            btn.onclick = () => alert(I18N.t('manual_not_found'));
            btn.style.opacity = '0.5';
          }
          btn.setAttribute('style', `
            display:block;text-align:center;padding:10px;margin:8px 16px 16px;
            background:transparent;color:var(--wilo-green,#009B84);
            border:1px solid var(--wilo-green,#009B84);border-radius:10px;
            font-size:14px;font-weight:600;text-decoration:none;
            transition:all 0.2s;
          `);

          const buyBtn = card.querySelector('.buy-btn');
          if (buyBtn) {
            buyBtn.parentNode.insertBefore(btn, buyBtn);
          }
        });
      });

      const results = document.getElementById('results');
      if (results) {
        observer.observe(results, { childList: true, subtree: true });
      }
    },

    init() {
      this.injectForResults();
    }
  };

  // =============================================
  // 模块5: 用户反馈收集
  // =============================================
  const Feedback = {
    KEY: 'wilo_feedback',

    _getAll() {
      try {
        return JSON.parse(localStorage.getItem(this.KEY)) || [];
      } catch { return []; }
    },

    submit(text) {
      if (!text.trim()) return;
      const list = this._getAll();
      list.push({
        time: new Date().toISOString(),
        text: text.trim(),
        page: location.pathname.split('/').pop(),
        lang: I18N.lang
      });
      localStorage.setItem(this.KEY, JSON.stringify(list));
    },

    _showModal() {
      const overlay = document.createElement('div');
      overlay.setAttribute('style', `
        position:fixed;inset:0;z-index:10000;
        background:rgba(0,0,0,0.6);backdrop-filter:blur(8px);
        display:flex;align-items:center;justify-content:center;
        animation:fadeIn 0.2s;
      `);

      const modal = document.createElement('div');
      modal.setAttribute('style', `
        background:var(--bg,#1C1C1E);width:90%;max-width:400px;
        border-radius:20px;padding:24px;animation:slideUp 0.3s;
      `);
      modal.innerHTML = `
        <h3 style="color:var(--text-primary,#fff);font-size:18px;margin-bottom:16px;">${I18N.t('btn_feedback')}</h3>
        <textarea id="feedback-text" rows="4" placeholder="${I18N.t('feedback_placeholder')}" style="
          width:100%;background:var(--card,#2C2C2E);color:var(--text-primary,#fff);
          border:1px solid var(--silver,#636366);border-radius:10px;padding:12px;
          font-size:14px;resize:none;outline:none;font-family:inherit;
        "></textarea>
        <div style="display:flex;gap:10px;margin-top:12px;">
          <button id="feedback-cancel" style="
            flex:1;padding:10px;background:var(--card,#2C2C2E);color:var(--text-secondary,#AEAEB2);
            border:none;border-radius:10px;font-size:14px;cursor:pointer;
          ">取消</button>
          <button id="feedback-submit" style="
            flex:1;padding:10px;background:var(--wilo-green,#009B84);color:#fff;
            border:none;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;
          ">${I18N.t('feedback_submit')}</button>
        </div>
      `;

      overlay.appendChild(modal);
      overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
      document.body.appendChild(overlay);

      document.getElementById('feedback-cancel').onclick = () => overlay.remove();
      document.getElementById('feedback-submit').onclick = () => {
        const text = document.getElementById('feedback-text').value;
        if (text.trim()) {
          this.submit(text);
          overlay.remove();
          // 简单提示
          const toast = document.createElement('div');
          toast.textContent = I18N.t('feedback_thanks');
          toast.setAttribute('style', `
            position:fixed;bottom:80px;left:50%;transform:translateX(-50%);
            background:var(--wilo-green,#009B84);color:#fff;
            padding:10px 24px;border-radius:20px;font-size:14px;z-index:10001;
            animation:fadeIn 0.2s;
          `);
          document.body.appendChild(toast);
          setTimeout(() => toast.remove(), 2000);
        }
      };
    },

    _injectButton() {
      const footer = document.querySelector('.footer, .landing-footer');
      if (!footer || document.getElementById('feedback-btn')) return;

      const btn = document.createElement('button');
      btn.id = 'feedback-btn';
      btn.textContent = I18N.t('btn_feedback');
      btn.setAttribute('style', `
        display:block;margin:16px auto 0;padding:8px 20px;
        background:transparent;color:var(--text-tertiary,#636366);
        border:1px solid var(--silver,#636366);border-radius:20px;
        font-size:12px;cursor:pointer;transition:all 0.2s;
      `);
      btn.onclick = () => this._showModal();
      footer.insertBefore(btn, footer.firstChild);
    },

    init() {
      this._injectButton();
    }
  };

  // =============================================
  // 公共 API & 自动初始化
  // =============================================
  window.WiloFeatures = {
    i18n: I18N,
    exporter: Exporter,
    history: History,
    manuals: Manuals,
    feedback: Feedback,
  };

  // 自动初始化（DOM ready后）
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  function initAll() {
    I18N.init();
    Exporter.init();
    History.init();
    Manuals.init();
    Feedback.init();
  }

  // =============================================
  // 页面侧边栏/底部功能入口（统一注入）
  // =============================================
  function injectFeatureBar() {
    if (document.getElementById('feature-bar')) return;
    // 只在有 submit-btn 的页面注入
    const submitBtn = document.querySelector('.submit-btn');
    if (!submitBtn) return;

    // 功能按钮已经在各模块的 _injectButton 中处理
  }

})();
