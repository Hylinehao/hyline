/**
 * 共享菜单系统 - 动态加载菜单HTML、注入CSS、处理导航和高亮
 * 使用方式：在每个HTML页面的 </body> 前添加：
 *   <script src="相对路径/menu.js"></script>
 * 可选：在加载前设置 var currentPage = '当前页面文件名.html';
 */

// ===== 菜单配置 =====
var menuConfig = {
  level1: [
    { name: '首页', url: 'index.html' },
    { name: '组织', url: 'organization/page_组织架构/mage_组织架构管理/index_组织架构管理.html' },
    { name: '人员', url: 'employee/roster/all/index_全员花名册.html' },
    { name: '合同', url: 'contract/contractManage/新签/index_新签.html' },
    { name: '招聘', url: 'index.html' },
    { name: '假勤', url: 'index.html' },
    { name: '绩效', url: 'index.html' },
    { name: '薪酬', url: 'benefit/salary/index_薪资档案.html' },
    { name: '报表', url: 'index.html' },
    { name: '流程', url: 'workflow/index_发起申请.html' },
    { name: '系统', url: 'index.html' },
    { name: '基础设施', url: 'infrastructure/index_字段管理.html' },
    { name: '人员档案', url: '' },
    // { name: '招聘', url: 'recruit/index_招聘概览.html' },
    // { name: '假勤', url: 'attendance/index_假勤概览.html' },
    // { name: '绩效', url: 'performance/index_绩效概览.html' },
    // { name: '报表', url: 'report/index_报表概览.html' },
    // { name: '系统', url: 'system/index_系统概览.html' },
    // { name: '基础设施', url: 'infrastructure/index_基础设施概览.html' }
  ],
  level2: {
    '组织': [
      { title: '组织架构', items: [
        { name: '组织架构管理', url: 'organization/page_组织架构/mage_组织架构管理/index_组织架构管理.html' },
        { name: '组织架构查询', url: 'organization/page_组织架构/query_组织架构查询/index_组织架构查询.html' },
        // { name: '组织调整申请', url: 'organization/page_组织架构/adjust_组织调整审批/index_组织调整申请.html' },
        // { name: '组织申请审核', url: 'organization/page_组织架构/alter_组织变更纪录/index_组织变更纪录.html' },
        { name: '法人公司管理', url: 'organization/page_组织架构/company_法人公司/index_法人公司.html' },
        // { name: '法人调整申请', url: 'organization/page_组织架构/legal_法人调整审批/index_法人调整申请.html' },
        // { name: '法人申请审核', url: 'organization/page_组织架构/legal_法人调整审批/index_法人审批管理.html' },
        // { name: '承包方查询', url: 'organization/contractor/index_承包方管理.html' },
        { name: '队伍查询', url: 'organization/page_组织架构/index_队伍查询.html' },
        { name: '班组查询', url: 'organization/page_组织架构/index_班组查询.html' },
      ]},
      { title: '岗位体系', items: [
        { name: '职务类别', url: 'organization/post/levelType/index_职层类别.html' },
        { name: '职务', url: 'organization/post/level/index_职层.html' },
        { name: '岗位/工种', url: 'organization/post/page/index_工种.html' },
        { name: '岗位/工种说明书', url: 'organization/post/page/index_工种说明书.html' },
        // { name: '职级', url: 'organization/post/rank/index_职级.html' },
        // { name: '编制管理', url: 'organization/post/page/index_岗位.html' },
        
        // { name: '岗位调整申请', url: 'organization/post/page/index_岗位申请.html' },
        // { name: '岗位申请审核', url: 'organization/post/page/index_岗位变更管理.html' },
      ]},
    //   { title: '职位详情', items: [
    //     { name: '岗位职责', url: 'organization/beoffice/index_岗位职责.html' },
    //     { name: '任职资格', url: 'organization/beoffice/index_任职资格.html' },
    //     { name: '任职要求', url: 'organization/beoffice/index_任职要求.html' },
    //   ]}
    ],
    '招聘': [
      { title: '招聘管理', items: [
        { name: '招聘需求', url: 'recruit/demand/index_招聘需求.html' },
        { name: '招聘岗位', url: 'recruit/recruitment/index_招聘岗位管理.html' }
      ]},
      { title: '甄选管理', items: [
        { name: '简历管理', url: 'recruit/select/curriculumVitae/index_简历管理.html' },
        { name: '面试管理', url: 'recruit/select/interviewManagement/index_面试管理.html' },
        { name: '笔试题库', url: 'recruit/online/test/index_笔试题库.html' },
        { name: 'Offer管理', url: 'recruit/select/offer/index_Offer管理.html' },
        { name: '面试通知', url: 'recruit/select/evaluate/index_面试通知.html' }
      ]},
      { title: '我的招聘', items: [
        { name: '我的招聘', url: 'recruit/mine/home/index_我的招聘.html' },
        { name: '我的面试', url: 'recruit/mine/interview/index_我的面试.html' },
        { name: '我的筛选', url: 'recruit/mine/screen/index_我的筛选.html' }
      ]},
      { title: '设置', items: [
        { name: '通知模板', url: 'recruit/notificationtemplate/index_通知模板.html' },
        { name: '招聘报名表', url: 'recruit/settings/entry/index_招聘报名表.html' },
        { name: '面试评价设置', url: 'recruit/settings/evaluation/index_面试评价设置.html' },
        { name: '面试设置', url: 'recruit/settings/interview/index_面试设置.html' },
        { name: 'Offer设置', url: 'recruit/settings/offer/index_Offer设置.html' }
      ]}
    ],
    '人员': [
      { title: '花名册', items: [
        { name: '员工花名册', url: 'employee/roster/all/index_全员花名册.html' },
        { name: '实习生花名册', url: 'employee/roster/intern/index_实习生花名册.html' },
        { name: '试用期花名册', url: 'employee/roster/intern/index_试用期花名册.html' },
        // { name: '外部人员花名册', url: 'employee/roster/external/index_外部人员.html' },
        // { name: '集团人员花名册', url: 'employee/roster/group/index_集团人员花名册.html' },
        // { name: '全部人员花名册', url: 'employee/roster/all/index_全部人员花名册.html' },
        { name: '汇报关系', url: 'employee/roster/reporto/index_汇报关系.html' }
      ]},
      { title: '入职管理', items: [
        { name: '扫码预进场', url: 'employee/duty/entering/index_扫码预进场.html' },
        { name: '预进场管理', url: 'employee/duty/entering/index_预进场人员管理.html' },
        { name: '预进场审批', url: 'employee/duty/entering/index_预进场审批.html' },
        //{ name: '队伍预审', url: 'employee/duty/entering/index_队伍预审.html' },
		    { name: '入职管理', url: 'employee/duty/entering/index_入职管理.html' },
        { name: '员工信息管理', url: 'employee/duty/entering/index_员工信息管理.html' },
        // { name: '外部人员管理', url: 'employee/duty/external/index_外部人员管理.html' },
        { name: '任职记录', url: 'employee/duty/record/index_任职记录.html' },
      ]},
      { title: '技能等级考核', items: [
        { name: '技能等级考核', url: 'employee/skillAssess/index_技能等级考核.html' },
      ]},
      { title: '员工实习期管理', items: [
        { name: '实习期管理', url: 'employee/contractManage/internship/index_见习期管理.html' },
      ]},
      { title: '人员调配', items: [
        { name: '人员调配申请', url: 'employee/deployManage/index_人员调配申请.html' },
        { name: '工种转换申请', url: 'employee/deployManage/index_工种转换申请.html' },
        { name: '人员借用申请', url: 'employee/deployManage/index_人员借调申请.html' },
        { name: '兼职管理', url: 'employee/duty/parttime/index_兼职管理.html' },
        { name: '超龄管理', url: 'employee/duty/leaving/index_超龄申请.html' },
        { name: '辞退管理', url: 'employee/duty/leaving/index_辞退申请.html' },
        { name: '辞职管理', url: 'employee/duty/leaving/index_离职申请.html' },
      ]},
      { title: '人员工伤管理', items: [
        { name: '人员工伤申请', url: 'employee/duty/workinjury/index_人员工伤申请.html' },
        { name: '工伤事故跟踪', url: 'employee/duty/workinjury/index_工伤事故跟踪.html' },
        { name: '人员工伤信息', url: 'employee/duty/workinjury/index_人员工伤信息.html' },
      ]},
      { title: '设置', items: [
        { name: '离职类型', url: 'employee/setup/resigntype/index_离职类型.html' },
        { name: '离职原因', url: 'employee/setup/resignreason/index_离职原因.html' },
        { name: '离职交接事项', url: 'employee/setup/resignrmatter/index_离职事项.html' },
        { name: '调动原因', url: 'employee/setup/transferreason/index_调动原因.html' },
        { name: '工号规则', url: 'employee/setup/employeeNoRule/index_工号规则.html' },
      // { name: '不宜务工人员申请', url: 'employee/setup/unfit/index_不宜务工人员申请.html' },

      ]},
            { title: '不宜务工管理', items: [
		{ name: '不宜务工列入', url: 'employee/setup/不宜务工管理/index_不宜务工列入.html' },
        { name: '不宜务工解除', url: 'employee/setup/不宜务工管理/index_不宜务工解除.html' },
        { name: '不宜务工历史库', url: 'employee/setup/不宜务工管理/index_不宜务工历史库.html' },
        { name: '不宜务工条款管理', url: 'employee/setup/不宜务工管理/index_不宜务工条款管理.html' },
      ]},
      { title: '员工自助', items: [
        { name: '我的档案', url: 'employee/archive/index_档案.html' },
        { name: '人事申请', url: 'employee/self/application/index_自助申请.html' },
        { name: '我的签署', url: 'employee/self/myfile/index_我的文件.html' },
        { name: '我的绩效', url: 'employee/performance/myPerformance/index_我的绩效.html' }
      ]},
      { title: '我的团队', items: [
        { name: '团队档案', url: 'employee/myteam/teamfiles/index_团队档案.html' },
        { name: '团队成员', url: 'employee/myteam/member/index_团队成员.html' },
        { name: '试用期考核管理', url: 'employee/performance/performanceAppraisal/index_绩效考评.html' }
      ]}],
    '假勤': [
      { title: '假勤管理', items: [
        { name: '假勤管理', url: '' },
        { name: '考勤管理', url: '' },
        { name: '假期管理', url: '' }
      ]}
    ],
    '绩效': [
      { title: '绩效管理', items: [
        { name: '绩效管理', url: '' },
        { name: '考核方案', url: '' },
        { name: '结果分析', url: '' }
      ]}
    ],
    '薪酬': [
      { title: '员工薪酬', items: [
        { name: '薪酬档案', url: 'benefit/salary/index_薪资档案.html' },
        { name: '调薪管理', url: 'benefit/salary/index_调薪.html' },
      ]},
      { title: '薪酬核算', items: [
        { name: '发薪方案', url: 'benefit/salaryAccounting/index_薪酬方案.html' },
        { name: '发薪活动', url: 'benefit/salaryAccounting/index_薪酬活动.html' },
        { name: '发薪结果', url: 'benefit/salaryAccounting/index_薪酬结果.html' },
        { name: '年度收入确认', url: 'benefit/salary/index_年收入.html' }
      ]},
      { title: '设置', items: [
        { name: '薪酬项目', url: 'benefit/setting/index_薪资项.html' },
        { name: '薪资包', url: 'benefit/setting/index_薪资包.html' },
        { name: '薪资组', url: 'benefit/setting/index_薪资组.html' },
        { name: '薪酬薪等表', url: 'benefit/setting/index_薪资计划.html' },
        { name: '成本中心', url: 'benefit/setting/index_成本中心.html' }
      ]},
      { title: '个人工资', items: [
        { name: '我的工资', url: 'benefit/myWages/index_我的工资.html' },
        { name: '收入台账', url: 'benefit/myWages/index_收入台账.html' },
        { name: '年度收入确认', url: 'benefit/myWages/index_年度收入确认.html' }
      ]}
    ],
    '报表': [
      { title: '报表中心', items: [
        { name: '报表中心', url: '' },
        { name: '统计分析', url: '' }
      ]}
    ],
    '流程': [
      { title: '流程管理', items: [
        { name: '发起申请', url: 'workflow/index_发起申请.html' },
        { name: '我的审核', url: 'workflow/index_我的审核.html' },
        { name: '我的申请', url: 'workflow/index_我的申请.html' },
        // { name: '待办事项', url: '' },
        // { name: '已办事项', url: '' },
        // { name: '流程监控', url: '' }
      ]},
      // { title: '审批设置', items: [
      //   { name: '审批设置', url: '' }
      // ]}
    ],
    '系统': [
      { title: '系统管理', items: [
        { name: '系统设置', url: '' },
        { name: '权限管理', url: '' },
        { name: '日志管理', url: '' }
      ]}
    ],
    '基础设施': [
      { title: '基础设施', items: [
        { name: '基础设施管理', url: '' }
      ]},
      { title: '元数据管理', items: [
        { name: '字段管理', url: 'infrastructure/index_字段管理.html' },
        { name: '表模板定义管理', url: 'infrastructure/index_表模板定义管理.html' },
        { name: '表结构管理', url: 'infrastructure/index_表结构管理.html' },
        { name: '字段UI管理', url: 'infrastructure/index_字段UI管理.html' },
        { name: '触发器管理', url: 'infrastructure/index_触发器管理.html' },
        { name: '字段权限管理', url: 'infrastructure/index_字段权限管理.html' },
        { name: '元数据动态表单', url: 'infrastructure/index_元数据动态表单.html' }
      ]}
    ],
    '合同': [
      { title: '合同管理', items: [
        // { name: '合同协议看板', url: 'contract/contractManage/合同协议看板/index_合同协议看板.html' },
        { name: '合同档案查询', url: 'contract/contractManage/合同档案查询/index_合同档案查询.html' },
        { name: '模板管理', url: 'contract/contractManage/模板管理/index_模板管理.html' },
        { name: '新签', url: 'contract/contractManage/新签/index_新签.html' },
        { name: '续签', url: 'contract/contractManage/续签/index_续签.html' },
        { name: '变更', url: 'contract/contractManage/变更/index_变更.html' },
        { name: '违约', url: 'contract/contractManage/违约/index_违约.html' },
        { name: '终止', url: 'contract/contractManage/终止/index_终止.html' },
        { name: '解除', url: 'contract/contractManage/解除/index_解除.html' }
      ]}
    ]
  }
};

// ===== 注入菜单CSS =====
(function() {
  var style = document.createElement('style');
  style.textContent =
    '/* ===== 一级菜单 ===== */\n' +
    '.menu-level1{width:80px;min-width:80px;background:#001529;height:100vh;overflow-y:auto;display:flex;flex-direction:column;align-items:center}\n' +
    '.menu-level1 .logo{color:#fff;font-size:17px;font-weight:bold;padding:16px 0;border-bottom:1px solid rgba(255,255,255,.1);width:100%;text-align:center;margin-bottom:6px}\n' +
    '.menu-level1 .mi{width:100%;padding:11px 0;text-align:center;color:rgba(255,255,255,.65);cursor:pointer;font-size:13px;transition:all .2s;border-left:3px solid transparent}\n' +
    '.menu-level1 .mi:hover{color:#fff;background:rgba(24,144,255,.15)}\n' +
    '.menu-level1 .mi.active{color:#fff;background:#1890ff;border-left-color:#1890ff;font-weight:500}\n' +
    '/* ===== 二级菜单 ===== */\n' +
    '.menu-level2{width:200px;min-width:200px;background:#fff;height:100vh;overflow-y:auto;border-right:1px solid #e8e8e8;padding:12px 0}\n' +
    '.menu-level2 .grp{margin-bottom:12px}\n' +
    '.menu-level2 .grp-title{padding:4px 20px 6px;font-size:13px;color:#b0b0b0;font-weight:400}\n' +
    '.menu-level2 .mi{padding:7px 20px 7px 32px;color:#333;cursor:pointer;font-size:14px;transition:color .2s}\n' +
    '.menu-level2 .mi:hover{color:#1890ff}\n' +
    '.menu-level2 .mi.active{color:#1890ff;font-weight:500}\n';
  document.head.appendChild(style);
})();

// ===== 计算项目根目录前缀 =====
function getMenuRoot() {
  var scripts = document.querySelectorAll('script[src]');
  for (var i = 0; i < scripts.length; i++) {
    var src = scripts[i].getAttribute('src') || '';
    if (src.indexOf('menu.js') !== -1) {
      var idx = src.lastIndexOf('menu.js');
      return src.substring(0, idx);
    }
  }
  return './';
}
var menuRoot = getMenuRoot();

// ===== 获取带前缀的URL =====
function prefixUrl(url) {
  return url ? menuRoot + url : '';
}

// ===== 检测当前激活的模块 =====
function detectActiveModule() {
  var href = window.location.href;
  // 解码URL（处理中文编码）
  try { href = decodeURIComponent(href); } catch(e) {}
  var path = href.replace(/[#?].*$/, '');

  // 首页检测
  if (path.indexOf('index.html') !== -1 && path.indexOf('index_') === -1) {
    return '首页';
  }
  if (path.indexOf('index_首页') !== -1) {
    return '首页';
  }

  // 检查每个模块的概览页
  for (var i = 0; i < menuConfig.level1.length; i++) {
    var item = menuConfig.level1[i];
    if (item.name === '首页') continue;
    if (item.url && path.indexOf(item.url) !== -1) {
      return item.name;
    }
  }

  // 检查二级菜单URL
  for (var modName in menuConfig.level2) {
    if (!menuConfig.level2.hasOwnProperty(modName)) continue;
    var groups = menuConfig.level2[modName];
    for (var g = 0; g < groups.length; g++) {
      var items = groups[g].items;
      for (var j = 0; j < items.length; j++) {
        if (items[j].url && path.indexOf(items[j].url) !== -1) {
          return modName;
        }
      }
    }
  }

  return '组织'; // 默认
}

var activeModule = detectActiveModule();

// ===== 构建菜单HTML =====
function buildMenuHtml() {
  // 一级菜单
  var html = '<div class="menu-level1">';
  html += '<div class="logo">HR系统</div>';
  for (var i = 0; i < menuConfig.level1.length; i++) {
    var item = menuConfig.level1[i];
    var cls = item.name === activeModule ? 'mi active' : 'mi';
    html += '<div class="' + cls + '" data-page="' + item.name + '">' + item.name + '</div>';
  }
  html += '</div>';

  // 二级菜单 - 只显示当前模块的（首页不显示）
  if (activeModule !== '首页') {
    html += '<div class="menu-level2">';
    var groups = menuConfig.level2[activeModule];
    if (groups && groups.length > 0) {
      for (var g = 0; g < groups.length; g++) {
        var group = groups[g];
        html += '<div class="grp"><div class="grp-title">' + group.title + '</div>';
        for (var j = 0; j < group.items.length; j++) {
          html += '<div class="mi" data-page="' + group.items[j].name + '">' + group.items[j].name + '</div>';
        }
        html += '</div>';
      }
    }
    html += '</div>';
  }
  return html;
}

// ===== 初始化菜单 =====
function initMenu() {
  var menuDiv = document.createElement('div');
  menuDiv.innerHTML = buildMenuHtml();

  var mainEl = document.querySelector('.main');
  if (mainEl) {
    while (menuDiv.firstChild) {
      document.body.insertBefore(menuDiv.firstChild, mainEl);
    }
  } else {
    while (menuDiv.firstChild) {
      document.body.insertBefore(menuDiv.firstChild, document.body.firstChild);
    }
  }

  highlightMenu();
  bindMenuEvents();
  loadMenuHtml();
}

// ===== 获取页面URL映射 =====
function getPageMap() {
  var map = {};
  // 一级菜单
  for (var i = 0; i < menuConfig.level1.length; i++) {
    var item = menuConfig.level1[i];
    map[item.name] = { nav: item.url ? prefixUrl(item.url) : '', raw: item.url || '' };
  }
  // 二级菜单
  for (var modName in menuConfig.level2) {
    if (!menuConfig.level2.hasOwnProperty(modName)) continue;
    var groups = menuConfig.level2[modName];
    for (var g = 0; g < groups.length; g++) {
      var items = groups[g].items;
      for (var j = 0; j < items.length; j++) {
        map[items[j].name] = { nav: items[j].url ? prefixUrl(items[j].url) : '', raw: items[j].url || '' };
      }
    }
  }
  return map;
}

// ===== 菜单高亮 =====
function highlightMenu() {
  var pageMap = getPageMap();
  var current = typeof currentPage !== 'undefined' ? currentPage : '';

  // 一级菜单高亮（已在 buildMenuHtml 中通过 activeModule 处理）
  var l1Items = document.querySelectorAll('.menu-level1 .mi');
  for (var i = 0; i < l1Items.length; i++) {
    l1Items[i].classList.remove('active');
    if (l1Items[i].getAttribute('data-page') === activeModule) {
      l1Items[i].classList.add('active');
    }
  }

  // 二级菜单高亮
  var l2Items = document.querySelectorAll('.menu-level2 .mi');
  var decodedHref = '';
  try { decodedHref = decodeURIComponent(window.location.href); } catch(e) { decodedHref = window.location.href; }
  for (var j = 0; j < l2Items.length; j++) {
    l2Items[j].classList.remove('active');
    var page = l2Items[j].getAttribute('data-page');
    var entry = pageMap[page];
    var urlToMatch = (entry && typeof entry === 'object') ? entry.raw : entry;
    if (urlToMatch && decodedHref.indexOf(urlToMatch) !== -1) {
      l2Items[j].classList.add('active');
    }
  }
}

// ===== 菜单点击导航 =====
function bindMenuEvents() {
  var pageMap = getPageMap();
  var allMi = document.querySelectorAll('.mi[data-page]');
  for (var k = 0; k < allMi.length; k++) {
    allMi[k].addEventListener('click', function() {
      var page = this.getAttribute('data-page');
      var entry = pageMap[page];
      var url = (entry && typeof entry === 'object') ? entry.nav : entry;
      if (!url) return;
      if (window.location.href.indexOf(url) !== -1) return;
      window.location.href = url;
    });
  }
}

// ===== 加载 menu.html（可选） =====
function loadMenuHtml() {
  try {
    var scripts = document.querySelectorAll('script[src]');
    var menuScriptSrc = '';
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].getAttribute('src') || '';
      if (src.indexOf('menu.js') !== -1) {
        menuScriptSrc = scripts[i].src;
        break;
      }
    }
    if (!menuScriptSrc) return;
    var lastSlash = menuScriptSrc.lastIndexOf('/');
    var menuDir = lastSlash >= 0 ? menuScriptSrc.substring(0, lastSlash + 1) : './';
    fetch(menuDir + 'menu.html')
      .then(function(r) { return r.text(); })
      .then(function(html) {
        var comment = document.createComment(' menu.html loaded from ' + menuDir + 'menu.html ');
        document.body.insertBefore(comment, document.body.firstChild);
      })
      .catch(function() {});
  } catch (e) {}
}

// ===== 菜单搜索 =====
var allMenuItems = [];
function buildMenuSearchIndex() {
  allMenuItems = [];
  var pageMap = getPageMap();
  for (var i = 0; i < menuConfig.level1.length; i++) {
    allMenuItems.push({ name: menuConfig.level1[i].name, path: '', url: menuConfig.level1[i].url });
  }
  for (var modName in menuConfig.level2) {
    if (!menuConfig.level2.hasOwnProperty(modName)) continue;
    var groups = menuConfig.level2[modName];
    for (var g = 0; g < groups.length; g++) {
      var items = groups[g].items;
      for (var j = 0; j < items.length; j++) {
        allMenuItems.push({ name: items[j].name, path: modName + ' / ' + groups[g].title, url: items[j].url });
      }
    }
  }
}

function onMenuSearch(val) {
  var box = document.getElementById('searchResults');
  if (!box) return;
  val = val.trim().toLowerCase();
  if (!val) { box.classList.remove('show'); return; }
  if (allMenuItems.length === 0) buildMenuSearchIndex();
  var results = [];
  for (var i = 0; i < allMenuItems.length; i++) {
    if (allMenuItems[i].name.toLowerCase().indexOf(val) !== -1) results.push(allMenuItems[i]);
  }
  if (results.length === 0) {
    box.innerHTML = '<div class="sr-empty">未找到相关菜单</div>';
  } else {
    var html = '';
    for (var j = 0; j < results.length; j++) {
      var r = results[j];
      var onclick = r.url ? 'onclick="window.location.href=\'' + r.url + '\'"' : '';
      html += '<div class="sr-item" ' + onclick + '>' + r.name + '<span class="sr-path">' + r.path + '</span></div>';
    }
    box.innerHTML = html;
  }
  box.classList.add('show');
}

// ===== 自动初始化 =====
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMenu);
} else {
  initMenu();
}
