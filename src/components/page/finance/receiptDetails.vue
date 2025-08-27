<template>
  <div class="receiptDetails">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">财务管理 /</span>
      <span class="shoukuan"> {{TEXT.company_name_short}}采购对账单 /</span>
      <span class="detail"> 详情</span>
    </div>
    <!-- 头部创建订单小标题 -->
    <div class="top shadow">
      <div class="topleft">
        <p>对账单信息</p>
        <div>
          <span>对账单号：</span>
          <label>{{ checking_num }}</label>
        </div>
        <div>
          <span>客户名称：</span>
          <label>{{ full_name }}</label>
        </div>
        <div>
          <span>生成时间：</span>
          <label>{{ add_date }}</label>
        </div>
        <div>
          <span>备注：</span>
          <label>{{ remark }}</label>
        </div>
        <div>
          <span>收款金额：</span>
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
          <el-step
            title="支付完成"
            icon="el-icon-success"
            :status="active1 == 3 ? 'finish' : 'wait'"
          ></el-step>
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
          <el-step
            title="开票完成"
            icon="el-icon-success"
            :status="active2 == 3 ? 'finish' : 'wait'"
          ></el-step>
        </el-steps>
      </div>
      <!-- 右侧支付状态展示 -->
    </div>

    <!-- 订单列表展示 -->
    <div class="right shadow fenyefix">
      <div class="detailsForm">
        <el-dropdown
          placement="bottom"
          class="dropdown xiala"
          @command="handleCommand"
        >
          <span class="el-dropdown-link">
            {{ listname }}
            <i class="el-icon-arrow-down"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="1" @click.native="orderlist(row)"
              >订单列表</el-dropdown-item
            >
            <el-dropdown-item command="2" @click.native="orderdetails(row)"
              >订单明细</el-dropdown-item
            >
          </el-dropdown-menu>
        </el-dropdown>
        <div class="detailsForm" v-show="listshow">
          <el-table
            :data="tableData1"
            style="width: 100%"
            size="mini"
            height="500"
            v-loading="loading"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection"></el-table-column>
            <el-table-column type="index" label="序号"></el-table-column>
            <el-table-column label="订单号" prop="admin_order_num">
            </el-table-column>
            <el-table-column prop="gp_order_num" label="平台订单号" width="160" show-overflow-tooltip></el-table-column>
            <el-table-column prop="amount" label="总金额">
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.amount * 1) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="pay_status" label="支付状态">
            </el-table-column>
            <el-table-column prop="receive_payment_price" label="已收款金额"></el-table-column>
            <el-table-column prop="pattern_name" label="开票状态" :formatter="formatTypes">
            </el-table-column>
            <el-table-column prop="invoice_price" label="发票金额"> </el-table-column>
            <el-table-column prop="admin" label="创建人" :formatter="formatType"> </el-table-column>
            <el-table-column prop="add_date" label="创建时间"></el-table-column>
          </el-table>
        </div>
        <!-- 分页 -->
        <div v-show="listshow">
          <el-pagination
            background
            layout="prev, pager, next"
            :total="total"
            :current-page="page"
            @current-change="triggerpage"
            class="fenye"
          ></el-pagination>
        </div>
        <!-- 分页 -->

        <!-------------------------------------- 订单明细 ------------------------------------------------>
        <div class="detailsForm" v-show="hidden">
          <el-table
            :data="tableData2"
            style="width: 100%"
            size="mini"
            height="500"
            v-loading="loadingtan"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection"></el-table-column>
            <el-table-column type="index" label="序号"></el-table-column>
            <el-table-column label="订单号" prop="admin_order_num"> </el-table-column>
            <el-table-column
              prop="good_name"
              label="商品名称"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column prop="price" label="单价">
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.price * 1) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="count" label="数量"> </el-table-column>
            <el-table-column prop="unit" label="单位"></el-table-column>
          </el-table>
        </div>
        <!-- 分页 -->
        <div v-show="hidden">
          <el-pagination
            background
            layout="prev, pager, next"
            :total="totaltan"
            :current-page="page"
            @current-change="triggerpagetan"
            class="fenye"
          ></el-pagination>
        </div>
        <!-- 分页 -->
      </div>
    </div>
    <!-- 订单列表展示 -->
  </div>
</template>

<script>
export default {
  data() {
    return {
      page: 1,
      limit: 10,
      total: 0,
      pagetan: 1,
      limittan: 10,
      totaltan: 0,
      loading: true,
      loadingtan: true,
      copyflag: false, //创建单弹窗
      checking_num: "", //付款单号
      full_name: "", //付款对象
      add_date: "", //生成时间
      remark: "", //备注
      amount: "", //对账金额
      ordertan: "", //订单号
      tableData1: [], //订单详情列表
      tableData2: [],
      listshow: true,
      hidden: false,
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
  // 对账单详情接口
  created() {
    this.list();
    this.orderlist();
  },
  methods: {
    formatType: function(row, column, cellValue) {
      if (cellValue === null) {
        return "";
      }else{
        return cellValue.username
      }
    },
    formatTypes: function(row, column, cellValue) {
      if (cellValue == 0) {
        return "未开票";
      }else if(cellValue == 1){
        return '部分开票'
      }else{
        return '已开票'
      }
    },
    //分页事件,点击分页按钮事件，1,2,3,4那个
    triggerpage(val) {
      this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
      this.orderlist(); //调用订单列表数据方法
    },
    //分页事件,点击分页按钮事件，1,2,3,4那个
    triggerpagetan(val) {
      this.pagetan = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
      this.orderdetails(); //调用订单列表数据方法
    },
    // 对账单详情顶部
    list() {
      var id = this.$route.params.details_id;
      var query = {
        include:'customerBasic'
      }
      this.$fetchs("/api/service/checkingOrder/checkingOrder/" + id + "?" + this.encode(query)).then(
        (res) => {
          this.loading = false;
          if (res.order_checking_id != null) {
            this.loading = false;
            this.checking_num = res.checking_num;
            this.full_name = res.customerBasic.full_name;
            this.add_date = res.add_date;
            this.remark = res.remark;
            this.amount = res.amount;
            this.active1 = res.pay_status * 1 + 1
            this.amount = res.amount;
            this.invoiced = res.invoiced;
            this.prepaid = res.prepaid;
            this.non_payment = res.non_payment;
            this.active2 = res.invoice_status * 1 + 1

            // if(Math.abs(this.invoiced * 1) == Math.abs(this.amount * 1)){
            //   this.active2 = 3
            // }else if(Math.abs(this.invoiced * 1) < Math.abs(this.amount * 1)){
            //   this.active2 = 2
            // }else{
            //   this.active2 = 1
            // }
          } else {
          }
        }
      );
    },
    //订单列表
    orderlist(row) {
      this.listshow = true;
      this.hidden = false;
      var id = this.$route.params.details_id;
      var nit = {
        page: this.page,
        limit: this.limit,
        include:'admin'
      };
      this.$fetchs(
        "/api/service/order/checkingIndex/" + id + "?" + this.encode(nit)
      ).then((res) => {
        this.loading = false;
        if (res.data.length !== 0) {
          this.loading = false;
          this.tableData1 = res.data;
          this.total = res.meta.total;
        } else {
          this.tableData1 = [];
        }
      });
    },
    //订单明细
    orderdetails(row) {
      this.hidden = true;
      this.listshow = false;
      var id = this.$route.params.details_id;
       var nit = {
        page: this.pagetan,
        limit: this.limittan,
      };
      this.$fetchs("/api/service/orderItem/checkingOrderItems/" + id+ "?" + this.encode(nit)).then(
        (res) => {
          this.loading = false;
          if (res.data.length !== 0) {
            this.loadingtan = false;
            this.tableData2 = res.data;
             this.totaltan = res.meta.pagination.total;
          } else {
            this.tableData2 = [];
          }
        }
      );
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    handleCommand(command) {
      if (command == "1") {
        this.listname = "订单列表";
        this.showDetails();
      } else if (command == "2") {
        this.listname = "订单明细";
        this.showRecord();
      }
    },
    handleClose(done) {
      if (this.box_flag) {
        this.box_flag = false;
      } else {
        this.box_flag = true;
      }
    },
    showDetails() {
      this.detailsFlag = true;
      this.recordFlag = false;
      this.summaryFlag = false;
    },
    showRecord() {
      this.detailsFlag = false;
      this.recordFlag = true;
      this.summaryFlag = false;
    },
    showSummary() {
      this.summaryFlag = true;
      this.detailsFlag = false;
      this.recordFlag = false;
    },
  },
};
</script>

<style scoped lang="less">
.receiptDetails {
  .fenye{
    position: absolute;
    top: 91%;
  }
  .fenyefix{
    height: 550px;
    position: relative;
  }
  .xiala {
    height: 45px;
    line-height: 45px;
    margin-left: 10px;
    color: #000;
    cursor: pointer;
  }
  .jiben {
    display: flex;
    justify-content: space-around;
    height: 70px;
    padding: 20px;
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
        top: 20px;
        color: #464647;
      }
      .invoisestat {
        position: absolute;
        top: 105px;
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
  //对账单详情 弹窗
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
.receiptDetails .el-table th {
  background-color: #eaedf4;
}
</style>
