<template>
  <div class="statisticaltable">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">订单管理 / </span>
      <span> 草稿单</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <!-- 头部创建订单小标题 -->
    <!-- 订单基本信息 -->
    <!-- v-bind:style="'height:' + (formflag == false ? '160px' : '260px')" -->
    <div class="search-box">
      <div class="basedetails">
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
                <el-form-item label="订单号：">
                  <el-input v-model="admin_order_num" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple-light">
              <!-- 第二个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="订单金额：">
                  <el-input v-model="amount" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第二个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第三个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="客户名称：" class="customer">
                  <el-input v-model="ruleForm.name" @input="finds($event)" clearable @clear="cus_clear"></el-input>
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
              </el-form>
              <!-- 第三个表单框 -->
            </div>
          </el-col>
        </el-row>
        <!------------------------------------ 第一排表单框------------------------------------------------ -->

        <!---------------------------------- 第二排表单框 --------------------------------------------------->
        <!-- v-if="formflag" -->
        <div>
          <el-row class="row-bg">
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第一个表单框 -->
                <el-form ref="form" label-width="100px">
                  <el-form-item label="订单模式：">
                    <el-select v-model="pattern" class="wid100" clearable>
                      <el-option label="自采模式" value="gp"></el-option>
                      <el-option label="集采模式" value="cp"></el-option>
                      <el-option label="直供模式" value="gd"></el-option>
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
                    <el-select v-model="pay_status" class="wid100" clearable>
                      <el-option v-for="item in opt" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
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
                    <el-select v-model="is_invoiced" class="wid100" clearable>
                      <el-option v-for="item in opts" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-form>
                <!-- 第三个表单框 -->
              </div>
            </el-col>
          </el-row>
          <!--------------------------------------- 第二排表单框 ------------------------------------------------------>

          <!---------------------------------- 第三排表单框 --------------------------------------------------->
          <el-row type="flex" class="row-bg" justify="start">
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第一个表单框 -->
                <el-form ref="form" label-width="100px">
                  <el-form-item label="审核状态：">
                    <el-select v-model="is_distribute" class="wid100" clearable>
                      <el-option label="未通过" value="0"></el-option>
                      <el-option label="已通过" value="1"></el-option>
                      <!-- <el-option label="已驳回" value="2"></el-option> -->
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
                  <el-form-item label="创建日期：">
                    <el-date-picker v-model="start_time" type="date" class="wid50" placeholder="开始日期"></el-date-picker>
                    <el-date-picker v-model="end_time" type="date" class="wid50" placeholder="结束日期"></el-date-picker>
                  </el-form-item>
                </el-form>
                <!-- 第二个表单框 -->
              </div>
            </el-col>
            <el-col :span="8">

            </el-col>
          </el-row>
        </div>
        <!--------------------------------------- 第三排表单框 ------------------------------------------------------>
        <!-- 展开收起 -->
        <!-- <div>
          <p class="zhankai" @click="formflag = !formflag" v-if="!formflag">
            <svg class="icon-zhankai" aria-hidden="true">
              <use xlink:href="#icon-zhankai"></use>
            </svg>
            <span>展开</span>
          </p>
          <p class="zhankai" @click="formflag = !formflag" v-else>
            <svg class="icon-zhankai" aria-hidden="true">
              <use xlink:href="#icon-shouqi"></use>
            </svg>
            <span>收起</span>
          </p>
        </div> -->
        <!-- 展开收起 -->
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

    <!-- 订单列表（客户） -->
    <div class="foot-box">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <span class="bule-font">订单列表</span>
        </div>
        <!-- 图标 -->
        <!-- <p style="height:36px;padding-top:6px">
          <svg class="icon-fuzhi" aria-hidden="true" @click="fuzhi">
            <use xlink:href="#icon-fuzhi" />
          </svg>
          <svg class="icon-xiazai" aria-hidden="true">
            <use xlink:href="#icon-xiazai" />
          </svg>
        </p> -->
      </div>
      <div>
        <template>
          <el-table ref="multipleTable" tooltip-effect="dark" :data="orderList" style="width: 100%" height="540"
            v-loading="loading" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column prop="admin_order_num" label="订单号" width="100" align="center"></el-table-column>
            <el-table-column prop="cor_order_num" label="关联订单号" width="100" align="center"></el-table-column>
            <el-table-column prop="pattern" label="订单模式" width="100">
              <template slot-scope="scope">
                <span>{{
                  scope.row.pattern == 'cp' ? "集采模式" :  scope.row.pattern == 'gp' ? "自采模式" : "直供模式"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="订单金额" width="150" align="center">
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.amount * 1) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="customer.full_name" label="客户名称" min-width="200" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="remark" label="备注" width="100" show-overflow-tooltip></el-table-column>
            <el-table-column prop="pay_status_name" label="收款状态" width="100" align="center">
              <template slot-scope="scope"><span
                  v-bind:class="colors(scope.row.pay_status_name)">{{scope.row.pay_status_name}}</span></template>
            </el-table-column>
            <el-table-column prop="is_invoiced" label="开票状态" width="100" align="center">
              <template slot-scope="scope">
                <span v-bind:class="invoicecolor(scope.row.is_invoiced)">{{
                  scope.row.is_invoiced == 0
                    ? "未开票"
                    : scope.row.is_invoiced == 1
                    ? "部分开票"
                    : "已开票"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="is_distribute" label="审核状态" width="100" align="center">
              <template slot-scope="scope">
                <span v-bind:class="pass(scope.row.is_distribute)">{{
                  scope.row.is_distribute == 0 ? "未通过" : "已通过"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="add_date" label="创建时间" width="150"></el-table-column>
            <el-table-column prop="date" label="操作" width="150" align="center" fixed="right">
              <template slot-scope="scope">
                <el-dropdown size="mini" split-button type="primary" @click="handleinvoice(scope.$index, scope.row)">
                  编 辑
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item command="1" @click.native="handlerepeal(scope.row)">删 除</el-dropdown-item>
                    <!-- <el-dropdown-item
                      command="2"
                      @click.native="handlereceipt(scope.row)"
                      >申请退单</el-dropdown-item
                    > -->
                  </el-dropdown-menu>
                </el-dropdown>
              </template>
            </el-table-column>
          </el-table>
        </template>
      </div>
      <!-- 分页 -->
      <div>
        <el-pagination background layout="prev, pager, next" :total="total" :current-page="page"
          @current-change="triggerpage"></el-pagination>
      </div>
      <!-- 分页 -->
    </div>
    <!-- 订单列表（客户）-->
  </div>
</template>
<script>
  import "../icon/iconfont.js";
  export default {
    name: "draftlist",
    data() {
      return {
        customerFlag: false, //客户搜索联想默认是关闭
        returnCustomer: [], //储存掉接口返回的客户联想的数据
        formflag: false, //控制展开收起的
        loading: true, //loading状态
        orderList: [], //储存客户列表返回的数据
        type: 1, //客户列表传1
        limit: 10, //每页条数
        page: 1, //页码
        total: 0, //分页总条数
        admin_order_num: "", //订单号
        customer_id: "", //客户id（名称）
        amount: "", //订单金额
        start_time: "", //开始时间
        end_time: "", //结束时间
        pattern: "", //	订单模式
        pay_status: "", //收款状态
        is_distribute: "", //审核状态
        is_invoiced: "", // 开票状态
        add_date: "", //创建日期
        ruleForm: {
          name: "",
        },
        opt: [{
            value: 0,
            label: "未收款",
          },
          {
            value: 1,
            label: "部分收款",
          },
          {
            value: 2,
            label: "全部收款",
          },
        ], //收款状态下拉选择
        opts: [{
            label: "未开票",
            value: 0,
          },
          {
            label: "部分开票",
            value: 1,
          },
          {
            label: "已开票",
            value: 2,
          },
        ], //开票状态下拉选择
        multipleSelection: []
      };
    },
    components: {},
    computed: {
      bodyHeight() {
        return this.$store.state.bodyHeight;
      },
      is_isolation() {
        return this.$store.state.is_isolation
      }
    },
    beforeMount() {},
    mounted() {},
    methods: {
      pass(row) {
        if (row == 0) {
          return "red"
        }
        if (row = 1) {
          return "blue"
        }
      },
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

        if (row == "未付款") {
          return "red"
        }
        if (row = "已付款") {
          return "blue"
        }
      },
      fuzhi() {
        if (this.multipleSelection.length != 1) {
          this.$notify.error({
            title: '提示',
            message: '请选择一条明细进行复制操作'
          })
        } else {
          var query = {
            id: this.multipleSelection[0].order_id
          };
          this.$posts(
            "/api/service/order/copy/" + this.multipleSelection[0].order_id, this.encode(query)
          ).then((res) => {
            if (res.success == true) {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              this.search()
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message,
              });
            }
          });
        }
      },
      //操作的编辑按钮事件跳转开票页
      handleinvoice(index, row) {
        this.$router.push({
          path: "/orderdetail/" + row.order_id
        });
      },
      //删除事件
      handlerepeal(row) {
        this.$confirm('是否删除订单?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$dels(
            "/api/service/order/order/" + row.order_id
          ).then((res) => {
            if (res.success == true) {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              this.search()
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message,
              });
            }
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });
        });
      },
      // 申请退单事件
      handlereceipt(row) {
        // this.$router.push("/collectionRecord");
      },
      // 清空客户
      cus_clear() {
        this.customer_id = ''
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
      //分页事件,点击分页按钮事件，1,2,3,4那个
      triggerpage(val) {
        this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
        this.search(); //调用订单列表数据方法
      },
      //   表格操作里的,查询服务费按钮
      handleEdit(index, row) {},
      //    表格组件实现多选事件
      toggleSelection(rows) {
        if (rows) {
          rows.forEach((row) => {
            this.$refs.multipleTable.toggleRowSelection(row);
          });
        } else {
          this.$refs.multipleTable.clearSelection();
        }
      },
      handleSelectionChange(val) {
        this.multipleSelection = val;
      },
      // 点击查询按钮
      find() {
        this.page = 1;
        this.search();
      },
      reset() {
        this.admin_order_num = ''
        this.amount = ''
        this.customer_id = ''
        this.pattern = ''
        this.pay_status = ''
        this.is_invoiced = ''
        this.is_distribute = ''
        this.start_time = ''
        this.end_time = ''
        this.page = 1
        this.ruleForm.name = ''
        this.search()
      },
      // search公共方法,用来查询用户输入的条件,重新渲染列表,分页也重新渲染
      search() {
        this.loading = true;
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
          type: this.type, //必选客户列表
          page: this.page, //页码
          limit: this.limit, //每页条数
          admin_order_num: this.admin_order_num, //用户输入的订单号
          amount: this.amount, //用户输入的订单金额
          customer_id: this.customer_id, //用户输入的客户名称
          pattern: this.pattern, //用户选择的订单模式
          pay_status: this.pay_status, //用户选择的收款状态
          is_invoiced: this.is_invoiced, //用户选择的开票状态
          is_distribute: this.is_distribute, //用户选择的审核状态
          start_time: start_time, //用户输入的开始时间
          end_time: end_time, //用户输入的结束时间
          is_draft: 0
        };
        this.$fetchs(
          "/api/service/order/orders?include=customer,admin&" + this.encode(nit)
        ).then((res) => {

          if (res.data.length != 0) {
            this.orderList = res.data;
            this.total = res.meta.pagination.total;
          } else {
            this.orderList = [];
          }
          this.loading = false;
        });
      },
    },
    // 数据渲染成功后
    // created() {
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

  .formhight {
    height: 170px;
  }

  .wid100 {
    width: 100%;
  }

  .wid50 {
    width: 50%;
  }

  .zhankai {
    width: 100%;
    display: flex;
    // vertical-align: middle;
    text-align: center;
    justify-content: center;
    cursor: pointer;

    span {
      font-size: 16px;
      display: inline-block;
      width: 35px;
      height: 30px;
      line-height: 30px;
    }
  }

  .icon-zhankai {
    width: 1em;
    height: 1em;
    vertical-align: -0.15em;
    fill: currentColor;
    overflow: hidden;
    font-size: 30px;
    color: #333435;

    // vertical-align: middle;
  }

  .statisticaltable {
    padding: 20px;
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
  .search-box {
    width: 100%;
    // height: 240px;
    background-color: #fff;
    margin-top: 20px;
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
  }

  .grid-content {
    border-radius: 4px;
    min-height: 36px;
    padding: 0 20px;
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
    height: 640px;
    background-color: #fff;
    position: relative;
  }

  // 图标样式
  .icon-fuzhi {
    width: 22px;
    height: 22px;
    font-size: 12px;
    margin-right: 15px;
    cursor: pointer;
  }

  .icon-xiazai {
    width: 22px;
    height: 22px;
    font-size: 12px;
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
  .statisticaltable .el-input__inner {
    background-color: #eaedf4;
    border: 1px solid #fff;
  }

  .statisticaltable .row-bg {
    padding: 6px 0;
  }

  .statisticaltable .grid-content label {
    text-align-last: right;
  }

  .statisticaltable .el-pagination {
    top: 95%;
  }

  .statisticaltable .el-button--primary {
    border-color: #ccc;
    background-color: #fff;
    color: #606266;
  }
</style>