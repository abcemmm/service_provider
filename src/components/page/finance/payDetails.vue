<template>
  <div class="receiptDetails">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">财务管理 /</span>
      <span class="shoukuan">付款单 /</span>
      <span class="detail">详情</span>
    </div>
    <!-- 头部创建订单小标题 -->
    <div class="top shadow">
      <div class="topleft">
        <p>付款单详情</p>
        <div>
          <span>付款单号：</span>
          <label>{{ checking_num }}</label>
        </div>
        <div>
          <span>付款对象：</span>
          <label>{{ full_name }}</label>
        </div>
        <div>
          <span>生成时间：</span>
          <label>{{add_date == null? '' : timestampToTime(add_date)}}</label>
        </div>
        <div>
          <span>备注：</span>
          <label>{{ remark }}</label>
        </div>
        <div>
          <span>付款金额：</span>
          <label>{{ amount }}</label>
        </div>
      </div>
      <!-- 右侧支付状态展示 -->
      <div class="topright">
        <span class="paystatus">支付状态</span>
        <el-steps class="part" align-center>
          <el-step
            title="未支付"
            :description="'未支付金额：' + non_payment"
            icon="el-icon-success"
            status="finish"
          ></el-step>
          <el-step
            title="支付中"
            :description="'已收款金额：' + prepaid"
            icon="el-icon-success"
            :status="active1 != 1 ? 'finish' : 'wait'"
          ></el-step>
          <el-step title="支付完成" icon="el-icon-success" :status="active1 == 3 ? 'finish' : 'wait'"></el-step>
        </el-steps>
        <span class="invoisestat">开票状态</span>
        <el-steps class="part" align-center>
          <el-step
            title="未开票"
            :description="'未开票金额：' + non_invoice"
            icon="el-icon-success"
            status="finish"
          ></el-step>
          <el-step
            title="开票中"
            :description="'已开票金额：' + invoiced"
            icon="el-icon-success"
            :status="active2 != 1 ? 'finish' : 'wait'"
          ></el-step>
          <el-step title="开票完成" icon="el-icon-success" :status="active2 == 3 ? 'finish' : 'wait'"></el-step>
        </el-steps>
      </div>
      <!-- 右侧支付状态展示 -->
    </div>
    <!-- 订单列表展示 -->
    <div class="right shadow">
      <!-- <div class="detailsForm">
        <el-table
          :data="tableData1"
          :max-height="bodyHeight - 384"
          style="width:100%"
          size="mini"
          v-loading="loading"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection"></el-table-column>
          <el-table-column type="index" label="序号"></el-table-column>
          <el-table-column label="订单号">
            <template slot-scope="scope">
              <div
                @click="ordernum(scope.row)"
                style="cursor:pointer; color:#1943a9"
              >{{ scope.row.admin_order_num }}</div>
            </template>
          </el-table-column>
          <el-table-column prop label="客户名称" show-overflow-tooltip></el-table-column>
          <el-table-column prop="service_charge" label="服务费">
            <template slot-scope="scope">
              <span>{{ (scope.row.service_charge * 1).toFixed(2) }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="service_rate" label="服务费折扣">
            <template slot-scope="scope">
              <span>{{ (scope.row.service_rate * 1).toFixed(2) }}</span>
            </template>
          </el-table-column>
          <el-table-column prop label="订单金额"></el-table-column>
          <el-table-column prop label="发票号"></el-table-column>
          <el-table-column prop label="发票金额"></el-table-column>
          <el-table-column prop label="开票明细"></el-table-column>
          <el-table-column prop label="型号"></el-table-column>
          <el-table-column prop label="单价"></el-table-column>
          <el-table-column prop label="数量"></el-table-column>
        </el-table>
       
      </div>-->
    </div>
    <!-- 订单列表展示 -->
    <div style="width:100%;overflow:auto">
      <div class="head">
        <div class="fl" style="width:51px;padding-left:10px">序号</div>
        <div class="fl" style="width:101px;padding-left:10px">订单号</div>
        <div class="fl" style="width:201px;padding-left:10px">客户名称</div>
        <div class="fl" style="width:151px;padding-left:10px">订单金额</div>
        <div class="fl" style="width:151px;padding-left:10px">发票号</div>
        <div class="fl" style="width:151px;padding-left:10px">发票金额</div>
        <div class="fl" style="width:201px;padding-left:10px">开票明细</div>
        <div class="fl" style="width:101px;padding-left:10px">型号</div>
        <div class="fl" style="width:151px;padding-left:10px">单价</div>
        <div class="fl" style="width:101px;padding-left:10px">数量</div>
      </div>
      <div
        v-for="(item,index) in tableData1"
        :key="index"
        style="display:flex;width:1370px;"
        v-bind:style="index + 1 == tableData1.length ? 'border-bottom:1px solid #C3C3C3' : ''"
      >
        <div style="float:left;border:1px solid #C3C3C3;padding-left:10px;border-right:none;border-bottom:none">
          <div
            style="height:30px;display:inline-block;line-height:30px;width:51px;vertical-align:top;float:left;padding-left:10px"
          >{{index + 1}}</div>
          <div
            style="height:30px;display:inline-block;line-height:30px;width:101px;vertical-align:top;color:#409EFF;cursor:pointer;float:left;padding-left:10px"
            @click="ordernum(item)"
          >{{item.admin_order_num}}</div>
          <div
            style="height:30px;display:inline-block;line-height:30px;width:201px;vertical-align:top;float:left;padding-left:10px;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;"
          >{{item.customer.full_name}}</div>
          <div
            style="height:30px;display:inline-block;line-height:30px;width:151px;vertical-align:top;float:left;padding-left:10px"
          >{{item.amount}}</div>
        </div>
        <div style="float:left;">
          <div
            v-for="(item1,index1) in item.invoice"
            :key="index1"
            style="overflow:hidden;display:flex"
          >
            <div style="float:left;width:302px;border:1px solid #C3C3C3;border-right:none;border-bottom:none">
              <div
                style="height:30px;display:inline-block;line-height:30px;width:150px;vertical-align:top;float:left;padding-left:10px"
              >{{item1.invoice_number}}</div>
              <div
                style="height:30px;display:inline-block;line-height:30px;width:150px;vertical-align:top;float:left;padding-left:10px"
              >{{item1.invoice_money}}</div>
            </div>
            <div style="float:left;">
              <div
                v-for="(item2,index2) in item1.invoice_item"
                :key="index2"
                style="overflow:hidden;display:flex"
              >
                <div style="border:1px solid #C3C3C3;border-bottom:none">
                  <div
                    style="height:30px;display:inline-block;line-height:30px;width:200px;vertical-align:top;float:left;padding-left:10px;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;"
                  >{{item2.invoice_name}}</div>
                  <div
                    style="height:30px;display:inline-block;line-height:30px;width:100px;vertical-align:top;float:left;padding-left:10px"
                  >{{item2.invoice_model}}</div>
                  <div
                    style="height:30px;display:inline-block;line-height:30px;width:150px;vertical-align:top;float:left;padding-left:10px"
                  >{{item2.invoice_price}}</div>
                  <div
                    style="height:30px;display:inline-block;line-height:30px;width:100px;vertical-align:top;float:left;padding-left:10px"
                  >{{fixed(item2.invoice_count * 1)}}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 查看订单明细 弹窗 -->
    <div class="darkBoxs" v-if="copyflag">
      <div class="main">
        <div class="top11">
          <span>基本信息</span>
          <i class="el-icon-close right" @click="copyflag = false"></i>
        </div>
        <div class="jiben">
          <div>
            <span>订单号：</span>
            <label>{{ ordertan }}</label>
          </div>
          <div>
            <span>客户名称：</span>
            <label>{{ ordercus }}</label>
          </div>
          <div>
            <span>金额：</span>
            <label>{{ orderprice }}</label>
          </div>
          <div>
            <span>创建时间：</span>
            <label>{{ orderadd }}</label>
          </div>
        </div>
        <!-- 收款单列表 -->
        <div class="main-liao">
          <div class="mingxi">订单明细</div>
          <div>
            <template>
              <el-table
                ref="multipleTable"
                tooltip-effect="dark"
                :data="tableData2"
                style="width: 100%"
                height="320"
                v-loading="loadingtan"
                @select="handleSelectChange"
                @selection-change="handleSelectionChange"
                @select-all="handleSelectAllChange"
              >
                <el-table-column
                  prop="good_name"
                  label="商品名称"
                  min-width="300"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column
                  prop="invoicesNames.invoice_model"
                  label="型号"
                  width="150"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column prop="unit" label="单位" width="100"></el-table-column>
                <el-table-column prop="price" label="单价" width="150">
                  <template slot-scope="scope">
                    <span>{{ fixed(scope.row.price * 1) }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="count" label="数量" width="100" :formatter="formatType"></el-table-column>
                <el-table-column prop="add_date" label="小计" width="150">
                  <template slot-scope="scope">
                    <span>{{ fixed(scope.row.price * scope.row.count) }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </template>
          </div>
          <!-- 分页 -->
          <!-- <div class="tanfenye">
            <el-pagination
              background
              layout="prev, pager, next"
              :current-page="pagetan"
              :total="totaltan"
              @current-change="triggerpagetan"
            >
            </el-pagination>
          </div>-->
          <!-- 分页 -->
        </div>
        <!-- 收款单列表-->
      </div>
    </div>
    <!-- 查看订单明细  弹窗 -->
  </div>
</template>

<script>
export default {
  data() {
    return {
      loading: true,
      loadingtan: true,
      copyflag: false, //创建单弹窗
      checking_num: "", //付款单号
      full_name: "", //付款对象
      add_date: "", //生成时间
      remark: "", //备注
      amount: "", //对账金额
      ordertan: "", //订单号
      ordercus: "",
      orderprice: "",
      orderadd: "",
      tableData1: [], //订单详情列表
      tableData2: [],
      detailsFlag: true,
      recordFlag: false,
      summaryFlag: false,
      orderInfor: [],
      url0: "",
      url1: "",
      url2: "",
      picList: [],
      imgUrl: "",
      imgFlag: false,
      orderId: "",
      box_flag: false,
      filtration: "过滤",
      listname: "订单列表",
      active1: 1,
      active2: 1,
      non_payment:0,
      prepaid:0,
      non_invoice:0,
      invoiced:0,
    };
  },
  methods: {
    //点击订单号展示弹窗
    ordernum(row) {

      this.copyflag = true;
      this.$fetchs(
        "/api/service/order/order/" +
          row.order_id +
          "?include=orderItems,orderItems.invoicesNames,customer"
      ).then(res => {
        // if (res.data.length!==0) {
        //   this.tableData2 = res.data;
        //   this.ordertan=res.data.admin_order_num
        //   // this.total = res.meta.pagination.total;
        // } else {
        //   this.tableData2 = [];
        // }
        this.loadingtan = false;
        this.tableData2 = res.orderItems.data;
        this.ordertan = res.admin_order_num;
        this.ordercus = res.customer.full_name;
        this.orderprice = res.amount;
        this.orderadd = res.add_date;
      });
    }
  },
  // 收款单详情接口
  created() {
    var id = this.$route.params.order_checking_id;
    this.$fetchs(
      "/api/service/checkingOrder/pay/checking/detail?order_checking_id=" + id
    ).then(res => {
      this.loading = false;
      this.checking_num = res.data.checking_data.checking_num
      // this.full_name = res.data.checking_data.customer.full_name
      this.amount = res.data.checking_data.amount
      this.add_date = res.data.checking_data.add_date
      this.active1 = res.data.checking_data.pay_status * 1 + 1
      this.active2 = res.data.checking_data.invoice_status * 1 + 1
      this.tableData1 = res.data.order_data
      this.invoiced = res.data.checking_data.invoiced;
      this.prepaid = res.data.checking_data.prepaid;
      this.non_payment = res.data.checking_data.non_payment;
      this.non_invoice = res.data.checking_data.non_invoice;
    });
  },
  // methods: {
  //     //    多选事件操作
  //   toggleSelection(rows) {
  //     if (rows) {
  //       rows.forEach((row) => {
  //         this.$refs.multipleTable.toggleRowSelection(row);
  //       });
  //     } else {
  //       this.$refs.multipleTable.clearSelection();
  //     }
  //   },
  //   handleSelectionChange(val) {
  //     this.multipleSelection = val;
  //   },
  //   handleCommand(command) {
  //     if (command == "1") {
  //       this.listname = "订单列表";
  //       this.showDetails();
  //     } else if (command == "2") {
  //       this.listname = "订单明细";
  //       this.showRecord();
  //     } else {
  //       this.listname = "汇总明细";
  //       this.showSummary();
  //     }
  //   },
  //   handleClose(done) {
  //     if (this.box_flag) {
  //       this.box_flag = false;
  //     } else {
  //       this.box_flag = true;
  //     }
  //   },
  //   showDetails() {
  //     this.detailsFlag = true;
  //     this.recordFlag = false;
  //     this.summaryFlag = false;
  //   },
  //   showRecord() {
  //     this.detailsFlag = false;
  //     this.recordFlag = true;
  //     this.summaryFlag = false;
  //   },
  //   showSummary() {
  //     this.summaryFlag = true;
  //     this.detailsFlag = false;
  //     this.recordFlag = false;
  //   },
  //   formatState: function(row, column, cellValue) {
  //     if (cellValue === 0) {
  //       return "未处理";
  //     } else if (cellValue === 1) {
  //       return "装车中";
  //     } else if (cellValue === 2) {
  //       return "配送中";
  //     } else if (cellValue === 2) {
  //       return "已送达";
  //     }
  //   },
  //   // 开票申请
  //   ticket() {
  //     this.$router.push({ name: "ticketOpenings" });
  //   },
  //   // 销售收款
  //   cash() {
  //     this.$router.push({ name: "salesCashs" });
  //   },
  //   change1(row) {
  //     if (row == -1) {
  //       return "未分配";
  //     } else if (row == 0) {
  //       return "已分配";
  //     } else if (row == 1) {
  //       return "开始拣货";
  //     } else if (row == 2) {
  //       return "暂停拣货";
  //     } else if (row == 3) {
  //       return "已拣货";
  //     } else if (row == 4) {
  //       return "部分打印";
  //     } else if (row == 5) {
  //       return "已打印";
  //     }
  //   },
  //   change2(row) {
  //     if (row == -1) {
  //       return "未分配";
  //     } else if (row == 0) {
  //       return "已分配";
  //     } else if (row == 1) {
  //       return "收货中";
  //     } else if (row == 2) {
  //       return "已收货";
  //     } else if (row == 3) {
  //       return "入库中";
  //     } else if (row == 4) {
  //       return "已入库";
  //     }
  //   },
  //   getExcel0() {
  //     this.$fetch("/download-excels/checking-orders-list").then((res) => {
  //       // window.open(vm.baseUrl+'/download-the-form/order/'+res+'/'+window.localStorage.getItem('company_id'))
  //       setTimeout(function() {
  //         document.getElementById("download0").click();
  //       }, 100);
  //       this.url0 =
  //         this.baseUrl +
  //         "/download-the-form/checking-orders-list/" +
  //         res +
  //         "/" +
  //         window.localStorage.getItem("company_id") +
  //         "?order_checking_id=" +
  //         this.checkingId;
  //     });
  //   },
  //   getExcel1() {
  //     this.$fetch("/download-excels/checking-orders-items-list").then((res) => {
  //       // window.open(vm.baseUrl+'/download-the-form/order/'+res+'/'+window.localStorage.getItem('company_id'))
  //       setTimeout(function() {
  //         document.getElementById("download1").click();
  //       }, 100);
  //       this.url1 =
  //         this.baseUrl +
  //         "/download-the-form/checking-orders-items-list/" +
  //         res +
  //         "/" +
  //         window.localStorage.getItem("company_id") +
  //         "?order_checking_id=" +
  //         this.checkingId;
  //     });
  //   },
  //   getExcel2() {
  //     this.$fetch("/download-excels/checking-orders-items-sum-list").then(
  //       (res) => {
  //         // window.open(vm.baseUrl+'/download-the-form/order/'+res+'/'+window.localStorage.getItem('company_id'))
  //         setTimeout(function() {
  //           document.getElementById("download2").click();
  //         }, 100);
  //         this.url2 =
  //           this.baseUrl +
  //           "/download-the-form/checking-orders-items-sum-list/" +
  //           res +
  //           "/" +
  //           window.localStorage.getItem("company_id") +
  //           "?order_checking_id=" +
  //           this.checkingId;
  //       }
  //     );
  //   },
  //   getPic() {
  //     this.$fetch("/order-regress-img/" + this.orderId).then((res) => {
  //       if (res.success == "true") {
  //         this.picList = res.result;
  //         this.imgUrl = res.result[0].img_url;
  //         this.imgFlag = true;
  //       } else {
  //         this.picList = [];
  //         this.$notify({
  //           title: "提示",
  //           message: res.message,
  //           type: "warning",
  //         });
  //       }
  //     });
  //   },
  //   showPic(row) {
  //     this.imgFlag = true;
  //     this.imgUrl = row.img_url;
  //   },
  //   hide() {
  //     if (this.imgFlag == true) {
  //       this.imgFlag = false;
  //     }
  //   },
  //   payStatus(row) {
  //     if (row == 0) {
  //       return "未支付";
  //     } else if (row == 1) {
  //       return "部分支付";
  //     } else {
  //       return "已支付";
  //     }
  //   },
  // },
  computed: {
    // vuexPages: function() {
    //   return this.$store.state.pages;
    // },
    // checkingId() {
    //   return this.$store.state.checkingId;
    // },
    // checkingNum() {
    //   return this.$store.state.checkingNum;
    // },
    // baseUrl() {
    //   return this.$store.state.baseUrl;
    // },
    // vuexBread() {
    //   return this.$store.state.bread;
    // },
    bodyHeight() {
      return this.$store.state.bodyHeight;
    }
  }
  // beforeRouteEnter(to, from, next) {
  //   next((vm) => {
  //     // 基本信息
  //     var basic = {
  //       order_checking_id: vm.checkingId,
  //     };
  //     vm.$post("/checking-order-basic-query", vm.encode(basic)).then((res) => {
  //       if (res.success == "true") {
  //         vm.orderInfor = res.result;
  //         vm.orderInfor.amount = parseFloat(vm.orderInfor.amount);
  //         vm.orderInfor.invoiced = parseFloat(vm.orderInfor.invoiced);
  //         vm.orderInfor.prepaid = parseFloat(vm.orderInfor.prepaid);
  //         vm.active1 = vm.orderInfor.pay_status * 1 + 1;
  //         if (
  //           Math.abs(vm.orderInfor.invoiced * 1) ==
  //           Math.abs(vm.orderInfor.amount * 1)
  //         ) {
  //           vm.active2 = 3;
  //         } else if (
  //           Math.abs(vm.orderInfor.invoiced * 1) <
  //           Math.abs(vm.orderInfor.amount * 1)
  //         ) {
  //           vm.active2 = 2;
  //         } else {
  //           vm.active2 = 1;
  //         }
  //         vm.$store.commit("addFCustomerId", res.result.customer_id);
  //       } else {
  //         vm.orderInfor = [];
  //       }
  //     });
  //     // 订单列表
  //     vm.$post("/checking-orders-list-select", vm.encode(basic)).then((res) => {
  //       if (res.success == "true") {
  //         vm.tableData = res.result;
  //         vm.orderId = res.result[0].admin_order_num;
  //       } else {
  //         vm.tableData = [];
  //       }
  //     });
  //     // 订单明细
  //     vm.$post("/checking-order-items-list-query", vm.encode(basic)).then(
  //       (res) => {
  //         if (res.success == "true") {
  //           vm.tableData2 = res.result;
  //         } else {
  //           vm.tableData2 = [];
  //         }
  //       }
  //     );
  //     // 汇总明细
  //     vm.$post("/checking-order-items-sum-list-query", vm.encode(basic)).then(
  //       (res) => {
  //         if (res.success == "true") {
  //           vm.tableData3 = res.result;
  //         } else {
  //           vm.tableData3 = [];
  //         }
  //       }
  //     );
  //     //订单导出
  //     vm.$fetch("/download-excels/checking-orders-list").then((res) => {
  //       // window.open(vm.baseUrl+'/download-the-form/order/'+res+'/'+window.localStorage.getItem('company_id'))
  //       vm.url0 =
  //         vm.baseUrl +
  //         "/download-the-form/checking-orders-list/" +
  //         res +
  //         "/" +
  //         window.localStorage.getItem("company_id") +
  //         "?order_checking_id=" +
  //         vm.checkingId;
  //     });
  //     //订单明细导出
  //     vm.$fetch("/download-excels/checking-orders-items-list").then((res) => {
  //       // window.open(vm.baseUrl+'/download-the-form/order/'+res+'/'+window.localStorage.getItem('company_id'))
  //       vm.url1 =
  //         vm.baseUrl +
  //         "/download-the-form/checking-orders-items-list/" +
  //         res +
  //         "/" +
  //         window.localStorage.getItem("company_id") +
  //         "?order_checking_id=" +
  //         vm.checkingId;
  //     });
  //     //明细汇总导出
  //     vm.$fetch("/download-excels/checking-orders-items-sum-list").then(
  //       (res) => {
  //         // window.open(vm.baseUrl+'/download-the-form/order/'+res+'/'+window.localStorage.getItem('company_id'))
  //         vm.url2 =
  //           vm.baseUrl +
  //           "/download-the-form/checking-orders-items-sum-list/" +
  //           res +
  //           "/" +
  //           window.localStorage.getItem("company_id") +
  //           "?order_checking_id=" +
  //           vm.checkingId;
  //       }
  //     );
  //   });
  // },
};
</script>

<style scoped lang="less">
.receiptDetails {
  .jiben {
    display: flex;
    // justify-content: space-around;
    height: 70px;
    padding: 20px;
    div {
      span {
        margin-left: 10px;
      }
    }
  }
  .mingxi {
    font-size: 14px;
    font-weight: bolder;
    margin-bottom: 20px;
  }
  // 头部文字
  .orderTop {
    font-size: 14px;
    margin-bottom: 20px;
    .guanli {
      color: #333435;
    }
    .shoukuan {
      color: #333435;
    }
    .detail {
      color: #0430a0;
    }
  }
  padding: 10px;
  overflow: auto;
  .left {
    display: none;
    .order,
    .sales,
    .status,
    .log {
      border: 1px solid #e2e2e2;
      width: 100%;
      margin-bottom: 5px;
      h3 {
        height: 30px;
        // background-color:#eeeeee;
        line-height: 30px;
        padding-left: 10px;
        border-bottom: 1px solid #e2e2e2;
        overflow: hidden;
      }
      p {
        height: 30px;
        line-height: 30px;
        padding-left: 10px;
        border-bottom: 1px dashed #e2e2e2;
        overflow: hidden;
        b {
          color: blue;
        }
      }
      .modBut {
        height: 45px;
        line-height: 45px;
        margin-left: 10px;
        overflow: hidden;
      }
    }
    > div {
      > button {
        margin-top: 10px;
        margin-bottom: 10px;
        margin-left: 10px;
      }
    }
  }
  .top {
    margin-top: 5px;
    margin-bottom: 30px;
    height: 208px;
    display: flex;
    .topleft {
      width: 400px;
      padding: 10px;
      font-size: 14px;
      p {
        font-weight: bolder;
        line-height: 35px;
        color: #2f53ad;
      }
      div {
        line-height: 30px;
        padding-left: 10px;
        height: 30px;

        span {
          display: inline-block;
          width: 70px;
        }
      }
    }
    .topright {
      position: relative;
      flex: 1;
      padding: 10px;
      .part {
        margin: 8px 0;
      }
      .paystatus {
        position: absolute;
        top: 27px;
        color: #464647;
      }
      .invoisestat {
        position: absolute;
        top: 110px;
        color: #464647;
      }
    }
  }
  .right {
    margin-top: 5px;
    .rightHead {
      height: 32px;
      line-height: 32px;
      span {
        height: 30px;
        line-height: 30px;
        padding: 0 20px;
        display: inline-block;
      }
      .active {
        background-color: #e2e2e2;
      }
    }
  }
  .head {
    background: #ecedf6;
    overflow: hidden;
    width: 1370px;
    padding-left: 10px;
    .fl {
      float: left;
      height: 35px;
      line-height: 35px;
      font-size: 12px;
      border: 1px solid #ecedf6;
    }
  }
  .darkBox {
    width: 100%;
    height: 100%;
    left: 140px;
    top: 42px;
    background-color: rgba(0, 0, 0, 0.5);
    position: fixed;
    z-index: 2;
    .imgArea {
      width: 50%;
      height: 100%;
      position: fixed;
      left: 25%;
      top: 0;
      background-color: white;
      z-index: 3;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }

  //收款单详情 弹窗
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
      .top11 {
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
}
</style>
<style lang="less">
.tanfenye {
  .el-pagination {
    top: 91%;
  }
}
</style>
