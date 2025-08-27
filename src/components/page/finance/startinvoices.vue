<template>
  <div class="startinvoices">
    <div class="orderTop">
      <span class="guanli">财务管理 /</span>
      <span class="shoukuan"> {{TEXT.company_name_short}}销售单 /</span>
      <span class="detail"> 申请开票</span>
    </div>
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
              <el-form :label-position="labelPosition" label-width="130px" :model="ruleForm" ref="forms" :rules="rules">
                <el-form-item prop="invoice_title" label-width="150px">
                  <label slot="label" style="font-size:18px;">名&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;称:</label>
                  <el-input v-model="ruleForm.invoice_title"></el-input>
                </el-form-item>
                <el-form-item label="纳税人识别号:" label-width="150px">
                  <el-input placeholder="请输入纳税人识别号" v-model="ruleForm.duty_num"></el-input>
                </el-form-item>
                <el-form-item label="地址丶电话:" label-width="150px">
                  <el-input placeholder="请输入地址" v-model="ruleForm.cust_addr"
                    style="width:63%;margin-left:-8px;margin-right:10px;">
                  </el-input>
                  <el-input placeholder="请输入电话" style="width:35%" v-model="ruleForm.phone"></el-input>
                </el-form-item>
                <el-form-item label="开户行及账号:" label-width="150px">
                  <el-input placeholder="请输入开户行" v-model="ruleForm.cust_bank"
                    style="width:63%;margin-left:-8px;margin-right:10px">
                  </el-input>
                  <el-input placeholder="请输入账号" v-model="ruleForm.cust_bank_account" style="width:35%"></el-input>
                </el-form-item>
              </el-form>
            </div>
          </el-col>
          <el-col :span="8"></el-col>
        </el-row>
      </div>

      <div class="content">
        <div v-if="lengthStatus">
          <el-table :data="gridData" size="mini" ref="multipleTabless">
            <el-table-column prop="order.admin_order_num" label="订单号" width="150"></el-table-column>
            <el-table-column prop="name" label="商品名称" show-overflow-tooltip></el-table-column>
            <el-table-column prop="model" label="规格型号" show-overflow-tooltip></el-table-column>
            <el-table-column prop="price" label="单价" width="150"></el-table-column>
            <el-table-column prop="amount" label="订单金额" width="100">
              <template slot-scope="scope">
                <span>{{fixeds(scope.row.amount)}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="unit" label="商品单位" width="100"></el-table-column>
            <el-table-column prop="count" label="数量" width="100">
              <template slot-scope="scope">
                <span>{{fixeds(scope.row.count)}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="invoice_count" label="已申请数量" width="120" align="center">
              <template slot-scope="scope">
                <span>{{fixeds(scope.row.invoice_count)}}</span>
              </template>
            </el-table-column>
            <el-table-column label="申请数量" prop="no_invoice_count" fixed="right" align="center" width="150">
              <!-- <template slot-scope="scope">
                <el-input-number size="mini" v-model="scope.row.no_invoice_count" controls-position="right"
                  :max="scope.row.count * 1" :min="0"></el-input-number>
              </template> -->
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
        <div v-if="lengthStatuss" class="details">
          <el-button type="primary" size="small" @click="showDrawer">查看货物或应税劳务丶服务名称清单</el-button>
        </div>
        <el-row style="margin-top: 30px;">
          <el-col :span="8">
            <span style="margin-right:140px;font-size:18px;color:#9a2300">合</span>
            <span style="margin-right:20px;font-size:18px;color:#9a2300">计</span>
          </el-col>
          <el-col :span="16" style="text-align:right;">
            <!-- 不含税金额 -->
            <span style="font-size:17px;color:#000;margin-right:176px">¥{{fixeds(amount)}}</span>
          </el-col>
        </el-row>
      </div>
      <div class="bottom1">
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
              <el-form :label-position="labelPosition" label-width="130px" :model="invoiceData" ref="form">
                <el-form-item>
                  <label slot="label" style="font-size:18px;">名&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;称:</label>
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
            <el-input type="textarea" :rows="7" placeholder v-model="invoice_memo" resize="none"></el-input>
          </el-col>
        </el-row>
      </div>
    </div>
    <div class="footer">
      <a-row>
        <a-col :span="24">
          <el-form :inline="true" :model="formInline" class="demo-form-inline">
            <!-- <el-form-item label="收款人:">
              <el-input v-model="payeeName" placeholder disabled size="mini"></el-input>
            </el-form-item>
            <el-form-item label="复核:">
              <el-input v-model="checkerName" placeholder disabled size="mini"></el-input>
            </el-form-item>
            <el-form-item label="开票人:">
              <el-input v-model="drawerName" placeholder disabled size="mini"></el-input>
            </el-form-item> -->
            <el-form-item label="销售方:" style="float:right;">
              <span style="font-size:16px;color:#9a2300">（章）</span>
            </el-form-item>
          </el-form>
        </a-col>
      </a-row>
    </div>
    <div class="top">
      <!-- <div class="top1">
        <span>客户开票信息</span>
      </div> -->
      <div>
        <!--------------------------------------- 第一排表单框 ------------------------------------------>
        <el-form ref="ruleForm" :model="ruleForm" :rules="rules" label-width="100px" class="formhight">
          <!-- 第一个表单框 -->
          <el-form-item label="发票抬头" v-show="false" prop="invoice_title" class="floatLeft">
            <el-input v-model="ruleForm.invoice_title"></el-input>
          </el-form-item>
          <!-- <el-form-item label="收票联系人" prop="contact" class="floatLeft">
            <el-input v-model="ruleForm.contact"></el-input>
          </el-form-item> -->
          <!-- 第一个表单框 -->
          <el-form-item label="电话" v-show="false" prop="phone" class="floatLeft">
            <el-input v-model="ruleForm.phone"></el-input>
          </el-form-item>
          <!-- 第一个表单框 -->
          <!-- 第二个表单框 -->

          <!-- 第三个表单框 -->
          <!------------------------------------ 第一排表单框------------------------------------------------ -->

          <!-- -------------------------------- 第二排表单框 ------------------------------------------------- -->
          <el-form-item label="发票类型" prop="invoice_type" class="floatLeft">
            <el-select v-model="ruleForm.invoice_type" style="width:100%">
              <!-- <el-option label="不开票" value="0"></el-option> -->
              <!-- <el-option label="增票" value="增票"></el-option>
              <el-option label="普票" value="普票"></el-option>
              <el-option label="电子发票" value="电子发票"></el-option> -->
              <el-option label="全电专票" value="全电专票"></el-option>
              <el-option label="全电普票" value="全电普票"></el-option>
            </el-select>
          </el-form-item>
          <!-- 第三个表单框 -->
          <!--------------------------------------- 第二排表单框 ------------------------------------------------------>

          <!---------------------------------- 第三排表单框 --------------------------------------------------->
          <!-- 第一个表单框 -->
          <el-form-item label="开户行" v-show="false" class="floatLeft" v-if="ruleForm.invoice_type != '电子发票'">
            <el-input v-model="ruleForm.cust_bank"></el-input>
          </el-form-item>
          <!-- 第一个表单框 -->
          <!-- 第二个表单框 -->
          <el-form-item label="银行账号" v-show="false" class="floatLeft" v-if="ruleForm.invoice_type != '电子发票'">
            <el-input v-model="ruleForm.bank_num"></el-input>
          </el-form-item>
          <!-- 第一个表单框 -->
          <!-- 第二个表单框 -->
          <!-- <div v-if="ruleForm.invoice_type == '电子发票'">
            <el-form-item label="邮箱" prop="cust_email" class="floatLeft">
              <el-input v-model="ruleForm.cust_email"></el-input>
            </el-form-item>
          </div> -->
          <el-form-item label="税号" v-show="false" class="floatLeft">
            <el-input v-model="ruleForm.duty_num"></el-input>
          </el-form-item>
          <!-- 第二个表单框 -->
          <!-- 第三个表单框 -->
          <!-- <el-form-item label="发票内容" class="floatLeft">
            <el-input v-model="ruleForm.invoice_content"></el-input>
          </el-form-item> -->
          <!-- <el-form-item label="备注" class="floatLeft">
                        <el-input v-model="ruleForm.remark"></el-input>
                    </el-form-item> -->
          <!-- 第二个表单框 -->
          <!-- 第三个表单框 -->

          <!-- 第二个表单框 -->
          <!-- ------------------------------------- 第三排表单框 ---------------------------------------------------- -->

          <!-- -------------------------------- 第四排表单框 ------------------------------------------------- -->
          <!-- <el-form-item label="配送方式" class="floatLeft">
                        <el-input v-model="ruleForm.delivery_type"></el-input>
                    </el-form-item> -->
          <!-- <el-form-item label="配送方式" prop="delivery_type" class="floatLeft">
            <el-select style="width:100%" v-model="ruleForm.delivery_type">
              <el-option label="自运" value="1"></el-option>
              <el-option label="快递" value="2"></el-option>
            </el-select>
          </el-form-item> -->
          <!-- 就一个表单框 -->
          <el-form-item label="地址" v-show="false" class="floatLeft">
            <el-input v-model="ruleForm.cust_addr"></el-input>
          </el-form-item>

          <!-- <el-form-item label="邮箱地址" class="floatLeft">
            <el-input v-model="ruleForm.cust_email"></el-input>
          </el-form-item> -->
          <el-form-item label="开票金额" class="floatLeft">
            <el-input :value="fixeds(amount)"></el-input>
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
    </div>
    <div class="middle" style="position:relative">
      <div class="top1">
        <span>商品明细</span>
      </div>
      <div>
        <el-table :data="tableData" size="mini" height="500" ref="multipleTablesss"
          @selection-change="handleSelectionChange" @select="handleSelectChange" @select-all="handleSelectAllChange"
          v-loading='loadings'>
          <el-table-column type="selection" width="50"></el-table-column>
          <el-table-column prop="order.admin_order_num" label="订单号" width="100"></el-table-column>
          <el-table-column prop="name" label="商品名称" min-width="200">
            <template slot-scope="scope">
              <el-input size="mini" style="width:100%" v-model="scope.row.name"></el-input>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="规格型号" min-width="200">
            <template slot-scope="scope">
              <el-input size="mini" style="width:100%" v-model="scope.row.model"></el-input>
            </template>
          </el-table-column>
          <el-table-column prop="price" label="单价" width="100"></el-table-column>
          <el-table-column prop="amount" label="订单金额" width="100">
            <template slot-scope="scope">
              <span>{{fixeds(scope.row.amount)}}</span>
            </template>
          </el-table-column>
          <el-table-column prop="unit" label="商品单位" width="120">
            <template slot-scope="scope">
              <el-input size="mini" style="width:100px" v-model="scope.row.unit"></el-input>
            </template>
          </el-table-column>
          <el-table-column prop="count" label="数量" width="100">
            <template slot-scope="scope">
              <span>{{fixeds(scope.row.count)}}</span>
            </template>
          </el-table-column>
          <el-table-column prop="invoice_count" label="已申请数量" align="center" width="120">
            <template slot-scope="scope">
              <span>{{fixeds(scope.row.invoice_count)}}</span>
            </template>
          </el-table-column>
          <el-table-column label="申请数量" fixed="right" align="center" width="150">
            <template slot-scope="scope">
              <!-- @change="handleChange($event)" -->
              <el-input-number size="mini" v-model="scope.row.no_invoice_count" controls-position="right"
                :max="scope.row.count * 1" :min="0"></el-input-number>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="pagings">
        <el-popover placement="top-start" style="margin:2px 5px;position:absolute;top:-18px" trigger="hover">
          <h3 style="text-align:center;line-height:30px">
            已选中明细
            <!-- <i class="el-icon-refresh" style="float:right;font-size:16px;cursor: pointer;" @click="resets"></i> -->
            <span style="float:right;color:red;font-size:15px">金额：<label>{{fixeds(amount)}}</label></span>

          </h3>
          <el-table :data="gridData" :height="300">
            <el-table-column prop="order.admin_order_num" label="订单号" width="100"></el-table-column>
            <el-table-column width="250" prop="name" label="商品名称" show-overflow-tooltip>
              <template slot-scope="scope">
                <span>{{scope.row.name}}</span>
              </template>
            </el-table-column>
            <el-table-column label="规格型号" width="80" show-overflow-tooltip>
              <template slot-scope="scope">
                <span>{{scope.row.model}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="unit" label="商品单位" width="80">
              <template slot-scope="scope">
                <span>{{scope.row.unit}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="price" label="单价" width="80"></el-table-column>
            <el-table-column label="申请数量" align="center" width="80">
              <template slot-scope="scope">
                {{scope.row.no_invoice_count}}
              </template>
            </el-table-column>
            <el-table-column width="100" property="address" label="操作">
              <template slot-scope="scope">
                <i class="el-icon-remove-outline" style="font-size:16px;cursor: pointer;color:#409eff;"
                  @click="dels(scope.row)"></i>
                <i style="font-size:13px;cursor: pointer;color:#409eff;" @click="dels(scope.row)">取消选中</i>
              </template>
            </el-table-column>
          </el-table>
          <el-button slot="reference" size="mini" icon="el-icon-s-cooperation"
            :type="gridData.length == 0 ? 'primary':'success'" plain>已选中明细 ({{gridData.length}})</el-button>
        </el-popover>
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[20,50,100]" :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </div>

    <div class="bottom">
      <!-- <div class="total">
        <span>明细数量：</span>
        <label>{{count}}</label>
        <span>金额：</span>
        <label>{{fixeds(amount)}}</label>
      </div> -->
      <el-button size="medium " class="buttoncss" @click="sure('ruleForm','forms')">申请开票</el-button>
      <el-button size="medium " class="buttoncsss" @click="resetFields()">取消</el-button>
    </div>
    <!-- <InvoicePreview v-if="InvoceStatus" @InvoceClose='fn' :invoiceData='ruleForm' :tableData='tableData'
            @dialogSure1='billing()' :drawerName="drawerName" :payeeName="payeeName" :checkerName="checkerName">
        </InvoicePreview> -->
    <el-drawer title="查看申请开票商品明细清单" size="1050px" :visible.sync="DrawerStatus" :with-header="true" @close="closeDrawer">
      <el-table ref="multipleTable" :data="gridData" tooltip-effect="dark" style="width: 1050px;"
        :header-cell-style="{background:'rgb(205,228,246)',textAlign:'center'}">
        <el-table-column prop="order.admin_order_num" width="100" label="订单号" align="center"></el-table-column>
        <el-table-column prop="name" label="商品名称" show-overflow-tooltip></el-table-column>
        <el-table-column prop="model" label="规格型号" show-overflow-tooltip></el-table-column>
        <el-table-column prop="price" label="单价" width="150" align="center"></el-table-column>
        <el-table-column prop="amount" label="订单金额" width="100" align="center">
          <template slot-scope="scope">
            <span>{{fixeds(scope.row.amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="unit" label="商品单位" width="100" align="center"></el-table-column>
        <el-table-column prop="count" label="数量" width="100" align="center">
          <template slot-scope="scope">
            <span>{{fixeds(scope.row.count)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="invoice_count" label="已申请数量" width="120" align="center">
          <template slot-scope="scope">
            <span>{{fixeds(scope.row.invoice_count)}}</span>
          </template>
        </el-table-column>
        <el-table-column label="申请数量" prop="no_invoice_count" fixed="right" align="center" width="150">

        </el-table-column>

      </el-table>
    </el-drawer>
  </div>
</template>

<script>
  // import InvoicePreview from "@/components/InvoicePreview";
  export default {
    data() {
      return {
        // iSdisabled:false,
        full_name: "",
        tableData: [],
        tableData1: [],
        multipleSelection: [],
        ruleForm: {
          customer_id: "", //客户id
          invoice_title: "", //发票抬头
          duty_num: "", //税号
          invoice_content: "", //发票内容
          phone: "", //电话
          cust_addr: "", //地址
          invoice_type: "", //发票类型
          cust_bank: "", //开户行
          cust_bank_account: "", //银行账号
          // contact: "", //联系人
          // delivery_type: "", //配送方式
          // remark: "", //备注
          // cust_email: "", //邮箱地址
          invoice_money: "", //开票金额
        },
        lengthStatus: false,
        lengthStatuss: false,
        count: 0,
        amount: 0,
        InvoceStatus: true,
        // InvoceStatus:fasle,
        tokens: "Bearer " + sessionStorage.token,
        rules: {
          invoice_title: [{
            required: true,
            message: "请输入发票抬头",
            trigger: "blur",
          }, ],
          // duty_num: [{
          //   required: true,
          //   message: "请输入客户税号",
          //   trigger: "blur"
          // }, ],
          // cust_addr: [{
          //   required: true,
          //   message: "请输入地址",
          //   trigger: "blur"
          // }, ],
          // phone: [{
          //   required: true,
          //   message: "请输入电话",
          //   trigger: "blur"
          // }, ],
          // cust_bank: [{
          //   required: true,
          //   message: "请输入开户行",
          //   trigger: "blur"
          // }, ],
          invoice_content: [{
            required: true,
            message: "请输入发票内容",
            trigger: "blur",
          }, ],
          // phone: [{
          //     required: true,
          //     message: "请输入手机号",
          //     trigger: "blur"
          //   },
          //   {
          //     min: 11,
          //     max: 11,
          //     message: '请输入11位的手机号'
          //   },
          //   {
          //     pattern: /^1\d{10}$/,
          //     message: "请输入正确手机号",
          //   },
          // ],
          invoice_money: [{
            required: true,
            message: "请输入发票金额",
            trigger: "blur",
          }, ],
          // address: [{
          //   required: true,
          //   message: "请输入地址",
          //   trigger: "blur"
          // }],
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
          // cust_bank_account: [{
          //   required: true,
          //   message: "请输入银行账号",
          //   trigger: "blur"
          // }, ],
          // contact: [{
          //   required: true,
          //   message: "请输入联系人",
          //   trigger: "blur"
          // }],
          // delivery_type: [{
          //   required: true,
          //   message: "请输入配送方式",
          //   trigger: "change",
          // }, ],
          remark: [{
            required: true,
            message: "请输入备注",
            trigger: "blur",
          }, ],
          // cust_email: [{
          //     required: true,
          //     message: "请输入邮箱",
          //     trigger: "blur"
          //   },
          //   {
          //     pattern: /^(\w-*\.*)+@(\w-?)+(\.\w{2,})+$/,
          //     message: "请输入正确的邮箱",
          //     trigger: "blur"
          //   },
          // ],
        },
        DrawerStatus: false,
        invoice_memo: "",
        pagesize: 20,
        currentPage: 1,
        total: 0,
        loadings: false,
        gridData: [],
        invoice_data: [],  //客户发票信息
      };
    },
    watch: {
      gridData: {
        handler(val) {
          let totals = 0;
          for (let i = 0; i < val.length; i++) {
            const ele = val[i]
            totals += ele.price * ele.no_invoice_count
          }
          this.amount = totals
        },
        deep: true
      }


    },
    methods: {
      dels(row) {
        this.delones(row);
        this.search();
      },
      handleSelectChange(val, obj) {
        let selected = val.length && val.indexOf(obj) !== -1;
        if (selected == true) {
          if (this.gridData.length == 0) {
            this.gridData.push(obj);
          } else {
            var flag = true;
            for (var i = 0; i < this.gridData.length; i++) {
              if (this.gridData[i].item_id == obj.item_id) {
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
      },
      handleSelectAllChange() {
        if (this.multipleSelection.length == 0) {
          for (var i = 0; i < this.tableData.length; i++) {
            this.delones(this.tableData[i]);
          }
        } else {
          for (var i = 0; i < this.multipleSelection.length; i++) {
            this.addones(this.multipleSelection[i]);
          }
        }
        if (this.gridData.length > 7) {
          this.lengthStatus = false;
          this.lengthStatuss = true;
        } else {
          this.lengthStatus = true;
          this.lengthStatuss = false;
        }
      },
      delones(row) {
        for (var i = 0; i < this.gridData.length; i++) {
          if (row.item_id == this.gridData[i].item_id) {
            this.gridData.splice(this.gridData.indexOf(this.gridData[i]), 1);
          }
        }
      },
      addones(row) {
        var flag = true;
        for (var i = 0; i < this.gridData.length; i++) {
          if (this.gridData[i].item_id == row.item_id) {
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
            for (var j = 0; j < this.tableData.length; j++) {
              if (this.gridData[i].item_id == this.tableData[j].item_id) {
                this.tableData[j] = this.gridData[i]
                this.$refs.multipleTablesss.toggleRowSelection(
                  this.tableData[j],
                  true
                );
              }
            }
          }
        }
      },
      handleSizeChange(val) {
        this.pagesize = val;
        this.currentPage = 1;
        this.search()
      },
      handleCurrentChange(val) {
        this.currentPage = val;
        this.search()
      },
      // 清空表单操作
      reset() {
        this.ruleForm.invoice_title = ""; // 清空发票抬头
        this.ruleForm.duty_num = ""; // 清空税号
        this.ruleForm.phone = ""; // 清空电话号
        this.ruleForm.cust_addr = ""; // 清空地址
        this.ruleForm.invoice_type = ""; // 清空发票类型
        // this.ruleForm.delivery_type = ''; // 清空配送方式
        // this.ruleForm.cust_email = ''; // 清空邮箱地址
        this.ruleForm.invoice_money = "";
        this.ruleForm.invoice_content = "";
        this.ruleForm.cust_bank = "";
        this.ruleForm.cust_bank_account = "";
        // this.ruleForm.contact = ''
      },
      showDrawer() {
        this.DrawerStatus = true;
      },
      // handleChange(val) {
      //   console.log(val);
      //   this.amount = 0;
      //   this.multipleSelection.forEach((ele) => {
      //     this.amount += ele.price * ele.no_invoice_count;
      //   });
      // },
      // 商品明细接口
      search() {
        this.loadings = true
        var billid = {
          //statisticaltable页面传过来的订单id
          order_id: this.$route.params.order_id,
          page: this.currentPage,
          count: this.pagesize,
          type: 1,
          order_by: "item_id:desc",
        };
        this.$posts(
          "/api/service/invoice/checkingOrderBasicItemsQuery",
          this.encode(billid)
        ).then((res) => {
          // console.log(res);
          if (res.status_code == 200) {
            var billDate = res.data.items;
            for (let index = 0; index < billDate.length; index++) {
              const element = billDate[index];
              (element.name =
                element.invoices_names == null ?
                element.name :
                element.invoices_names.invoice_name),
              (element.no_invoice_count =
                this.fixeds(element.count * 1 - element.invoice_count) * 1);
            }
            this.tableData = billDate;
            this.total = res.data.total;
            this.$nextTick(function () {
              this.show();
            });
          } else {
            this.tableData = [];
            this.total = 0;
          }
          this.loadings = false
        });
      },
      fn() {
        this.InvoceStatus = false;
      },
      // 当选择项发生变化时触发该事件
      handleSelectionChange(val) {
        this.multipleSelection = val;
        this.count = this.multipleSelection.length;
        if (this.gridData.length > 7) {
          this.lengthStatus = false;
          this.lengthStatuss = true;
        } else {
          this.lengthStatus = true;
          this.lengthStatuss = false;
        }
      },
      // 点击取消跳转回原来的页面
      resetFields() {
        this.$router.push({
          path: "/statisticaltable/",
        });
      },
      // [{"invoice_count":"1.0000000000","item_id":1863217,"invoice_goods_name":"M5 Pro 10.8英寸 平板电脑 "}]
      // 点击申请开票触发以下的方法
      sure(formName, formName1) {
        // this.iSdisabled = true;
        // let reg_tel = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;    //11位手机号码正则
        // if (!reg_tel.test(this.ruleForm.phone)) {
        //    this.$notify.error({
        //     title: "提示",
        //     message: '请输入正确的手机号',
        //   });
        //   return
        // }
        // if (this.ruleForm.cust_bank_account.length == 0) {
        //    this.$notify.error({
        //     title: "提示",
        //     message: '请输入开户行账号',
        //   });
        //   return
        // }
        if ((this.ruleForm.cust_bank === "" && this.ruleForm.cust_bank_account !== "") || (this.ruleForm.cust_bank !== "" && this.ruleForm.cust_bank_account === "")) {
          this.$message.error({
            title: "提示",
            message: '请输入正确购买方的开户行及账号信息，开户行和账号请分开填写',
          });
          return
        }
        this.$refs[formName1].validate((valid) => {
          if (valid) {
            this.$refs[formName].validate((valid1) => {
              if (valid1) {
                this.InvoceStatus = true;
                this.billing();

                // 判断商品明细是否否选
                // if (this.multipleSelection.length == 0) {
                //     this.$notify.error({
                //         title: "提示",
                //         message: '请选择商品明细',
                //     });
                //     return
                // }
                // // 判断申请数量为0或者是空
                // for (let index = 0; index < this.multipleSelection.length; index++) {
                //     const element = this.multipleSelection[index];
                //     if (element.no_invoice_count == 0) {
                //         this.$notify.error({
                //             title: "提示",
                //             message: "申请数量不能为0",
                //         });
                //         return;
                //     }
                //     // if (element.no_invoice_count > element.count - element.invoice_count) {
                //     //     this.$notify.error({
                //     //         title: "提示",
                //     //         message: "申请数量过大",
                //     //     });
                //     //     return;
                //     // }
                // }
                // var good = this.multipleSelection;
                // var item_data = [];
                // for (let i = 0; i < good.length; i++) {
                //     const element = good[i];
                //     item_data.push({
                //         invoice_count: element.invoice_count,
                //         item_id: element.item_id,
                //         invoice_goods_name: element.name,
                //     });
                // }
                // let item_id = ''
                // for (const iterator of item_data) {
                //     item_id = iterator.item_id
                // }
                // 点击申请开票所要传的参数
                //     var query = {
                //         invoice_title: this.ruleForm.invoice_title, // 发票抬头
                //         customer_id: this.$route.params.customer_id, // 客户id
                //         invoice_content: this.ruleForm.invoice_content, // 明细
                //         invoice_count: JSON.stringify(item_data),
                // invoice_duty: "77777",
                //         item_id,
                //         cust_email: this.ruleForm.cust_email, // 邮箱地址
                //         cust_addr: this.ruleForm.cust_addr, // 地址
                //         cust_bank: this.ruleForm.cust_bank, // 开户行
                //         delivery_type: this.ruleForm.delivery_type, // 配送方式
                //         invoice_type: this.ruleForm.invoice_type, // 发票类型
                //         order_id: this.$route.params.order_id,
                //         retain: 6,
                //         is_finance_bank: 1,
                //         bank_num: "0101012830003250",
                //         cust_bank_account: '1000 0000 0000 0000 0001',
                //         has_item: 1,
                //         invoice_money: this.ruleForm.invoice_money,
                //         is_invoice_name: 0,
                //         tp_token: this.tokens
                //     }
                //     this.$posts("/api/service/invoice/customer", this.encode(query)).then((res) => {
                //         console.log(res);
                //         if (res.success == 'true') {
                //             this.$notify({
                //                 title: '提示',
                //                 message: '申请成功'
                //             })
                //         }
                //     })
                // } else {
                //     console.log('error submit!!');
                //     return false;
              }
            });
          }
        });
      },
      // 确认开票
      billing() {
        const loading = this.$loading({
          lock: true,
          text: "Loading",
          spinner: "el-icon-loading",
          background: "rgba(0, 0, 0, 0.7)",
        });
        // 判断商品明细是否否选
        if (this.gridData.length == 0) {
          this.$notify.error({
            title: "提示",
            message: "请选择商品明细",
          });
          loading.close();
          return;
        }
        // let reg = /^1\d{10}$/;
        // if (!reg.test(this.ruleForm.phone)) {
        //   this.$notify.error({
        //     title: "提示",
        //     message: '请选择正确手机号',
        //   });
        //   loading.close();
        //   return
        // }

        // 判断申请数量不能为0
        for (let index = 0; index < this.gridData.length; index++) {
          const element = this.gridData[index];
          if (element.no_invoice_count == 0) {
            this.$notify.error({
              title: "提示",
              message: "申请数量不能为0",
            });
            loading.close();
            return;
          }
          if (element.unit == "") {
            this.$notify.error({
              title: "提示",
              message: "商品单位不能为空",
            });
            loading.close();
            return;
          }
          // if (element.model == '') {
          //   this.$notify.error({
          //     title: "提示",
          //     message: "商品规格型号不能为空",
          //   });
          //   loading.close();
          //   return;
          // }
          // 判断申请数量过大不能申请
          if (element.no_invoice_count > this.fixeds(element.count - element.invoice_count) * 1) {
            this.$notify.error({
              title: "提示",
              message: "申请数量过大",
            });
            loading.close();
            return;
          }
        }
        // var good = this.multipleSelection;
        var item_data = [];
        for (let i = 0; i < this.gridData.length; i++) {
          const element = this.gridData[i];
          item_data.push({
            invoice_count: element.no_invoice_count,
            item_id: element.item_id,
            invoice_goods_name: element.name,
            unit: element.unit,
            model: element.model,
          });
          console.log(element.no_invoice_count);
        }

        let item_id = "";
        for (const iterator of item_data) {
          item_id += iterator.item_id + ",";
        }
        item_id = item_id.substring(0, item_id.length - 1);
        var info = {
          invoice_title: this.ruleForm.invoice_title, // 发票抬头
          customer_id: this.$route.params.customer_id, // 客户id
          // invoice_content: this.ruleForm.invoice_content, // 明细
          invoice_count: JSON.stringify(item_data),
          invoice_duty: this.ruleForm.duty_num,
          item_id: item_id,
          // cust_email: this.ruleForm.cust_email, // 邮箱地址
          cust_addr: this.ruleForm.cust_addr, // 地址
          cust_bank: this.ruleForm.cust_bank, // 开户行
          cust_phone: this.ruleForm.phone, // 电话
          // delivery_type: this.ruleForm.delivery_type, // 配送方式
          invoice_type: this.ruleForm.invoice_type, // 发票类型
          order_id: this.$route.params.order_id,
          retain: 6,
          is_finance_bank: 1,
          // bank_num: "0101012830003250",
          cust_bank_account: this.ruleForm.cust_bank_account,
          has_item: 1,
          invoice_money: this.amount,
          is_invoice_name: 0,
          tp_token: this.tokens,
          invoice_memo: this.invoice_memo,
        };
        this.$posts("/api/service/invoice/customer", this.encode(info)).then(
          (res) => {
            if (res.success == "true") {
              this.$notify({
                title: "提示",
                message: "申请成功",
                type: "success",
              });
              loading.close();
              // this.InvoceStatus = false;
              this.search();
              // this.reset()
              // this.iSdisabled = false;

              this.resetFields();
            } else if (res.success == "false") {
              this.$notify.error({
                title: "提示",
                message: res.message,
              });
              // return false
              // this.iSdisabled = false;
              loading.close();
            }
          }
        );
      },

      // 获取客户发票信息
    },
    created() {
      
      this.search();
      var query = {
        customer_id: this.$route.params.customer_id,
      };
      this.$fetchs(
        "/api/service/customer/userInvoiceData?" + this.encode(query)
      ).then((res) => {
        console.log(res);
        if (res.success == false) {
          return
        }
        let duty = res.data.invoice_duty
        let cust_addr = res.data.invoice_address;
        let phone = res.data.invoice_phone == 0 ? '' : res.data.invoice_phone;
        let cust_bank = res.data.invoice_bank;
        let cust_bank_account = res.data.invoice_bank_account == 0 ? '' : res.data.invoice_bank_account;
        let invoice_title = res.data.invoice_title;
        let query = {
          order_id: this.$route.params.order_id
        }
        this.$posts("/api/service/customer/orderuserInvoices", this.encode(query)).then(res => {
          if(res.success == true) {
            if(res.data.length > 0 && res.data[0].invoice_title != "") {
              let data = res.data[0]
              this.ruleForm.invoice_title = data.invoice_title
              this.ruleForm.duty_num = data.duty
              this.ruleForm.cust_addr = data.address
              this.ruleForm.phone = data.tel
              this.ruleForm.cust_bank = data.bank_name
              this.ruleForm.cust_bank_account = data.bank_id
            }else if(invoice_title != ""){
              this.ruleForm.invoice_title = invoice_title;
              this.ruleForm.duty_num = duty;
              this.ruleForm.cust_addr = cust_addr;
              this.ruleForm.phone = phone;
              this.ruleForm.cust_bank = cust_bank;
              this.ruleForm.cust_bank_account = cust_bank_account;
            }else {
              this.ruleForm.invoice_title = "";
              this.ruleForm.duty_num = "";
              this.ruleForm.cust_addr = "";
              this.ruleForm.phone = "";
              this.ruleForm.cust_bank_account = "";
              this.ruleForm.cust_bank = ""; 
            }
          }
        })
        // if(res.code == 200) {
        //   this.$notify({
        //     title:'提示',
        //     message:res.msg
        //   })
        // }
      });
    },
  };
</script>

<style lang="less" scoped>
  .el-row {
    font-size: 18px;
    text-align: center;
    //   background-color : #fff;
  }

  .wrap {
    //   width: 1040px;
    // height: 600px;
    border: 2px solid #9a2300;
    margin: 0 auto;
    font-family: "KaiTi";
  }

  .header {
    width: 100%;
    height: 150px;
    border-bottom: 2px solid #9a2300;
    background-color: #fff;

    p {
      height: 45px;
      line-height: 45px;
      color: #9a2300;
      font-size: 18px;
    }
  }

  .hea-left,
  .hea-con {
    height: 150px;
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

  .pagings {
    bottom: -20px;
    // margin-top: 10px;
  }

  .bottom {
    height: 100px;

    p {
      height: 34px;
      line-height: 34px;
      color: #9a2300;
      font-size: 18px;
      // font-weight: 600;
    }
  }

  .bot-left,
  .bot-con {
    height: 150px;
    border-right: 2px solid #9a2300;
    text-align: center;
  }

  .wrap .el-input__inner {
    height: 25px;
  }

  .bot-con {
    padding-left: 10px;
    border-right: 2px solid #9a2300;
  }

  .bot-right {
    border-right: 2px solid #9a2300;
  }

  .bot-right p {
    height: 75px;
    line-height: 75px;
    color: #9a2300;
    font-size: 18px;
    //   font-weight: 600;
  }

  .footer {
    width: 1040px;
    height: 30px;
    margin: 30px auto;
    font-family: "KaiTi";
    color: #9a2300;
    font-size: 18px;
  }

  .startinvoices {
    padding: 20px;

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

    .top {
      .kehu {
        color: blue;
        font-size: 14px;
        margin-bottom: 20px;
        margin-top: 20px;
        padding: 0 20px;
      }

      .formhight {
        height: 120px;
      }

      //表单浮动样式
      .floatLeft {
        width: 33.333%;
        padding: 0 10px;
        float: left;
      }

      .floatLefts {
        width: 66.666%;
        padding: 0 10px;
        float: left;
      }
    }

    .bottom {
      // text-align: center;
      margin: 50px 0;

      .buttoncss {
        background-color: #403cdb;
        width: 130px;
        color: #fff;
        margin-left: 35%;
      }

      .buttoncsss {
        background-color: white;
        width: 130px;
        color: #403cdb;
      }

      .total {
        height: 32px;
        line-height: 30px;
        font-size: 14px;
        float: left;
        display: inline-block;

        label {
          color: #1a43a9;
          font-size: 16px;
          margin-right: 15px;
        }
      }
    }
  }
</style>
<style lang="less">
  .wrap .el-form-item {
    margin-bottom: 12px;
  }

  .bottom1 {
    p {
      height: 44px;
      line-height: 44px;
      color: #9a2300;
      font-size: 18px;
      // font-weight: 600;
    }

    border-top: 1px solid #9a2300;
    border-bottom: 1px solid #9a2300;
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
    height: 19px;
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

  .wrap .el-table th>.cell {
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