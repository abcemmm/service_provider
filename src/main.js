import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import axios from "axios";
import ElEMENT from "element-ui";
import store from "./store/store.js";
// import VueI18n from 'vue-i18n';
// import { messages } from './components/common/i18n';
// import 'element-ui/lib/theme-chalk/index.css'; // 默认主题
// import '../static/css/theme-green/index.css';       // 浅绿色主题
import "./assets/css/icon.css";
import "./assets/css/whole.less";
import "./components/common/directives";
import "babel-polyfill";
import JSEncrypt from "jsencrypt/bin/jsencrypt";
import drag from "@/config/drag";
import htmlToPdf from "@/config/htmlToPdfs";
import $ from "jquery";
import VueQriously from "vue-qriously";
Vue.use(VueQriously);
let Base64 = require("js-base64").Base64;
Vue.config.productionTip = false;
Vue.use(htmlToPdf);
Vue.prototype.$ = $;

// Vue.use(VueI18n);
Vue.use(ElEMENT, {
  size: "small",
});

// 默认文本信息
const API = require("./config/text_list");
Vue.prototype.TEXT = API;

Vue.prototype.axios = axios;
function Trim(str) {
  var strs = str.toString();
  strs = strs.replace(/^\s+|\s+$/gm, "");
  strs = strs.replace(/&/g, "%26");
  return strs;
}
Vue.prototype.trim = function(str) {
  var strs = str.toString();
  strs = strs.replace(/^\s+|\s+$/gm, "");
  strs = strs.replace(/&/g, "%26");
  strs = strs.replace(/"/g, "");
  strs = strs.replace(/'/g, "");
  return strs;
};
Vue.prototype.encode = function(json) {
  var tmps = [];
  for (var key in json) {
    tmps.push(key + "=" + Trim(json[key]));
  }
  return tmps.join("&");
};
Vue.prototype.timestampToTime3 = function(timestamp) {
  var date = new Date(timestamp * 1000);
  var Y = date.getFullYear() + " 年 ";
  var M = (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + " 月 ";
  var D = date.getDate() < 10 ? "0" + date.getDate() + " " : date.getDate() + " ";
  return Y + M + D + " 日 ";
};
// Vue.prototype.axios = axios;
import { post, fetch, patch, put, del, posts, fetchs, fetchss, dels, patchs, puts, postss, postsss } from "@/config/http";
//定义全局变量
//Vue.prototype.$got=got;
Vue.prototype.$post = post;
Vue.prototype.$posts = posts;
Vue.prototype.$postss = postss;
Vue.prototype.$postsss = postsss;
Vue.prototype.$fetch = fetch;
Vue.prototype.$fetchs = fetchs;
Vue.prototype.$fetchss = fetchss;
Vue.prototype.$patch = patch;
Vue.prototype.$patchs = patchs;
Vue.prototype.$put = put;
Vue.prototype.$del = del;
Vue.prototype.$dels = dels;
Vue.prototype.$puts = puts;
// const i18n = new VueI18n({
//     locale: 'zh',
//     messages
// })

//使用钩子函数对路由进行权限跳转
router.beforeEach((to, from, next) => {
  const role = sessionStorage.getItem("tokens");
  if (!role && to.path !== "/login") {
    next("/login");
  } else {
    next();
  }
});
Vue.prototype.timestampToTime = function(timestamp) {
  if (timestamp == 0 || timestamp == null) {
    return "";
  } else {
    var date = new Date(timestamp * 1000);
    var Y = date.getFullYear() + "-";
    var M = (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "-";
    var D = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
    return Y + M + D;
  }
};
Vue.prototype.timestampToTime2 = function(timestamp) {
  if (timestamp == 0 || timestamp == null) {
    return "";
  } else {
    var date = new Date(timestamp * 1000);
    var Y = date.getFullYear() + "-";
    var M = (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "-";
    var D = date.getDate() < 10 ? "0" + date.getDate() + " " : date.getDate() + " ";
    var H = date.getHours() + ":";
    var M2 = (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":";
    var S = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
    return Y + M + D + H + M2 + S;
  }
};

Vue.prototype.fixed = function(num) {
  var decimal = 2;
  var numbers = "";
  // 保留几位小数后面添加几个0
  for (var i = 0; i < decimal; i++) {
    numbers += "0";
  }
  var s = 1 + numbers;
  // 如果是整数需要添加后面的0
  var spot = "." + numbers;
  // Math.round四舍五入
  //  parseFloat() 函数可解析一个字符串，并返回一个浮点数。
  var value = Math.round(parseFloat(num) * s) / s;
  // 从小数点后面进行分割
  var d = value.toString().split(".");
  if (d.length == 1) {
    value = value.toString() + spot;
    return value;
  }
  if (d.length > 1) {
    if (d[1].length < 2) {
      value = value.toString() + "0";
    }
    return value;
  }
};
Vue.prototype.documentCopy = function(text) {
  window.event ? (window.event.cancelBubble = true) : e.stopPropagation();
  if (text == "" || text == null) {
    this.$message.error("复制失败");
    return false;
  }
  var textareaEl = document.createElement("textarea");
  textareaEl.value = text;
  document.body.appendChild(textareaEl);
  textareaEl.select();
  var res = document.execCommand("copy");
  document.body.removeChild(textareaEl);
  // console.log(res);
  if (res) {
    this.$message.success("复制成功");
  } else {
    this.$message.error("复制失败");
  }
};
// 保留自定义小数
Vue.prototype.fixeds = function(num, count) {
  var decimal = 2;
  if (count == undefined || count == null) {
    decimal = 2;
  } else {
    decimal = count;
  }
  var numbers = "";
  // 保留几位小数后面添加几个0
  for (var i = 0; i < decimal; i++) {
    numbers += "0";
  }
  var s = 1 + numbers;
  // 如果是整数需要添加后面的0
  var spot = "." + numbers;
  // Math.round四舍五入
  //  parseFloat() 函数可解析一个字符串，并返回一个浮点数。
  var value = Math.round(parseFloat(num) * s) / s;
  // 从小数点后面进行分割
  var d = value.toString().split(".");
  if (d.length == 1) {
    value = value.toString() + spot;
    return value;
  }
  if (d.length > 1) {
    if (d[1].length < 2) {
      value = value.toString() + "0";
    }
    return value;
  }
};
Vue.prototype.FomatFloat = function(num, n) {
  //num为传入的值，n为保留的小数位
  //返回一个n位小数的字符串
  num = parseFloat(num); //将传递来的值转换为浮点型
  var number = 0;
  if (isNaN(num)) {
    //判断传递来的值是否是 NaN
    number += ".";
    while (number.length < 2 + n) {
      number += "0";
    }
    return number;
  }
  //Math.round(x);给定数字的值四舍五入到最接近的整数
  //Math.pow(x,y);x的y次幂
  number = Math.round(num * Math.pow(10, n)) / Math.pow(10, n); //n幂
  number = number.toString();
  //a.indexOf(x,y);返回x值在a字符串值中从y位置开始检索首次出现的位置
  var numLength = number.indexOf(".");
  //判断传递的值是整数增加小数点再补"0"
  if (numLength < 0) {
    numLength = number.length;
    number += ".";
  }
  //不足n位小数的，循环补"0"
  while (number.length <= numLength + n) {
    number += "0";
  }
  return number;
};

// 新建 详情等打开新页面操作
Vue.prototype.openNew = function(name, url, num, id) {
  var flag = false;
  var breads = [];
  var route = [];
  route = JSON.parse(JSON.stringify(store.state.route));
  breads = JSON.parse(JSON.stringify(store.state.bread));
  breads.push(name + num);
  if (store.state.pages.length === 0) {
    this.$store.commit("addPage", {
      n: name + num,
      u: url + id,
      b: breads,
      r: route,
    });
    this.$router.push(url + id);
  } else {
    for (let i = 0; i < store.state.pages.length; i++) {
      if (name + num === store.state.pages[i].n) {
        flag = true;
        this.$router.push(url + id);
      }
    }
    if (flag === false) {
      if (store.state.pages.length === 10) {
        this.$notify({
          title: "提示",
          message: "当前已打开10个窗口",
          type: "warning",
        });
        this.$router.push(store.state.pages[store.state.pages.length - 1].u);
        this.$store.commit("clearBread", store.state.pages[store.state.pages.length - 1].b);
        this.$store.commit("clearRoute", store.state.pages[store.state.pages.length - 1].r);
      } else {
        this.$store.commit("addPage", {
          n: name + num,
          u: url + id,
          b: breads,
          r: route,
        });
        this.$router.push(url + id);
      }
    }
  }
};
// 金额转大写
Vue.prototype.convertCurrency = function(money) {
  //汉字的数字
  var cnNums = new Array("零", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖");
  //基本单位
  var cnIntRadice = new Array("", "拾", "佰", "仟");
  //对应整数部分扩展单位
  var cnIntUnits = new Array("", "万", "亿", "兆");
  //对应小数部分单位
  var cnDecUnits = new Array("角", "分", "毫", "厘");
  //整数金额时后面跟的字符
  var cnInteger = "整";
  //整型完以后的单位
  var cnIntLast = "元";
  //最大处理的数字范围 999999999999999.9999
  //金额整数部分
  var integerNum;
  //金额小数部分
  var decimalNum;
  //输出的中文金额字符串
  var chineseStr = "";
  //分离金额后用的数组，预定义
  var parts;

  if (money == "") {
    return "";
  }

  money = parseFloat(money);
  let moneyStr = ("" + money).split(".");
  if (money > 999999999999999.9999 || (moneyStr.length > 1 && moneyStr[1].length > 4)) {
    throw "超出最大处理数字";
  }
  if (money == 0) {
    chineseStr = cnNums[0] + cnIntLast + cnInteger;
    return chineseStr;
  }

  //转换为字符串
  money = money.toString();
  if (money.indexOf(".") == -1) {
    integerNum = money;
    decimalNum = "";
  } else {
    parts = money.split(".");
    integerNum = parts[0];
    decimalNum = parts[1].substr(0, 4);
  }

  //获取整型部分转换
  if (parseInt(integerNum, 10) > 0) {
    var zeroCount = 0;
    var IntLen = integerNum.length;
    for (var i = 0; i < IntLen; i++) {
      var n = integerNum.substr(i, 1);
      var p = IntLen - i - 1;
      var q = p / 4;
      var m = p % 4;
      if (n == "0") {
        zeroCount++;
      } else {
        if (zeroCount > 0) {
          chineseStr += cnNums[0];
        }
        //归零
        zeroCount = 0;
        chineseStr += cnNums[parseInt(n)] + cnIntRadice[m];
      }
      if (m == 0 && zeroCount < 4) {
        chineseStr += cnIntUnits[q];
      }
    }
    chineseStr += cnIntLast;
  }

  //小数部分
  if (decimalNum != "") {
    var decLen = decimalNum.length;
    for (var i = 0; i < decLen; i++) {
      var n = decimalNum.substr(i, 1);
      if (n != "0") {
        chineseStr += cnNums[Number(n)] + cnDecUnits[i];
      } else {
        chineseStr += cnNums[Number(n)] + cnDecUnits[i];
      }
    }
  }

  if (chineseStr == "") {
    chineseStr += cnNums[0] + cnIntLast + cnInteger;
  } else if (decimalNum == "") {
    chineseStr += cnInteger;
  }

  return chineseStr;
};


function getLatestToken() {
  try {
    return sessionStorage.getItem("tokens") || "";
  } catch (e) {
    return "";
  }
}

function resetDifyConversationStorage() {
  try {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;
      if (/dify|chatbot|conversation/i.test(key)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));

    const ssKeysToRemove = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (!key) continue;
      if (/dify|chatbot|conversation/i.test(key)) {
        ssKeysToRemove.push(key);
      }
    }
    ssKeysToRemove.forEach((k) => sessionStorage.removeItem(k));
  } catch (e) {
    // noop
  }
}

function cleanupDify() {
  try {
    if (window.difyChatbot) {
      if (window.difyChatbot.destroy) {
        window.difyChatbot.destroy();
      }
      if (window.difyChatbot.unmount) {
        window.difyChatbot.unmount();
      }
      delete window.difyChatbot;
    }
    if (window.embedChatbot) {
      delete window.embedChatbot;
    }
    const selectors = [
      '#dify-chatbot-bubble-button',
      '[id*="dify-chatbot"]',
      '[class*="dify-chatbot"]',
      'iframe[src*="dify"]',
    ];
    selectors.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => element.remove());
    });
    const script = document.getElementById("dify-chatbot-script");
    if (script) {
      script.remove();
    }
  } catch (e) {
    // noop
  }
}

function ensureDifyConfigObject() {
  if (!window.difyChatbotConfig) {
    window.difyChatbotConfig = {};
  }
  if (!window.difyChatbotConfig.inputs) {
    window.difyChatbotConfig.inputs = {};
  }
}

function reinitDifyIfTokenChanged() {
  try {
    ensureDifyConfigObject();
    const currentToken = getLatestToken();
    const configToken = window.difyChatbotConfig.inputs.token || "";
    if (currentToken !== configToken) {
      window.difyChatbotConfig.inputs.token = currentToken;
      resetDifyConversationStorage();
      cleanupDify();
      loadDifyScript();
    }
  } catch (e) {
    // noop
  }
}

function initDifyChatbot() {
  // console.log("开始全局初始化 Dify 聊天机器人...");

  // 配置聊天机器人参数
  window.difyChatbotConfig = {
    token: "YFphdsFORGeENgZ6",
    baseUrl: "https://dify.shencaizhilian.com",
    isDev: false,
    containerProps: {
      style: {
        "--dify-chatbot-bubble-button-bg-color": "#1a43a9",
        "--dify-chatbot-bubble-button-right": "20px",
        "--dify-chatbot-bubble-button-bottom": "20px",
      },
    },
    systemVariables: {
      // user_id: 'YOU CAN DEFINE USER ID HERE',
      // conversation_id: 'YOU CAN DEFINE CONVERSATION ID HERE, IT MUST BE A VALID UUID',
    },
    inputs: {
      token: getLatestToken(),
    },
  };

  loadDifyScript();
}

function loadDifyScript() {
  // 检查是否已经加载过脚本
  if (document.getElementById("dify-chatbot-script")) {
    // console.log("Dify 脚本已存在");
    return;
  }

  const script = document.createElement("script");
  script.id = "dify-chatbot-script";
  script.src = "https://dify.shencaizhilian.com/embed.min.js";
  script.async = true;

  script.onload = () => {
    console.log("Dify 聊天机器人全局加载成功");
    // 脚本加载成功后，设置路由监听和初始状态检查
    // 确保脚本加载后立即对齐最新的 token
    reinitDifyIfTokenChanged();
    setupChatbotVisibility();
  };

  script.onerror = () => {
    console.error("Dify 聊天机器人全局加载失败");
  };

  document.head.appendChild(script);
}

// 设置聊天机器人显示/隐藏逻辑
function setupChatbotVisibility() {
  // 检查当前路由并设置初始显示状态
  // 进入前，确保 token 同步；如 token 变化会自动清理历史会话
  reinitDifyIfTokenChanged();
  checkAndToggleChatbot();
  
  // 监听路由变化
  router.afterEach((to, from) => {
    // 路由变化后检查并切换聊天机器人显示状态
    setTimeout(() => {
      // 若账号切换导致 token 变化，则清理历史会话并重建 Dify 实例
      reinitDifyIfTokenChanged();
      checkAndToggleChatbot();
    }, 100); // 延迟一下确保DOM更新
  });
}

// 检查当前路由并切换聊天机器人显示状态
function checkAndToggleChatbot() {
  const currentPath = router.currentRoute.path;
  const chatbotButton = document.getElementById('dify-chatbot-bubble-button');
  
  if (chatbotButton) {
    if (currentPath === '/login') {
      chatbotButton.style.display = 'none';
    } else {
      chatbotButton.style.display = 'block';
    }
  } else {
    // 如果按钮还没有生成，稍后再试
    setTimeout(() => {
      checkAndToggleChatbot();
    }, 500);
  }
}
initDifyChatbot();


new Vue({
  router,
  store,
  JSEncrypt,
  // i18n,
  render: (h) => h(App),
}).$mount("#app");
