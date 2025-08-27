<template>
  <div class="invoiceList">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">财务管理 /</span>
      <span> {{TEXT.company_name_short}}销项票</span>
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
          <el-row type="flex" class="row-bg" justify="space-around">
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第一个表单框 -->
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="发票金额：">
                    <el-input v-model="invoice_money" clearable></el-input>
                  </el-form-item>
                </el-form>
                <!-- 第一个表单框 -->
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple-light">
                <!-- 第二个表单框 -->
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="发票号码：">
                    <el-input v-model="invoice_number" clearable></el-input>
                  </el-form-item>
                </el-form>
                <!-- 第二个表单框 -->
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple-light ">
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="销售员：">
                    <el-select v-model="saleman_name" class="shewidth">
                      <el-option v-for="item in salemanList" :key="item.admin_id" :label="item.username"
                        :value="item.admin_id"></el-option>
                    </el-select>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
          </el-row>
          <!--------------------------------------- 第二排表单框 ------------------------------------------------------>

          
          <!---------------------------------- 第三排表单框 --------------------------------------------------->
          
          <!-- <el-row type="flex" class="row-bg" justify="space-around">
            <el-col :span="8"
              ><div class="grid-content bg-purple ">
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="操作员：">
                    <el-input v-model="admin" clearable></el-input>
                  </el-form-item>
                </el-form>
              </div></el-col
            >
            <el-col :span="8"
              ><div class="grid-content bg-purple-light ">
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="开始日期：">
                    <el-date-picker
                      v-model="start_date"
                      type="date"
                      placeholder="开始日期"
                      style="width:50%"
                      class="choosedate"
                    ></el-date-picker>
                    <el-date-picker
                      v-model="end_date"
                      type="date"
                      placeholder="结束日期"
                      class="choosedate"
                      style="width:50%"
                    ></el-date-picker>
                  </el-form-item>
                </el-form>
              </div></el-col
            >
            <el-col :span="8"
              ></el-col
            >
          </el-row> -->
          <el-row type="flex" class="row-bg" justify="space-around">
            <el-col :span="8">
              <div class="grid-content bg-purple ">
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="操作员：">
                    <el-input v-model="admin" clearable></el-input>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple-light ">
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="开始日期：">
                    <el-date-picker v-model="start_date" type="date" placeholder="开始日期" style="width:50%"
                      class="choosedate"></el-date-picker>
                    <el-date-picker v-model="end_date" type="date" placeholder="结束日期" class="choosedate"
                      style="width:50%"></el-date-picker>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
            <!-- <el-col :span="8"></el-col> -->
            <el-col :span="8">
              <div class="grid-content bg-purple-light ">
                <el-form ref="form" :model="form" label-width="100px">
                  <el-form-item label="申请类型：">
                  <el-select class="shewidth" v-model="type">
                    <el-option label="服务商申请" value="服务商申请"></el-option>
                    <el-option label="集团申请" value="集团申请"></el-option>
                    
                  </el-select>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
            <!-- <el-col :span="8"></el-col> -->
          </el-row>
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
      <!-- <div class="basedetails icon-buju">
        <div>
          <!<span class="bule-icon"></span> -->
          <!-- <span class="bule-font">申请发票列表</span>
          <div style="margin-bottom: 10px">
            <div class="creatbutton" @click="toApply">
              <span class="font">申请开票</span>
            </div>
          </div>
        </div> -->
        <!-- 图标 -->
        <!-- <p>
          <svg class="icon-fuzhi" aria-hidden="true">
            <use xlink:href="#icon-fuzhi" />
          </svg>
          <svg class="icon-xiazai" aria-hidden="true">
            <use xlink:href="#icon-xiazai" />
          </svg>
        </p> -->
      <!-- </div> -->
      <div>
        <template>
          <el-table ref="multipleTable" tooltip-effect="dark" :data="tableData" v-loading="loading" style="width: 100%"
            height="500" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column type="index" width="50" label=" "></el-table-column>
            <el-table-column prop="checking_num" label="对账单号" width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="invoice_id" label="发票id" width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="invoice_num" label="发票编号" width="150"></el-table-column>
            <el-table-column prop="invoice_title" label="发票抬头" width="150"></el-table-column>
            <el-table-column prop="invoice_money" label="发票金额" width="100"></el-table-column>
            <el-table-column prop="app_status" label="商务审批状态" width="100">
              <template slot-scope="scope">
                <span v-if="scope.row.app_status == 0" style="color: red">未审批</span>
                <span v-else-if="scope.row.app_status == 1" style="color: #409eff">审批中</span>
                <span v-else-if="scope.row.app_status == 2" style="color: #409eff">已通过</span>
                <span v-else style="color: #409eff">已驳回</span>
              </template>
            </el-table-column>
            <el-table-column prop="full_name" label="客户名称" width="150" show-overflow-tooltip></el-table-column>
            <el-table-column prop="app_admin" label="申请人" width="150" show-overflow-tooltip>
            </el-table-column>
            <!-- <el-table-column prop="title" label="对账单号" width="150" show-overflow-tooltip></el-table-column> -->
            <el-table-column prop="invoice_number" label="发票号码" width="150" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="invoice_type" label="发票类型" width="100">
              <template slot-scope="scope">
                <span>{{
                  scope.row.invoice_type
                }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="contact" label="联系人" width="100"></el-table-column>
            <el-table-column prop="delivery_type" label="配送方式" width="100"></el-table-column>
            <el-table-column prop="email" label="邮箱" width="150" show-overflow-tooltip></el-table-column>
            <el-table-column prop="add_date" label="申请时间" width="150">
              <template slot-scope="scope">
                <span>{{ timestampToTime2(scope.row.add_date) }}</span>
              </template>
            </el-table-column> -->
            <el-table-column prop="app_remark" label="审批备注" width="100" show-overflow-tooltip></el-table-column>
            <el-table-column prop="invoice_code" label="发票代码" width="300"></el-table-column>
            <!-- <el-table-column prop="address" label="地址" width="200" show-overflow-tooltip></el-table-column> -->
            <el-table-column prop="" label="操作" width="100" fixed="right">
              <template slot-scope="scope">
                <!-- <el-button type="text" v-if="scope.row.invoice_status == 0 ? true : false" @click="mod(scope.row)">修改
                </el-button> -->
                <el-button type="text" size="mini" @click="mods(scope.row,scope.$index)">详情
                </el-button>
                <el-button type="text" size="mini" @click="dels(scope.row,scope.$index)">删除
                </el-button>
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
    <div class="darkBoxs" v-if="flag4">
      <div class="main">
        <div class="top1">
          <span>发票申请单修改</span>
          <i class="el-icon-close right" @click="flag4 = false"></i>
        </div>
        <div class="kehu">
          客户名称：<span>{{ full_name }}</span>
        </div>
        <div>
          <!--------------------------------------- 第一排表单框 ------------------------------------------>
          <el-form ref="ruleForm" :model="ruleForm" :rules="rules" label-width="80px" class="formhight">
            <!-- 第一个表单框 -->
            <el-form-item label="发票抬头" prop="invoice_title" class="floatLeft">
              <el-input v-model="ruleForm.invoice_title"></el-input>
            </el-form-item>
            <el-form-item label="联系人" prop="contact" class="floatLeft">
              <el-input v-model="ruleForm.contact"></el-input>
            </el-form-item>
            <!-- 第一个表单框 -->
            <el-form-item label="电话" prop="phone" class="floatLeft">
              <el-input v-model="ruleForm.phone"></el-input>
            </el-form-item>
            <!-- 第一个表单框 -->
            <!-- 第二个表单框 -->

            <!-- 第三个表单框 -->
            <!------------------------------------ 第一排表单框------------------------------------------------ -->

            <!---------------------------------- 第二排表单框 --------------------------------------------------->
            <el-form-item label="发票类型" prop="invoice_type" class="floatLeft">
              <el-select v-model="ruleForm.invoice_type" @change="changes">
                <!-- <el-option label="不开票" value="0"></el-option> -->
                <el-option label="增票" value="1"></el-option>
                <el-option label="普票" value="2"></el-option>
                <el-option label="电子发票" value="3"></el-option>
              </el-select>
            </el-form-item>
            <!-- 第三个表单框 -->
            <!--------------------------------------- 第二排表单框 ------------------------------------------------------>

            <!---------------------------------- 第三排表单框 --------------------------------------------------->
            <!-- 第一个表单框 -->
            <el-form-item label="开户行" class="floatLeft" v-if="ruleForm.invoice_type != 3">
              <el-input v-model="ruleForm.bank"></el-input>
            </el-form-item>
            <!-- 第一个表单框 -->
            <!-- 第二个表单框 -->
            <el-form-item label="银行账号" class="floatLeft" v-if="ruleForm.invoice_type != 3">
              <el-input v-model="ruleForm.bank_num"></el-input>
            </el-form-item>
            <!-- 第一个表单框 -->
            <!-- 第二个表单框 -->
            <el-form-item label="邮箱" prop="email" class="floatLeft" v-if="ruleForm.invoice_type == 3">
              <el-input v-model="ruleForm.email"></el-input>
            </el-form-item>
            <el-form-item label="税号" class="floatLeft">
              <el-input v-model="ruleForm.duty_num"></el-input>
            </el-form-item>
            <!-- 第二个表单框 -->
            <!-- 第三个表单框 -->
            <el-form-item label="发票内容" class="floatLeft">
              <el-input v-model="ruleForm.invoice_content"></el-input>
            </el-form-item>
            <el-form-item label="备注" class="floatLeft">
              <el-input v-model="ruleForm.remark"></el-input>
            </el-form-item>
            <!-- 第二个表单框 -->
            <!-- 第三个表单框 -->

            <!-- 第二个表单框 -->
            <!--------------------------------------- 第三排表单框 ------------------------------------------------------>

            <!---------------------------------- 第四排表单框 --------------------------------------------------->
            <el-form-item label="配送方式" class="floatLeft">
              <el-input v-model="ruleForm.delivery_type"></el-input>
            </el-form-item>
            <!-- 就一个表单框 -->
            <el-form-item label="地址" class="floatLeft">
              <el-input v-model="ruleForm.address"></el-input>
            </el-form-item>
          </el-form>
          <!-- 就一个表单框 -->
          <!--------------------------------------- 第四排表单框 ------------------------------------------------------>
          <!-- 注意 -->
          <!-- <div class="zhuyi">
            注：请务必填写客户的开票信息，填写之后系统会自动生成客户的开票申请单，并推送给申合信财务部进行销项开票
          </div> -->
          <!-- 注意 -->
        </div>
        <div class="bottom">
          <!-- <el-button
            size="medium"
            type="primary"
            class="sure sure1"
            @click="submitForm('ruleForm')"
            >确定</el-button
          > -->
          <el-button size="medium" type="primary" class="sure sure1" @click="nextForm('ruleForm')">修改
          </el-button>
        </div>
      </div>
    </div>

    <!-- 申请开票弹窗 -->

    <div class="darkBoxs" v-if="flag5">
      <div class="main main1">
        <div class="top1">
          <span>申请开票</span>
          <i class="el-icon-close right" @click="flag5 = false"></i>
        </div>
        <div>
          <el-table :data="tableData2" size="mini" height="500" ref="multipleTabless"
            @selection-change="handleSelectionChanges">
            <el-table-column type="selection" width="50"></el-table-column>
            <el-table-column prop="order_item.name" label="商品名称" show-overflow-tooltip></el-table-column>
            <el-table-column prop="order_item.price" label="单价" width="150"></el-table-column>
            <el-table-column prop="order_item.unit" label="单位" width="100"></el-table-column>
            <el-table-column prop="count" label="数量" width="100"></el-table-column>
            <el-table-column prop="invoice_count" label="申请单已开票数量" width="120"></el-table-column>
            <el-table-column prop="order_item.count" label="明细数量" width="100"></el-table-column>
            <el-table-column prop="order_item.invoice_count" label="明细已开票数量" width="120"></el-table-column>
            <el-table-column label="申请数量" fixed="right" align="center" width="150">
              <template slot-scope="scope">
                <el-input size="mini" v-model="scope.row.no_invoice_count"></el-input>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="bottom">
          <el-button size="medium" type="primary" class="sure sure1" @click="Invoicing()">开票</el-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
  import "../icon/iconfont.js";
  export default {
    name: "applicationForm",
    data() {
      return {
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
        checking_num: "", //订单号
        invoice_money: "", //订单金额
        customer_id: "", ////客户id（名称）
        invoice_title: "", //订单模式
        invoice_type: "", //订单类型
        saleman_name: "", //销售员
        invoice_status: "", //开票状态
        admin: "", //创建人
        invoice_number:"",
        start_date: "", //用户选择的开始日期
        end_date: "", //用户选择的结束日期
        pauseflag: false,
        invoice_id: "",
        full_name: "",
        type:"",
        flag4: false,
        flag5: false, //开票明细
        ruleForm: {
          invoice_title: "", //发票抬头
          duty_num: "", //税号
          invoice_content: "明细", //发票内容
          phone: "", //电话
          address: "", //地址
          invoice_type: "1", //发票类型
          bank: "", //开户行
          bank_num: "", //银行账号
          contact: "", //联系人
          delivery_type: "", //配送方式
          remark: "", //备注
          email: "",
        },
        old1: {},
        rules: {
          invoice_title: [{
            required: true,
            message: "请输入发票抬头",
            trigger: "blur",
          }, ],
          duty_num: [{
            required: true,
            message: "请输入客户税号",
            trigger: "blur",
          }, ],
          invoice_content: [{
            required: true,
            message: "请输入发票内容",
            trigger: "blur",
          }, ],
          phone: [{
              required: true,
              message: "请输入电话",
              trigger: "blur",
            },
            {
              pattern: /^[\d-\(\)\（\）\s]*$/,
              message: "请输入正确的电话",
            },
          ],
          address: [{
            required: true,
            message: "请输入地址",
            trigger: "blur",
          }, ],
          invoice_type: [{
            required: true,
            message: "请输入发票类型",
            trigger: "blur",
          }, ],

          bank: [{
            required: true,
            message: "请输入开户行",
            trigger: "blur",
          }, ],
          bank_num: [{
            required: true,
            message: "请输入银行账号",
            trigger: "blur",
          }, ],
          contact: [{
            required: true,
            message: "请输入联系人",
            trigger: "blur",
          }, ],
          delivery_type: [{
            required: true,
            message: "请输入配送方式",
            trigger: "blur",
          }, ],
          remark: [{
            required: true,
            message: "请输入备注",
            trigger: "blur",
          }, ],
          email: [{
              required: true,
              message: "请输入邮箱",
              trigger: "blur",
            },
            {
              pattern: /^\w+@[a-z0-9]+\.[a-z]{2,4}$/,
              message: "请输入正确的邮箱",
            },
          ],
        },
        multipleSelection: [], //列表勾选
        tableData2: [], // 明细
        thinmultipleSelection: [], //选中的明细
        ids: [],
      };
    },
    components: {},
    computed: {
      is_isolation() {
        return this.$store.state.is_isolation;
      },
    },
    beforeMount() {},
    mounted() {},
    methods: {
      disableCheckbox(row, rowIndex) {
        if (row.no_invoice_count == 0) {
          return false;
        } else {
          return true;
        }
      },
      dels(row){
        this.$confirm('是否删除?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$dels('api/service/invoice/sells/' + row.invoice_id)
            .then((res) => {
              if (res.success == 'true') {
                this.$notify({
                  title: '成功',
                  message: res.message,
                  type: 'success'
                })
                this.search()
              } else {
                this.$notify.error({
                  title: '提示',
                  message: res.message
                })
              }
            })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
        });
      },
      // 开票
      Invoicing() {
        console.log(this.thinmultipleSelection);
        if (this.thinmultipleSelection.length == 0) {
          this.$notify.error({
            title: "提示",
            message: "请选择明细",
          });
        } else {
          let outselectable = 0;
          let insselectable = 0;
          var list = [];
          for (var i = 0; i < this.thinmultipleSelection.length; i++) {
            outselectable =
              this.thinmultipleSelection[i].count -
              this.thinmultipleSelection[i].invoice_count;
            insselectable =
              this.thinmultipleSelection[i].order_item.count -
              this.thinmultipleSelection[i].order_item.invoice_count;

            console.log(outselectable, insselectable);
            // 申请数量  不能大于 数量减去 申请单已开票数量   不能大于明细数量 减去明细已开票数量
            if (
              this.thinmultipleSelection[i].no_invoice_count > outselectable ||
              this.thinmultipleSelection[i].no_invoice_count > insselectable
            ) {
              console.log("超过");
              this.$notify.error({
                message: "申请数量大于可申请数量",
              });
              return;
            }
            var regNeg = /^\d+(?=\.{0,1}\d+$|$)/;
            if (
              regNeg.test(this.thinmultipleSelection[i].no_invoice_count) &&
              this.thinmultipleSelection[i].no_invoice_count != 0
            ) {
              var item = {
                item_id: this.thinmultipleSelection[i].item_id,
                invoice_count: this.thinmultipleSelection[i].no_invoice_count,
              };
              list.push(item);
            } else {
              this.$notify.error({
                title: "提示",
                message: "商品数量不正确",
              });
              return;
            }
          }
          let itemids = [];
          console.log(this.thinmultipleSelection);
          for (let i in this.thinmultipleSelection) {
            itemids.push(this.thinmultipleSelection[i].invoice_apply_id);
          }

          var query = {
            id: itemids.toString(),
            item_data: JSON.stringify(list),
          };
          console.log(query);
          this.$posts(
            "/api/service/checkingOrder/apply",
            this.encode(query)
          ).then((res) => {
            if (res.success == true) {
              this.$notify({
                title: "成功",
                message: res.data,
                type: "success",
              });
              this.flag5 = false;
            } else {
              this.$notify.error({
                title: "提示",
                message: res.data,
              });
            }
            // 置空所选明细
            this.thinmultipleSelection = [];
          });
        }
      },

      // 申请开票
      toApply() {
        // 勾选的客户名称需要相等才可以批量申请

        if (!this.multipleSelection.length) {
          this.$notify.error({
            message: "未勾选",
          });
          return false;
        }

        let isAllEqual = this.isAllEqual(this.multipleSelection);
        this.ids = [];
        if (isAllEqual) {
          // console.log(this.multipleSelection)
          for (let i in this.multipleSelection) {
            this.ids.push(this.multipleSelection[i].id);
          }
        } else {
          this.$notify.error({
            message: "勾选的客户不相同禁止批量申请",
          });
          return false;
        }
        this.ids = this.ids.toString();

        // 查询明细
        this.$fetchs(
          "api/service/checkingOrder/invoice/apply/item?" +
          this.encode({
            id: this.ids,
          })
        ).then((res) => {
          console.log(res);
          if (res.length) {
            this.flag5 = true;
            var result = res;
            for (var i = 0; i < result.length; i++) {
              console.log((result[i].count * 1, result[i].invoice_count * 1));
              if (result[i].count > result[i].invoice_count) {
                result[i].no_invoice_count =
                  result[i].count * 1 - result[i].invoice_count * 1;
                result[i].no_invoice_count = Number(result[i].no_invoice_count);
              } else {
                result[i].no_invoice_count = 0;
              }
            }
            this.tableData2 = result;
            console.log(this.tableData2);
          }
        });

        // this.$fetchs("/api/service/checkingOrder/apply?"+ this.encode({
        // 	id: this.gover_sku,
        // 	item_data: this.page
        // })).then((res) => {
        // 	console.log(res)
        // 	this.loading = false;
        // 	if (res.status_code == 200) {
        // 		this.commodityList = res.data.data;
        // 		this.total = res.data.total;
        // 	} else {
        // 		this.commodityList = [];
        // 		this.total = 0
        // 	}
        // }, err => {
        // 	this.loading = false;
        // });
      },
      isAllEqual(array) {
        if (array.length > 0) {
          return !array.some(function (value, index) {
            return value.full_name !== array[0].full_name;
          });
        } else {
          return false;
        }
      },
      changes(e) {
        // console.log(e);
        if (e == 3) {
          (this.ruleForm.bank = ""), (this.ruleForm.bank_num = "");
        }
      },
      mods(row) {
         console.log(row);
         this.$router.push({
           path:'/drawBills/' + row.invoice_id
         })
      },
      mod(row) {
        // console.log(row);
        this.flag4 = true;
        this.full_name = row.full_name;
        this.ruleForm.invoice_title = row.title;
        this.ruleForm.contact = row.contact;
        this.ruleForm.phone = row.phone;
        this.ruleForm.invoice_type = row.invoice_type;
        this.ruleForm.bank = row.bank;
        this.ruleForm.bank_num = row.bank_num;
        this.ruleForm.duty_num = row.duty;
        this.ruleForm.invoice_content = row.content;
        this.ruleForm.remark = row.remark;
        this.ruleForm.delivery_type = row.delivery_type;
        this.ruleForm.address = row.address;
        this.ruleForm.email = row.email;
        this.ruleForm.customer_id = row.customer_id;
        this.ruleForm.id = row.id;
        this.old1 = {
          invoice_title: row.title,
          duty_num: row.duty,
          invoice_content: row.content,
          phone: row.phone,
          address: row.address,
          invoice_type: row.invoice_type,
          bank: row.bank,
          bank_num: row.bank_num,
          contact: row.contact,
          delivery_type: row.delivery_type,
          remark: row.remark,
          email: row.email,
        };
      },
      nextForm(formName) {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            var new1 = {
              invoice_title: this.ruleForm.invoice_title,
              duty_num: this.ruleForm.duty_num,
              invoice_content: this.ruleForm.invoice_content,
              phone: this.ruleForm.phone,
              address: this.ruleForm.address,
              invoice_type: this.ruleForm.invoice_type,
              bank: this.ruleForm.bank,
              bank_num: this.ruleForm.bank_num,
              contact: this.ruleForm.contact,
              delivery_type: this.ruleForm.delivery_type,
              remark: this.ruleForm.remark,
              email: this.ruleForm.email,
            };
            let query = {
              invoice_title: this.ruleForm.invoice_title,
              duty_num: this.ruleForm.duty_num,
              invoice_content: this.ruleForm.invoice_content,
              phone: this.ruleForm.phone,
              address: this.ruleForm.address,
              invoice_type: this.ruleForm.invoice_type,
              bank: this.ruleForm.bank,
              bank_num: this.ruleForm.bank_num,
              contact: this.ruleForm.contact,
              delivery_type: this.ruleForm.delivery_type,
              remark: this.ruleForm.remark,
              email: this.ruleForm.email,
              id: this.ruleForm.id,
            };
            //处理两个对象是否相等的函数
            function isObjEqual(o1, o2) {
              var props1 = Object.getOwnPropertyNames(o1);
              var props2 = Object.getOwnPropertyNames(o2);
              if (props1.length != props2.length) {
                return false;
              }
              for (var i = 0, max = props1.length; i < max; i++) {
                var propName = props1[i];
                if (o1[propName] !== o2[propName]) {
                  return false;
                }
              }
              return true;
            }
            // console.log(this.old1, "旧数据");
            // console.log(new1, "新数据");
            //开始测试时两个对象明明相等却返回false，经查验只要在data中绑定一个对象就会出现好多控制器
            //需要JSON转换一下就可以实现两个对象相等啦！
            // console.log(
            //   isObjEqual(
            //     JSON.parse(JSON.stringify(this.old1)),
            //     JSON.parse(JSON.stringify(new1))
            //   )
            // );
            // 新旧数据一样不掉接口，数据不一样去掉接口
            if (
              isObjEqual(
                JSON.parse(JSON.stringify(this.old1)),
                JSON.parse(JSON.stringify(new1))
              ) == true
            ) {
              // console.log("一样");
              this.flag4 = true;
              this.$notify.error({
                title: "提示",
                message: "发票信息没有变更",
                duration: 5000,
              });
            }
            if (
              isObjEqual(
                JSON.parse(JSON.stringify(this.old1)),
                JSON.parse(JSON.stringify(new1))
              ) == false
            ) {
              // console.log("不一样");
              this.$posts(
                "/api/service/checkingOrder/invoice/apply",
                this.encode(query)
              ).then((res) => {
                if (res.success == true) {
                  this.$notify({
                    title: "成功",
                    message: res.data,
                    type: "success",
                  });
                  this.flag4 = false;
                  this.search();
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.data,
                  });
                }
              });
            }
          } else {
            return false;
          }
        });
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
        this.checking_num = "";
        this.invoice_money = "";
        this.customer_id = "";
        this.ruleForm.name = "";
        this.invoice_title = "";
        this.invoice_type = "";
        this.saleman_name = "";
        this.invoice_status = "";
        this.admin = "";
        this.invoice_number = ""
        this.start_date = "";
        this.end_date = "";
        this.page = 1;
        this.search();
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
          type:this.type,
          limit: this.limit,
          page: this.page,
          // checking_num: this.checking_num,
          invoice_money: this.invoice_money,
          customer_id: this.customer_id,
          title: this.invoice_title,
          invoice_type: this.invoice_type,
          invoice_title: this.invoice_title,
          // saleman_name: this.saleman_name,
          // invoice_status: this.invoice_status,
          // admin: this.admin,
          start_date: start_date, //用户输入的开始日期
          end_date: end_date, //用户输入的结束日期
          invoice_number:this.invoice_number
        };
        this.$fetchs(
          "/api/service/invoice/plat/sale?" + this.encode(nit)
        ).then((res) => {
          if (res.data.length != 0) {
            this.tableData = res.data;
            this.total = res.meta.pagination.total;
          } else {
            this.tableData = [];
          }
          this.loading = false;
        });
      },
      //客户模糊查询联想的接口
      finds(e) {
        if (this.ruleForm.name == "") {
          this.returnCustomer = [];
          this.departFlag = false;
          this.ruleForm.customers = "";
        } else {
          // var keywords = {
          //   keyword: this.ruleForm.name,
          //   limit: 20,
          //   page: 1,
          //   include:
          //     "detail,company,departments,departments.customerEmployees,admin",
          // };
          var keywords = {
            keyword: this.ruleForm.name,
            type: "all",
            page: 1,
            count: 20,
            quarantine: this.$store.state.is_isolation,
          };
          this.$fetchs(
            "api/service/customer/customer/list?" + this.encode(keywords)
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
        this.pauseflag = true;
        this.invoice_id = row.invoice_id;
      },
      sure() {
        const loading = this.$loading({
          lock: true,
          text: "Loading",
          spinner: "el-icon-loading",
          background: "rgba(0, 0, 0, 0.7)",
        });
        this.$posts("api/service/invoice/revoke/" + this.invoice_id).then(
          (res) => {
            loading.close();
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success",
              });
              this.pauseflag = false;
              this.search();
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message,
              });
              this.pauseflag = false;
            }
          },
          (err) => {
            loading.close();
          }
        );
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
        this.thinmultipleSelection = [];
      },
      handleSelectionChanges(val) {
        this.thinmultipleSelection = val;
        console.log(this.thinmultipleSelection);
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
      next((vm) => {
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
    // height: 200px;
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
    color: #1a43a9;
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
    width: 74px;
    height: 28px;
    margin-left: 20px;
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

    .main1 {
      width: 80%;
      height: 600px;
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
  }

  .formhight {
    height: 215px;
  }

  .floatLeft {
    width: 33.333%;
    padding: 0 10px;
    float: left;
  }

  .kehu {
    color: blue;
    font-size: 14px;
    margin-bottom: 20px;
    margin-top: 40px;
    padding: 0 20px;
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

  // .invoiceList .choosedate .el-input__inner {
  //   width: 129px;
  //   height: 32px;
  // }
</style>