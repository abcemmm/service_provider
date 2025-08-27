<template>
  <div class="Invoice">
    <el-dialog
      title="发票预览"
      :visible.sync="dialogVisible"
      width="1200px"
      center
      :before-close="handleClose"
      :close-on-press-escape="false"
      :close-on-click-modal="false"
    >
      <div class="wrap">
        <div class="header">
          <el-row>
            <el-col :span="1">
              <div class="hea-left">
                <p>购</p>
                <p>买</p>
                <p>方</p>
              </div>
            </el-col>
            <el-col :span="15">
              <div class="hea-con">
                <el-form
                  :label-position="labelPosition"
                  label-width="130px"
                  :model="invoiceData1"
                  ref="form"
                >
                  <el-form-item>
                    <label
                      slot="label"
                      style="font-size:18px;"
                    >名&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;称:</label>
                    <el-input v-model="invoiceData1.invoice_title" disabled></el-input>
                  </el-form-item>
                  <el-form-item label="纳税人识别号:">
                    <el-input v-model="invoiceData1.duty_num" disabled></el-input>
                  </el-form-item>
                  <el-form-item label="地址丶电话:">
                    <el-input v-model="invoiceData1.phone" disabled></el-input>
                  </el-form-item>
                  <el-form-item label="开户行及账号:">
                    <el-input v-model="invoiceData1.cust_bank" disabled></el-input>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
            <el-col :span="8"></el-col>
          </el-row>
        </div>

        <div class="content">
          <div v-if="lengthStatus">
               <el-table :data="tableData1" size="mini" height="200" ref="multipleTabless"
                    @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="50" :selectable="disableCheckbox"></el-table-column>
                    <el-table-column prop="order.admin_order_num" label="订单号" width="150"></el-table-column>
                    <el-table-column prop="name" label="商品名称" show-overflow-tooltip></el-table-column>
                    <el-table-column prop="price" label="单价" width="150"></el-table-column>
                     <el-table-column prop="amount" label="订单金额" width="100">
                        <template slot-scope="scope">
                            <span>{{fixed(scope.row.amount)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="unit" label="单位" width="100"></el-table-column>
                    <el-table-column prop="count" label="数量" width="100"></el-table-column>
                    <el-table-column prop="invoice_count" label="已申请数量" width="120"></el-table-column>
                    <el-table-column label="申请数量" fixed="right" align="center" width="150">
                        <template slot-scope="scope">
                            <el-input-number size="mini" v-model="scope.row.no_invoice_count" disabled controls-position="right"
                                :max="scope.row.count * 1" :min="0"></el-input-number>
                        </template>
                    </el-table-column>
                </el-table>
            <!-- <el-table
              ref="multipleTable"
              :data="tableData1"
              tooltip-effect="dark"
              style="width: 1040px;"
              :header-cell-style="{background:'rgb(205,228,246)',textAlign:'center'}"
              border
            >
              <el-table-column type="index" width="50" label="序号"></el-table-column>
              <el-table-column
                prop="name"
                label="货物或应税劳务丶服务名称"
                width="200"
                :resizable="false"
                align="center"
              >
                <!<template slot-scope="scope">{{ scope.row.date }}</template> -->
              <!-- </el-table-column>
              <el-table-column
                prop="model"
                label="规格型号"
                :resizable="false"
                align="center"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column prop="unit" label="单位" :resizable="false" align="center" width="112"></el-table-column>
              <el-table-column prop="count" label="数量" :resizable="false" align="center" width="112">
                <template slot-scope="scope">{{ scope.row.count * 1 | fixed}}</template>
              </el-table-column>
              <el-table-column label="单价" :resizable="false" align="center" width="112">
                <template slot-scope="scope">{{ prices(scope.row) | fixed}}</template>
              </el-table-column>
              <el-table-column label="金额" :resizable="false" align="center" width="112">
                <template slot-scope="scope">{{ amount(scope.row) | fixed}}</template>
              </el-table-column>
              <el-table-column prop="tax_rate" label="税率" :resizable="false" align="center" width="112"></el-table-column>
              <el-table-column label="税额" :resizable="false" align="center" width="112">
                <template slot-scope="scope">{{ TaxAmount(scope.row) | fixed}}</template>
              </el-table-column>
            </el-table> -->
          </div>
          <div v-else class="details">
            <el-button type="primary" size="small" @click="showDrawer">查看货物或应税劳务丶服务名称清单</el-button>
          </div>
          <el-row style="margin-top: 30px;">
            <el-col :span="8">
            </el-col>
            <el-col :span="16" style="text-align:right;">
              <!-- 不含税金额 -->
            </el-col>
          </el-row>
        </div>
        <div class="bottom">
          <el-row>
            <el-col :span="1">
              <div class="bot-left">
                <p>销</p>
                <p>售</p>
                <p>方</p>
              </div>
            </el-col>
            <el-col :span="15">
              <div class="bot-con">
                <el-form
                  :label-position="labelPosition"
                  label-width="130px"
                  :model="invoiceData"
                  ref="form"
                >
                  <el-form-item>
                    <label
                      slot="label"
                      style="font-size:18px;"
                    >名&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;称:</label>
                    <el-input :value="TEXT.company_name_full" disabled></el-input>
                  </el-form-item>
                  <el-form-item label="纳税人识别号:">
                    <el-input :value="TEXT.invoice_duty" disabled></el-input>
                  </el-form-item>
                  <el-form-item label="地址丶电话:">
                    <el-input :value="TEXT.address + ' ' + TEXT.phone" disabled></el-input>
                  </el-form-item>
                  <el-form-item label="开户行及账号:">
                    <el-input v-model="XBank" disabled></el-input>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
            <el-col :span="1">
              <div class="bot-right">
                <p>备</p>
                <p>注</p>
              </div>
            </el-col>
            <el-col :span="7">
              <el-input
                type="textarea"
                :rows="4"
                placeholder
                v-model="textarea"
                resize="none"
                disabled
              ></el-input>
            </el-col>
          </el-row>
        </div>
      </div>
      <div class="footer">
        <a-row>
          <a-col :span="24">
            <el-form :inline="true" :model="formInline" class="demo-form-inline">
              <el-form-item label="收款人:">
                <el-input v-model="payeeName" placeholder disabled size="mini"></el-input>
              </el-form-item>
              <el-form-item label="复核:">
                <el-input v-model="checkerName" placeholder disabled size="mini"></el-input>
              </el-form-item>
              <el-form-item label="开票人:">
                <el-input v-model="drawerName" placeholder disabled size="mini"></el-input>
              </el-form-item>
              <el-form-item label="销售方:">
                <span style="font-size:16px;color:#9a2300">（章）</span>
              </el-form-item>
            </el-form>
          </a-col>
        </a-row>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogSure" size="small" style="margin-right:200px;">确 定</el-button>
        <el-button @click="handleClose" type="info" size="small">取 消</el-button>
      </span>
    </el-dialog>

    <!-- 查看货物或应税劳务丶服务名称清单 -->
    <!-- <el-drawer
      title="查看货物或应税劳务丶服务名称清单"
      size="1200px"
      :visible.sync="DrawerStatus"
      :with-header="true"
      @close="closeDrawer"
      custom-class="drawerstyle"
    >
      <el-table :data="tableData1" size="mini" height="500" ref="multipleTabless"
                    @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="50"></el-table-column>
                    <el-table-column prop="order.admin_order_num" label="订单号" width="150"></el-table-column>
                    <el-table-column prop="name" label="商品名称" show-overflow-tooltip></el-table-column>
                    <el-table-column prop="price" label="单价" width="150"></el-table-column>
                    <el-table-column prop="unit" label="单位" width="100"></el-table-column>
                    <el-table-column prop="count" label="数量" width="100"></el-table-column>
                    <el-table-column prop="invoice_count" label="已申请数量" width="120"></el-table-column>
                    <el-table-column label="申请数量" fixed="right" align="center" width="150">
                        <template slot-scope="scope">
                            <el-input-number size="mini" v-model="scope.row.no_invoice_count" controls-position="right"
                                :max="scope.row.count * 1" :min="0"></el-input-number>
                        </template>
                    </el-table-column>
                </el-table>
    </el-drawer> -->
  </div>
</template>

<script>
export default {
  data() {
    return {
      dialogVisible: true,
      labelPosition: "right",
      labelPosition1: "top",
      invoiceData1: {},
      form: {
        name: "",
        number: "",
        address: "",
        bank: ""
      },
      textarea: "",
      formInline: {
        user: ""
      },
      loadingStatus: false,
      lengthStatus: false,
      DrawerStatus: false
    };
  },
  props: ["invoiceData", "tableData", "drawerName", "payeeName", "checkerName"],
  filters: {
    fixed(date) {
      return date.toFixed(2);
    }
  },
  created () {
    this.invoiceData1 = this.invoiceData;
    this.tableData1 = this.tableData;
    console.log(this.invoiceData1);
    if (this.tableData1.length > 8) {
      this.lengthStatus = false;
    } else {
      this.lengthStatus = true;
    }
  },
  methods: {
    // 仅对 type=selection 的列有效，类型为 Function，Function 的返回值用来决定这一行的 CheckBox 是否可以勾选
    disableCheckbox(row, rowIndex) {
      if (row.invoice_count * 1 < row.count * 1) {
        return true;
      } else {
        return false;
      }
    },
    handleClose() {
      this.$emit("InvoceClose");
    },
    dialogSure() {
      this.$emit("dialogSure1");
    },
    // 金额转大写
    digitUppercase(n) {
      var fraction = ["角", "分"];
      var digit = ["零", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"];
      var unit = [
        ["元", "万", "亿"],
        ["", "拾", "佰", "仟"]
      ];
      var head = n < 0 ? "欠" : "";
      n = Math.abs(n);
      var s = "";
      for (var i = 0; i < fraction.length; i++) {
        s += (
          digit[Math.floor(n * 10 * Math.pow(10, i)) % 10] + fraction[i]
        ).replace(/零./, "");
      }
      s = s || "整";
      n = Math.floor(n);
      for (var i = 0; i < unit[0].length && n > 0; i++) {
        var p = "";
        for (var j = 0; j < unit[1].length && n > 0; j++) {
          p = digit[n % 10] + unit[1][j] + p;
          n = Math.floor(n / 10);
        }
        s = p.replace(/(零.)*零$/, "").replace(/^$/, "零") + unit[0][i] + s;
      }
      return (
        head +
        s
          .replace(/(零.)*零元/, "元")
          .replace(/(零.)+/g, "零")
          .replace(/^整$/, "零元整")
      );
    },
    // 单价
    prices(row) {
      return row.price - row.price * row.tax_rate;
    },
    // 金额
    amount(row) {
      let price = row.price - row.price * row.tax_rate;
      return price * row.count;
    },
    // 税额
    TaxAmount(row) {
      return row.price * row.tax_rate;
    },
    showDrawer() {
      this.DrawerStatus = true;
    }
  },
  computed: {
    bodyHeight() {
      return this.$store.state.bodyHeight;
    },
    Addres() {
      return this.invoiceData1.address + " " + this.invoiceData1.cust_phone;
    },
    Bank() {
      return (
        this.invoiceData1.invoice_bank +
        " " +
        this.invoiceData1.invoice_bank_account
      );
    },
    XBank() {
      if (this.invoiceData1.bank_name && this.invoiceData1.bank_num) {
        return this.invoiceData1.bank_name + " " + this.invoiceData1.bank_num;
      }
    }
  }
};
</script>

<style lang="less">
.Invoice .el-dialog--center .el-dialog__body {
  padding: 25px 25px 25px;
}
.wrap[data-v-370e9e3a] {
    /* height: 600px; */
    border: 2px solid #9a2300;
    margin: 0 auto;
    font-family: "KaiTi";
}
.wrap .el-form-item {
  margin-bottom: 0;
} 

.wrap .el-form-item label:after {
  content: " ";
  display: inline-block;
  width: 100%;
}

.wrap .el-form-item__label {
  font-size: 18px;
  //   font-weight: 600;
  color: #9a2300;
  height: 25px;
  line-height: 25px;
  text-align: justify;
}

.wrap .el-form-item__content {
  line-height: 25px;
}

.wrap .el-input__inner {
  font-family: "Microsoft YaHei";
  color: #000;
  height: 22px;
}

.wrap .el-table__body td {
  color: #000;
}

.wrap .el-table__body td div {
  font-size: 16px;
}

.wrap .el-table::before {
  height: 0;
}

.wrap .el-table th > .cell {
  font-family: "Microsoft YaHei";
  font-size: 13px;
  //   font-weight: 600;
}

.wrap .el-input.is-disabled .el-input__inner {
  color: #000;
}

.wrap .el-table__body td div {
  font-size: 12px;
  font-family: "Microsoft YaHei";
}

.bottom .el-textarea__inner {
  border: none;
}

.footer .el-form-item {
  color: #9a2300;
}

.footer .el-form-item__label {
  font-size: 18px;
  color: #9a2300;
}

.footer .el-form-item:nth-child(4) {
  float: right;
}

.footer .el-input.is-disabled .el-input__inner {
  font-family: "Microsoft YaHei";
  font-size: 16px;
  color: #000;
}
.Invoice {
  .el-drawer__header {
    span {
      font-size: 16px;
      font-weight: 600;
      color: #409eff;
      text-align: center;
    }
  }
}
</style>
<style lang="less" scoped>
.el-row {
  font-size: 18px;
  text-align: center;
//   background-color : #fff;
}

.wrap {
  width: 1040px;
  height:30px;
  // height: 473px;
  border: 2px solid #9a2300;
  margin: 0 auto;
  font-family: "KaiTi";
}

.header {
  width: 100%;
  height: 100px;
  border-bottom: 2px solid #9a2300;
 background-color : #fff;
  p {
    height: 33px;
    line-height: 33px;
    color: #9a2300;
    font-size: 18px;
  }
}

.hea-left,
.hea-con {
  height: 100px;
  border-right: 2px solid #9a2300;
  text-align: center;
}

.hea-con {
  padding-left: 10px;
  border-right: 2px solid #9a2300;
}

.content {
  border-bottom: 2px solid #9a2300;
  position: relative;
}

// .content span {
//   font-size: 18px;
//   color: #9a2300;
// }

.content .el-row {
  height: 28px;
  line-height: 28px;
}
.details {
  width: 80px;
  text-align: center;
  margin: 80px auto;
  font-family: "Microsoft YaHei";
  display: flex;
  justify-content: center;
}
.total {
  height: 23px;
  line-height: 23px;
  font-size: 18px;
  //   font-weight: 600;
  border-bottom: 2px solid #9a2300;
}

.total-left {
  height: 23px;
  line-height: 23px;
  border-right: 2px solid #9a2300;
  font-size: 18px;
  letter-spacing: 10px;
  color: #9a2300;
}

.total-right {
  height: 23px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: normal;
  padding: 0 60px 0 50px;
}

.total-right-left,
.total-right-right {
  font-size: 18px;
  color: #000;
}

.total-right-right span {
  color: #9a2300;
  font-size: 18px;
  //   font-weight: 600;
  letter-spacing: 10px;
}

.bottom {
  height: 100px;

  p {
    height: 33px;
    line-height: 33px;
    color: #9a2300;
    font-size: 18px;
    // font-weight: 600;
  }
}

.bot-left,
.bot-con {
  height: 100px;
  border-right: 2px solid #9a2300;
  text-align: center;
}

.bot-con {
  padding-left: 10px;
  border-right: 2px solid  #9a2300;
}

.bot-right {
  border-right: 2px solid #9a2300;
}

.bot-right p {
  height: 50px;
  line-height: 50px;
  color: #9a2300;
  font-size: 18px;
  //   font-weight: 600;
}

.footer {
  width: 1040px;
  height: 30px;
  margin: 15px auto;
  font-family: "KaiTi";
  color: #9a2300;
  font-size: 18px;
}
</style>
