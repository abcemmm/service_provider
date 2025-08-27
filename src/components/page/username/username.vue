<template>
  <div class="username">
    <!-- 头部收款单小标题 -->
    <div class="orderTop">
      <span class="guanli">系统管理 /</span>
      <span> 用户管理</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <!-- 头部收款单小标题 -->
    <!-- 订单基本信息 -->
    <div class="search-box">
      <!-- <div class="basedetails ">
        <span class="bule-font">筛选</span>
      </div> -->
      <div>
        <!--------------------------------------- 第一排表单框 ------------------------------------------>
        <!-- 第一个表单框 -->
        <el-form ref="form" :model="form" label-width="120px">
          <!-- <el-form-item label="姓名：" class="flontleft">
            <el-input></el-input>
          </el-form-item> -->
          <!-- 第一个表单框 -->
          <!-- 第二个表单框 -->
          <!-- <el-form-item label="手机号码：" class="flontleft">
            <el-input></el-input>
          </el-form-item> -->
          <!-- 第二个表单框 -->
          <!-- 创建新用户 -->
          <div class="flontleft">
            <!-- <span class="font">创建新用户</span> -->
            <el-button type="primary" @click="addUser">创建新用户</el-button>
          </div>
          <!-- 创建新用户 -->
        </el-form>
        <!------------------------------------ 第一排表单框------------------------------------------------ -->
      </div>
    </div>
    <!-- 订单基本信息 -->

    <!-- 用户列表 -->
    <div class="main-liao">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <span class="bule-font">用户列表</span>
        </div>
      </div>
      <div>
        <template>
          <el-table
            ref="multipleTable"
            tooltip-effect="dark"
            :data="tableData"
            style="width: 100%"
            height="640"
            v-loading="loading"
          >
            <el-table-column prop="username" label="姓名"> </el-table-column>
            <el-table-column prop="shx_id" label="工号"> </el-table-column>
            <el-table-column
              prop="is_admin"
              label="角色"
              :formatter="formatType"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column prop="phone" label="手机号码"> </el-table-column>
            <el-table-column prop="email" label="邮箱"> </el-table-column>
            <el-table-column prop="add_date" label="创建时间">
            </el-table-column>
            <el-table-column prop="last_login_time" label="最后一次登录时间">
            </el-table-column>
            <el-table-column prop="date" label="操作" align="center">
              <!-- @click="handleinvoice(scope.$index, scope.row)" -->
              <template slot-scope="scope">
                <el-dropdown
                  size="mini"
                  split-button
                  type="primary"
                  @click="edit(scope.$index, scope.row)"
                >
                  编辑
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item
                      command="1"
                      @click.native="repeatpassword(scope.row)"
                      >重置密码</el-dropdown-item
                    >
                    <el-dropdown-item command="2" @click.native="del(scope.row)"
                      >删 除</el-dropdown-item
                    >
                  </el-dropdown-menu>
                </el-dropdown>
              </template>
            </el-table-column>
          </el-table>
        </template>
      </div>
    </div>
    <!-- 用户列表-->
    <!--创建新用户 弹窗 -->
    <div class="darkBoxs" v-if="flag2">
      <div class="main main1">
        <div class="top1">
          <span>{{ title }}</span>
          <i class="el-icon-close right" @click="flag2 = false"></i>
        </div>
        <div class="formlist">
          <el-form
            :model="ruleForm"
            :rules="rules"
            ref="ruleForm"
            label-width="110px"
          >
            <el-form-item label="姓名">
              <el-input v-model="ruleForm.username" class="invoice1"></el-input>
            </el-form-item>
            <el-form-item label="手机号码" prop="phone">
              <el-input v-model="ruleForm.phone" class="invoice1"></el-input>
            </el-form-item>
            <el-form-item label="电子邮箱" prop="email">
              <el-input v-model="ruleForm.email" class="invoice1"></el-input>
            </el-form-item>
            <el-form-item label="是否有效">
              <el-checkbox v-model="status"></el-checkbox>
            </el-form-item>
          </el-form>
        </div>
        <div class="bottom">
          <el-button
            size="medium"
            type="primary"
            class="sure"
            @click="registerUser('ruleForm')"
            >提交</el-button
          >
        </div>
      </div>
    </div>
    <!--创建新用户 弹窗 -->
    <!--重置密码 弹窗 -->
    <div class="darkBoxs" v-if="flag1">
      <div class="main main1 main4">
        <div class="top1">
          <span>重置密码</span>
          <i class="el-icon-close right" @click="flag1 = false"></i>
        </div>
        <div class="formlist">
          <el-form ref="form" :model="formData" label-width="110px">
            <el-form-item label="新密码">
              <el-input v-model="password" class="invoice1" type="password"></el-input>
            </el-form-item>
          </el-form>
        </div>
        <div class="bottom">
          <el-button
            size="medium"
            type="primary"
            class="sure"
            @click="newpassword"
            >提交</el-button
          >
        </div>
      </div>
    </div>
    <!--创建新用户 弹窗 -->
  </div>
</template>
<script>
import "../icon/iconfont.js";
export default {
  name: "",
  data() {
    return {
      loading: true,
      title: "",
      flag1: false, //重置密码弹窗
      flag2: false, //创建新用户弹窗
      status: true, //是否有效
      admin_id: "", //用户id
      password: "", //重置密码
      tableData: [], //用户列表数据
      ruleForm: {
        username: "", //姓名
        phone: "", //手机号
        email: "", //邮箱
      },
      rules: {
        phone: [
          { required: true, message: "请输入电话", trigger: "blur" },
          {
            pattern: /^1[3456789]\d{9}$/,
            message: "请输入正确的手机号码",
          },
        ],
        email: [
          { required: true, message: "请输入邮箱", trigger: "blur" },
          {
            pattern: /^\w+@[a-z0-9]+\.[a-z]{2,4}$/,
            message: "请输入正确的邮箱",
          },
        ],
      },
    };
  },
  components: {},
  computed: {},
  beforeMount() {},
  mounted() {},
  methods: {
    //   用户列表接口
    userList() {
      this.$fetchs("/api/service/admin/admin").then((res) => {
        this.loading = false;
        this.tableData = res.data;
      });
    },
     //编辑用户
    edit(index, row) {
      this.title = "编辑用户";
      (this.ruleForm.username = row.username),
        (this.ruleForm.phone = row.phone),
        (this.ruleForm.email = row.email);
      this.ruleForm.admin_id = row.admin_id;
      var status = "";
      if (this.status == true) {
        status = 1;
      } else {
        status = 0;
      }
      this.flag2 = true;
    },
    //注册新用户接口，编辑用户提交接口，共用一个弹窗
    registerUser(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 用户名不能为空
          if (this.ruleForm.username == "") {
            this.$notify({
              title: "提示",
              message: "用户名不能为空",
              type: "warning",
            });
          } else {
            var status = "";
            if (this.status == true) {
              status = 'false';
            } else {
              status = 'true';
            }
            if (this.title == "创建新用户") {
              var keywords = {
                username: this.ruleForm.username,
                phone: this.ruleForm.phone,
                email: this.ruleForm.email,
                disabled: status,
              };
              this.$posts(
                "/api/service/admin/admin",
                this.encode(keywords)
              ).then((res) => {
                if (res.success == "true") {
                  this.userList();
                  this.flag2 = false; //关闭创建用户弹窗
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success",
                    duration: 5000,
                  });
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message,
                  });
                }
              });
            } else {
              var edit = {
                username: this.ruleForm.username,
                phone: this.ruleForm.phone,
                email: this.ruleForm.email,
                admin_id: this.ruleForm.admin_id,
                disabled: status,
              };
              this.$patchs("/api/service/admin/admin", this.encode(edit)).then(
                (res) => {
                  if (res.success == "true") {
                    this.flag2 = false; //关闭编辑弹窗
                    this.userList()
                    this.$notify({
                      title: "成功",
                      message: res.message,
                      type: "success",
                      duration: 5000,
                    });
                  } else {
                    this.$notify.error({
                      title: "提示",
                      message: res.message,
                    });
                  }
                }
              );
            }
          }
        } else {
          return false;
        }
      });
    },
    // 渲染角色的format方法
    formatType: function(row, column, cellValue) {
      if(cellValue == 2){
        return "管理员"
      }else{
        return '普通用户'
      }
    },
    // 注册用户
    addUser() {
      this.title = "创建新用户";
      (this.ruleForm.username = ""),
        (this.ruleForm.phone = ""),
        (this.ruleForm.email = "");
      this.flag2 = true;
    },
    //重置密码事件
    repeatpassword(row) {
      (this.password = ""), (this.flag1 = true);
      this.admin_id = row.admin_id;
    },
    // 点击提交调修改密码接口
    newpassword() {
      var keywords = {
                admin_id: this.admin_id,
                password: this.password,
              };
              this.$posts(
                "/api/service/admin/save_pwd",
                this.encode(keywords)
              ).then((res) => {
                if (res.success == "true") {
                  this.userList();
                  this.flag1 = false; //关闭密码弹窗
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success",
                    duration: 5000,
                  });
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message,
                  });
                }
              });
    },
    // 删除用户事件
    del(row) {
      this.$dels("/api/service/admin/admin/" + row.admin_id).then((res) => {
        if (res.success == "true") {
          this.userList();
          this.$notify({
            title: "成功",
            message: res.message,
            type: "success",
            duration: 5000,
          });
        } else {
          this.$notify.error({
            title: "提示",
            message: res.message,
          });
        }
      });
    },
  },
  // 数据渲染成功后
  created() {
    this.userList();
  },
  watch: {},
};
</script>
<style lang="less" scoped>
.flontleft {
  float: left;
  width: 33.333%;
  margin-left: 10px;
  padding: 10px 0;
}
.buju {
  text-align: center;
}
.username {
  padding: 20px;
}
// 创建收款单样式
.creatusername {
  width: 100px;
  height: 30px;
  background-color: #1943a9;
  color: #fff;
  font-size: 12px;
  text-align: center;
  line-height: 30px;
  margin: 20px 0;
  cursor: pointer;
}
// 文字
.orderTop {
  margin-bottom: 20px;
}
.orderTop span {
  color: #0430a0;
  font-size: 14px;
}
.orderTop .guanli {
  color: #333435;
}
.top-icon {
  border-bottom: 2px solid #0430a0;
  height: 5px;
  width: 15px;
  margin-left: 40px;
}
// 基本信息部分
.search-box {
  width: 100%;
  height: 52px;
  background-color: #fff;
  //   margin-top: 20px;
  margin-bottom: 30px;
}
//竖杠
.bule-icon {
  border-right: 2px solid #0430a0;
  margin-right: 7px;
  // padding-left: 10px;
  height: 9px;
  display: inline-block;
}
//文字
.bule-font {
  color: #1A43A9;
  font-size: 12px;
}
.basedetails {
  padding: 15px 0 15px 10px;
}
// 图标的flex
.icon-buju {
  display: flex;
  justify-content: space-between;
}
// lyout布局
.el-row {
  // margin-bottom: 20px;
  &:last-child {
    margin-bottom: 0;
  }
}
.el-col {
  border-radius: 4px;
}
.grid-content {
  border-radius: 4px;
  min-height: 36px;
}
.row-bg {
  padding: 10px 0;
  // background-color: #f9fafc;
}
.address {
  margin-left: 71px;
}
// 创建订单按钮
.creatbutton {
  background-color: #1943a9;
  color: #fff;
  text-align: center;
}
.font {
  font-size: 14px;
}
// 底部订单明细
.foot-box {
  width: 100%;
  height: 440px;
  background-color: #fff;
  position: relative;
}
// 图标样式
.icon-fuzhi {
  width: 22px;
  height: 22px;
  font-size: 12px;
  margin-right: 15px;
}
.icon-bianji {
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
  margin-right: 5px;
}
.icon-xiazai {
  width: 22px;
  height: 22px;
  font-size: 12px;
}
//创建订单 弹窗
.darkBoxs {
  width: 100%;
  height: 100%;
  position: fixed;
  left: 0;
  top: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 100;
  .main {
    width: 1010px;
    height: 550px;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;
    .top {
      margin-bottom: 6px;
      span {
        font-size: 14px;
        font-weight: bolder;
      }
      i {
        font-size: 18px;
        cursor: pointer;
        color: #bfbfbf;
      }
      .right {
        float: right;
        margin-left: 10px;
      }
    }
    .bidding {
      padding: 10px 0;
      text-align: center;
      span {
        font-size: 16px;
        margin: 0 10px;
      }
      .blue {
        color: #409eff;
      }
      .grey {
        color: #888;
      }
      i {
        font-size: 16px;
      }
    }
    .bottom {
      overflow: hidden;
      text-align: center;
      position: absolute;
      bottom: 10px;
      left: 10px;
      right: 10px;
      .sure {
        background: #3f51b5;
        color: white;
      }
    }
  }
}
// 是否开票弹窗
.goinvoice {
  width: 100%;
  height: 100%;
  position: fixed;
  left: 0;
  top: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 100;
  .main {
    width: 470px;
    height: 230px;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;
    .top {
      margin-top: 32px;
      text-align: center;
      span {
        font-size: 14px;
        font-weight: bolder;
      }
      i {
        font-size: 18px;
        cursor: pointer;
        color: #bfbfbf;
      }
      .right {
        float: right;
        margin-left: 10px;
      }
    }
    .bidding {
      padding: 10px 0;
      text-align: center;
      span {
        font-size: 16px;
        margin: 0 10px;
      }
      .blue {
        color: #409eff;
      }
      .grey {
        color: #888;
      }
      i {
        font-size: 16px;
      }
    }
    .bottom {
      overflow: hidden;
      text-align: center;
      position: absolute;
      bottom: 43px;
      left: 10px;
      right: 10px;
      .sure {
        background: #3f51b5;
        color: white;
        width: 72px;
      }
      .no {
        background: #d9d9d9;
        color: rgb(19, 18, 18);
        width: 72px;
      }
    }
  }
}
// 底部订单明细
.main-liao {
  width: 100%;
  height: 740px;
  background-color: #fff;
  position: relative;
}
// 分页旁边订单数量金额
.ordernumber {
  width: 325px;
  display: flex;
  justify-content: space-around;
  font-size: 12px;
  padding: 34px 0;
}
// 上传发票照片弹窗
.darkBoxs {
  width: 100%;
  height: 100%;
  position: fixed;
  left: 0;
  top: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 100;
  .main {
    width: 890px;
    height: 430px;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;
    .top1 {
      margin-bottom: 10px;
      span {
        font-size: 14px;
        font-weight: bolder;
      }
      i {
        font-size: 18px;
        cursor: pointer;
        color: #bfbfbf;
      }
      .right {
        float: right;
        margin-left: 10px;
      }
    }
    .bidding {
      padding: 10px 0;
      text-align: center;
      span {
        font-size: 16px;
        margin: 0 10px;
      }
      .blue {
        color: #409eff;
      }
      .grey {
        color: #888;
      }
      i {
        font-size: 16px;
      }
    }
    .bottom {
      overflow: hidden;
      text-align: center;
      position: absolute;
      bottom: 10px;
      left: 10px;
      right: 10px;
      .sure {
        background: #3f51b5;
        color: white;
      }
      .sure1 {
        width: 115px;
      }
    }
  }
  .xuxian {
    width: 720px;
    height: 267px;
    border: 1px dashed #ccc;
    margin: 35px auto;
  }
  .usehead {
    font-size: 14px;
    text-align: center;
    margin-top: 10px;
    span {
      color: blue;
      cursor: pointer;
    }
  }
  // 手动输入四要素修改样式
  .main1 {
    width: 520px;
    height: 350px;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;
  }
  // 校验中样式
  .main3 {
    width: 420px;
    height: 250px;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;
  }
  .main4 {
    height: 220px;
  }
}
// 发票四要素样式
.formlist {
  width: 100%;
  margin: 30px auto;
  .invoice1 {
    width: 335px;
  }
}
</style>

<style lang="less">
.username .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
  //   width: 220px;
}
.username .row-bg {
  padding: 6px 0;
}
.username .grid-content label {
  text-align-last: right;
}
.username .fenye.el-pagination {
  top: 93%;
}
.username .edit {
  color: #2d54b1;
  background-color: rgb(222, 229, 241);
}
.username .del {
  color: red;
  background-color: rgb(238, 214, 211);
  border: #fff;
}
.username .inputwidth .el-input__inner {
  width: 160px;
}
.username .choosedate .el-input__inner {
  width: 125px;
}
.username .tanfenye .el-pagination {
  top: 83%;
}
.username .el-button--primary {
  border-color: #ccc;
  background-color: #fff;
  color: #606266;
}
.username .flontleft .el-button--primary {
  background-color: #1943a9;
  color: #fff;
}
.username .sure.el-button + .el-button {
  margin-left: 103px;
}
.username .no.el-button + .el-button {
  margin-left: 103px;
}
.username .el-table th {
  background-color: #eaedf4;
}
</style>
