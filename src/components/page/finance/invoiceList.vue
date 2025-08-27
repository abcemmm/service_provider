<template>
  <div class="invoiceList">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">财务管理 /</span>
      <span> {{TEXT.company_name_short}}进项票</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <!-- 头部创建订单小标题 -->
    <!-- 订单基本信息 -->
    <!-- v-bind:style="'height:' + (formflag == false ? '160px' : '260px')" -->
    <div class="search-box">
      <div class="basedetails ">
        <!-- <span class="bule-icon"></span> -->
        <span class="bule-font">筛选</span>
        <i class="el-icon-refresh" @click="search"></i>
      </div>
      <div>
        <!--------------------------------------- 第一排表单框 ------------------------------------------>
        <el-row type="flex" class="row-bg" justify="space-around">
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" :model="form" label-width="100px">
                <el-form-item label="对账单号：">
                  <el-input v-model="checking_num" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple-light">
              <!-- 第二个表单框 -->
              <el-form ref="form" :model="form" label-width="100px">
                <el-form-item label="发票金额：">
                  <el-input v-model="invoice_money" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第二个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第三个表单框 -->
              <el-form ref="form" :model="form" label-width="100px">
                <el-form-item label="客户名称：" class="customer">
                  <el-input v-model="ruleForm.name" @input="finds($event)" clearable></el-input>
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
          <el-row type="flex" class="row-bg" justify="space-around">
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第一个表单框 -->
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="发票抬头：">
                    <el-input v-model="invoice_title" clearable></el-input>
                  </el-form-item>
                </el-form>
                <!-- 第一个表单框 -->
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple-light">
                <!-- 第二个表单框 -->
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="发票类型：">
                    <el-select class="shewidth" v-model="invoice_type">
                      <el-option label="不开票" value="不开票"></el-option>
                      <el-option label="增票" value="增票"></el-option>
                      <el-option label="普票" value="普票"></el-option>
                      <el-option label="电子票" value="电子票"></el-option>
                    </el-select>
                  </el-form-item>
                </el-form>
                <!-- 第二个表单框 -->
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第三个表单框 -->
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="销售员：">
                    <el-select v-model="saleman_name" class="shewidth">
                      <el-option v-for="item in salemanList" :key="item.admin_id" :label="item.username"
                        :value="item.admin_id"></el-option>
                    </el-select>
                  </el-form-item>
                </el-form>
                <!-- 第三个表单框 -->
              </div>
            </el-col>
          </el-row>
          <!--------------------------------------- 第二排表单框 ------------------------------------------------------>

          <!---------------------------------- 第三排表单框 --------------------------------------------------->
          <el-row type="flex" class="row-bg" justify="space-around">
            <el-col :span="8">
              <div class="grid-content bg-purple ">
                <!-- 第一个表单框 -->
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="操作员：">
                    <el-input v-model="admin" clearable></el-input>
                  </el-form-item>
                </el-form>
                <!-- 第一个表单框 -->
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple-light ">
                <!-- 第二个表单框 -->
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="开始日期：">
                    <el-date-picker v-model="start_date" type="date" placeholder="开始日期" style="width:50%"
                      class="choosedate"></el-date-picker>
                    <el-date-picker v-model="end_date" type="date" placeholder="结束日期" class="choosedate"
                      style="width:50%"></el-date-picker>
                  </el-form-item>
                </el-form>
                <!-- 第二个表单框 -->
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" :model="form" label-width="100px">
                <el-form-item label="发票号码：">
                  <el-input v-model="invoice_number" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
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
          <span class="bule-font">发票列表</span>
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
          <el-table ref="multipleTable" tooltip-effect="dark" :data="tableData" v-loading="loading" style="width: 100%"
            height="540" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55"> </el-table-column>
            <el-table-column prop="checking_num" label="对账单号" align="center" width="100">
              <template slot-scope="scope">
                <div @click="liebiao(scope.row)" style="cursor:pointer; color:#1943a9">
                  {{ scope.row.checking_num }}
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="invoice_num" label="发票编号" align="center" width="100">
            </el-table-column>
            <el-table-column prop="invoice_title" label="发票抬头" width="200" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="invoice_money" label="发票金额" align="center" width="150" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="full_name" label="客户名称" min-width="200" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="invoice_type" label="发票类型" width="100">
            </el-table-column>
            <el-table-column prop="invoice_code" label="发票代码" width="100">
            </el-table-column>
            <el-table-column prop="invoice_number" label="发票号码" width="100">
            </el-table-column>
            <el-table-column prop="apply_name" label="操作员" align="center" width="100">
            </el-table-column>
            <el-table-column prop="invoice_date" label="开票日期" width="150">
            </el-table-column>
            <el-table-column label="发票图片" width="100" fixed="right">
              <template slot-scope="scope">
                <el-button type="primary" size="mini" @click="download_invoice(scope.row.testing_img)" v-if="scope.row.testing_img">下载</el-button>
                <el-button type="primary" size="mini" @click="upload_invoice(scope.row.invoice_id)" v-else>上传</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="date" label="操作" align="center" fixed="right" width="100"><template
                slot-scope="scope">
                <el-button size="mini" @click="handleEdit(scope.$index, scope.row)">撤销</el-button>
              </template>
            </el-table-column>
          </el-table>
        </template>
      </div>
      <!-- 分页 -->
      <div>
        <el-pagination background layout="prev, pager, next" :total="total" :current-page="page"
          @current-change="triggerpage">
        </el-pagination>
      </div>
      <!-- 分页 -->
    </div>
    <!-- 订单列表（客户）-->
    <div class="goinvoice" v-if="pauseflag">
      <div class="main">
        <div class="top">
          <span>是否继续撤销此发票？</span>
        </div>
        <div class="bottom">
          <el-button size="small" type="primary" class="no" @click="pauseflag = false">否</el-button>
          <el-button size="small" type="primary" class="sure" @click="sure">是</el-button>
        </div>
      </div>
    </div>

    <!-- 上传 -->
    <el-dialog
      title="发票图片上传"
      :visible.sync="dialogVisible"
      width="400px"
      >
      <el-upload
        class="upload-demo"
        drag
        action="#"
        multiple
        :http-request="upload">
        <i class="el-icon-upload"></i>
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
      </el-upload>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogVisible = false">取 消</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
// import download from "downloadjs";
  import "../icon/iconfont.js";
  export default {
    name: "invoiceList",
    data() {
      return {
        dialogVisible: false,
        loading: true, //加载效果
        customerFlag: false, //客户搜索联想默认是关闭
        returnCustomer: [], //储存掉接口返回的客户联想的数据
        ruleForm: {
          name: "",
        }, //客户输入框渲染的
        formflag: false, //控制展开收起的
        tableData: [], //发票列表数据
        salemanList: [], //调销售员的接口的数据
        limit: 10, //每页条数
        page: 1, //页码
        total: 0, //分页总条数
        invoice_number: "",//发票号码
        checking_num: "", //订单号
        invoice_money: "", //订单金额
        customer_id: "", ////客户id（名称）
        invoice_title: "", //订单模式
        invoice_type: "", //订单类型
        saleman_name: "", //销售员
        invoice_status: "", //开票状态
        admin: "", //创建人
        start_date: "", //用户选择的开始日期
        end_date: "", //用户选择的结束日期
        pauseflag: false,
        invoice_id: '',
        dialogVisible: false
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
      download_invoice(url) {
        this.$fetchs(
        "api/service/invoice/testing/img?file_name=" + url,
        ).then(res => {
          let file = "https:" + res.data;
          // download(file);
          window.open(file)
        });
      },
      upload_invoice(id) {
        this.invoice_id = id;
        this.dialogVisible = true;
      },
      upload(file) {
        const loading = this.$loading({
          lock: true,
          text: "Loading",
          spinner: "el-icon-loading",
          background: "rgba(0, 0, 0, 0.7)",
        });
        let fd = new FormData();
        fd.append("file", file.file);
        fd.append('invoice_id', this.invoice_id)
        this.$posts("api/service/invoice/invoice/upload", fd).then(
          (res) => {
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: '上传成功',
                type: "success",
              });
              
              this.dialogVisible = false;
              this.search();
            }else {
              this.$notify({
                title:"错误",
                message: res.message,
                type: "error"
              })
            }
            loading.close();
          },
          (err) => {
            this.$notify.error({
              title: "提示",
              message: "上传失败",
            });
            loading.close();
          }
        );
        return false; // 返回false不会自动上传
      },
      liebiao(row) {
        this.$router.push("/invoiceDetails/" + row.invoice_id);
      },
      //分页事件,点击分页按钮事件，1,2,3,4那个
      triggerpage(val) {
        this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
        this.search(); //调用订单列表数据方法
      },
      // 点击查询按钮
      find() {
        this.page = 1;
        this.search();
      },
      reset() {
        this.invoice_number = ''
        this.checking_num = ''
        this.invoice_money = ''
        this.customer_id = ''
        this.ruleForm.name = ''
        this.invoice_title = ''
        this.invoice_type = ''
        this.saleman_name = ''
        this.invoice_status = ''
        this.admin = ''
        this.start_date = ''
        this.end_date = ''
        this.page = 1
        this.search()
      },
      //（公共方法）请求发票列表数据和点击查询的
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
          limit: this.limit,
          page: this.page,
          checking_num: this.checking_num,
          invoice_number: this.invoice_number,
          invoice_money: this.invoice_money,
          customer_id: this.customer_id,
          invoice_title: this.invoice_title,
          invoice_type: this.invoice_type,
          saleman_name: this.saleman_name,
          invoice_status: this.invoice_status,
          admin: this.admin,
          start_date: start_date, //用户输入的开始日期
          end_date: end_date, //用户输入的结束日期
        };
        this.$fetchs("/api/service/invoice/invoice?" + this.encode(nit)).then(
          (res) => {

            if (res.data.length != 0) {
              this.tableData = res.data;
              this.total = res.meta.pagination.total;
            } else {
              this.tableData = [];
            }
            this.loading = false;
          }
        );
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
      //   查询服务费操作
      handleEdit(index, row) {
        this.pauseflag = true
        this.invoice_id = row.invoice_id
      },
      sure() {
        const loading = this.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        this.$posts(
          "api/service/invoice/revoke/" + this.invoice_id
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
      //    多选事件操作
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
    },
    created() {
      // this.search();
      // 销售员的接口
      this.$fetchs("/api/service/admin/sales").then((res) => {

        if (res.length !== 0) {
          this.salemanList = res;
        } else {
          this.salemanList = [];
        }
      });
    },
    beforeRouteEnter(to, from, next) {
      next(vm => {
        vm.search();
      });
    },
    watch: {},
  };
</script>
<style lang="less" scoped>
  .formhight {
    height: 170px;
  }

  .shewidth {
    width: 100%;
  }

  .zhankai {
    width: 100%;
    display: flex;
    // vertical-align: middle;
    text-align: center;
    justify-content: center;
    cursor: pointer;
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

  .invoiceList {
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
    // height: 260px;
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

  .choosedate {
    width: 100%;
  }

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
          margin-left: 100px;
        }

        .no {
          background: #d9d9d9;
          color: rgb(19, 18, 18);
          width: 72px;
        }
      }
    }
  }
</style>

<style lang="less">
  .invoiceList .el-input__inner {
    background-color: #eaedf4;
    border: 1px solid #fff;
    // width: 220px;
  }

  .invoiceList .row-bg {
    padding: 6px 0;
  }

  .invoiceList .grid-content label {
    text-align-last: right;
  }

  .invoiceList .el-pagination {
    top: 95%;
  }

  .invoiceList .el-table th {
    background-color: #eaedf4;
  }
  .invoiceList .el-dialog__body {
    padding: 0 20px;
  }

  // .invoiceList .choosedate .el-input__inner {
  //   width: 129px;
  //   height: 32px;
  // }
</style>