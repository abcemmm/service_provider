<template>
  <div class="logins">
    <div class="loginpic"></div>
    <el-card class="logincard" v-bind:style="{ top: screenWidth < 1400 ? screenWidth < 1100 ? '70%' : '80%' : '100%' }">
      <div slot="header" class="clearfix">
        <span style="font-size:28px;color:#1A43A9">用户登录</span>
      </div>
      <!-- 表单 -->
      <el-form ref="form" :model="formlogin" label-width="30px">
        <el-form-item>
          <div style="height:76px">
            <img src="../../img/name.png" alt="" />
            <el-input placeholder="请输入账号" v-model="formlogin.username"></el-input>
          </div>
        </el-form-item>
        <el-form-item>
          <div>
            <img src="../../img/password.png" alt="" />
            <el-input type="password" placeholder="请输入密码" v-model="formlogin.password"></el-input>
          </div>
        </el-form-item>
      </el-form>
      <!-- 表单 -->
      <!-- <el-button @click="gosubmit" style="font-size:18px!important">登  录</el-button> -->
      <div class="button" @click="gosubmit">登 录</div>
    </el-card>
  </div>
</template>
<script>
import JSEncrypt from "jsencrypt";
let Base64 = require('js-base64').Base64
export default {
  name: "",
  data() {
    return {
      screenWidth: document.body.clientWidth,
      formlogin: {
        username: "",
        password: "",
      },
      publickey:
        "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDeomHpxduiDPOlfs/FRv6Gi/d7ZnLWCfyS6eEf3ZVDO/1ibfRhb8ux2i+iIzk/erkUk7K0y5z7ttw+U2jWDdaj59z3AvZWWKUjxp34DYZ1bMYGwzrhFSIfUEeJIc2iKV0MdBzDp/H9cXT+B9mgfsbVYcmS8bgqkzo35FleZfqjxQIDAQAB",
    };
  },
  components: {
    bodyWidth() {
      return this.$store.state.bodyWidth;
    },
  },
  computed: {},
  beforeMount() { },
  mounted() {
    window.onresize = () => {
      return (() => {
        this.screenWidth = document.body.clientWidth;
      })();
    };
  },
  created() {
    if(sessionStorage.tokens) {
      let payload = sessionStorage.tokens.split(".")[1],
          decodePayload = JSON.parse(Base64.decode(payload));
      // console.log(decodePayload);
      let nowTime = new Date().getTime() / 1000;
      if (decodePayload.pwd_code_expire_time < nowTime) {
        this.$notify.error({
          title: "提示",
          message: "密码已过期，请重新设置密码",
        });
        setTimeout(() => {
          this.$router.replace("/passwordReset");
        }, 1000);
        return;
      }
    }
    if (
      (sessionStorage.token &&
        sessionStorage.tokens &&
        sessionStorage.token != "") ||
      sessionStorage.tokens != ""
    ) {
      this.$router.push("/manage");
    }
  },
  methods: {
    // 登录接口
    gosubmit() {
      // 用户名，密码不能为空
      if (this.formlogin.username == "" || this.formlogin.password == "") {
        this.$notify({
          title: "提示",
          message: "用户名或密码不能为空",
          type: "warning",
        });
      } else {
        let encryptor = new JSEncrypt(); // 新建JSEncrypt对象
        let publicKey = this.publickey;
        encryptor.setPublicKey(publicKey); // 设置公钥
        var keywords = {
          username: this.formlogin.username,
          password: this.formlogin.password,
          coop_password: encodeURIComponent(
            encryptor.encrypt(this.formlogin.password)
          ),
        };
        this.$posts("/api/service/login", this.encode(keywords)).then((res) => {
          if (res.success == "false") {
            this.$notify.error({
              title: "提示",
              message: res.message,
            });
          } else {
            sessionStorage.tokens = res.access_token;

            let payload = sessionStorage.tokens.split(".")[1],
                decodePayload = JSON.parse(Base64.decode(payload));
            // console.log(decodePayload);
            let nowTime = new Date().getTime() / 1000;
            if (decodePayload.pwd_code_expire_time < nowTime) {
              this.$notify.error({
                title: "提示",
                message: "密码已过期，请重新设置密码",
              });
              setTimeout(() => {
                this.$router.replace("/passwordReset");
              }, 1000);
              return;
            }
            var up = {};
            up.username = this.formlogin.username;
            up.password = encodeURIComponent(
              encryptor.encrypt(this.formlogin.password)
            );
            up.type = 2;
            up.return_first = true;
            up = JSON.stringify(up);
            var data = {
              method: "admin.login",
              info: up,
            };
            this.$post("/v2/admin", this.encode(data)).then((res) => {
              if (res.success == "true") {
                sessionStorage.token = res.result.token;
                // 应需求：移动端登录 跳转报备
                // if(/Android|webOS|iPhone|iPod|BlackBerry/i.test(navigator.userAgent)) {
                //     this.$router.push("/reportmobile");
                // } else {
                //     this.$router.push("/manage");
                // }

                var junwang = {
                  shx_id: this.formlogin.username,
                  password: this.formlogin.password
                }
                this.$postss('api/user/login', this.encode(junwang)).then((res) => {
                  if (res.status_code == 200) {
                    localStorage.setItem('govertoken', res.data)
                  }
                })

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
                localStorage.setItem(
                  "serviceMenu",
                  JSON.stringify(serviceMenu)
                );
                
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
        });
      }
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
  watch: {},
};
</script>
<style lang="less" scoped>
.logins.img {
  display: inline-block;
}

.loginpic {
  width: 100%;
  height: 500px;
  background: url(../../img/beijing1.jpg) no-repeat;
  background-size: 100%;
}

.logincard {
  width: 454px;
  height: 387px;
  position: absolute;
  // top: 106%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.logins {
  position: relative;
}

.button {
  font-size: 18px;
  width: 364px;
  height: 46px;
  color: #fff;
  background-color: #1a43a9;
  border-radius: 4px;
  text-align: center;
  line-height: 46px;
  margin-left: 30px;
  cursor: pointer;
}
</style>
<style lang="less">
.logins .el-card__header {
  text-align: center;
  font-size: 21px !important;
  color: #0c37a6;
  border-bottom: 0;
}
</style>
<style lang="less">
.logins .el-input--small {
  display: inline-block;
  width: 82%;
  height: 86px;
  vertical-align: middle;
}

.logins .el-input--small .el-input__inner {
  height: 46px;
}

.logins .el-form-item {
  margin-bottom: 0;
}

.logins .el-button {
  background: #1943a9;
  color: #fff;
  margin-left: 30px;
  margin-top: 20px;
  width: 88%;
  height: 40px;
  font-size: 18px;
}

.logins .el-input__inner {
  // border-radius: 0;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
</style>
<style lang="less">
.logins .el-card__header {
  padding: 34px 20px;
}
</style>