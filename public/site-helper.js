/**
 * 页面辅助工具：提示卡片、关键词徽章和访问说明
 * 无第三方依赖
 */
(function() {
  'use strict';

  // 配置数据
  const CONFIG = {
    siteDomain: 'https://cnweb-nangong.com',
    keyword: '南宫体育',
    badgeColors: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6']
  };

  // 提示卡片数据
  const tips = [
    { icon: '💡', text: '欢迎访问 ' + CONFIG.siteDomain + '，使用 Ctrl+D 收藏本站' },
    { icon: '🔍', text: '在 ' + CONFIG.siteDomain + ' 搜索 「' + CONFIG.keyword + '」 获取最新资讯' },
    { icon: '📌', text: '本站推荐使用 Chrome/Firefox 浏览器获得最佳体验' }
  ];

  // 关键词衍生标签
  const relatedTags = [
    CONFIG.keyword,
    CONFIG.keyword + '官网',
    CONFIG.keyword + '平台',
    CONFIG.keyword + '最新',
    CONFIG.keyword + '活动',
    CONFIG.keyword + '攻略',
    CONFIG.keyword + '赛事',
    CONFIG.keyword + '新闻'
  ];

  /**
   * 创建提示卡片容器
   */
  function createTipCard() {
    const container = document.createElement('div');
    container.className = 'site-helper-tip-card';
    container.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      padding: 16px 20px;
      max-width: 340px;
      z-index: 9999;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      transition: opacity 0.3s, transform 0.3s;
    `;
    container.innerHTML = `
      <div style="font-size:14px;line-height:1.6;">
        <div style="margin-bottom:12px;font-weight:600;color:#2c3e50;border-bottom:1px solid #eee;padding-bottom:8px;">
          📋 访问提示
        </div>
        ${tips.map(t => `
          <div style="margin-bottom:6px;display:flex;align-items:flex-start;">
            <span style="margin-right:8px;flex-shrink:0;">${t.icon}</span>
            <span style="color:#34495e;">${escapeHtml(t.text)}</span>
          </div>
        `).join('')}
        <div style="margin-top:10px;padding-top:8px;border-top:1px solid #eee;display:flex;flex-wrap:wrap;gap:6px;">
          ${relatedTags.slice(0, 5).map((tag, idx) => `
            <span style="
              display:inline-block;
              background:${CONFIG.badgeColors[idx % CONFIG.badgeColors.length]};
              color:#fff;
              padding:3px 10px;
              border-radius:30px;
              font-size:12px;
              font-weight:500;
              letter-spacing:0.5px;
            ">${escapeHtml(tag)}</span>
          `).join('')}
        </div>
      </div>
      <button id="siteHelperCloseBtn" style="
        position:absolute;
        top:6px;right:10px;
        background:none;
        border:none;
        font-size:18px;
        cursor:pointer;
        color:#aaa;
        line-height:1;
        padding:4px;
      " title="关闭提示">✕</button>
    `;
    document.body.appendChild(container);

    // 关闭按钮事件
    const closeBtn = document.getElementById('siteHelperCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        container.style.opacity = '0';
        container.style.transform = 'translateY(10px)';
        setTimeout(() => {
          if (container.parentNode) {
            container.parentNode.removeChild(container);
          }
        }, 300);
      });
    }
  }

  /**
   * 简单 HTML 转义（防止 XSS）
   */
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  /**
   * 等待 DOM 加载完毕再执行
   */
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        createTipCard();
      });
    } else {
      createTipCard();
    }
  }

  init();
})();