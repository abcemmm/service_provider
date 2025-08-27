<template>
  <div class="receipt">
    <!-- 头部对账单小标题 -->
    <div class="orderTop">
      <span class="guanli">财务管理 /</span>
      <span> {{TEXT.company_name_short}}采购对账单</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <!-- 头部对账单小标题 -->
    <!-- 创建对账单 -->
    <!-- <div class="creatreceipt" @click="gobill">
      <span>
        <svg class="icon-bianji" aria-hidden="true">
          <use xlink:href="#icon-bianji"></use>
        </svg>
      </span>
      <span>创建对账单</span>
    </div> -->
    <!-- 创建对账单 -->
    <!-- 订单基本信息 -->
    <div class="find-box">
      <div class="basedetails ">
        <!-- <span class="bule-icon"></span> -->
        <span class="bule-font">筛选</span>
        <i class="el-icon-refresh" @click="search"></i>
      </div>
      <div>
        <!--------------------------------------- 第一排表单框 ------------------------------------------>
        <el-row class="row-bg">
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="对账单号：">
                  <el-input v-model="checking_num" class="allinput" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple-light">
              <!-- 第二个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="总金额：">
                  <el-input v-model="amount" class="allinput" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第二个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第三个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="订单号：">
                  <el-input v-model="admin_order_num" class="allinput" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第三个表单框 -->
            </div>
          </el-col>
        </el-row>
        <!------------------------------------ 第一排表单框------------------------------------------------ -->

        <!---------------------------------- 第二排表单框 --------------------------------------------------->
        <el-row class="row-bg">
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="订单模式：">
                  <el-select v-model="pattern" class="allinput wid100" clearable>
                    <el-option label="自采模式" value="2"></el-option>
                    <el-option label="集采模式" value="3"></el-option>
                  </el-select>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple-light">
              <!-- 第二个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="收款状态：">
                  <el-select v-model="pay_status" class="allinput wid100" clearable>
                    <el-option label="未收款" value="0"></el-option>
                    <el-option label="部分收款" value="1"></el-option>
                    <el-option label="已收款" value="2"></el-option>
                  </el-select>
                </el-form-item>
              </el-form>
              <!-- 第二个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第三个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="开票状态：">
                  <el-select v-model="invoice_status" class="allinput wid100" clearable>
                    <el-option label="未开票" value="0"></el-option>
                    <el-option label="部分开票" value="1"></el-option>
                    <el-option label="已开票" value="2"></el-option>
                  </el-select>
                </el-form-item>
              </el-form>
              <!-- 第三个表单框 -->
            </div>
          </el-col>
        </el-row>
        <!--------------------------------------- 第二排表单框 ------------------------------------------------------>

        <!---------------------------------- 第三排表单框 --------------------------------------------------->
        <el-row class="row-bg">
          <el-col :span="8">
            <div class="grid-content bg-purple ">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="创建人：">
                  <el-input v-model="username" class="allinput" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple-light ">
              <!-- 第二个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="创建日期：">
                  <el-date-picker v-model="start_date" type="date" placeholder="开始日期" class="wid50"></el-date-picker>
                  <el-date-picker v-model="end_date" type="date" placeholder="结束日期" class="wid50"></el-date-picker>
                </el-form-item>
              </el-form>
              <!-- 第二个表单框 -->
            </div>
          </el-col>
          <el-col :span="8"></el-col>
        </el-row>
        <!--------------------------------------- 第三排表单框 ------------------------------------------------------>
      </div>
      <!-- 查询按钮 -->
      <div class="creatbutton ml140" @click="find">
        <span class="font">查 询</span>
      </div>
      <div class="creatbutton reset" @click="reset">
        <span class="font">重 置</span>
      </div>
      <!-- 查询按钮 -->
    </div>
    <!-- 订单基本信息 -->

    <!-- 对账单信息 -->
    <div class="main-liao">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <span class="bule-font">对账单信息</span>
        </div>
        <!-- 图标 -->
        <!-- <p>
          <svg class="icon-fuzhi" aria-hidden="true">
            <use xlink:href="#icon-fuzhi" />
          </svg>
          <svg class="icon-xiazai" aria-hidden="true">
            <use xlink:href="#icon-xiazai" />
          </svg>
        </p> -->
      </div>
      <div>
        <template>
          <el-table ref="multipleTable" tooltip-effect="dark" :data="receiptList" style="width: 100%" height="540"
            v-loading="loading">
            <el-table-column type="selection"> </el-table-column>
            <el-table-column type="index" label="序号" width="55">
            </el-table-column>
            <el-table-column label="对账单号" width="100" align="center">
              <template slot-scope="scope">
                <div @click="receiptDetails(scope.row)" style="cursor:pointer; color:#1943a9">
                  {{ scope.row.checking_num }}
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="customerBasic.full_name" label="客户名称" min-width="200" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="pattern" label="订单模式" width="100">
              <template slot-scope="scope">
                <span>{{
                  scope.row.withOrder==null?"":scope.row.withOrder.pattern_name
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="总金额" width="150" align="center">
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.amount * 1) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="pay_status" label="收款状态" width="100" align="center">
              <template slot-scope="scope">
                <span v-bind:class="colors(scope.row.pay_status)">{{
                  scope.row.pay_status == 0
                    ? "未收款"
                    : scope.row.pay_status == 1
                    ? "部分收款"
                    : "已收款"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="prepaid" label="已收款金额" width="150" align="center">
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.prepaid * 1) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="invoice_status" label="开票状态" width="100" align="center">
              <template slot-scope="scope">
                <span v-bind:class="invoicecolor(scope.row.invoice_status)">{{
                  scope.row.invoice_status == 0
                    ? "未开票"
                    : scope.row.invoice_status == 1
                    ? "部分开票"
                    : "已开票"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="invoiced" label="开票金额" width="150" align="center">
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.invoiced * 1) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="admin" label="创建人" width="100" :formatter="formatType" align="center">
            </el-table-column>
            <el-table-column prop="add_date" label="创建时间" width="150">
            </el-table-column>
            <el-table-column prop="date" label="操作" width="100" align="center" fixed="right"><template
                slot-scope="scope">
                <!-- <el-dropdown
                  size="mini"
                  split-button
                  type="primary"
                  @click="handleinvoice(scope.$index, scope.row)"
                >
                  开 票
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item
                      command="1"
                      @click.native="handlerepeal(scope.row)"
                      >撤 销</el-dropdown-item
                    >
                    <el-dropdown-item
                      command="2"
                      @click.native="handlereceipt(scope.row)"
                      >收款记录</el-dropdown-item
                    >
                  </el-dropdown-menu>
                </el-dropdown> -->

                <el-button type="text" size="mini" @click="handlerepeal(scope.row)"
                  v-if="scope.row.invoice_status == 0">撤 销</el-button>

                
                <!-- <el-button type="text" size="mini" @click="handleinvoice(scope.$index, scope.row)"
                  :disabled="scope.row.invoice_status != 2 ? false : true">上传发票</el-button>
                <el-dropdown>
                  <span class="el-dropdown-link">
                    <i class="el-icon-arrow-down el-icon--right" style="color:#06c"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item @click.native="handlerepeal(scope.row)" v-if="scope.row.invoice_status == 0">撤 销
                    </el-dropdown-item>
                    <el-dropdown-item @click.native="handlereceipt(scope.row)">收款记录</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown> -->
              </template>
            </el-table-column>
          </el-table>
        </template>
      </div>
      <!-- 分页 -->
      <div>
        <el-pagination background layout="prev, pager, next" :total="total" class="fenye" :current-page="page"
          @current-change="triggerpage">
        </el-pagination>
      </div>
      <!-- 分页 -->
    </div>
    <!-- 对账单信息-->

    <!-- 创建对账单弹窗 弹窗 -->
    <div class="darkBoxs" v-if="copyflag">
      <div class="main">
        <div class="top">
          <span>创建对账单</span>
          <i class="el-icon-close right" @click="copyflag = false"></i>
        </div>
        <div class="form1">
          <!---------------------------------- 弹框一排表单 --------------------------------------------------->
          <!-- 第一个表单框 -->
          <el-form ref="form" label-width="100px" :inline="true">
            <el-form-item label="订单模式">
              <el-select class="inputwidth" v-model="patterntan">
                <el-option label="自采模式" value="gp"></el-option>
                <el-option label="集采模式" value="cp"></el-option>
                <el-option label="直供模式" value="gd"></el-option>
              </el-select>
            </el-form-item>
            <!-- 第一个表单框 -->
            <!-- 第二个表单框 -->
            <el-form-item label="客户名称" class="customer">
              <el-input v-model="ruleForm.name" @input="finds($event)" clearable style="width:500px" @clear="cus_clear">
              </el-input>
              <!-- 搜索客户联想 -->
              <div class="customerList" v-if="customerFlag">
                <ul>
                  <li v-for="(item, index) in returnCustomer" :key="item.index" @click="pointCustomer(item)"
                    v-bind:class="index == now ? 'active' : ''">
                    {{ item.full_name }}
                  </li>
                </ul>
              </div>
            </el-form-item>
            <br>
            <el-form-item label="订单编号">
              <el-input v-model="admin_order_nums" class="inputwidth" clearable>
              </el-input>
            </el-form-item>
            <el-form-item label="创建日期">
              <el-date-picker v-model="start_time" type="date" class="choose choose1" placeholder="开始日期">
              </el-date-picker>
              <el-date-picker v-model="end_time" type="date" class="choose" placeholder="结束日期"></el-date-picker>
            </el-form-item>
            <el-form-item label="平台订单号">
              <el-input v-model="gp_order_nums" class="inputwidth" clearable>
              </el-input>
            </el-form-item>
          </el-form>
          <!-- 第三个表单框 -->
          <div class="chaxun" @click="findtan">查询</div>
          <!--------------------------------------- 弹框一排表单 ------------------------------------------------------>
        </div>
        <!-- 对账单列表 -->
        <div class="">
          <div>
            <template>
              <el-table ref="multipleTable" tooltip-effect="dark" :data="receiptTanList" style="width: 100%"
                height="320" v-loading="loadingtan" @select="handleSelectChange"
                @selection-change="handleSelectionChange" @select-all="handleSelectAllChange">
                <el-table-column type="selection" width="55"> </el-table-column>
                <el-table-column type="index" width="55" label="序号">
                </el-table-column>
                <el-table-column prop="other_order_num" label="订单号" width="100">
                </el-table-column>
                <el-table-column prop="gp_order_num" label="平台订单号" width="200" show-overflow-tooltip>
                   <template slot-scope="scope">
                     {{scope.row.gp_order_num}}
            <i style="cursor: pointer;"  v-if="scope.row.gp_order_num != ''" class="el-icon-document-copy icon-hover-zpf" @click='documentCopy(scope.row.gp_order_num)'></i>
          </template>
                </el-table-column>
                <el-table-column prop="pattern" label="订单模式" width="100">
                  <template slot-scope="scope">
                    <span>{{
                      scope.row.pattern == 'cp' ? "集采模式" :  scope.row.pattern == 'gp' ? "自采模式" : "直供模式"
                    }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="customer_full_name" label="客户名称" min-width="200" show-overflow-tooltip>
                </el-table-column>
                <el-table-column prop="amount" label="订单金额" width="150">
                  <template slot-scope="scope">
                    <span>{{ fixed(scope.row.amount * 1) }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="admin" label="创建人" width="100" :formatter="formatType">
                </el-table-column>
                <el-table-column prop="add_date" label="创建时间" width="150">
                </el-table-column>
              </el-table>
            </template>
          </div>
          <div class="ordernumber">
            <div style="line-height:20px">
              已选订单数量： <span>{{ count }}</span>个
            </div>
            <div style="line-height:20px">
              已选订单金额：
              <span>{{ amounttan }}</span>
            </div>
            <i class="el-icon-refresh" @click="resets"></i>
          </div>
          <!-- 分页 -->
          <div class="tanfenye">
            <el-pagination background layout="prev, pager, next" :current-page="pagetan" :total="totaltan"
              @current-change="triggerpagetan">
            </el-pagination>
          </div>
          <!-- 分页 -->
        </div>
        <!-- 对账单列表-->
        <div class="bottom">
          <el-button size="medium" type="primary" class="sure" @click="tiaoinvoice">创建对账单</el-button>
        </div>
      </div>
    </div>
    <!-- 创建对账单弹窗  弹窗 -->

    <!-- 是否继续开票弹窗 -->
    <div class="goinvoice" v-if="invoiceflag">
      <div class="main">
        <div class="top">
          <span>是否继续开票操作？</span>
        </div>
        <div class="bottom">
          <el-button size="small" type="primary" class="no" @click="no">否</el-button>
          <el-button size="small" type="primary" class="sure" @click="gostartinvoice">是</el-button>
        </div>
      </div>
    </div>
    <div class="goinvoice" v-if="pauseflag">
      <div class="main">
        <div class="top">
          <span>是否继续撤销该对账单？</span>
        </div>
        <div class="bottom">
          <el-button size="small" type="primary" class="no" @click="pauseflag = false">否</el-button>
          <el-button size="small" type="primary" class="sure" @click="sure">是</el-button>
        </div>
      </div>
    </div>
    <!-- 是否继续开票弹窗 -->
  </div>
</template>
<script>
  import "../icon/iconfont.js";
  export default {
    name: "receipt",
    data() {
      return {
        loading: false, //loading效果
        copyflag: false, //创建单弹窗
        invoiceflag: false, //开票弹窗
        receiptList: [], //储存对账单列表返回的数据
        limit: 10, //每页条数
        page: 1, //页码
        checking_num: "", //对账单号
        amount: "", //总金额
        amounttan: 0, //弹窗算总金额的
        admin_order_num: "", //订单号
        admin_order_nums: "", //订单号
        gp_order_nums:'', // 平台订单号
        full_name: "", //客户名称
        pattern: "", //	订单模式
        pay_status: "", //收款状态
        invoice_status: "", // 开票状态
        username: "", //创建人
        add_date: "", //创建日期
        total: 0, //分页总条数
        // 以下是弹窗需要的数据、、、、、、、、、、、、、、、、、、
        start_time: "", //开始日期
        end_time: "", //结束日期
        start_date: "", //用户选择的开始日期
        end_date: "", //用户选择的结束日期
        customer_id: "", //弹窗客户名称id
        receiptTanList: [], //对账单弹窗返回的数据
        patterntan: "gd", //	弹窗订单模式
        patterntans: "", //	弹窗订单模式
        limittan: 10, //每页条数
        pagetan: 1, //页码
        totaltan: 0, //分页总条数
        loadingtan: false, //弹窗loading效果
        count: 0, //弹窗默认选中的数据
        order_id: "", //点击创建对账单弹窗客户的id
        disabled: true, //按钮禁用
        gridData: [], //存选中的订单的数组
        result: "", //开票要用到的对账单id
        ruleForm: {
          name: "",
        },
        customerFlag: false, //客户搜索联想默认是关闭
        returnCustomer: [], //储存掉接口返回的客户联想的数据
        pauseflag: false,
        order_checking_id: ''
      };
    },
    components: {},
    computed: {
      is_isolation() {
        return this.$store.state.is_isolation
      }
    },
    beforeMount() {},
    mounted() {},
    methods: {
      invoicecolor(row) {
        if (row == 0) {
          return "invoicered"
        }
        if (row == 2) {
          return "invoiceblue"
        }
        if (row == 1) {
          return "invoiceccc"
        }
      },
      colors(row) {

        if (row == 0) {
          return "red"
        }
        if (row = 2) {
          return "blue"
        }
      },
      //客户模糊查询联想的接口
      finds(e) {
        if (this.ruleForm.name == "") {
          this.returnCustomer = [];
          this.departFlag = false;
          this.ruleForm.customers = "";
        } else {
          var keywords = {
            keyword: this.ruleForm.name,
            type: 'all',
            page: 1,
            count: 20,
            quarantine: this.$store.state.is_isolation
          }
          this.$fetchs(
            "/api/service/customer/customer/list?" + this.encode(keywords)
          ).then((res) => {
            if (res.data.data.length !== 0) {
              this.returnCustomer = res.data.data;
              this.customerFlag = true;
              this.departFlag = false;
            } else {
              this.returnCustomer = [];
            }
          });
        }
      },
      // 点击模糊查询结果
      pointCustomer(item) {
        this.disFlag = false;
        this.customer_id = item.customer_id;
        this.ruleForm.name = item.full_name;
        this.customerFlag = false;
      },
      //判断后端返回的数据为null的情况的一个方法，取第三个参数判断
      formatType: function (row, column, cellValue) {
        if (cellValue === null) {
          return "";
        } else {
          return cellValue.username
        }
      },
      //点否的时候关闭弹窗，刷新页面
      no() {
        this.invoiceflag = false;
        this.search();
      },
      //分页事件,点击分页按钮事件，1,2,3,4那个
      triggerpage(val) {
        this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
        this.search(); //调用对账单列表数据方法
      },
      //弹窗分页事件,点击分页按钮事件，1,2,3,4那个
      triggerpagetan(val) {
        this.pagetan = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
        this.searchtan(); //调用对账单弹窗数据方法
      },
      // 点击创建对账单按钮
      gobill() {
        this.gridData = []
        this.count = 0
        this.amounttan = 0
        this.pagetan = 1;
        this.copyflag = true;
        this.admin_order_nums = ''
        this.gp_order_nums = ''
        this.searchtan();
      },
      // 点击查询按钮
      find() {
        this.page = 1;
        this.search();
      },
      // 点击弹窗查询
      findtan() {
        this.pagetan = 1;
        this.searchtan();
      },
      //弹窗接口，一个公共的方法，列表弹窗和查询都可以调
      searchtan() {
        // this.count=0//清空之前选中的数量
        // this.amounttan=0//清空之前选中的金额
        this.loadingtan = true;
        var start_time = "";
        var end_time = "";
        if (this.start_time > this.end_time) {
          this.$notify.error({
            title: "提示",
            message: "开始日期不能大于结束日期",
          });
          this.start_time = "";
          this.end_time = "";
        } else {
          if (this.start_time === "" || this.start_time === null) {
            start_time = "";
          } else {
            start_time = parseInt(new Date(this.start_time).getTime() / 1000);
          }
          if (this.end_time === "" || this.end_time === null) {
            end_time = "";
          } else {
            end_time = parseInt(new Date(this.end_time).getTime() / 1000);
          }
        }
        var nit = {
          page: this.pagetan, //页码
          limit: this.limittan, //每页条数
          customer_id: this.customer_id, //用户输入的客户名称
          start_time: start_time, //用户输入的开始时间
          end_time: end_time, //用户输入的结束时间
          pattern: this.patterntan, //用户选择的订单模式
          admin_order_num: this.admin_order_nums,
          gp_order_num:this.gp_order_nums
        };
        this.$fetchs(
          "/api/service/order/noCheckingIndex?include=customer,admin&" +
          this.encode(nit)
        ).then((res) => {

          if (res.data.length != 0) {
            this.receiptTanList = res.data;
            this.totaltan = res.meta.pagination.total;
            this.$nextTick(function () {
              this.show();
            });
          } else {
            this.receiptTanList = [];
          }
          this.loadingtan = false;
        });
      },
      // 对账单列表的serch方法用来查询用户输入的条件,重新渲染列表,分页也重新渲染
      reset() {
        this.page = 1;
        this.checking_num = "";
        this.admin_order_num = "";
        this.amount = "";
        this.full_name = "";
        this.pattern = "";
        this.invoice_status = "";
        this.pay_status = "";
        this.start_date = "";
        this.end_date = "";
        this.username = "";
        this.search();
      },
      search() {
        this.loading = true;
        var start_date = "";
        var end_date = "";
        if (this.start_date > this.end_date) {
          this.$notify.error({
            title: "提示",
            message: "开始日期不能大于结束日期",
          });
          this.start_date = "";
          this.end_date = "";
        } else {
          if (this.start_date === "" || this.start_date === null) {
            start_date = "";
          } else {
            start_date = parseInt(new Date(this.start_date).getTime() / 1000);
          }
          if (this.end_date === "" || this.end_date === null) {
            end_date = "";
          } else {
            end_date = parseInt(new Date(this.end_date).getTime() / 1000);
          }
        }
        var nit = {
          page: this.page, //页码
          limit: this.limit, //每页条数
          checking_num: this.checking_num, //用户输入的对账单号
          admin_order_num: this.admin_order_num, //用户输入的订单号
          amount: this.amount, //用户输入的订单金额
          pattern: this.pattern, //用户选择的订单模式
          pay_status: this.pay_status, //用户选择的收款状态
          invoice_status: this.invoice_status, //用户选择的开票状态
          username: this.username, //用户输入的创建人
          start_date: start_date, //用户输入的开始日期
          end_date: end_date, //用户输入的结束日期
        };
        this.$fetchs(
          "/api/service/checkingOrder/checkingOrders?include=admin,customerBasic,withOrder&" +
          this.encode(nit)
        ).then((res) => {
          this.loading = false;
          if (res.data.length != 0) {
            this.receiptList = res.data;
            this.total = res.meta.pagination.total;
          } else {
            this.receiptList = [];
          }
        }, err => {
          this.loading = false;
        });
      },
      // 去开票页,并传递id过去
      gostartinvoice() {
        this.invoiceflag = false
        this.$router.push({
          path: "/startinvoice/" + this.result + '/' + this.patterntans + '/null'
        });
      },
      // 对账单详情接口
      // 点击对账单每一项的单号，跳转到详情页
      receiptDetails(row) {

        this.$router.push("/receiptDetails/" + row.order_checking_id);
      },
      // 点创建对账单关闭弹窗弹出开票弹窗并调创建对账单的接口
      tiaoinvoice() {
        var order_id = "";
        if (this.gridData.length == 0) {
          this.$notify.error({
            title: "提示",
            message: '请选择明细',
          });
        } else {
          for (let i = 0; i < this.gridData.length; i++) {
            order_id = order_id + this.gridData[i].order_id + ",";
          }
          this.patterntans = this.gridData[0].pattern
          order_id = order_id.substring(0, order_id.length - 1);
          const loading = this.$loading({
            lock: true,
            text: 'Loading',
            spinner: 'el-icon-loading',
            background: 'rgba(0, 0, 0, 0.7)'
          });
          var creatbill = {
            order_id: order_id,
          };

          this.$posts(
            "/api/service/checkingOrder/checkingOrder",
            this.encode(creatbill)
          ).then((res) => {
            loading.close()
            if (res.success == "true") {
              this.copyflag = false;
              this.invoiceflag = true;
              this.result = res.result;
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success",
              });
            } else {
              this.invoiceflag = false;
              this.$notify.error({
                title: "提示",
                message: res.message,
              });
            }
          }, err => {
            loading.close()
            this.$notify.error({
              title: "提示",
              message: '创建对账单失败',
            });
          });
        }

      },
      //操作的开票按钮事件跳转开票页
      handleinvoice(index, row) {
        this.$router.push({
          path: "/startinvoice/" + row.order_checking_id + '/' + row.withOrder.pattern + '/' + row.invoice_check_id
        });
      },
      // 收款记录跳转
      handlereceipt(row) {
        this.$router.push("/collectionRecord/" + row.order_checking_id);
      },
      handlerepeal(row) {
        this.pauseflag = true
        this.order_checking_id = row.order_checking_id
      },
      sure() {
        const loading = this.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        this.$posts(
          "api/service/checkingOrder/checkingOrder/" + this.order_checking_id
        ).then((res) => {
          loading.close()
          if (res.success == "true") {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success",
            });
            this.pauseflag = false
            this.search()
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message,
            });
            this.pauseflag = false
          }
        }, err => {
          loading.close()
        });
      },
      // 点翻页的时候把已经勾选的数据保留方法
      handleSelectChange(val, obj) {
        this.multipleSelection = val;
        let selected = val.length && val.indexOf(obj) !== -1;
        if (selected == true) {
          if (this.gridData.length == 0) {
            this.gridData.push(obj);
          } else {
            var flag = true;
            for (var i = 0; i < this.gridData.length; i++) {
              if (this.gridData[i].order_id == obj.order_id) {
                flag = false;
                break;
              }
            }
            if (flag == true) {
              this.gridData.push(obj);
            } else {}
          }
        } else {
          this.delones(obj);
        }
        var count = 0;
        var amounttan = 0;
        if (this.gridData.length == 0) {
          this.disabled = true;
        } else {
          this.disabled = false;
          for (var i = 0; i < this.gridData.length; i++) {
            count += 1;
            amounttan = amounttan + this.gridData[i].amount * 100 / 100; //返回的amounttan是个字符串乘1就是num类型，
          }
        }
        this.count = count;
        this.amounttan = this.fixeds(amounttan); //在赋值给amounttan，进行模板绑定
      },
      handleSelectionChange(val) {
        this.multipleSelection = val;
        var count = 0;
        for (var i = 0; i < this.gridData.length; i++) {
          count += 1;
        }
        this.count = count;
        var amounttan = 0;
        for (let i = 0; i < this.gridData.length; i++) {
          amounttan += this.gridData[i].amount * 100 / 100;
        }
        this.amounttan = this.fixeds(amounttan);
      },
      resets() {
        this.$confirm('此操作将清空已选中明细, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.gridData = []
          this.count = 0
          this.searchtan()
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消清空'
          });
        });
      },
      handleSelectAllChange() {
        if (this.multipleSelection.length == 0) {
          for (var i = 0; i < this.receiptTanList.length; i++) {
            this.delones(this.receiptTanList[i]);
          }
        } else {
          for (var i = 0; i < this.multipleSelection.length; i++) {
            this.addones(this.multipleSelection[i]);
          }
        }
        var count = 0;
        for (var i = 0; i < this.gridData.length; i++) {
          count += 1;
        }
        this.count = count;
        var amounttan = 0;
        for (let i = 0; i < this.gridData.length; i++) {
          amounttan += this.gridData[i].amount * 100 / 100;
        }
        this.amounttan = this.fixeds(amounttan);
      },

      delones(row) {
        for (var i = 0; i < this.gridData.length; i++) {
          if (row.order_id == this.gridData[i].order_id) {
            this.gridData.splice(this.gridData.indexOf(this.gridData[i]), 1);
          }
        }
      },
      addones(row) {
        var flag = true;
        for (var i = 0; i < this.gridData.length; i++) {
          if (this.gridData[i].order_id == row.order_id) {
            flag = false;
            break;
          }
        }
        if (flag == true) {
          this.gridData.push(row);
        } else {}
      },
      show() {
        if (this.gridData.length == 0) {} else {
          for (var i = 0; i < this.gridData.length; i++) {
            for (var j = 0; j < this.receiptTanList.length; j++) {
              if (this.gridData[i].order_id == this.receiptTanList[j].order_id) {
                this.$refs.multipleTable.toggleRowSelection(
                  this.receiptTanList[j],
                  true
                );
              }
            }
          }
        }
      },
      // gridDatas(){
      //   var amounttan = 0;
      //       for (let i = 0; i < this.gridData.length; i++) {
      //         amounttan += this.gridData[i].amount * 1;
      //       }
      //       this.amounttan = amounttan;
      // }
    },
    // 数据渲染成功后
    // created() {
    //   // this.getreceiptList();
    //   this.search();
    // },
    beforeRouteEnter(to, from, next) {
      next(vm => {
        vm.search();
      });
    },
    watch: {},
  };
</script>
<style lang="less" scoped>
  .invoicered {
    display: inline-block;
    width: 60px;
    height: 22px;
    color: #BA2727;
    border: 1px solid #BA2727;
    text-align: center;
  }

  .invoiceblue {
    display: inline-block;
    width: 60px;
    height: 22px;
    color: #1A43A9;
    border: 1px solid #1A43A9;
    text-align: center;
  }

  .invoiceccc {
    display: inline-block;
    width: 60px;
    height: 22px;
    border: 1px solid #ccc;
    text-align: center;
  }

  .red {
    color: #BA2727;
  }

  .blue {
    color: #1A43A9;
  }

  .inputwidth {
    width: 140px;
  }

  .choose1 {
    margin-right: 30px;
  }

  .choose {
    width: 200px;
  }

  .receipt {
    padding: 20px;
  }

  .wid100 {
    width: 100%;
  }

  .wid50 {
    width: 50%;
  }

  // 创建对账单样式
  .creatreceipt {
    width: 100px;
    height: 30px;
    background-color: #1943a9;
    color: #fff;
    font-size: 12px;
    text-align: center;
    line-height: 30px;
    margin: 20px 0;
    cursor: pointer;
    border-radius: 5px;
  }

  // 文字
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
  .find-box {
    width: 100%;
    // height: 240px;
    background-color: #fff;
    //   margin-top: 20px;
    margin-bottom: 35px;
    padding: 10px 0;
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
    padding: 0 15px;
    line-height: 35px;

    i {
      font-size: 25px;
      float: right;
      margin-top: 5px;
      cursor: pointer;
    }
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
    padding: 0 20px;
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
    margin: 10px 0 0 10px;
    width: 74px;
    height: 28px;
    background-color: #1943a9;
    color: #fff;
    text-align: center;
    line-height: 28px;
    cursor: pointer;
    display: inline-block;
    border-radius: 4px;
    vertical-align: middle;
  }

  .ml140 {
    margin-left: 120px;
  }

  .reset {
    color: #1943a9;
    background: white;
    border: 1px solid #1943a9;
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
      height: 620px;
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
    height: 640px;
    background-color: #fff;
    position: relative;
  }

  // 分页旁边订单数量金额
  .ordernumber {
    width: 400px;
    // display: flex;
    // justify-content: space-around;
    font-size: 12px;
    padding: 20px 0;

    div {
      float: left;
      margin-right: 10px;
    }

    >i {
      font-size: 20px;
      vertical-align: middle;
    }
  }

  //弹窗里的查询
  .chaxun {
    width: 74px;
    height: 25px;
    background-color: #3f51b5;
    color: #fff;
    text-align: center;
    line-height: 25px;
    font-size: 13px;
    border-radius: 5px;
    margin-bottom: 5px;
    cursor: pointer;
  }

  .customer {
    position: relative;

    .customerList {
      position: absolute;
      left: 0;
      top: 40px;
      z-index: 2;

      ul {
        list-style: none;
        border: 1px solid #eaeaea;
        max-height: 502px;
        overflow: hidden;

        li {
          width: 500px;
          height: 25px;
          line-height: 25px;
          text-indent: 10px;
          background-color: white;
          overflow: hidden;
          font-size: 14px;
        }

        li:hover {
          background-color: #409eff;
          color: white;
        }

        .active {
          background-color: #409eff;
          color: white;
        }
      }
    }
  }
</style>

<style lang="less">
  .receipt .el-input__inner {
    background-color: #eaedf4;
    border: 1px solid #fff;
    // width: 220px;
  }

  .receipt .allinput {
    // width: 220px;
  }

  .receipt .row-bg {
    padding: 6px 0;
  }

  .receipt .grid-content label {
    text-align-last: right;
  }

  .receipt .fenye.el-pagination {
    top: 95%;
  }

  .receipt .edit {
    color: #2d54b1;
    background-color: rgb(222, 229, 241);
  }

  .receipt .del {
    color: red;
    background-color: rgb(238, 214, 211);
    border: #fff;
  }

  .receipt .tanfenye .el-pagination {
    top: 90%;
  }

  .receipt .el-button--primary {
    border-color: #ccc;
    background-color: #fff;
    color: #606266;
  }

  .receipt .sure.el-button+.el-button {
    margin-left: 103px;
  }

  .receipt .no.el-button+.el-button {
    margin-left: 103px;
  }

  .receipt .el-table th {
    background-color: #eaedf4;
  }
</style>