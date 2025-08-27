<template>
  <div class="manage">
    <div class="head">
      <div class="logo">
        <img src="../../img/log@2x.png" alt="" />
      </div>
      <div class="service_name">
        {{ service_name }}
      </div>
      <div class="head_right">
        <div class="half"></div>
        <div class="pic">
          <img src="../../img/user.png" alt="" />
        </div>
        <div class="user">
          <p>{{ username }},欢迎来到全国合作伙伴管理系统</p>
        </div>

        <!-- 消息 -->
        <el-dropdown class="fudong" divided placement="bottom">
          <el-badge :value="news_count" class="item">
            <span class="newicon"><i class="el-icon-message-solid"></i></span>
          </el-badge>
          <el-dropdown-menu slot="dropdown" class="gaikuan">
            <el-dropdown-item v-for="(item, index) in news_list" :key="index" @click.native="message(index, row)" v-show="news_list.length != 0">
              <div>
                <div class="wid200">{{ item.created_at }}</div>
                <div class="wid200">{{ item.data.message }}</div>
              </div>
            </el-dropdown-item>
            <el-dropdown-item @click.native="message(index, row)" v-show="news_list.length == 0">
              <div>
                <div class="wid200" style="text-align:center">暂无消息</div>
                <div class="wid200"></div>
                <div class="wid200"></div>
                <div class="wid200"></div>
                <div class="wid200"></div>
                <div class="wid200"></div>
              </div>
            </el-dropdown-item>
            <el-dropdown-item command="1" @click.native="message(index, row)" class="more">
              查看更多
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
        <!-- 消息 -->
        <div class="out" @click="help">
          <i class="el-icon-question"></i>
          <span>帮助文档</span>
        </div>
        <div class="out" @click="logout">
          <img src="../../img/out.png" alt="" />
          <span>退出系统</span>
        </div>
        <!-- 切换 -->
        <!-- <div class="out out-style">
          <Isolation></Isolation>
        </div> -->
      </div>
    </div>
    <div class="left" v-bind:style="{ height: screenHeight - 51 + 'px' }">
      <div class="part" v-bind:class="flag[index] == 1 ? 'active' : ''" v-for="(item,index) in serviceMenu" :key="index" @click="workbench(item.route)">
        <p>
          <svg class="icon" aria-hidden="true">
            <use :xlink:href=(item.iconfont) />
          </svg>
        </p>
        <p>
          {{item.name}}
        </p>
        <div class="hideDiv">
          <ul v-for="(item2,index2) in item.children" :key="index2">
            <li @click="open(item2.route,index)">{{item2.name}}</li>
          </ul>
        </div>
      </div>

      <!-- <div class="part" v-bind:class="flag[1] == 1 ? 'active' : ''" @click="test">
        <p>
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-shezhi" />
          </svg>
        </p>
        <p>
          商品管理
        </p>
        <div class="hideDiv">
          <ul>
            <li @click="open('/goodlist', 1)">商品列表</li>
            <li @click="open('/government', 1)">政采商品</li>
            <li @click="open('/newProduct', 1)">新增商品</li>
            <li @click="open('/jwgoodlist', 1)">政采商品审核列表</li>
          </ul>
        </div>
      </div> -->
      <!-- <div class="part" v-bind:class="flag[2] == 1 ? 'active' : ''">
        <p>
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-web-icon-" />
          </svg>
        </p>
        <p>
          集采商品
        </p>
        <div class="hideDiv">
          <ul>
            <li @click="open('/commoditypool', 2)">集采商品池</li>
            <li @click="open('/ddhz', 2)">采购订单</li>
          </ul>
        </div>
      </div>

      <div class="part" v-bind:class="flag[4] == 1 ? 'active' : ''">
        <p>
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-xiaoxi" />
          </svg>
        </p>
        <p>
          订单管理
        </p>
        <div class="hideDiv">
          <ul>
            <li @click="open('/creatorder', 4)">创建订单</li>
            <li @click="open('/statisticaltable', 4)">申合信销售单</li>
            <li @click="open('/tablecompany', 4)">申合信采购单</li>
            <li @click="open('/draftlist', 4)">草稿单</li>
            <li @click="open('/recycle', 4)">回收站</li>
          </ul>
        </div>
      </div>
     
      <div class="part" v-bind:class="flag[5] == 1 ? 'active' : ''">
        <p>
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-yly_dingdan" />
          </svg>
        </p>
        <p>
          财务管理
        </p>
        <div class="hideDiv">
          <ul>
          
            <li @click="open('/payment', 5)">付款单</li>
            <li @click="open('/invoiceList', 5)">申合信进项票</li>
            <li @click="open('/applicationForm', 5)">申合信销项票</li>
            <li @click="open('/receivable', 5)">待回款订单列表</li>
   
          </ul>
        </div>
      </div>
      <div class="part" v-bind:class="flag[7] == 1 ? 'active' : ''">
        <p>
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-yly_dingdan" />
          </svg>
        </p>
        <p>
          军网
        </p>
        <div class="hideDiv">
          <ul>
            <li @click="open('/report', 7)">报备</li>
            <li @click="open('/jwshoplist', 7)">军网商品报价</li>
            <li @click="open('/optionalGoods', 7)">推送商品列表</li>
            <li @click="open('/jwshopapprovallist', 7)">商品审批</li>
          </ul>
        </div>
      </div>

      <div class="part" v-bind:class="flag[6] == 1 ? 'active' : ''">
        <p>
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-yly_dingdan" />
          </svg>
        </p>
        <p>
          系统管理
        </p>
        <div class="hideDiv">
          <ul>
            <li @click="open('/username', 6)">用户管理</li>
          </ul>
        </div>
      </div>
      <div class="part" v-bind:class="flag[8] == 1 ? 'active' : ''">
        <p>
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-yly_dingdan" />
          </svg>
        </p>
        <p>
          签约管理
        </p>
        <div class="hideDiv">
          <ul>
            <li @click="open('/recordSigning', 8)">签约记录</li>
          </ul>
        </div>
      </div>
      <div class="part" v-bind:class="flag[9] == 1 ? 'active' : ''">
        <p>
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-yly_dingdan" />
          </svg>
        </p>
        <p>
          客户管理
        </p>
        <div class="hideDiv">
          <ul>
            <li @click="open('/customer', 9)">新建客户</li>
            <li @click="open('/customerList', 9)">客户列表</li>
          </ul>
        </div>
      </div> -->
    </div>
    <div class="right" v-bind:style="{
        width: screenWidth + 'px',
        height: screenHeight - 51 + 'px',
      }">
      <!-- 消息滚动区域 -->
      <!-- <div class="main-new">
        <div class="new-pic">
          <img src="../../img/new.png" alt="" />
          <span>消息滚动，您有一条饿了么订单待处理</span>
        </div>
      </div> -->
      <!-- 消息滚动区域 -->
      <keep-alive :include="tagsList">
        <router-view></router-view>
      </keep-alive>
    </div>
  </div>
</template>

<script>
import "./iconfont.js";
import Isolation from "@/components/common/isolation";

export default {
  components: {
    Isolation,
  },
  data() {
    return {
      screenWidth: document.body.clientWidth - 121,
      screenHeight: document.body.clientHeight,
      username: "",
      service_name: "",
      tagsList: [
        "statisticaltable",
        "tablecompany",
        "draftlist",
        "recycle",
        "receipt",
        "payment",
        "invoiceList",
        "applicationForm",
        "goodlist",
        "commoditypool",
      ],
      serviceMenu: "",
    };
  },
  methods: {
    workbench(route) {
      if (route == "/workbench") {
        this.open("/workbench", "0");
      }
    },
    push() {
      var url = "https://plat.shenhexin.com?token=";
      window.open(url + sessionStorage.getItem("token"));
    },
    message() {
      this.$router.push("/message");
      var flag = [0, 0, 0, 0, 0, 0, 0];
      this.$store.commit("add_workflag", flag);
    },
    // 自适应rem
    // 点击菜单
    open(row, index) {
      if (row == "/ddhz") {
        this.$store.commit("add_quality_type", 1);
      }
      this.$router.push(row);
      var flag = [0, 0, 0, 0, 0, 0, 0];
      flag[index] = 1;
      this.$store.commit("add_workflag", flag);
    },
    // 退出登录
    logout() {
      sessionStorage.clear();
      localStorage.clear();
      this.$router.push("/");
    },
    help() {
      window.open("/#/helpcontent/2/1");
    },
    none() {
      this.$notify.info({
        title: "提示",
        message: "正在开发,敬请期待",
      });
    },
    // checkUserAndRedirect() {
    //   if (this.$route.path == '/manage' && sessionStorage.tokenss) {
    //     try {
    //       var token = sessionStorage.tokens,
    //         tokens = token.split("."),
    //         payload = tokens[1],
    //         decodePayload = JSON.parse(Base64.decode(payload));
    //       console.log(decodePayload);
          
    //       // 检查是诚合致远用户ID，不显示manage页面，直接跳转推送商品列表页
    //       if (decodePayload.shx_id == '200814846' || decodePayload.shx_id == '200810189') {
    //         this.$nextTick(() => {
    //           this.$router.replace('/PushProducts');
    //         });
    //       }
    //     } catch (error) {
    //       console.error('Token解析失败:', error);
    //     }
    //   }
    // },
    refreshPageWithDify() {
      // console.log("开始刷新页面并重新初始化Dify");
      
      // 先清理Dify
      this.cleanupDify();
      
      // 延迟刷新，确保清理完成
      setTimeout(() => {
        window.location.reload();
      }, 500);
    },
  
    // 清理Dify实例
    cleanupDify() {
      try {
        // console.log("开始清理Dify实例...");/
        
        // 移除Dify实例
        if (window.difyChatbot) {
          if (window.difyChatbot.destroy) {
            window.difyChatbot.destroy();
            // console.log("调用destroy方法");
          }
          if (window.difyChatbot.unmount) {
            window.difyChatbot.unmount();
            // console.log("调用unmount方法");
          }
          delete window.difyChatbot;
          // console.log("删除difyChatbot实例");
        }
        
        // 清理全局函数
        if (window.embedChatbot) {
          delete window.embedChatbot;
          // console.log("删除embedChatbot函数");
        }
        
        // 移除所有Dify相关的DOM元素
        const selectors = [
          '#dify-chatbot-bubble-button',
          '[id*="dify-chatbot"]',
          '[class*="dify-chatbot"]',
          'iframe[src*="dify"]'
        ];
        
        selectors.forEach(selector => {
          const elements = document.querySelectorAll(selector);
          elements.forEach(element => {
            element.remove();
            // console.log("移除元素:", selector);
          });
        });
        
        // 移除脚本标签
        const script = document.getElementById("dify-chatbot-script");
        if (script) {
          script.remove();
        }
        
        // console.log("Dify清理完成，准备刷新页面");
      } catch (error) {
        // console.error("清理Dify时出错:", error);
      }
    },
    
    // 智能刷新：只在需要时刷新
    smartRefresh() {
      const currentToken = sessionStorage.getItem("tokens");
      const configToken = window.difyChatbotConfig.inputs.token;
      
      if (currentToken !== configToken) {
        // console.log("Token不匹配，需要刷新chatbot配置");
        this.updateChatbotToken(currentToken);
      } else {
        // console.log("Token匹配，无需刷新");
      }
    },

    // 更新 chatbot token 配置
    updateChatbotToken(newToken) {
      try {
        // 更新全局配置中的 token
        if (window.difyChatbotConfig) {
          window.difyChatbotConfig.inputs.token = newToken;
          console.log("已更新 chatbot token 配置");
        }
        
        // 清理旧的会话状态，避免 "Conversation Not Exists" 错误
        this.cleanupDifySession();
        
        // 重新初始化 chatbot 实例
        this.reinitializeChatbot();
      } catch (error) {
        console.error("更新 chatbot token 时出错:", error);
        // 如果更新失败，回退到页面刷新
        this.refreshPageWithDify();
      }
    },

    // 清理 Dify 会话状态
    cleanupDifySession() {
      try {
        // 清理 localStorage 中的会话相关数据
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && (key.includes('dify') || key.includes('conversation'))) {
            keysToRemove.push(key);
          }
        }
        keysToRemove.forEach(key => localStorage.removeItem(key));
        
        // 清理 sessionStorage 中的会话相关数据
        const sessionKeysToRemove = [];
        for (let i = 0; i < sessionStorage.length; i++) {
          const key = sessionStorage.key(i);
          if (key && (key.includes('dify') || key.includes('conversation'))) {
            sessionKeysToRemove.push(key);
          }
        }
        sessionKeysToRemove.forEach(key => sessionStorage.removeItem(key));
        
        console.log("已清理 Dify 会话状态");
      } catch (error) {
        console.error("清理 Dify 会话状态时出错:", error);
      }
    },

    // 重新初始化 chatbot
    reinitializeChatbot() {
      try {
        // 先清理现有实例
        this.cleanupDify();
        
        // 等待清理完成后重新初始化
        setTimeout(() => {
          if (window.initDifyChatbot && typeof window.initDifyChatbot === 'function') {
            window.initDifyChatbot();
            console.log("重新初始化 chatbot 成功");
          } else {
            console.warn("initDifyChatbot 函数不存在，回退到页面刷新");
            this.refreshPageWithDify();
          }
        }, 100);
      } catch (error) {
        console.error("重新初始化 chatbot 时出错:", error);
        this.refreshPageWithDify();
      }
    }
  },
  computed: {
    news_count() {
      return this.$store.state.news_count;
    },
    news_list() {
      return this.$store.state.news_list;
    },
    flag() {
      return this.$store.state.workflag;
    },
  },
  // watch: {
  //   '$route': {
  //     handler(to, from) {
  //       this.checkUserAndRedirect();
  //     },
  //     immediate: true // 组件创建时立即执行
  //   }
  // },
  created() {
  },
  mounted() {
    const loading = this.$loading({
      lock: true,
      text: "Loading",
      spinner: "el-icon-loading",
      background: "rgba(0, 0, 0, 0.9)",
    });
    
    var serviceMenu = localStorage.getItem("serviceMenu");
    this.serviceMenu = JSON.parse(serviceMenu);
    const that = this;
    var heights = document.body.clientHeight;
    this.$store.commit("height", heights);
    window.onresize = () => {
      return (() => {
        this.screenWidth = document.body.clientWidth - 121;
        this.screenHeight = document.body.clientHeight;
        var heights = document.body.clientHeight;
        this.$store.commit("height", heights);
        this.$store.commit("width", document.body.clientWidth);
      })();
    };
    var token = sessionStorage.tokens,
      tokens = token.split("."),
      payload = tokens[1],
      decodePayload = JSON.parse(Base64.decode(payload));
    this.username = decodePayload.username;
    this.service_name = decodePayload.company_name;
    // this.$store.commit("get_supplier_id", decodePayload.supplier_id);
    sessionStorage.setItem("service_id", decodePayload.company_id);
    sessionStorage.setItem("service_name", decodePayload.company_name);
    sessionStorage.setItem("username", decodePayload.username);
    sessionStorage.setItem("affairs_id", decodePayload.affairs_id);
    sessionStorage.setItem("supplier_id", decodePayload.supplier_id);
    sessionStorage.setItem("is_finance_mode", decodePayload.is_finance_mode);
    this.$fetchs(
      "/api/wechat/getAccessToken?user_id=" + decodePayload.affairs_id
    ).then((res) => {
      sessionStorage.setItem("tokenss", res[0].access_token);
      var token2 = res[0].access_token,
        tokens2 = token2.split("."),
        payload2 = tokens2[1],
        decodePayload2 = JSON.parse(Base64.decode(payload2));
      sessionStorage.setItem("admin_id", decodePayload2.admin_id);
      this.smartRefresh();
      loading.close();
      // if (decodePayload.shx_id == '200814846' && this.$route.path == '/manage') {
      //   this.$router.push('/PushProducts');
      // }
    });
    // window.onload = function () {
    //   that.$router.push("/manage");
    // };
  },
};
</script>


<style lang="less" scoped>
.fudong {
  float: left;
  font-size: 18px;
  height: 50px;
  line-height: 50px;
  padding: 0 15px;
}

.gaikuan {
  position: relative;

  .wid200 {
    width: 200px;
    height: 25px;
    line-height: 25px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
}

.more {
  width: 100%;
  text-align: center;
}

.manage {
  width: 100%;
  height: 100%;
  // position: fixed;
  overflow: hidden;

  .icon {
    width: 1.5rem;
    height: 1.5rem;
    vertical-align: -0.15em;
    fill: currentColor;
    overflow: hidden;
  }

  .head {
    height: 50px;
    width: 100%;
    background: white;
    .service_name {
      position: absolute;
      left: 140px;
      top: 18px;
      font-size: 14px;
      font-weight: 600;
      color: #1a43a9;
    }
    .logo {
      width: 140px;
      height: 50px;
      padding-top: 15px;
      padding-left: 20px;

      img {
        width: 80%;
      }
    }

    > span {
      position: absolute;
      top: 0;
      right: 60px;
      height: 50px;
      line-height: 50px;
      color: white;
    }

    .butGroup {
      position: absolute;
      top: 0;
      right: 0;
      font-size: 0;
      height: 50px;
      background: #4076ca;

      .username {
        padding: 0 7px;
        background-color: #374355;
        height: 42px;
        color: white;
        line-height: 42px;
        display: inline-block;
        font-weight: bold;
        font-size: 0;

        label {
          font-size: 14px;
          color: white;
        }
      }

      .butItem {
        height: 50px;
        width: 50px;
        background-color: #0c47a5;
        border-color: transparent;
        margin-left: 0;
        border-radius: 0;
        vertical-align: top;

        i {
          font-size: 0;
        }
      }

      .iconft {
        background: url(../../img/user.png) no-repeat center center;
      }

      .out {
        float: left;
        background: url(../../img/out.png) no-repeat center center;
      }
    }

    .head_right {
      // width: 575px;
      height: 50px;
      background: #1a43a9;
      position: absolute;
      right: 0;
      top: 0;
      padding-right: 20px;

      .half {
        width: 0;
        height: 0;
        border-left: 30px solid white;
        border-bottom: 50px solid transparent;
        float: left;
      }

      .pic {
        float: left;
        padding: 10px 10px;

        img {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          vertical-align: middle;
        }
      }

      .user {
        float: left;

        p {
          line-height: 50px;
          font-size: 12px;
          color: white;
        }
      }

      .newicon {
        float: left;
        cursor: pointer;

        .el-icon-message-solid {
          color: #fff;
          font-size: 16px;
        }
      }
      .out-style {
        padding-top: 3px !important;
      }
      .out {
        float: left;
        width: 88px;
        padding: 10px 0 10px 0px;
        // margin-left: 10px;
        cursor: pointer;

        img {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          vertical-align: middle;
        }

        i {
          width: 30px;
          height: 30px;
          font-size: 16px;
          line-height: 30px;
          text-align: center;
          color: white;
          border-radius: 50%;
          vertical-align: middle;
        }

        span {
          font-size: 12px;
          color: white;
          vertical-align: middle;
        }
      }
    }
  }

  // 消息滚动样式
  .main-new {
    padding-top: 10px;
    font-size: 12px;

    img {
      width: 17px;
      height: 17px;
      vertical-align: middle;
    }

    .new-pic {
      text-align: center;
      color: rgb(90, 90, 90);
    }
  }

  .left {
    width: 250px;
    height: 100%;
    float: left;
    background: #f6f5fa;
    padding: 20px;
    overflow: auto;

    .part {
      width: 100px;
      height: 70px;
      border-radius: 4px;
      background: white;
      cursor: pointer;
      padding: 15px 0;
      margin-bottom: 15px;
      position: relative;

      p {
        text-align: center;
        font-size: 14px;
        line-height: 20px;
      }

      .hideDiv {
        position: absolute;
        padding: 0 10px;
        top: 0;
        left: 100px;
        z-index: 10000;
        border-radius: 4px;
        display: none;

        ul {
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0px 0px 10px 0px rgba(26, 67, 169, 0.1);

          li {
            width: 120px;
            height: 40px;
            line-height: 40px;
            text-align: center;
            list-style: none;
            background: white;
            font-size: 12px;
            color: #333;
          }

          li:hover {
            background: #1a43a9;
            color: white;
          }
        }
      }
    }

    .active {
      background: #1a43a9;
      color: white;
    }

    .part:hover {
      background: #4667b9;

      p {
        color: white;
      }

      .hideDiv {
        display: block;
      }
    }
  }

  .left::-webkit-scrollbar {
    display: none;
  }

  .right {
    position: absolute;
    right: 0px;
    bottom: 0px;
    overflow: auto;
    // margin-top: 40px;
  }

  .right::-webkit-scrollbar {
    display: none;
  }
}
</style>

<style lang="less">
.manage {
  .el-menu {
    border-right: none;
  }

  .el-submenu .el-menu-item {
    min-width: 140px;
  }
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
  background-color: #fff;
}

::-webkit-scrollbar-thumb {
  // border-radius:5px;
  -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
  background-color: rgba(215, 234, 255, 0.3);
  border-radius: 5px;
}

.el-badge__content.is-fixed {
  top: 15px !important;
  right: 10px !important;
}

.el-table--striped .el-table__body tr.el-table__row--striped.current-row td,
.el-table__body tr.current-row > td,
.el-table__body tr.hover-row.current-row > td,
.el-table__body tr.hover-row.el-table__row--striped.current-row > td,
.el-table__body tr.hover-row.el-table__row--striped > td,
.el-table__body tr.hover-row > td {
  background: #86c1ff;
  color: white;
}
</style>
