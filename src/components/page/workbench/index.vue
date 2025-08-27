<template>
  <div class="banxin">
    <div class="noes">
      <!-- <div class="noes1" @click="c_order">
        <p style="margin-top:40px">创建订单</p>
      </div> -->
      <div class="noes1" v-loading="loading1" @click="to_order('待确认')">
        <p>待确认订单</p>
        <h6>{{ confirm < 100 ? confirm : "99+" }}</h6>
      </div>
      <div class="noes1" v-loading="loading2" @click="to_order('待发货')">
        <p>待发货订单</p>
        <h6>{{ delivery < 100 ? delivery : "99+" }}</h6>
      </div>
      <div class="noes1" v-loading="loading4" @click="to_order('待开票')">
        <p>可申请开票</p>
        <h6>{{ invoice < 100 ? invoice : "99+" }}</h6>
      </div>
      <div class="noes1" v-loading="loading5" @click="to_order('已确认')">
        <p>未上传签收单</p>
        <h6>{{ platformConfirm < 100 ? platformConfirm : "99+" }}</h6>
      </div>
      <div class="noes1" v-loading="loading6" @click="to_purchase('未上传采购单')">
        <p>未上传采购单</p>
        <h6>{{ purchase < 100 ? purchase : "99+" }}</h6>
      </div>
      <div class="noes1" v-loading="loading3" @click="to_purchase('未上传进项票')">
        <p>未上传进项票</p>
        <h6>{{ inputInvoice < 100 ? inputInvoice : "99+" }}</h6>
      </div>
      <div class="noes1" v-loading="loading7" @click="to_confirmReceipt('待客户确认收货')">
        <p>待客户确认收货</p>
        <h6>{{ inputReceipt < 100 ? inputReceipt : "99+" }}</h6>
      </div>
      <div class="noes1" @click="to_abolish" v-loading="loading8">
        <p style="margin-top:40px">待客户确认废止</p>
        <h6 v-if="inputReceipt1 != 0">{{ inputReceipt1 < 100 ? inputReceipt1 : "99+" }}</h6>
      </div>
    </div>
    <!-- 销售走势图 -->
    <div class="top">
      <!-- <div class="no" v-if="noflag == 0"></div>
      <div class="no" @mouseenter="suoflag = false" @mouseleave="suoflag = true" @click="signing" v-if="noflag == 1">
        <img src="../../../assets/img/suo.png" alt="" v-if="suoflag" />
        <img src="../../../assets/img/suozi.png" alt="" v-else />
        <p class="big_text">还没有参加挑战</p>
        <p class="big_text">点击参加</p>
      </div>
      <div class="no" v-if="noflag == 3">
        <img src="../../../assets/img/smile.png" />
        <p class="big_text">恭喜你，成功了！</p>
        <p class="small_text">签约：{{ contractTypes }}</p>
        <p class="small_text">
          已完成金额：{{ formatDecimal(complate_price / 10000, 1) }}万
        </p>
      </div>
      <div class="no" v-if="noflag == 2">
        <div id="mains" style="width: 300px;height:200px;"></div>
        <p class="big_text">{{ showText }}</p>
        <p class="small_text">签约：{{ contractTypes }}</p>
        <p class="small_text">
          已完成金额：{{ formatDecimal(complate_price / 10000, 1) }}万
        </p>
      </div>
      <div class="no" v-if="noflag == 4">
        <img src="../../../assets/img/frown.png" />
        <p class="big_text">失败了！</p>
        <p class="small_text">签约：{{ contractTypes }}</p>
        <p class="small_text">
          已完成金额：{{ formatDecimal(complate_price / 10000, 1) }}万
        </p>
      </div>
      <div class="no" v-if="noflag == 5">
        <img src="../../../assets/img/suo.png" alt="" v-if="suoflag" />
        <img src="../../../assets/img/suozi.png" alt="" v-else />
        <p class="big_text">本月已无法参加</p>
        <p class="big_text">请下月10号前参加</p>
      </div>
      <div class="no" v-if="noflag == 6" @click="signing">
        <img src="../../../assets/img/smile.png" />
        <p class="big_text">恭喜你，成功了！</p>
        <p class="small_text">签约：{{ contractTypes }}</p>
        <p class="small_text">
          已完成金额：{{ formatDecimal(complate_price / 10000, 1) }}万
        </p>
        <p class="small_text">点击参加</p>
      </div>
      <div class="no" v-if="noflag == 7" @click="signing">
        <img src="../../../assets/img/frown.png" />
        <p class="big_text">失败了！</p>
        <p class="small_text">签约：{{ contractTypes }}</p>
        <p class="small_text">
          已完成金额：{{ formatDecimal(complate_price / 10000, 1) }}万
        </p>
        <p class="small_text">点击参加</p>
      </div> -->
      <div class="nos">
        <!-- 销售走势图 -->
        <!-- 中间四个小图标 -->
        <div class="main-pic">
          <!-- 第一个 -->
          <div class="pic-one ">
            <div class="pic-two">
              <div class="pic-three">
                <img src="../../../img/1_03.png" alt="" />
                <div>销售额</div>
              </div>
              <div class="pic-bottom">
                <div>
                  <span>昨日 </span>
                  <img src="../../../img/bule.png" alt="" />
                </div>

                <span> {{ yesTodayAmount || 0 }}</span>
              </div>
            </div>
            <div class="sell-price">
              <div class="pic-bottom">合计金额</div>
              <span class="price1">{{ amount }}</span>
            </div>
          </div>
          <!-- 第一个 -->
          <!-- 第二个 -->
          <div class="pic-one pic-back2">
            <div class="pic-two">
              <div class="pic-three">
                <img src="../../../img/2_05.png" alt="" />
                <div>订单</div>
              </div>
              <div class="pic-bottom">
                <p>
                  <span>昨日 </span>
                  <img src="../../../img/bule.png" alt="" />
                </p>
                <span> {{ yesTodayCount }}</span>
              </div>
            </div>
            <div class="sell-price">
              <div class="pic-bottom">合计金额</div>
              <span class="price2">{{ count }}</span>
            </div>
          </div>
          <!-- 第二个 -->
          <!-- 第三个 -->
          <div class="pic-one pic-back3">
            <div class="pic-two">
              <div class="pic-three">
                <img src="../../../img/3_07.png" alt="" />
                <div>应收</div>
              </div>
              <div class="pic-bottom">
                <p>
                  <span>昨日 </span>
                  <img src="../../../img/bule.png" alt="" />
                </p>
                <span> {{ yesTodayYs }}</span>
              </div>
            </div>
            <div class="sell-price">
              <div class="pic-bottom">合计金额</div>
              <span class="price3">{{ yS }}</span>
            </div>
          </div>
          <!-- 第三个 -->
          <!-- 第四个 -->
          <div class="pic-one pic-back4">
            <div class="pic-two">
              <div class="pic-three">
                <img src="../../../img/4_09.png" alt="" />
                <div>应付</div>
              </div>
              <div class="pic-bottom">
                <p>
                  <span>昨日 </span>
                  <img src="../../../img/bule.png" alt="" />
                </p>
                <span> {{ yesTodayYF }}</span>
              </div>
            </div>
            <div class="sell-price">
              <div class="pic-bottom">合计金额</div>
              <span class="price4">{{ yF }}</span>
            </div>
          </div>
          <!-- 第四个 -->
        </div>
      </div>
    </div>
    <div class="jicaigoods">
      <div class="goods-item" @click="tocommoditypool">
        <p>集采商品品牌</p>
        <p>{{ brand_id_count }}</p>
      </div>
      <div class="goods-item" @click="tocommoditypool">
        <p>集采商品大类</p>
        <p>{{ CategoryLength }}</p>
      </div>
      <div class="goods-item" @click="tocommoditypool">
        <p>集采商品数量</p>
        <p>{{ goods_count }}</p>
      </div>
    </div>
    <!-- 中间四个小图标 -->
    <!-- 底部未支付/未收款账单 -->
    <div class="foot-box">
      <div class="small-box oneboxwidth">
        <!-- 左边表格 -->
        <div>
          <div>
            <!-- <span class="bule-icon"></span> -->
            <span class="bule-font">未支付账单</span>
          </div>
          <!-- 引入表格组件 -->
          <el-table :data="tableData" style="width: 100%" height="300" :header-cell-style="{ background: '#fff' }">
            <el-table-column prop="checking_num" label="付款单号" align="center">
            </el-table-column>
            <el-table-column prop="amount" label="金额" align="center">
            </el-table-column>
            <el-table-column prop="date" label="截止付款日期" align="center">
            </el-table-column>
            <el-table-column prop="name" label="超期时间" align="center">
            </el-table-column>
          </el-table>
          <!-- 引入表格组件 -->
        </div>
        <!-- 左边表格 -->
      </div>
      <div class="small-box oneboxwidth" style="margin-right:0">
        <!-- 右边表格 -->
        <div>
          <div>
            <!-- <span class="bule-icon"></span> -->
            <span class="bule-font">未收款账单</span>
          </div>
          <!-- 引入表格组件 -->
          <el-table :data="tableDatas" style="width: 100%" height="300" :header-cell-style="{ background: '#fff' }">
            <el-table-column prop="checking_num" label="收款单号" align="center">
            </el-table-column>
            <el-table-column prop="amount" label="金额" align="center">
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.amount * 1) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="invoice_status" label="开票状态" align="center">
              <template slot-scope="scope">
                <span>{{
                  scope.row.invoice_status == 0
                    ? "未开票"
                    : scope.row.invoice_status == 1
                    ? "部分开票"
                    : "已开票"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="checkingForPurchase.end_pay_date" label="截止付款日期" align="center">
              <template slot-scope="scope">
                <span>{{
                  scope.row.checkingForPurchase == null
                    ? ""
                    : scope.row.checkingForPurchase.end_pay_date
                }}</span>
              </template>
            </el-table-column>
          </el-table>
          <!-- 引入表格组件 -->
        </div>
        <!-- 右边表格 -->
      </div>
    </div>
    <!-- 底部未支付/未收款账单 -->

    <div class="fix signing" v-if="signing_flag">
      <div class="head">
        签约(挑战)
        <i class="el-icon-circle-close" @click="signing_flag = false"></i>
      </div>
      <p class="date">
        合约期限 : {{ timestampToTime(start) }} —— {{ timestampToTime(end) }}
      </p>
      <el-radio-group v-model="contract_type" style="width:200px;text-align:center;margin-left:100px" @change="radiochange">
        <div v-for="(item, index) in contractType" :key="index" style="line-height:50px">
          <el-radio :label="item.id">{{ item.sing_content }}</el-radio>
        </div>
      </el-radio-group>
      <el-button type="primary" class="but" size="normal" @click="sure_signing">立即签约</el-button>
    </div>
  </div>
</template>
<script>
export default {
  name: "",
  data() {
    return {
      amount: "",
      yesTodayAmount: "",
      count: "",
      yesTodayCount: "",
      yS: "",
      yesTodayYs: "",
      yF: "",
      yesTodayYF: "",
      tableData: [],
      tableDatas: [],

      suoflag: true,
      contractType: [],
      start: "",
      end: "",
      contract_type: "",
      signing_flag: false,
      target_amount: 0,
      noflag: 0,

      complate_price: "",
      contractTypes: "",
      cycle: "",
      sales_volume: "",
      target_price: "",
      myChart: "",
      myCharts: "",
      showText: "加油！",
      loading1: true,
      loading2: true,
      loading3: true,
      loading4: true,
      loading5: true,
      loading6: true,
      loading7: true,
      loading8: true,
      confirm: 0,
      delivery: 0,
      platformConfirm: 0,
      invoice: 0,
      inputInvoice: 0,
      purchase: 0,
      brand_id_count: 0,
      goods_count: 0,
      CategoryLength: 0,
      inputReceipt: 0,
      inputReceipt1: 0,
    };
  },
  components: {},
  computed: {
    bodyWidth() {
      return this.$store.state.bodyWidth;
    },
  },
  beforeMount() {},
  mounted() {},
  methods: {
    tocommoditypool() {
      this.$router.push({ path: "/commoditypool" });
    },
    c_order() {
      var flag = [0, 0, 0, 0, 1, 0, 0];
      this.$store.commit("add_workflag", flag);
      this.$router.push("/creatorder");
    },
    to_abolish() {
      this.$router.push("/abolish");
    },
    to_order(row) {
      sessionStorage.radio = row;
      console.log(sessionStorage.radio);
      if (row == "已确认") {
        sessionStorage.platform_confirm_status = 1;
      }
      var flag = [0, 0, 0, 0, 1, 0, 0];
      this.$store.commit("add_workflag", flag);
      this.$router.push("/statisticaltable");
    },
    to_purchase(row) {
      if (row == "未上传进项票") {
        sessionStorage.is_invoiced = 0;
      }
      if (row == "未上传采购单") {
        sessionStorage.upload_purchase = 0;
      }
      var flag = [0, 0, 0, 0, 1, 0, 0];
      this.$store.commit("add_workflag", flag);
      this.$router.push("/tablecompany");
    },
    to_confirmReceipt() {
      this.$router.push("/confirmReceipt");
    },
    formatDecimal(num, decimal) {
      num = this.fixeds(num * 1);
      num = num.toString();
      let index = num.indexOf(".");
      if (index !== -1) {
        num = num.substring(0, decimal + index + 1);
      } else {
        num = num.substring(0);
      }
      return parseFloat(num).toFixed(decimal);
    },
    radiochange() {
      let obj = {};
      obj = this.contractType.find((item) => {
        return item.id === this.contract_type; //筛选出匹配数据
      });
      console.log(obj);
      this.target_amount = obj.target_amount * 1;
    },
    signing() {
      var day = new Date().getDate();
      if (day <= 10) {
        this.signing_flag = true;
      } else {
        this.$notify.error({
          title: "提示",
          message: "很抱歉，每月10号之后不可以签约，请您下月准时参加",
        });
      }
    },
    sure_signing() {
      if (this.contract_type == "") {
        this.$notify.error({
          title: "提示",
          message: "请选择一档签约类型",
        });
      } else {
        this.$confirm("是否确定签约?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(() => {
            const loading = this.$loading({
              lock: true,
              text: "Loading",
              spinner: "el-icon-loading",
              background: "rgba(0, 0, 0, 0.7)",
            });
            var query = {
              contract_type: this.contract_type,
              target_price: this.target_amount,
              contract_start: this.start,
              contract_end: this.end - 1,
            };
            this.$posts(
              "/api/service/challengeContract/makeContract",
              this.encode(query)
            ).then((res) => {
              if (res.success == true) {
                this.$notify({
                  title: "成功",
                  type: "success",
                  message: res.data,
                });
                this.signing_flag = false;
                window.location.reload();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.data,
                });
              }
              loading.close();
            });
          })
          .catch(() => {
            this.$message({
              type: "info",
              message: "已取消签约",
            });
          });
      }
    },
  },
  created() {
    this.$fetchs("/api/service/good/cateAll").then((res) => {
      if (res.success == true) {
        this.CategoryLength = res.data.length;
      } else {
        this.CategoryLength = 0;
      }
    });
    this.$fetchs("/api/service/good/brandGoodsAll").then((res) => {
      this.brand_id_count = res.data.brand_id_count;
      this.goods_count = res.data.goods_count;
    });
    var query = {
      type: "confirm",
    };
    this.$fetchs("/api/service/console/orders?" + this.encode(query)).then(
      (res) => {
        this.confirm = res.data;
        this.loading1 = false;
      }
    );
    var query = {
      type: "delivery",
    };
    this.$fetchs("/api/service/console/orders?" + this.encode(query)).then(
      (res) => {
        this.delivery = res.data;
        this.loading2 = false;
      }
    );
    var query = {
      type: "inputInvoice",
    };
    this.$fetchs("/api/service/console/orders?" + this.encode(query)).then(
      (res) => {
        this.inputInvoice = res.data;
        this.loading3 = false;
      }
    );
    var query = {
      list_type: "count",
    };
    this.$fetchs(
      "/api/service/order/notConfirmReceiving?" + this.encode(query)
    ).then((res) => {
      this.inputReceipt = res.data;
      this.loading7 = false;
    });
    this.$fetchs("/api/service/abolish/orderCount").then((res) => {
      this.inputReceipt1 = res.data;
      this.loading8 = false;
    });
    var query = {
      type: "invoice",
    };
    this.$fetchs("/api/service/console/orders?" + this.encode(query)).then(
      (res) => {
        this.invoice = res.data;
        this.loading4 = false;
      }
    );
    var query = {
      type: "platformConfirm",
    };
    this.$fetchs("/api/service/console/orders?" + this.encode(query)).then(
      (res) => {
        this.platformConfirm = res.data;
        this.loading5 = false;
      }
    );
    var query = {
      type: "purchase",
    };
    this.$fetchs("/api/service/console/orders?" + this.encode(query)).then(
      (res) => {
        this.purchase = res.data;
        this.loading6 = false;
      }
    );

    var echarts = require("echarts");

    this.$fetchs("/api/service/challengeContract/contractType").then((res) => {
      if (res.data.data.length != 0) {
        this.contractType = res.data.data;
      } else {
        this.contractType = [];
      }
    });
    // var year = new Date().getFullYear();
    // var mouth = new Date().getMonth();
    // var start = new Date(year, mouth, 1);
    // var end = new Date(
    //   mouth == 11 ? year + 1 : year,
    //   mouth == 11 ? 0 : mouth + 1,
    //   1
    // );
    // start = start.setHours(0, 0, 0, 0) / 1000;
    // end = end.setHours(0, 0, 0, 0) / 1000;
    // this.start = start;
    // this.end = end;

    // this.$fetchs("/api/service/challengeContract/getContractMap").then(
    //   (res) => {
    //     if (res.success == true) {
    //       var day = new Date().getDate();
    //       if (day <= 10) {
    //         if (res.data.this_month != null) {
    //           var result = res.data.this_month;
    //           if (result.complate_price * 1 >= result.target_price * 1) {
    //             this.noflag = 3;
    //             this.complate_price = result.complate_price;
    //             this.contractTypes = result.contractType;
    //             this.cycle = result.cycle;
    //             this.sales_volume = result.sales_volume;
    //             this.target_price = result.target_price;
    //           } else {
    //             this.noflag = 2;
    //             if (day <= 20) {
    //               this.showText = "加油！";
    //             } else {
    //               this.showText = "还有机会，加油！";
    //             }
    //             this.complate_price = result.complate_price;
    //             this.contractTypes = result.contractType;
    //             this.cycle = result.cycle;
    //             this.sales_volume = result.sales_volume;
    //             this.target_price = result.target_price;
    //             var that = this;
    //             setTimeout(function () {
    //               that.myCharts = echarts.init(
    //                 document.getElementById("mains")
    //               );
    //               that.myCharts.setOption({
    //                 series: [
    //                   {
    //                     type: "gauge",
    //                     startAngle: 90,
    //                     endAngle: -270,
    //                     pointer: {
    //                       show: false,
    //                     },
    //                     progress: {
    //                       show: true,
    //                       overlap: false,
    //                       roundCap: true,
    //                       clip: false,
    //                       itemStyle: {
    //                         borderWidth: 1,
    //                         borderColor: "#464646",
    //                       },
    //                     },
    //                     axisLine: {
    //                       lineStyle: {
    //                         width: 20,
    //                       },
    //                     },
    //                     splitLine: {
    //                       show: false,
    //                       distance: 0,
    //                       length: 10,
    //                     },
    //                     axisTick: {
    //                       show: false,
    //                     },
    //                     axisLabel: {
    //                       show: false,
    //                       distance: 50,
    //                     },
    //                     data: [
    //                       {
    //                         value: that.fixeds(that.cycle * 100),
    //                         name: "合约周期",
    //                         title: {
    //                           offsetCenter: ["0%", "-40%"],
    //                         },
    //                         detail: {
    //                           offsetCenter: ["0%", "-20%"],
    //                         },
    //                       },
    //                       {
    //                         value: that.sales_volume * 100,
    //                         name: "销售额",
    //                         title: {
    //                           offsetCenter: ["0%", "20%"],
    //                         },
    //                         detail: {
    //                           offsetCenter: ["0%", "40%"],
    //                         },
    //                       },
    //                     ],
    //                     title: {
    //                       fontSize: 12,
    //                     },
    //                     detail: {
    //                       width: 50,
    //                       height: 10,
    //                       fontSize: 12,
    //                       color: "auto",
    //                       borderColor: "auto",
    //                       borderRadius: 20,
    //                       borderWidth: 1,
    //                       formatter: "{value}%",
    //                     },
    //                   },
    //                 ],
    //               });
    //             }, 1000);
    //           }
    //         } else if (res.data.last_month != null) {
    //           var result = res.data.last_month;
    //           if (result.complate_price * 1 >= result.target_price * 1) {
    //             this.noflag = 6;
    //             this.complate_price = result.complate_price;
    //             this.contractTypes = result.contractType;
    //             this.cycle = result.cycle;
    //             this.sales_volume = result.sales_volume;
    //             this.target_price = result.target_price;
    //           } else {
    //             this.noflag = 7;
    //             this.complate_price = result.complate_price;
    //             this.contractTypes = result.contractType;
    //             this.cycle = result.cycle;
    //             this.sales_volume = result.sales_volume;
    //             this.target_price = result.target_price;
    //           }
    //         } else {
    //           this.noflag = 1;
    //         }
    //       } else {
    //         if (res.data.this_month != null) {
    //           var result = res.data.this_month;
    //           if (result.complate_price * 1 >= result.target_price * 1) {
    //             this.noflag = 3;
    //             this.complate_price = result.complate_price;
    //             this.contractTypes = result.contractType;
    //             this.cycle = result.cycle;
    //             this.sales_volume = result.sales_volume;
    //             this.target_price = result.target_price;
    //           } else {
    //             this.noflag = 2;
    //             if (day <= 20) {
    //               this.showText = "加油！";
    //             } else {
    //               this.showText = "还有机会，加油！";
    //             }
    //             this.complate_price = result.complate_price;
    //             this.contractTypes = result.contractType;
    //             this.cycle = result.cycle;
    //             this.sales_volume = result.sales_volume;
    //             this.target_price = result.target_price;
    //             var that = this;
    //             setTimeout(function () {
    //               that.myCharts = echarts.init(
    //                 document.getElementById("mains")
    //               );
    //               that.myCharts.setOption({
    //                 series: [
    //                   {
    //                     type: "gauge",
    //                     startAngle: 90,
    //                     endAngle: -270,
    //                     pointer: {
    //                       show: false,
    //                     },
    //                     progress: {
    //                       show: true,
    //                       overlap: false,
    //                       roundCap: true,
    //                       clip: false,
    //                       itemStyle: {
    //                         borderWidth: 1,
    //                         borderColor: "#464646",
    //                       },
    //                     },
    //                     axisLine: {
    //                       lineStyle: {
    //                         width: 20,
    //                       },
    //                     },
    //                     splitLine: {
    //                       show: false,
    //                       distance: 0,
    //                       length: 10,
    //                     },
    //                     axisTick: {
    //                       show: false,
    //                     },
    //                     axisLabel: {
    //                       show: false,
    //                       distance: 50,
    //                     },
    //                     data: [
    //                       {
    //                         value: that.fixeds(that.cycle * 100),
    //                         name: "合约周期",
    //                         title: {
    //                           offsetCenter: ["0%", "-50%"],
    //                         },
    //                         detail: {
    //                           offsetCenter: ["0%", "-20%"],
    //                         },
    //                       },
    //                       {
    //                         value: that.sales_volume * 100,
    //                         name: "销售额",
    //                         title: {
    //                           offsetCenter: ["0%", "50%"],
    //                         },
    //                         detail: {
    //                           offsetCenter: ["0%", "20%"],
    //                         },
    //                       },
    //                     ],
    //                     title: {
    //                       fontSize: 12,
    //                     },
    //                     detail: {
    //                       width: 40,
    //                       height: 10,
    //                       fontSize: 12,
    //                       color: "auto",
    //                       borderColor: "auto",
    //                       borderRadius: 20,
    //                       borderWidth: 1,
    //                       formatter: "{value}%",
    //                     },
    //                   },
    //                 ],
    //               });
    //             }, 1000);
    //           }
    //         } else if (res.data.last_month != null) {
    //           var result = res.data.last_month;
    //           if (result.complate_price * 1 >= result.target_price * 1) {
    //             this.noflag = 3;
    //             this.complate_price = result.complate_price;
    //             this.contractTypes = result.contractType;
    //             this.cycle = result.cycle;
    //             this.sales_volume = result.sales_volume;
    //             this.target_price = result.target_price;
    //           } else {
    //             this.noflag = 4;
    //             this.complate_price = result.complate_price;
    //             this.contractTypes = result.contractType;
    //             this.cycle = result.cycle;
    //             this.sales_volume = result.sales_volume;
    //             this.target_price = result.target_price;
    //           }
    //         } else {
    //           this.noflag = 5;
    //         }
    //       }
    //     } else {
    //       this.noflag = 1;
    //     }
    //   }
    // );

    this.$fetchs("/api/service/console/orderTrend").then((res) => {
      this.amount = res.model.amount;
      this.yesTodayAmount = res.model.yesTodayAmount;
      this.count = res.model.count;
      this.yesTodayCount = res.model.yesTodayCount;
      this.yS = res.model.yS;
      this.yesTodayYs = res.model.yesTodayYs;
      if (res.trend != 0) {
        var data = [];
        var series = [];
        for (var i = 0; i < res.trend.length; i++) {
          data.push(res.trend[i].months);
          series.push(res.trend[i].amount);
        }

        // 基于准备好的dom，初始化echarts实例
        // this.myChart = echarts.init(document.getElementById("main"));
        // 绘制图表
        // this.myChart.setOption({
        //   grid: {
        //     top: "10%",
        //     left: "10%",
        //     right: "10%",
        //     bottom: "10%",
        //   },
        //   xAxis: {
        //     type: "category",
        //     data: data,
        //     splitLine: {
        //       show: true,
        //     },
        //   },
        //   tooltip: {
        //     trigger: "axis",
        //   },
        //   yAxis: {
        //     type: "value",
        //     splitLine: {
        //       show: false,
        //     },
        //   },
        //   series: [
        //     {
        //       data: series,
        //       type: "line",
        //       name: "销售额",
        //       symbol: "circle", //折线点设置为实心点
        //       symbolSize: 10,
        //       itemStyle: {
        //         normal: {
        //           color: "#37c1ce",
        //           lineStyle: {
        //             color: "#37c1ce",
        //             width: 2,
        //             // shadowColor: "rgba(0,0,0,0.4)",
        //             shadowBlur: 10,
        //             shadowOffsetY: 10,
        //           },
        //         },
        //       },
        //     },
        //   ],
        // });
      }
    });

    this.$fetchs("/api/service/checkingOrder/pay/checking/amount").then(
      (res) => {
        this.yF = res.data.year_amount;
        this.yesTodayYF = res.data.sum;
      }
    );

    this.$fetchs("/api/service/checkingOrder/pay/checking").then((res) => {
      if (res.data.data.length != 0) {
        this.tableData = res.data.data;
      } else {
        this.tableData = [];
      }
    });

    var nit = {
      page: 1, //页码
      limit: 10, //每页条数
    };
    this.$fetchs(
      "/api/service/checkingOrder/checkingOrders?include=admin,customerBasic,withOrder,checkingForPurchase&" +
        this.encode(nit)
    ).then((res) => {
      this.loading = false;
      if (res.data.length != 0) {
        this.tableDatas = res.data;
      } else {
        this.tableDatas = [];
      }
    });
  },
  watch: {
    bodyWidth(newVal, oldVal) {
      // this.myChart.resize();
      // this.myCharts.resize();
    },
  },
};
</script>
<style lang="less" scoped>
.banxin {
  padding: 20px;

  .noes {
    // border: 1px solid #9e9797;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    // width: 100%;
    // height: 225px;

    .noes1 {
      cursor: pointer;
      background: #f6f9fe;
      border-radius: 2px;

      // float: left;
      border: 1px solid #e3e3e3;
      width: 10%;
      height: 100px;
      margin: 10px 8px;
      text-align: center;
      position: relative;

      p {
        margin-top: 40px;
        font-size: 20px;
        color: #888;
      }

      h6 {
        width: 30px;
        height: 30px;
        line-height: 30px;
        text-align: center;
        // margin-left: 92%;
        background-color: red;
        // margin-top: -75px;
        font-size: 16px;
        color: #fff;
        border-radius: 50% 50% 50% 50%;
        position: absolute;
        top: -15px;
        right: -15px;
      }
    }
  }

  //   销售走势图
  .sell-view {
    width: 100%;
    // height: 240px;
    background-color: #fff;
  }

  // 控制版心缩进的
  .small-box {
    padding: 15px;
    // margin-top: 12px;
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
    color: #1a43a9;
    font-size: 16px;
  }

  //   第一个盒子
  .pic-one {
    // padding: 10px;
    // width: 417px;
    flex: 1;
    margin-right: 20px;
    // margin-top: 225px;
    height: 330px;
    background: url(../../../img/1.0_03.png) no-repeat;
    background-size: 100% 100%;
  }

  // 第二个盒子背景图片
  .pic-back2 {
    background: url(../../../img/2.0_05.png) no-repeat;
    background-size: 100% 100%;
  }

  .pic-back3 {
    background: url(../../../img/3.0_07.png) no-repeat;
    background-size: 100% 100%;
  }

  .pic-back4 {
    background: url(../../../img/4.0_09.png) no-repeat;
    background-size: 100% 100%;
    margin-right: 0;
  }

  //   图片和销售额500万
  .pic-two {
    // display: flex;
    // justify-content: space-between;
    // border-bottom: 1px solid #ccc;
    // padding: 5px 0;
    .pic-three {
      text-align: center;
      font-size: 16px;
      margin-top: 40px;

      // display: flex;
      // flex-direction: column;
      //  justify-content: center;
      div {
        font-size: 16px;
        color: #888;
        text-align: center;
        line-height: 20px;
        margin-top: 20px;
      }
    }
  }

  .sell-price span {
    font-size: 20px;
    text-align: center;
    display: block;
  }

  .sell-price {
    span {
      margin-top: 10px;
    }

    .price1 {
      color: #fe6c6c;
    }

    .price2 {
      color: #5c9cf4;
    }

    .price3 {
      color: #ffa54d;
    }

    .price4 {
      color: #ad8cf5;
    }
  }

  //   控制四个小图标的大盒子
  .main-pic {
    width: 100%;
    // height: 170px;
    // background-color: #fff;
    // margin: 25px 0 0 0;
    display: flex;
    justify-content: space-between;

    img {
      width: 50px;
      height: 50px;
    }
  }

  //   昨日销售额部分
  .pic-bottom {
    font-size: 16px;
    vertical-align: middle;
    color: #888;
    padding-top: 20px;
    line-height: 25px;
    display: flex;
    flex-direction: column;
    flex: 2;
    text-align: center;

    img {
      width: 15px;
      height: 15px;
      vertical-align: middle;
      margin-left: 5px;
    }

    span {
      font-size: 16px;
      vertical-align: middle;
      color: #888;
      height: 22px;
      display: inline-block;
      line-height: 22px;
    }

    > span {
      font-size: 15px;
      margin-top: 20px;
    }
  }
  .jicaigoods {
    width: 100%;
    height: 200px;
    margin: 5px 0;
    display: flex;
    background: #fff;
    justify-content: space-between;
    padding: 0 20px;
    text-align: center;
    .goods-item {
      width: 300px;
      padding: 85px 0;
      // margin-right: 20px;
      overflow: hidden;
      text-align: center;
      p:nth-child(1) {
        font-size: 24px;
        color: #888888;
        cursor: pointer;
      }
      p:nth-child(2) {
        font-size: 28px;
        margin-top: 10px;
        color: #fe6c6c;
        cursor: pointer;
      }
    }
  }
  // 底部大盒子
  .foot-box {
    width: 100%;
    height: 390px;
    display: flex;
    justify-content: space-between;
    margin-top: 12px;
  }

  .oneboxwidth {
    // width: 49%;
    flex: 1;
    margin-right: 20px;
    overflow: hidden;
    background-color: #fff;
    margin-top: 0;
  }
}

.top {
  display: flex;

  .no {
    margin-right: 12px;
  }

  .nos {
    flex: 1;
  }
}

.fix {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: white;

  img {
    width: 250px;
    height: 250px;
    margin-left: 25px;
  }

  .big_text {
    font-size: 30px;
    font-weight: bold;
    width: 100%;
    text-align: center;
    line-height: 60px;
  }

  .small_text {
    font-size: 14px;
    font-weight: bold;
    width: 100%;
    text-align: center;
    line-height: 30px;
  }
}

.no {
  border: 1px solid #e3e3e3;
  width: 300px;
  height: 330px;
  // margin-top: 225px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: center;

  img {
    width: 150px;
    height: 150px;
    margin-left: 75px;
  }

  .big_text {
    font-size: 30px;
    font-weight: bold;
    width: 100%;
    text-align: center;
    line-height: 60px;
  }

  .small_text {
    font-size: 14px;
    font-weight: bold;
    width: 100%;
    text-align: center;
    line-height: 30px;
  }
}

.signing {
  border: 1px solid #e3e3e3;
  width: 400px;
  height: 500px;
  background: white;

  .head {
    font-size: 20px;
    line-height: 50px;
    padding: 0 10px;
    font-weight: bold;
    border-bottom: 1px solid #999;

    i {
      font-size: 30px;
      float: right;
      margin-top: 10.5px;
      cursor: pointer;
    }
  }

  .date {
    font-size: 14px;
    line-height: 100px;
    text-align: center;
  }

  .but {
    width: 150px;
    margin-left: 125px;
    margin-top: 50px;
  }
}
</style>
<style lang="less">
.banxin .foot-box .el-table {
  margin-top: 10px;
}

.banxin .el-table__header {
  background: white;
}

.banxin .el-table thead tr {
  background: white;
}
</style>
