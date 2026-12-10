/* 系统下载：六个版本下载入口 + 闲鱼小店二维码 */
(function () {
  'use strict';
  var FILES = [
    { name: '艺体机构版', url: 'https://pan.baidu.com/s/1Z-XOZ8IVZmXb6v4tCQmO8A?pwd=uxkk', desc: '艺术类、体育类志愿填报辅助系统，机构版本。', icon: '机构', cls: ' school' },
    { name: '艺体考生版', url: 'https://pan.baidu.com/s/1kKmZx_6hRjrUA-WM4_tf9Q?pwd=v4jy', desc: '艺术类、体育类志愿填报辅助系统，考生版本。', icon: '考生', cls: ' student' },
    { name: '山东春考机构版', url: 'https://pan.baidu.com/s/1l4IunzDdmCMZZKjhEJT2IA?pwd=nc4g', desc: '山东省春季高考专用，机构版本。', icon: '鲁春', cls: ' shandong' },
    { name: '山东春考考生版', url: 'https://pan.baidu.com/s/194wIuvPhbXv36WINMiTl_w?pwd=tvuf', desc: '山东省春季高考专用，考生版本。', icon: '鲁春', cls: ' shandong' },
    { name: '普通批机构版', url: 'https://pan.baidu.com/s/1mgpZGCNzvLuiNCguONvFmQ?pwd=q4zp', desc: '普通类夏季高考志愿填报辅助系统，机构版本。', icon: '机构', cls: ' school' },
    { name: '普通批考生版', url: 'https://pan.baidu.com/s/1wHGI3fI_YzZAII6QYoxrbA?pwd=29jf', desc: '普通类夏季高考志愿填报辅助系统，考生版本。', icon: '考生', cls: ' student' }
  ];
  function $(id) { return document.getElementById(id); }
  function init() {
    if (!$('dlGrid')) return;
    $('dlGrid').innerHTML = FILES.map(function (f) {
      return '<div class="dl-card"><div class="dl-icon' + f.cls + '">' + f.icon + '</div>' +
        '<h4>' + f.name + '</h4><p class="dl-desc">' + f.desc + '</p>' +
        '<a href="' + f.url + '" target="_blank" rel="noopener noreferrer" class="dl-btn">立即下载</a>' +
        '<span class="dl-note">完整功能需购买卡密激活</span></div>';
    }).join('');
    if (window.QR_DATA) $('dlQr').src = window.QR_DATA;
  }
  init();
})();
