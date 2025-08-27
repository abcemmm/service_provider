<template>
  <div class="requestAapproval">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">财务管理 / </span>
      <span>审批申请列表</span>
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
                <el-form-item label="审核状态：">
                    <el-select v-model="approval_status" class="wid100" clearable>
                      <el-option label="未核验" value="0"></el-option>
                      <el-option label="已核验" value="1"></el-option>
                      <el-option label="核验失败" value="2"></el-option>
                    </el-select>
                  </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
          </el-col>
          <el-col :span="8">
          </el-col>
        </el-row>
        <!------------------------------------ 第一排表单框------------------------------------------------ -->

        <!---------------------------------- 第二排表单框 --------------------------------------------------->
        <!-- v-if="formflag" -->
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
      <!-- <div class="creatbutton huifu" @click="huifu">
        <span class="font">恢 复</span>
      </div> -->
      <!-- 查询按钮 -->
    </div>
    <!-- 订单基本信息 -->

    <!-- 订单列表（客户） -->
    <div class="foot-box">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <span class="bule-font">签约列表</span>
        </div>
        <!-- 图标 -->
        <!-- <p style="height:36px;padding-top:6px">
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
          <el-table ref="multipleTable" tooltip-effect="dark" :data="orderList" style="width: 100%" height="470"
            v-loading="loading" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column prop="approval_num" label="审批编号">
            </el-table-column>
            <el-table-column prop="applicant_name" label="申请人">
            </el-table-column>
            <el-table-column prop="ap_te_name" label="审批类型">
            </el-table-column>
            <!-- <el-table-column prop="completion_rate" label="完成度">
              <template slot-scope="scope">
                <span>{{scope.row.completion_rate * 100 + '%'}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="target_price" label="签约开始时间">
              <template slot-scope="scope">
                <span>{{timestampToTime2(scope.row.contract_start)}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="cor_order_num" label="签约结束时间">
              <template slot-scope="scope">
                <span>{{timestampToTime2(scope.row.contract_end)}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="add_date" label="签约时间">
              <template slot-scope="scope">
                <span>{{timestampToTime2(scope.row.created_at)}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="is_grant" label="是否发放">
              <template slot-scope="scope">
                <span>{{scope.row.is_grant == 1 ? '发放' : '未发放'}}</span>
              </template>
            </el-table-column> -->
            <el-table-column prop="cor_order_num" label="审批详情">
              <template slot-scope="scope">
                <el-button type="text" @click="detail(scope.row)">查看</el-button>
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
    <el-dialog title="审批详情" :visible.sync="dialogTableVisible">
      <p v-for="(item,index) in list" :key="index" style="line-height:20px;font-size:14px">
        <span style="display:inline-block;width:150px">{{item.name}}:</span>
        <label style="margin-left:20px">{{item.value}}</label>
      </p>
    </el-dialog>
  </div>
</template>
<script>
  import "../icon/iconfont.js";
  export default {
    name: "recycle",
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
        approval_status:"",
        list:[],
        dialogTableVisible:false
      };
    },
    components: {},
    computed: {
      bodyHeight() {
        return this.$store.state.bodyHeight;
      },
      is_isolation() {
        return this.$store.state.is_isolation
      },
      admin_id(){
          return sessionStorage.getItem('admin_id')
      },
      supplier_id(){
        return sessionStorage.getItem('supplier_id')
      }
    },
    beforeMount() {},
    mounted() {},
    methods: {
      detail(row){
        this.list = JSON.parse(row.data).list
        this.dialogTableVisible = true
        console.log(this.list)
      },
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
      //操作的编辑按钮事件跳转开票页
      handleinvoice(index, row) {
        this.$router.push({
          path: "/orderdetail/" + row.order_id
        });
      },
      //删除事件
      handlerepeal(row) {},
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
        this.page = 1
        this.approval_status = ''
        this.search()
      },
      huifu() {
        if (this.multipleSelection.length != 1) {
          this.$notify.error({
            title: '提示',
            message: '请选择一条明细进行恢复操作'
          })
        } else {
          var query = {
            id: this.multipleSelection[0].order_id
          };
          this.$posts(
            "/api/service/order/restoreOrder/" + this.multipleSelection[0].order_id, this.encode(query)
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
      // search公共方法,用来查询用户输入的条件,重新渲染列表,分页也重新渲染
      search() {
        this.loading = true;
        // var start_time = "";
        // var end_time = "";
        // if (this.start_time > this.end_time) {
        //   this.$notify.error({
        //     title: "提示",
        //     message: "开始日期不能大于结束日期",
        //   });
        //   this.start_time = "";
        //   this.end_time = "";
        // } else {
        //   if (this.start_time === "" || this.start_time === null) {
        //     start_time = "";
        //   } else {
        //     start_time = parseInt(new Date(this.start_time).getTime() / 1000);
        //   }
        //   if (this.end_time === "" || this.end_time === null) {
        //     end_time = "";
        //   } else {
        //     end_time = parseInt(new Date(this.end_time).getTime() / 1000);
        //   }
        // }
        var nit = {
          page: this.page, //页码
          num: this.limit, //每页条数
          applicant:this.admin_id,
          approval_status:this.approval_status,
          supplier_id:this.supplier_id,
        };
        this.$fetchs(
          "api/wechat/approvals?" + this.encode(nit)
        ).then((res) => {
          if (res.data.length != 0) {
            this.orderList = res.data;
            this.total = res.total;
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

  .requestAapproval {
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
    // height: 140px;
    background-color: #fff;
    margin-top: 20px;
    margin-bottom: 30px;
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

  .huifu {
    color: #DD1B1B;
    background: white;
    border: 1px solid #DD1B1B;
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
  }

  .icon-xiazai {
    width: 22px;
    height: 22px;
    font-size: 12px;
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
  .requestAapproval .el-input__inner {
    background-color: #eaedf4;
    border: 1px solid #fff;
  }

  .requestAapproval .row-bg {
    padding: 6px 0;
  }

  .requestAapproval .grid-content label {
    text-align-last: right;
  }

  .requestAapproval .el-pagination {
    top: 95%;
  }

  .requestAapproval .el-button--primary {
    border-color: #ccc;
    background-color: #fff;
    color: #606266;
  }
</style>