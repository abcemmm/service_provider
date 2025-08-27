<template>
  <div class="customerDetails white shadow_down" v-bind:style="'height:'+(bodyHeight-183)+'px'">
    <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm" :inline="true"
      size="mini" style="width:1000px;">
      <h3>销售信息：</h3>
      <!-- <el-form-item label="销售员：" prop="saleman">
        <el-select v-model="ruleForm.saleman" placeholder="请选择" class="width120" filterable>
          <el-option
            v-for="item in salemanList"
            :key="item.admin_id"
            :label="item.username"
            :value="item.admin_id"
          ></el-option>
        </el-select>
      </el-form-item> -->
      <!-- <el-form-item label="客服：" prop="service">
        <el-select v-model="ruleForm.service" placeholder="请选择" class="width120" filterable>
          <el-option
            v-for="item in serviceList"
            :key="item.admin_id"
            :label="item.username"
            :value="item.admin_id"
          ></el-option>
        </el-select>
      </el-form-item> -->
      <!-- <el-form-item label="对账人员：" prop="checking">
        <el-select v-model="ruleForm.checking" placeholder="请选择" class="width120" filterable>
          <el-option
            v-for="item in checkingList"
            :key="item.admin_id"
            :label="item.username"
            :value="item.admin_id"
          ></el-option>
        </el-select>
      </el-form-item> -->
      <el-form-item label="客户级别：" prop="level">
        <el-input-number v-model="ruleForm.level" controls-position="right" :min="0" class="width120"></el-input-number>
      </el-form-item>
      <el-form-item label="折扣率：" prop="rate">
        <el-input-number v-model="ruleForm.rate" controls-position="right" :min="0" class="width120"></el-input-number>
      </el-form-item>
      <el-form-item label="订单份数：" prop="order_count">
        <el-input-number v-model="ruleForm.order_count" controls-position="right" :min="0" class="width120">
        </el-input-number>
      </el-form-item>
      <el-form-item label="部门：" required>
        <el-input v-model="ruleForm.department_name" class="width120" @focus="departmentflag = true"></el-input>
      </el-form-item>
      <el-form-item label="开单备注：">
        <el-input v-model="ruleForm.order_remark" class="width425"></el-input>
      </el-form-item>
      <el-form-item label="理货备注：">
        <el-input v-model="ruleForm.tally_remark" class="width725"></el-input>
      </el-form-item>
      <h3>销售信息：</h3>
      <el-form-item label="结款方式：" prop="pay_type">
        <el-select v-model="ruleForm.pay_type" placeholder="请选择" class="width120">
          <el-option label="现结" value="现结"></el-option>
          <el-option label="月结" value="月结"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="信用额度：" prop="credit">
        <el-input-number v-model="ruleForm.credit" controls-position="right" :min="0" class="width120">
        </el-input-number>
      </el-form-item>
      <el-form-item label="账期(天)：" prop="billing_cycle">
        <el-input-number v-model="ruleForm.billing_cycle" controls-position="right" :min="0" class="width120">
        </el-input-number>
      </el-form-item>
      <el-form-item label="支付方式：" prop="pay_method">
        <el-select v-model="ruleForm.pay_method" placeholder="请选择" class="width120">
          <el-option label="支票" value="1"></el-option>
          <el-option label="电汇" value="2"></el-option>
          <el-option label="现金" value="3"></el-option>
          <el-option label="网银" value="4"></el-option>
          <el-option label="支付宝" value="5"></el-option>
          <el-option label="微信" value="6"></el-option>
          <el-option label="刷卡" value="7"></el-option>
          <el-option label="预收款" value="8"></el-option>
          <el-option label="预付款" value="9"></el-option>
          <el-option label="其他" value="10"></el-option>
          <el-option label="银行承兑" value="11"></el-option>
          <el-option label="商业承兑" value="12"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="月对账日：">
        <el-tooltip class="item" effect="dark" content="请参考客户每月的对账日期" placement="top">
          <el-select v-model="ruleForm.fixed_pay_date" placeholder="请选择" class="width120">
            <el-option label="1" value="1"></el-option>
            <el-option label="2" value="2"></el-option>
            <el-option label="3" value="3"></el-option>
            <el-option label="4" value="4"></el-option>
            <el-option label="5" value="5"></el-option>
            <el-option label="6" value="6"></el-option>
            <el-option label="7" value="7"></el-option>
            <el-option label="8" value="8"></el-option>
            <el-option label="9" value="9"></el-option>
            <el-option label="10" value="10"></el-option>
            <el-option label="11" value="11"></el-option>
            <el-option label="12" value="12"></el-option>
            <el-option label="13" value="13"></el-option>
            <el-option label="14" value="14"></el-option>
            <el-option label="15" value="15"></el-option>
            <el-option label="16" value="16"></el-option>
            <el-option label="17" value="17"></el-option>
            <el-option label="18" value="18"></el-option>
            <el-option label="19" value="19"></el-option>
            <el-option label="20" value="20"></el-option>
            <el-option label="21" value="21"></el-option>
            <el-option label="22" value="22"></el-option>
            <el-option label="23" value="23"></el-option>
            <el-option label="24" value="24"></el-option>
            <el-option label="25" value="25"></el-option>
            <el-option label="26" value="26"></el-option>
            <el-option label="27" value="27"></el-option>
            <el-option label="28" value="28"></el-option>
          </el-select>
        </el-tooltip>
      </el-form-item>
      <el-form-item label="账期类型：" prop="payment_type">
        <el-select placeholder="请选择" class="width120 margin-right" v-model="ruleForm.payment_type">
          <el-option v-for="(item, index) in expressComps" :key="index" :label="item.name" :value="item.id">
            </el-option>
        </el-select>
      </el-form-item>
      <br />
      <el-form-item label="发票类型：" prop="invoice_cate">
        <el-select v-model="ruleForm.invoice_cate" placeholder="请选择" class="width120">
          <el-option label="纸质发票" value="纸质发票"></el-option>
          <el-option label="电子发票" value="电子发票"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="对账备注：">
        <el-input v-model="ruleForm.checking_remark" class="width425"></el-input>
      </el-form-item>

      <el-form-item label="发票内容：" prop="invoice_content">
        <el-input v-model="ruleForm.invoice_content" class="width120"></el-input>
      </el-form-item>
      <el-form-item label="发票抬头：" prop="invoice_title">
        <el-input v-model="ruleForm.invoice_title" class="width425"></el-input>
      </el-form-item>

      <el-form-item label="发票类别：" prop="invoice_type">
        <el-select v-model="ruleForm.invoice_type" placeholder="请选择" class="width120">
          <el-option label="不开票" value="1"></el-option>
          <el-option label="增票" value="2"></el-option>
          <el-option label="普票" value="3"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="开票备注：">
        <el-input v-model="ruleForm.invoice_remark" class="width120"></el-input>
      </el-form-item>
      <h3>增值税专用发票选项：</h3>
      <el-form-item label="税号：" prop="invoice_duty">
        <el-input v-model="ruleForm.invoice_duty" class="width120"></el-input>
      </el-form-item>
      <el-form-item label="开户行：">
        <el-input v-model="ruleForm.invoice_bank" class="width120"></el-input>
      </el-form-item>
      <el-form-item label="账号：">
        <el-input v-model="ruleForm.invoice_bank_account" class="width120"></el-input>
      </el-form-item>
      <el-form-item label="电话：">
        <el-input v-model="ruleForm.invoice_phone" class="width120"></el-input>
      </el-form-item>
      <el-form-item label="地址：">
        <el-input v-model="ruleForm.invoice_address" class="width425"></el-input>
      </el-form-item>
      <h3>客户网站权限：</h3>
      <el-form-item label="启用多账号：">
        <el-select v-model="ruleForm.more_account" placeholder="请选择" class="width120">
          <el-option label="不启用" value="0"></el-option>
          <el-option label="启用" value="1"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="审核层级：" v-if="ruleForm.more_account == 1 ? true : false">
        <el-select v-model="ruleForm.review_level" placeholder="请选择" class="width120">
          <el-option label="一级审核" value="1"></el-option>
          <el-option label="二级审核" value="2"></el-option>
        </el-select>
      </el-form-item>
      <br />
      <el-form-item label="启用VIP：">
        <el-select v-model="ruleForm.vip_shoppe" placeholder="请选择" class="width120">
          <el-option label="不启用" value="0"></el-option>
          <el-option label="启用" value="1"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="专柜外商品：" v-if="ruleForm.vip_shoppe == 1 ? true : false">
        <el-select v-model="ruleForm.out_shoppe" placeholder="请选择" class="width120">
          <el-option label="不启用" value="0"></el-option>
          <el-option label="启用" value="1"></el-option>
        </el-select>
      </el-form-item>
      <br />
      <el-form-item label="对外状态：">
        <el-select v-model="ruleForm.status" placeholder="请选择" class="width120">
          <el-option label="不启用" value="0"></el-option>
          <el-option label="启用" value="1"></el-option>
        </el-select>
      </el-form-item>
      <br />
      <el-button type="primary" @click="submitForm('ruleForm')" size="mini">提交修改</el-button>
      <el-button size="mini">取消修改</el-button>
    </el-form>
    <div class="suppliersearch" v-if="departmentflag">
      <div class="mains">
        <div class="top">
          <span>检索客户部门</span>
          <i class="el-icon-circle-close close" @click="close"></i>
          <!-- <i class="el-icon-refresh close" @click="search"></i> -->
        </div>
        <div class="middle">
          <div class="lefts">
            <el-input size="mini" class="search1" placeholder="输入关键字进行过滤" v-model="filterText">
              <i slot="prefix" class="el-input__icon el-icon-search"></i>
            </el-input>
            <el-tree :data="type" :props="defaultPropss" @node-click="handleNodeClicks" highlight-current
              v-loading="loading" :expand-on-click-node="false" node-key="c_department_id" :default-expanded-keys="[1]"
              :accordion="true" :filter-node-method="filterNode" ref="tree2" v-bind:style="{ height: 470 + 'px' }"
              class="trees"></el-tree>
          </div>
        </div>
        <div class="bottom">
          <el-button size="mini" type="primary" @click="sureadds" class="sure">确认选择</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        rules: {
          // saleman: [
          //   { required: true, message: "请选择销售员", trigger: "change" },
          // ],
          // service: [{ required: true, message: "请选择客服", trigger: "change" }],
          // checking: [
          //   { required: true, message: "请选择对账人员", trigger: "change" },
          // ],
          level: [{
            required: true,
            message: "请输入客户级别",
            trigger: "blur"
          }],
          rate: [{
            required: true,
            message: "请输入折扣率",
            trigger: "blur"
          }],
          order_count: [{
            required: true,
            message: "请输入订单分数",
            trigger: "blur"
          }, ],
          pay_type: [{
            required: true,
            message: "请选择结款方式",
            trigger: "change"
          }, ],
          credit: [{
            required: true,
            message: "请输入信用额度",
            trigger: "blur"
          }, ],
          billing_cycle: [{
            required: true,
            message: "请输入账期",
            trigger: "blur"
          }, ],
          invoice_duty: [{
            required: true,
            message: "请输入税号",
            trigger: "blur"
          }, ],
          pay_method: [{
            required: true,
            message: "请选择支付方式",
            trigger: "change"
          }, ],
          invoice_cate: [{
            required: true,
            message: "请选择发票类型",
            trigger: "change"
          }, ],
          payment_type: [{
            required: true,
            message: "请选择账期类型",
            trigger: "change"
          }, ],
          invoice_title: [{
            required: true,
            message: "请输入发票抬头",
            trigger: "blur"
          }, ],
          invoice_content: [{
            required: true,
            message: "请输入发票内容",
            trigger: "blur"
          }, ],
          invoice_type: [{
            required: true,
            message: "请选择发票类别",
            trigger: "change"
          }, ],
          department_name: [{
            required: true,
            message: "请选择部门",
            trigger: "change"
          }, ],
        },
        salemanList: [],
        serviceList: [],
        checkingList: [],
        expressComps:[],
        departmentflag: false,
        type: [],
        defaultPropss: {
          children: "children",
          label: "department_name",
        },
        filterText: "",
      };
    },
    methods: {
      //  提交修改
      submitForm(formName) {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            // 新建详细信息
            if (this.ruleForm.department_name == "") {
              this.$notify.error({
                title: "提示",
                message: "请选择部门",
              });
            } else {
              if (this.cDetailId == undefined) {
                var detail = this.ruleForm;
                detail.customer_id = this.customerId;
                detail.review_level =
                  detail.more_account == 0 ? 0 : detail.review_level;
                this.$posts("api/pcadmin/customer/customerCreateUp", this.encode(detail)).then(
                  (res) => {
                    if (res.success == true) {
                      this.$notify({
                        title: "成功",
                        message: res.data,
                        type: "success",
                      });
                      this.update()
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.data,
                      });
                    }
                  }
                );
              } else {
                // 修改详细信息
                var details = this.ruleForm;
                details.customer_id = this.customerId;
                details.c_detail_id = this.cDetailId;
                details.review_level =
                  details.more_account == 0 ? 0 : details.review_level;
                this.$posts("api/pcadmin/customer/customerCreateUp", this.encode(details)).then(
                  (res) => {
                    if (res.success == true) {
                      this.$notify({
                        title: "成功",
                        message: res.data,
                        type: "success",
                      });
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.data,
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
      filterNode(value, data) {
        if (!value) return true;
        return data.department_name.indexOf(value) !== -1;
      },
      handleNodeClicks(data) {
        this.ruleForm.department_id = data.department_id;
        this.ruleForm.department_name = data.department_name;
      },
      close() {
        this.departmentflag = false;
      },
      sureadds() {
        if (this.ruleForm.department_id == "") {
          this.$notify.error({
            title: "提示",
            message: "请选择部门",
          });
        } else {
          this.departmentflag = false;
        }
      },
      update() {
        this.$fetch("/customer-message/c_detail_id/" + this.customerId).then(
          (res) => {
            if (res.success == 'true') {
              this.ruleForm.billing_cycle = res.result.billing_cycle;
              this.ruleForm.checking_remark = res.result.checking_remark;
              this.ruleForm.credit = res.result.credit;
              this.ruleForm.integral = res.result.integral;
              this.ruleForm.integral_grade = res.result.integral_grade;
              this.ruleForm.invoice_address = res.result.invoice_address;
              this.ruleForm.invoice_bank = res.result.invoice_bank;
              this.ruleForm.invoice_bank_account = res.result.invoice_bank_account;
              this.ruleForm.invoice_cate = res.result.invoice_cate;
              this.ruleForm.invoice_content = res.result.invoice_content;
              this.ruleForm.invoice_duty = res.result.invoice_duty;
              this.ruleForm.invoice_email = res.result.invoice_email;
              this.ruleForm.invoice_phone = res.result.invoice_phone;
              this.ruleForm.invoice_remark = res.result.invoice_remark;
              this.ruleForm.invoice_type = res.result.invoice_type;
              this.ruleForm.invoice_title = res.result.invoice_title;
              this.ruleForm.is_vip = res.result.is_vip;
              this.ruleForm.level = res.result.level;
              this.ruleForm.more_account = res.result.more_account.toString();
              this.ruleForm.normal_grade = res.result.normal_grade;
              this.ruleForm.order_count = res.result.order_count;
              this.ruleForm.order_remark = res.result.order_remark;
              this.ruleForm.out_shoppe = res.result.out_shoppe.toString();
              this.ruleForm.pay_type = res.result.pay_type;
              this.ruleForm.pay_method = res.result.pay_method;
              this.ruleForm.rate = res.result.rate;
              this.ruleForm.review_level = res.result.review_level.toString();
              this.ruleForm.review_order = res.result.review_order;
              this.ruleForm.status = res.result.status.toString();
              this.ruleForm.tally_remark = res.result.tally_remark;
              this.ruleForm.vip_grade = res.result.vip_grade;
              this.ruleForm.department_id = res.result.department_id;
              this.ruleForm.department_name = res.result.department_name;
              this.ruleForm.vip_shoppe = res.result.vip_shoppe.toString();
              // this.ruleForm.saleman = "";
              // this.ruleForm.service = "";
              // this.ruleForm.checking = "";
              var that = this;
              // setTimeout(function () {
              //   for (var i = 0; i < that.salemanList.length; i++) {
              //     if (that.salemanList[i].admin_id == res.result.saleman) {
              //       that.ruleForm.saleman = res.result.saleman;
              //       break;
              //     }
              //   }
              // }, 100);
              // setTimeout(function () {
              //   for (var i = 0; i < that.serviceList.length; i++) {
              //     if (that.serviceList[i].admin_id == res.result.service) {
              //       that.ruleForm.service = res.result.service;
              //       break;
              //     }
              //   }
              // }, 200);
              // setTimeout(function () {
              //   for (var i = 0; i < that.checkingList.length; i++) {
              //     if (that.checkingList[i].admin_id == res.result.checking) {
              //       that.ruleForm.checking = res.result.checking;
              //       break;
              //     }
              //   }
              // }, 300);
              this.ruleForm.payment_type =
                res.result.payment_type == 0 ?
                "" :
                res.result.payment_type;
              this.ruleForm.fixed_pay_date =
                res.result.fixed_pay_date == null ? 0 : res.result.fixed_pay_date;
            } else {
              var reset = {
                customer_id: "",
                // saleman: "",
                // service: "",
                // checking: "",
                level: 3,
                rate: 100,
                order_count: 2,
                pay_type: "",
                order_remark: "",
                tally_remark: "",
                credit: "",
                billing_cycle: "",
                pay_method: "",
                checking_remark: "",
                invoice_title: "",
                invoice_remark: "",
                invoice_duty: "",
                invoice_bank: "",
                invoice_bank_account: "",
                invoice_phone: "",
                invoice_email: "",
                invoice_address: "",
                more_account: "",
                vip_shoppe: "",
                invoice_type: "",
                review_level: "",
                status: "",
                out_shoppe: "",
                invoice_cate: "纸质发票",
                invoice_content: "",
                is_vip: "",
                fixed_pay_date: "",
                payment_type: "",
                department_name: "",
                department_id: "",
              };
              this.$store.commit("clearBrowseDetails", reset);
            }
          }
        );
      }
    },
    computed: {
      ruleForm() {
        return this.$store.state.browseDetails.ruleForm;
      },
      customerId() {
        return this.$store.state.customerId;
      },
      bodyHeight() {
        return this.$store.state.bodyHeight;
      },
      cDetailId() {
        return this.$store.state.cDetailId;
      },
      fws() {
        return localStorage.getItem("fws");
      },
    },
    watch: {
      filterText(val) {
        this.$refs.tree2.filter(val);
      },
    },
    created() {
      this.$fetchs("/api/common/period/list").then(res => {
      console.log(res);
      if (res.success == "true") {
          this.expressComps = res.data;
        } else {
          this.expressComps = [];
        }
    })
      var query = {
        type: "all",
      };
      this.$post("/department-list", this.encode(query)).then((res) => {
        if (res.success == "true") {
          this.type = res.result;
        } else {
          this.type = [];
        }
      });
      if (this.fws == "true") {
        // this.$fetch("/company-crew-query/sales/2").then((res) => {
        //   if (res.success == "true") {
        //     this.salemanList = res.result;
        //   } else {
        //     this.salemanList = [];
        //   }
        // });
        // this.$fetch("/company-crew-query/service/2").then((res) => {
        //   if (res.success == "true") {
        //     this.serviceList = res.result;
        //   } else {
        //     this.serviceList = [];
        //   }
        // });
        // this.$fetch("/company-crew-query/finance/2").then((res) => {
        //   if (res.success == "true") {
        //     this.checkingList = res.result;
        //   } else {
        //     this.checkingList = [];
        //   }
        // });
      } else {
        // this.$fetch("/company-crew-query/sales").then((res) => {
        //   if (res.success == "true") {
        //     this.salemanList = res.result;
        //   } else {
        //     this.salemanList = [];
        //   }
        // });
        // this.$fetch("/company-crew-query/service").then((res) => {
        //   if (res.success == "true") {
        //     this.serviceList = res.result;
        //   } else {
        //     this.serviceList = [];
        //   }
        // });
        // this.$fetch("/company-crew-query/finance").then((res) => {
        //   if (res.success == "true") {
        //     this.checkingList = res.result;
        //   } else {
        //     this.checkingList = [];
        //   }
        // });
      }
      this.update()
    },
  };

</script>


<style scoped lang='less'>
  .customerDetails {
    overflow: auto;
    padding: 10px;

    .width120 {
      width: 150px;
      margin-right: 70px;
    }

    .margin-right {
      margin-right: 0;
    }

    .width725 {
      width: 725px;
    }

    .width425 {
      width: 425px;
    }

    .suppliersearch {
      width: 100%;
      height: 100%;
      position: fixed;
      left: 0;
      top: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 100;

      .mains {
        width: 600px;
        height: 600px;
        background: white;
        position: absolute;
        border-radius: 2px;
        top: 50%;
        left: 50%;
        transform: translateX(-50%) translateY(-50%);
        z-index: 100;

        .top {
          height: 40px;
          line-height: 40px;
          padding-left: 10px;

          >span {
            font-size: 16px;
            font-weight: bolder;
          }

          .close {
            font-size: 22px;
            float: right;
            margin: 9px;
            cursor: pointer;
          }

          .width150 {
            width: 150px;
            float: right;
            margin: 0 5px;
          }
        }

        .middle {
          height: 520px;

          .left {
            width: 200px;
            height: 100%;
            float: left;
            border: 1px solid #eaeaea;
            padding: 5px;

            .trees {
              overflow: auto;
              margin: 5px;
            }

            .trees::-webkit-scrollbar {
              display: none;
            }
          }

          .lefts {
            width: 600px;
            height: 100%;
            float: left;
            border: 1px solid #eaeaea;
            padding: 10px;

            .trees {
              overflow: auto;
              margin: 5px;
            }

            .trees::-webkit-scrollbar {
              display: none;
            }
          }

          .right {
            border: 1px solid #eaeaea;
            width: 990px;
            height: 100%;
            float: right;
            position: relative;
          }
        }

        .bottom {
          height: 40px;
          line-height: 40px;

          .sure {
            float: right;
            margin: 6px;
          }
        }

        .pagings {
          bottom: 0;
        }
      }
    }
  }

</style>

<style lang="less">
  .customerDetails .el-select .el-tag {
    height: 22px;
    line-height: 22px;
  }

</style>
