<template>
  <div class="login">
    <!-- <div class="ms-login">
            <div class="ms-title">服务商竞价中心</div>
            <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="0px" class="ms-content">
                <el-form-item prop="username">
                    <el-input v-model="ruleForm.username" placeholder="账号">
                        <el-button slot="prepend" icon="el-icon-lx-people"></el-button>
                    </el-input>
                </el-form-item>
                <el-form-item prop="password">
                    <el-input type="password" placeholder="密码" v-model="ruleForm.password" @keyup.enter.native="submitForm('ruleForm')">
                        <el-button slot="prepend" icon="el-icon-lx-lock"></el-button>
                    </el-input>
                </el-form-item>
                <div class="login-btn">
                    <el-button type="primary" @click="submitForm()">登录</el-button>
    </div>-->
    <!-- <p class="login-tips">Tips : 用户名和密码随便填。</p> -->
    <!-- </el-form>
    </div>-->
    <div class="ms-login">
      <div class="ms-login-left">
        <div class="left-logo"></div>
        <div class="left-title">服务商竞价中心</div>
        <div class="left-content">服务商竞价中心是一个提供代投标服务并且可有效提高中标率的一站式服务平台。通过此平台，可实现智能分发招投标信息、专业报价指导、和完成线上对账开票，最终实现合作伙伴间的互利共赢！</div>
        <div class="left-bottom" @click="href">
          点击进入{{TEXT.company_name_short}}商城
          <span>&gt;</span>
        </div>
      </div>
      <!-- 账户密码登录 -->
      <div class="ms-login-right">
        <div class="right-title">
          <div class="right-title_left">登录</div>
          <div class="right-title_right" @click="enter">
            没有账号？ 点此入驻
            <img src="../../assets/img/arrows.png" alt />
          </div>
        </div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" class="login-right_form" label-width="0px">
          <el-form-item prop="username">
            <el-input v-model="ruleForm.username" placeholder="账号" style="width:434px" size="large" class="my-input">
              <i slot="prefix" class="form_bj"></i>
            </el-input>
          </el-form-item>
          <!-- 账户密码登录 -->
          <div v-show="switchover==1">
            <el-form-item prop="password">
              <el-input v-model="ruleForm.password" placeholder="请输入密码" show-password style="width:434px" size="large" class="my-input" @keyup.native.13="submitForm">
                <i slot="prefix" class="form_bj2"></i>
              </el-input>
            </el-form-item>
            <!-- <el-row :gutter="20" class="forget">
                        <el-col :span="6">
                            <router-link :to="'/retieve'" class="link">忘记密码？</router-link>
                        </el-col>
                        <el-col :span="8" :offset="7" @click.native="authLogin">短信验证码登录</el-col>
            </el-row>-->
          </div>
          <!-- 短信验证码登录 -->
          <div v-show="switchover==2">
            <el-form-item prop="password">
              <el-row style="width:434px">
                <el-col :span="13">
                  <el-input v-model="ruleForm.password" placeholder="手机验证码" size="large" class="my-input">
                    <i slot="prefix" class="form_bj2"></i>
                  </el-input>
                </el-col>
                <el-col :span="10" :offset="1">
                  <div class="authCode">发送验证码</div>
                </el-col>
              </el-row>
            </el-form-item>
            <el-row :gutter="20" class="forget">
              <el-col :span="6">
                <router-link :to="'/retieve'" class="link">忘记密码？</router-link>
              </el-col>
              <el-col :span="8" :offset="7" @click.native="passwordLogin">用户名密码登录</el-col>
            </el-row>
          </div>
          <el-form-item>
            <el-button type="primary" @click="submitForm" class="login_button">登录</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: function () {
    return {
      ruleForm: {
        username: "",
        password: "",
      },
      switchover: 1,
      publickey:
        "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDeomHpxduiDPOlfs/FRv6Gi/d7ZnLWCfyS6eEf3ZVDO/1ibfRhb8ux2i+iIzk/erkUk7K0y5z7ttw+U2jWDdaj59z3AvZWWKUjxp34DYZ1bMYGwzrhFSIfUEeJIc2iKV0MdBzDp/H9cXT+B9mgfsbVYcmS8bgqkzo35FleZfqjxQIDAQAB",
      rules: {
        username: [
          { required: true, message: "请输入用户名", trigger: "blur" },
        ],
        password: [{ required: true, message: "请输入密码", trigger: "blur" }],
      },
    };
  },
  created() {
    let browser = this.IEVersion();
    if (browser !== -1) {
      this.openHTML();
    }
    if (sessionStorage.token != "" && sessionStorage.tokens != "") {
      this.$router.push("/menu");
    }
  },
  methods: {
    openHTML() {
      this.$message({
        type: "warning",
        showClose: true,
        duration: 7000,
        dangerouslyUseHTMLString: true,
        message:
          '<div style="">' +
          "当前使用的浏览器版本过低，建议升级或更换浏览器" +
          '<a href="https://browser.360.cn/ee/" style="margin-right: 5px;margin-left: 5px">360浏览器</a>' +
          '<a href="https://ie.sogou.com/" style="margin-right: 5px">搜狗浏览器</a>' +
          '<a href="https://www.google.cn/chrome/" style="margin-right: 5px">谷歌浏览器</a>' +
          "</div>",
      });
    },
    IEVersion() {
      var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串
      var isIE =
        userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1; //判断是否IE<11浏览器
      var isEdge = userAgent.indexOf("Edge") > -1 && !isIE; //判断是否IE的Edge浏览器
      var isIE11 =
        userAgent.indexOf("Trident") > -1 && userAgent.indexOf("rv:11.0") > -1;
      if (isIE) {
        var reIE = new RegExp("MSIE (\\d+\\.\\d+);");
        reIE.test(userAgent);
        var fIEVersion = parseFloat(RegExp["$1"]);
        if (fIEVersion == 7) {
          return 7;
        } else if (fIEVersion == 8) {
          return 8;
        } else if (fIEVersion == 9) {
          return 9;
        } else if (fIEVersion == 10) {
          return 10;
        } else {
          return 6; //IE版本<=7
        }
      } else if (isEdge) {
        return "edge"; //edge
      } else if (isIE11) {
        return 11; //IE11
      } else {
        return -1; //不是ie浏览器
      }
    },
    submitForm() {
      // 用户名，密码不能为空
      if (this.ruleForm.username == "" || this.ruleForm.password == "") {
        this.$notify({
          title: "提示",
          message: "用户名或密码不能为空",
          type: "warning",
        });
      } else {
        var keywords = {
          username: this.ruleForm.username,
          password: this.ruleForm.password,
        };
        this.$posts("api/pcadmin/authorizations", this.encode(keywords)).then(
          (res) => {
            if (res.success == "true") {
              sessionStorage.tokens = res.access_token;
            } else {
              sessionStorage.tokens = res.access_token;
            }
          }
        );
        let encryptor = new JSEncrypt(); // 新建JSEncrypt对象
        let publicKey = this.publickey;
        encryptor.setPublicKey(publicKey); // 设置公钥
        var up = {};
        up.username = this.ruleForm.username;
        up.password = encodeURIComponent(
          encryptor.encrypt(this.ruleForm.password)
        );
        up.type = 2;

        // var open = JSON.stringify(up)
        // sessionStorage.up = open;
        // let dataStr = ''; //数据拼接字符串
        // Object.keys(up).forEach(key => {
        //     dataStr += key + '=' + up[key] + '&';
        // })
        // dataStr = dataStr.substring(0,dataStr.length-1)
        //                  var query = {
        //
        //                     }
        up.return_first = true;
        up = JSON.stringify(up);
        var data = {
          method: "admin.login",
          info: up,
        };
        this.$post("/v2/admin", this.encode(data)).then((res) => {
          if (res.success == "true") {
            sessionStorage.token = res.result.token;
            var menu = res.result.menus;
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success",
              duration: 5000,
            });
            if (
              res.result.service_menu.length == 0 ||
              res.result.service_menu == false
            ) {
              this.$notify.error({
                title: "提示",
                message: "当前账号暂无权限，请联系管理员",
              });
              return;
            }
            var serviceMenu = res.result.service_menu;
            localStorage.setItem("serviceMenu", JSON.stringify(serviceMenu));
            
            // 清理旧的会话状态，避免切换账号后的会话冲突
            this.clearChatbotSession();
            
            this.$router.push("/manage");
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message,
            });
          }
        });
      }

      // this.$refs[formName].validate((valid) => {
      //     if (valid) {
      //         localStorage.setItem('ms_username',this.ruleForm.username);
      //         this.$router.push('/');
      //     } else {
      //         return false;
      //     }
      // });
    },
    passwordLogin() {
      this.switchover = 1;
      this.ruleForm.password = "";
    },
    authLogin() {
      this.switchover = 2;
      this.ruleForm.password = "";
    },
    href() {
      window.location.href = "https://www.shenhexin.com/";
    },
    enter() {
      window.location.href = "http://c.shenhexin.com/loginterrace/";
    },
    
    // 清理 chatbot 会话状态
    clearChatbotSession() {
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
        
        console.log("已清理 chatbot 会话状态");
      } catch (error) {
        console.error("清理 chatbot 会话状态时出错:", error);
      }
    },
  },
};
</script>
<style lang="less">
.login .el-input--prefix .el-input__inner {
  padding-left: 58px;
}
.my-input input {
  height: 56px;
  font-size: 22px;
  font-family: "SourceHanSansCN-";
  padding-left: 88px;
  box-sizing: border-box;
}
.login {
  .el-form-item__error {
    font-size: 16px;
    line-height: 30px;
  }
  .el-form-item--small.el-form-item {
    margin-bottom: 30px;
  }
  .el-input .el-input__clear {
    font-size: 20px;
  }
}
</style>
<style scoped>
.login {
  width: 100%;
  height: 100%;
  position: relative;
}
.ms-login {
  width: 1252px;
  height: 702px;
  border-radius: 1px;
  background: #fff;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) scale(0.8);
  box-shadow: 0px 20px 80px 0px rgba(0, 0, 0, 0.3);
}
.ms-login-left {
  width: 50%;
  height: 100%;
  background: url(../../assets/img/login.png) no-repeat;
  float: left;
  font-family: "SourceHanSansCN-";
  color: #fff;
}
.left-logo {
  width: 268px;
  height: 40px;
  background: url(../../assets/img/log@2x.png) no-repeat;
  margin-left: 100px;
  margin-top: 154px;
}
.left-title {
  width: 242px;
  height: 34px;
  margin-top: 52px;
  font-size: 34px;
  margin-left: 100px;
}
.left-content {
  width: 430px;
  height: 112px;
  margin-top: 24px;
  margin-left: 100px;
  font-size: 19px;
}
.left-bottom {
  margin-top: 160px;
  margin-left: 100px;
  width: 218px;
  height: 20px;
  font-size: 22px;
}
.left-bottom:hover {
  cursor: pointer;
}
.left-bottom span {
  font-family: "SimSun";
  margin-left: 2px;
}
.ms-login-right {
  width: 50%;
  height: 100%;
  float: right;
}
.right-title {
  margin-left: 96px;
  margin-top: 152px;
  width: 434px;
  height: 34px;
  font-family: "SourceHanSansCN-";
  color: #222222;
  position: relative;
  font-size: 36px;
}
.right-title_right {
  font-size: 18px;
  position: absolute;
  bottom: -12px;
  right: 0;
}
.right-title_right:hover {
  cursor: pointer;
}
.right-title img {
  width: 20px;
  height: 20px;
  vertical-align: middle;
}
.login-right_form {
  margin-top: 62px;
  margin-left: 96px;
}
.forget {
  font-family: "SourceHanSansCN-";
  font-size: 20px;
  color: #222;
}
.login_button {
  width: 434px;
  height: 56px;
  margin-top: 64px;
  font-size: 24px;
  font-family: "SourceHanSansCN-";
  color: #fff;
}
.form_bj {
  display: block;
  width: 18px;
  height: 26px;
  background: url(../../assets/img/phone@2x.png) no-repeat;
  margin-top: 16px;
  margin-left: 20px;
}
.form_bj2 {
  display: block;
  width: 22px;
  height: 24px;
  background: url(../../assets/img/verify@2x.png) no-repeat;
  margin-top: 16px;
  margin-left: 20px;
}
.authCode {
  border: 1px solid #398df5;
  height: 56px;
  text-align: center;
  line-height: 56px;
  font-size: 22px;
  font-family: "SourceHanSansCN-";
  color: #398df5;
}
.authCode:hover {
  cursor: pointer;
}
.link {
  font-family: "SourceHanSansCN-";
  color: #222;
}
/* .login-wrap{
        position: relative;
        width:100%;
        height:100%;
        background-image: url(../../assets/img/login-bg.jpg);
        background-size: 100%;
    }
    .ms-title{
        width:100%;
        line-height: 50px;
        text-align: center;
        font-size:20px;
        font-weight: bolder;
        color: #333;
        border-bottom: 1px solid #ddd;
    }
    .ms-login{
        position: absolute;
        left:50%;
        top:50%;
        width:350px;
        margin:-190px 0 0 -175px;
        border-radius: 5px;
        background: rgba(255,255,255, 0.3);
        overflow: hidden;
    }
    .ms-content{
        padding: 30px 30px;
    }
    .login-btn{
        text-align: center;
    }
    .login-btn button{
        width:100%;
        height:36px;
        margin-bottom: 10px;
    }
    .login-tips{
        font-size:12px;
        line-height:30px;
        color:#fff;
    } */
</style>