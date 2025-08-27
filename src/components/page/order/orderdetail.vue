<template>
  <div class="creatorder" @click="close">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">订单管理 /</span>
      <span> 编辑订单</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <!-- 头部创建订单小标题 -->
    <!-- 订单基本信息 -->
    <div class="search-box">
      <div class="basedetails">
        <!-- <span class="bule-icon"></span> -->
        <span class="bule-font">基本信息</span>
        <label>{{admin_order_num}}</label>
      </div>
      <div>
        <!--------------------------------------- 第一排表单框 ------------------------------------------>
        <!-- 第一个表单框 -->
        <el-form ref="ruleForm" :model="ruleForm" :rules="rules" label-width="120px">
          <div style="display:flex">
            <el-form-item label="订单模式：" prop="order" class="floatLeft">
              <el-select class="all-input wid100" v-model="ruleForm.order">
                <el-option label="自采模式" value="gp"></el-option>
                <el-option label="集采模式" value="cp"></el-option>
                <el-option label="直供模式" value="gd"></el-option>
              </el-select>
            </el-form-item>
            <!-- 第一个表单框 -->
            <!-- 第二个表单框 -->
            <el-form-item label="客户：" prop="name" class="floatLeft customer">
              <el-input class="all-input" v-model="ruleForm.name" @input="find($event)">
              </el-input>
              <div class="customerList" v-if="customerFlag">
                <!-- @mousemove="enter" @mouseout="out" -->
                <ul>
                  <li v-for="(item, index) in returnCustomer" :key="item.index" @click="pointCustomer(item)"
                    v-bind:class="index == now ? 'active' : ''">
                    {{ item.full_name }}
                  </li>
                </ul>
              </div>
            </el-form-item>
            <el-form-item label="分组公司：" class="floatLeft" v-if="is_open_group == 2">
              <el-checkbox style="width:10%;margin-right:0" v-model="is_customer_group" @change="changeGroup">
              </el-checkbox>
              <el-select class="all-input" style="width:90%;" :disabled="!is_customer_group" v-model="customer_group_id"
                @change="pointCustomers()" filterable>
                <el-option v-for="(item,index) in customer_group" :key="index" :label="item.full_name"
                  :value="item.customer_id"></el-option>
              </el-select>
            </el-form-item>
          </div>
          <!-- 第二个表单框 -->
          <!-- 第三个表单框 -->
          <div style="display:flex">
            <el-form-item label="部门：" prop="bumenname" class="floatLeft all-input" style="position:relative">
              <!-- <el-input class="all-input" v-model="ruleForm.bumen"></el-input> -->
              <el-input class="wid100" :disabled="customerId == '' ? true : false" v-model="ruleForm.bumenname"
                @change="showTrees" @focus="showTree"></el-input>
              <el-tree :data="returnSection" :props="defaultProps" @node-click="handleNodeClick" v-if="departFlag"
                :filter-node-method="filterNode" class="tree wid100" ref="tree2"></el-tree>
              <el-input placeholder="输入关键字进行过滤" class="tree2" style="width:100%" v-if="departFlag" v-model="filterText">
              </el-input>
            </el-form-item>
            <!-- 第三个表单框 -->
            <!------------------------------------ 第一排表单框------------------------------------------------ -->

            <!---------------------------------- 第二排表单框 --------------------------------------------------->
            <!-- 第一个表单框 -->
            <el-form-item label="联系人：" prop="user" class="floatLeft all-input">
              <!-- <el-input class="all-input" v-model="ruleForm.user"></el-input> -->
              <el-select v-model="ruleForm.user" @change="chooseLink" :disabled="customerId == '' ? true : false" class="wid100" filterable v-if="ruleForm.name != '军队自行采购'">
                <el-option v-for="item in returnEmployee" :key="item.c_employee_id" :label="item.username" :value="item.c_employee_id"></el-option>
              </el-select>
              <el-select v-model="ruleForm.user" :disabled="customerId == '' ? true : false" class="wid100" filterable v-else remote reserve-keyword placeholder="请输入关键词" :remote-method="remoteMethod_u" :loading="loading_u">
                <el-option v-for="item in returnEmployee" :key="item.c_employee_id" :label="item.username" :value="item.c_employee_id"></el-option>
              </el-select>
            </el-form-item>
            <!-- 第一个表单框 -->
            <!-- 第二个表单框 -->
            <el-form-item label="电话：" prop="phone" class="floatLeft">
              <el-input class="all-input" v-model="ruleForm.phone" :disabled="customerId == '' ? true : false">
              </el-input>
            </el-form-item>
          </div>

          <!-- 第二个表单框 -->
          <!-- 第三个表单框 -->
          <div style="display:flex">
          <el-form-item label="结算方式：" prop="jiesuan" class="floatLeft">
            <el-select class="all-input wid100" v-model="ruleForm.jiesuan">
              <el-option label="现结" value="1"></el-option>
              <el-option label="月结" value="2"></el-option>
            </el-select>
          </el-form-item>
          <!-- 第三个表单框 -->
          <!--------------------------------------- 第二排表单框 ------------------------------------------------------>

          <!---------------------------------- 第三排表单框 --------------------------------------------------->
          <!-- 第一个表单框 -->
          <el-form-item label="发票类型：" prop="invoice" class="floatLeft">
            <el-select class="all-input wid100" v-model="ruleForm.invoice">
              <el-option label="不开票" value="0"></el-option>
              <el-option label="增票" value="1"></el-option>
              <el-option label="普票" value="2"></el-option>
              <el-option label="电子发票" value="3"></el-option>
            </el-select>
          </el-form-item>
          <!-- 第一个表单框 -->
          <!-- 第二个表单框 -->
          <el-form-item label="账期类型：" class="floatLeft">
            <el-select class="all-input wid100" v-model="ruleForm.payment_type">
             <el-option v-for="(item, index) in expressComps" :key="index" :label="item.name" :value="item.id">
            </el-option>
            </el-select>
          </el-form-item>
          </div>
          <!-- 第二个表单框 -->
          <!-- 第三个表单框 -->
          <div style="display:flex">
          <el-form-item label="销售员：" prop="saleman_name" class="floatLeft">
            <!-- <el-select class="all-input wid100" v-model="ruleForm.saleman_id" filterable>
              <el-option
                v-for="item in salemanList"
                :key="item.admin_id"
                :label="item.username"
                :value="item.admin_id"
              ></el-option>
            </el-select>
            <el-button icon="el-icon-copy-document" type="text" @click="salesmanflag = true" style="position:absolute;right:-20px"></el-button> -->
            <el-autocomplete v-model="ruleForm.saleman_name" :fetch-suggestions="querySearchAsync" placeholder="请输入姓名检索"
              class="all-input wid100" @select="handleSelect">
              <i slot="suffix" class="el-input__icon el-icon-copy-document"
                style="cursor: pointer;color:#409eff;font-size:16px" @click="salesmanflag = true"></i>
            </el-autocomplete>
          </el-form-item>
          <el-form-item label="订单来源：" class="floatLeft">
            <el-select v-model="ruleForm.gover_id" placeholder="请选择订单来源" class="all-input wid100" filterable clearable @change="goverchange">
              <el-option v-for="item in platform" :label="item.name" :key="item.id" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="平台：" class="floatLeft" required v-if="ruleForm.alias_name == 'zcy_plat'">
            <el-select v-model="ruleForm.agreementId" placeholder="请选择平台" class="all-input wid100" filterable clearable @change="agreechange">
              <el-option v-for="item in agreement" :label="item.bizTypeName" :key="item.agreementId" :value="item.agreementId"></el-option>
            </el-select>
          </el-form-item>
          </div>
          <div style="display:flex">
          <el-form-item label="账期标签：" prop="jiesuan" class="floatLeft">
            <el-select v-model="ruleForm.payment_label" placeholder="请选择账期标签" class="all-input wid100">
              <el-option :value="null" label="未配置"></el-option>
              <el-option v-for="item in payment" :key="item.id" :label="item.name" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="客户标识：" class="floatLeft" :required="ruleForm.alias_name == 'shx_jw'">
            <el-input class="all-input wid100" v-model="ruleForm.customer_designation" placeholder="部队番号、客户单位，客户简称，客户所在地,保密或其他"></el-input>
          </el-form-item>
          <el-tooltip content="请填写客户标识，方便我们及时进行认款返款，可以是：部队番号、客户单位，客户简称，客户所在地等，如保密机构可以填写保密，确实不知道的可以填写其他等" placement="bottom" effect="light">
            <i class="el-icon-question" style="font-size:20px;margin-top:5px;cursor:pointer"></i>
          </el-tooltip>
          <el-form-item label="第三方订单号：" class="floatLeft">
            <el-input class="all-input wid100" v-model="ruleForm.gp_order_num" clearable></el-input>
          </el-form-item>
          </div>
          <!-- 第三个表单框 -->
          <!--------------------------------------- 第三排表单框 ------------------------------------------------------>

          <!---------------------------------- 第四排表单框 --------------------------------------------------->
          <!-- 就一个表单框 -->
          <el-form-item label="备注：" prop="remark" class="floatLeft" style="width:100%">
            <el-input class="all-input" v-model="ruleForm.remark"></el-input>
          </el-form-item>
          <el-form-item label="收货地址：" prop="address" class="floatLeft" style="width:100%">
            <el-input class="shou-input wid100" v-model="ruleForm.address"></el-input>
          </el-form-item>
        </el-form>
        <!-- 就一个表单框 -->
        <!--------------------------------------- 第四排表单框 ------------------------------------------------------>
      </div>
      <div style="clear:both"></div>
    </div>
    <!-- 订单基本信息 -->
    <!-- 创建订单按钮 -->
    <!-- <div class="creatbutton">
      <span>+ </span>
      <span class="font"> 创建订单</span>
    </div> -->
    <!-- 创建订单按钮 -->
    <!-- 底部订单明细 -->
    <!-- 控制class来全屏显示 -->
    <div v-bind:class="fullflag == false ? 'foot-box' : 'foot-boxs'">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <span class="bule-font">订单明细</span>
        </div>
        <p style="height: 36px; padding-top: 6px;">
          <svg class="icon-daoru" aria-hidden="true" @click="copyflag = true">
            <use xlink:href="#icon-daoru" />
          </svg>
          <svg class="icon-quanping1" aria-hidden="true" @click="fullflag = !fullflag" v-if="!fullflag">
            <use xlink:href="#icon-quanping" />
          </svg>
          <i class="el-icon-bottom-left right quanpingicon circle" @click="fullflag = !fullflag" v-else></i>
        </p>
      </div>
      <!-- 新增订单----copy的 -->
      <el-table ref="singleTable" :data="tableData" style="width: 100%"
        :height="fullflag == false ? '365' : bodyHeight - 150">
        <el-table-column type="index" label=" " width="50"></el-table-column>
        <el-table-column property="date" align="center" width="100" label="操作">
          <template slot-scope="scope">
            <el-button @click="add" style="font-size:18px;cursor: pointer;margin-right:5px;" size="mini" type="text">
              <svg class="icon-quanping1" aria-hidden="true">
                <use xlink:href="#icon-jiahao" /></svg></el-button>
            <el-button @click="del(scope.row,scope.$index)" size="mini" type="text"
              style="color:red !important;font-size:18px;cursor: pointer"><svg class="icon-quanping1"
                aria-hidden="true">
                <use xlink:href="#icon-shanchu" /></svg></el-button>
          </template>
        </el-table-column>
        <el-table-column property="name" width="300" label="商品名称">
          <template slot-scope="scope">
            <el-popover placement="top" v-model="scope.row.flag" v-if="scope.row.goods_id == ''" trigger="click">
              <div class="goodList" v-if="scope.row.flag">
                <ul>
                  <li v-for="item in returnGood" :key="item.index" @click="pointGood(item)">
                    {{ item.full_name }}
                  </li>
                </ul>
              </div>
              <el-input slot="reference" v-model="scope.row.name" size="mini" @input="finds(scope.row)">
                <i slot="suffix" class="el-input__icon el-icon-copy-document"
                  v-if="scope.row.goods_id == '' ? true : false" style="cursor: pointer;color:#409eff;font-size:16px"
                  @click="document(scope.row)"></i>
              </el-input>
            </el-popover>
            <span v-if="scope.row.goods_id != ''">{{scope.row.name}}</span>
          </template>
        </el-table-column>
        <el-table-column property="sku" width="100" align="center" label="商品编号"></el-table-column>
        <el-table-column property="unit" width="100" align="center" label="单位"></el-table-column>
        <el-table-column property="price" width="150" align="center" label="单价">
          <template slot-scope="scope" v-if="scope.row.goods_id == '' ? false : true">
            <el-input size="mini" v-model="scope.row.price" @blur="mod1(scope.row)" style="width:100px;"></el-input>
            <!-- <i
              class="el-icon-time"
              style="color:#409EFF;font-size: 16px;vertical-align: middle;margin-left: 5px;"
            ></i> -->
          </template>
        </el-table-column>
        <el-table-column property="count" width="100" align="center" label="数量">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.count" v-if="scope.row.goods_id == '' ? false : true"
              @blur="mod2(scope.row)"></el-input>
          </template>
        </el-table-column>
        <el-table-column property="count" width="150" align="center" label="商品总价">
          <template slot-scope="scope">
            <span v-if="scope.row.goods_id == '' ? false : true">{{
              scope.row.amount
            }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="tableDate" min-width="200" label="开票名称" show-overflow-tooltip>
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.invoice_name" v-if="scope.row.goods_id == '' ? false : true"
              @change="isMod(scope.row)"></el-input>
          </template>
        </el-table-column>
        <el-table-column prop="invoice_unit" width="100" label="开票单位">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.invoice_unit" v-if="scope.row.goods_id == '' ? false : true"
              @change="isMod(scope.row)"></el-input>
          </template>
        </el-table-column>
        <el-table-column prop="invoice_model" width="100" label="开票型号">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.invoice_model" v-if="scope.row.goods_id == '' ? false : true"
              @change="isMod(scope.row)"></el-input>
          </template>
        </el-table-column>
        <el-table-column width="150" prop="invoice_cate_name" label="开票分类">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.invoice_cate_name" v-if="scope.row.goods_id == '' ? false : true"
              @focus="showClass(scope.row)"></el-input>
          </template>
        </el-table-column>
      </el-table>
      <!--新增订单--- copy的 -->
      <!-- 提交订单 -->
      <div style="width:100%;text-align:center">
        <div class="total">
          <span>明细数量：</span>
          <label>{{totalCount}}</label>
          <span>金额：</span>
          <label>{{totalAmount}}</label>
        </div>
        <div class="submitorder" @click="submitForm('ruleForm')">保存订单</div>
      </div>
      <!-- 提交订单 -->
    </div>
    <!-- 底部订单明细 -->

    <!-- 弹窗 -->
    <div class="darkBoxs" v-if="copyflag">
      <div class="main">
        <div class="top">
          <span>导入订单明细</span>
          <i class="el-icon-close right" @click="copyflag = false"></i>
        </div>
        <div class="lianjie">
          <a
            href="https://shxgoods.oss-cn-beijing.aliyuncs.com/excel/%E6%9C%8D%E5%8A%A1%E5%95%86%E6%98%8E%E7%BB%86%E5%AF%BC%E5%85%A5%E6%A8%A1%E6%9D%BF.xlsx">点击下载导入模板</a>
        </div>
        <div class="xuxian">
          <!-- <div class="dragfile">拖拽文件到此区域</div>
          <div class="choosefile">选择文件</div>
          <div class="yangtu"></div> -->
          <el-upload class="upload-demo" drag action="123" :before-upload="beforeUpload">
            <i class="el-icon-upload"></i>
            <div class="el-upload__text">
              将文件拖到此处，或<em>点击上传</em>
            </div>
            <div class="el-upload__tip" slot="tip">
              只能上传xlsx文件，请使用专用模板导入数据
            </div>
          </el-upload>
        </div>
        <!-- <div class="bottom">
          <el-button
            size="medium"
            type="primary"
            class="sure"
            @click="copyflag = false"
            >导入文件</el-button
          >
        </div> -->
      </div>
    </div>
    <!-- 弹窗 -->
    <div class="darkBoxs" v-if="cateflag">
      <div class="mains">
        <div class="top">
          <span>选择开票分类</span>
          <i class="el-icon-close right" @click="cateflag = false"></i>
        </div>
        <div class="bidding">
          <el-select v-model="cate_id" filterable remote style="width:100%" reserve-keyword placeholder="请输入关键词"
            :remote-method="remoteMethod" :loading="loading">
            <el-option v-for="item in options" :key="item.cate_id" :label="item.cate_name" :value="item.cate_id">
            </el-option>
          </el-select>
        </div>
        <div class="bottom">
          <el-button size="mini" type="primary" @click="sureCate">确定</el-button>
          <el-button size="mini" @click="cateflag = false">取消</el-button>
        </div>
      </div>
    </div>
    <Salesman v-if="salesmanflag" @getSalesmanClose="getSalesmanClose" @getSalesman="getSalesman"></Salesman>
    <Goods v-if="goodflags" @getGoodCloses="getGoodCloses" @getGoods="getGoods" :showsure="1"></Goods>
  </div>
</template>
<script>
  import Salesman from "@/components/common/salesman";
  import Goods from "@/components/common/goods";
  import "../icon/iconfont.js";
  export default {
    name: "",
    components: {
      Salesman,
      Goods
    },
    data() {
      return {
        platform: [],
        fullflag: false, //控制全屏显示的开关
        defaultProps: {
          children: "children",
          label: "name",
        },
        receiver: "",
        returnCustomer: [], //储存掉接口返回的客户联想的数据
        returnSection: [], //存储部门的数据
        returnEmployee: [], //储存联系人的数据
        customerId: "", //存客户的id，之后调接口的时候需要传进去
        now: -1, //不知道是啥，删了还报错
        filterText: "", //部门关键词过滤
        departFlag: false, //控制部门的下拉选项
        customerFlag: false, //客户搜索联想默认是关闭
        salemanList: [], //调销售员的接口的数据
        ruleForm: {
          order: "gp", //订单模式
          name: "", //客户
          bumenname: "", //部门名称
          bumenid: "", //部门id
          user: "", //联系人
          phone: "", //电话
          jiesuan: "1", //结算方式
          invoice: "0", //发票类型
          saleman_id: "", //销售员
          saleman_name: "", //销售员
          address: "", //收货地址
          payment_type: 1, //账期类型
          remark: '', //备注
          payment_label: null,
          customer_designation:'',
          gover_id:'',
          gp_order_num:'',
          agreementId:"",
          bizTypeName:'',
          alias_name:""
        },
        tableData: [{
          goods_id: "",
          name: "",
          unit: "",
          price: "",
          // inventory: "",
          count: "",
          // total_pri_mode: 0,
          amount: "",
          // in_remark: "",
          // goods_remark: "",
          // is_gift: false,
          invoice_name: "",
          invoice_unit: "",
          invoice_model: "",
          invoice_cate: "",
          invoice_cate_name: '',
          flag: false,
          sku: ""
        }, ],
        //表单验证规则
        rules: {
          order: [{
            required: true,
            message: "请选择订单模式",
            trigger: "change"
          }, ],
          name: [{
            required: true,
            message: "请输入客户名称",
            trigger: "blur"
          }],
          bumenname: [{
            required: true,
            message: "请输入部门名称",
            trigger: "change"
          }, ],
          user: [{
            required: true,
            message: "请输入联系人",
            trigger: "change"
          }],
          phone: [{
              required: true,
              message: "请输入电话",
              trigger: "blur"
            },
            {
              pattern: /^1[3456789]\d{9}$/,
              message: "请输入正确的手机号码",
            },
          ],
          jiesuan: [{
            required: true,
            message: "请选择结算方式",
            trigger: "change"
          }, ],
          invoice: [{
            required: true,
            message: "请选择发票类型",
            trigger: "change"
          }, ],
          saleman_name: [{
            required: true,
            message: "请选择销售员",
            trigger: "blur"
          }, ],
          address: [{
            required: true,
            message: "请输入收货地址",
            trigger: "blur"
          }, ],
        },
        copyflag: false, //控制弹窗显示隐藏
        del_goods: [],
        create_goods: [],
        update_goods: [],
        totalAmount: 0,
        totalCount: 0,
        cateflag: false,
        cate_id: "",
        loading: false,
        loading_u: false,
        options: [],
        chooseGoods: null,
        is_open_group: 0,
        is_customer_group: false,
        customer_group_id: '',
        customer_group: [],
        is_import: 1,
        admin_order_num: '',
        salesmanflag: false,
        timeout: null,
        goodflags: false,
        payment: [],
        agreement:[]
      };
    },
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
      goverchange(val){
        if(val == ''){
          this.ruleForm.agreementId = ''
          this.ruleForm.bizTypeName = ''
          return
        }
        let obj = {};
        obj = this.platform.find(item => {
          return item.id === val;
        });
        this.ruleForm.alias_name = obj.alias_name;
        if(this.ruleForm.alias_name != 'zcy_plat'){
          this.ruleForm.agreementId = ''
          this.ruleForm.bizTypeName = ''
        }
      },
      agreechange(val){
        let obj = {};
        obj = this.agreement.find(item => {
          return item.agreementId === val;
        });
        this.ruleForm.bizTypeName = obj.bizTypeName;
      },
      document(row) {
        this.goodflags = true
        this.chooseGood = row;
      },
      getGoodCloses(val) {
        this.goodflags = val;
      },
      getGoods(val) {
        this.goodflags = false;
        console.log()
        this.pointGoods(val)
      },
      querySearchAsync(queryString, cb) {
        console.log(queryString);
        clearTimeout(this.timeout);
        var results = []
        if (queryString == '') {
          cb(results);
        } else {
          var find = {
            username: queryString,
            page: 1
          };
          this.$fetchs("/api/service/admin/sellers/list?" + this.encode(find)).then(
            res => {
              if (res.data.data.length != 0) {
                var result = res.data.data
                for (let i = 0; i < result.length; i++) {
                  const element = result[i];
                  results.push({
                    value: element.username,
                    id: element.admin_id
                  })
                }
                console.log(results)
                cb(results);
              } else {
                results = []
                cb(results);
              }
            }
          );
        }
      },
      handleSelect(item) {
        console.log(item);
        this.ruleForm.saleman_id = item.id
        this.ruleForm.saleman_name = item.value
      },
      getSalesmanClose(val) {
        this.salesmanflag = val;
      },
      getSalesman(val) {
        console.log(val);
        this.ruleForm.saleman_id = val.admin_id
        this.ruleForm.saleman_name = val.username
        this.salesmanflag = false;
      },
      beforeUpload(file) {
        console.log(file)
        // loading效果
        // const loading = this.$loading({
        //   lock: true,
        //   text: "Loading",
        //   spinner: "el-icon-loading",
        //   background: "rgba(0, 0, 0, 0.7)",
        // });
        let fd = new FormData();
        fd.append("file", file);
        // 上传文件掉后台接口
        // this.tableData = [];
        this.$posts("/api/service/orderItem/orderItemImport", fd).then(
          (res) => {
            if (res.success == "true") {
              console.log(res.data)
              for (var i = 0; i < res.data.length; i++) {
                this.tableData.push({
                  goods_id: '0',
                  name: res.data[i].goods_name,
                  price: res.data[i].price,
                  count: res.data[i].count,
                  // total_pri_mode: 0,
                  amount: this.fixed(res.data[i].price * res.data[i].count),
                  // in_remark: "",
                  // goods_remark: "",
                  // is_gift: false,
                  unit: res.data[i].unit,
                  // inventory: "",
                  invoice_name: res.data[i].invoice_name,
                  invoice_unit: res.data[i].invoice_unit,
                  invoice_model: res.data[i].invoice_model,
                  invoice_cate: res.data[i].invoice_cate,
                  invoice_cate_name: res.data[i].invoice_cate_name,
                  flag: false,
                });
              }
              console.log(this.tableData)
              this.copyflag = false
              this.totals();
            } else {
              this.$notify.error({
                title: "提示",
                message: "上传失败",
              });
            }
          },
          (err) => {
            this.$notify.error({
              title: "提示",
              message: "上传失败",
            });
          }
        );
        return false; // 返回false不会自动上传
      },
      sureCate() {
        if (this.cate_id == '') {
          this.$notify.error({
            title: '提示',
            message: "请选择开票分类"
          })
        } else {
          let obj = {};
          obj = this.options.find(item => {
            return item.cate_id === this.cate_id;
          });
          this.chooseGoods.invoice_cate = this.cate_id
          this.chooseGoods.invoice_cate_name = obj.cate_name
          // this.chooseGoods.invoice_name = obj.cate_name
          this.chooseGoods.is_mod = true
          this.cateflag = false
        }
      },
      remoteMethod(query) {
        if (query !== '') {
          this.loading = true;
          this.$fetchs("api/service/good/category?name=" + query).then(
            (res) => {
              if (res.length == 0) {
                this.options = []
              } else {
                this.options = res
              }
              this.loading = false
            }
          );
        } else {
          this.options = [];
        }
      },
      remoteMethod_u(query) {
      if (query !== "") {
        this.loading_u = true;
        var user = {
          limit: 50,
          page: 1,
          department_id: this.ruleForm.bumenid,
          customer_id: this.ruleForm.customer_id,
          keyword:query
        };
        this.$fetchs(
          "/api/service/customer/employees?" + this.encode(user)
        ).then((res) => {
          if (res.length !== 0) {
            // 联系人的数据
            this.returnEmployee = res.data;
          } else {
            this.returnEmployee = [];
          }
          this.loading_u = false;
        });
      } else {
        this.returnEmployee = [];
      }
    },
      showClass(row) {
        this.cateflag = true
        this.chooseGoods = row
        this.cate_id = ''
      },
      // 关闭弹窗联想冒泡
      close() {
        for (let i = 0; i < this.tableData.length; i++) {
          this.tableData[i].flag = false;
        }
      },
      add() {
        this.tableData.push({
          goods_id: "",
          name: "",
          price: "",
          count: "",
          // total_pri_mode: 0,
          amount: "",
          // in_remark: "",
          // goods_remark: "",
          // is_gift: false,
          unit: "",
          // inventory: "",
          invoice_name: "",
          invoice_unit: "",
          invoice_model: "",
          invoice_cate: "",
          invoice_cate_name: '',
          flag: false,
          sku: ''
        });
      },
      // 点击提交订单调接口
      submitForm(formName) {
        this.update_goods = [];
        this.create_goods = [];
        //   解锁
        this.$refs[formName].validate((valid) => {
          if (valid) {
            const loading = this.$loading({
              lock: true,
              text: "Loading",
              spinner: "el-icon-loading",
              background: "rgba(0, 0, 0, 0.7)",
            });
            var order = {};
            var goods = [];
            this.is_import = 1
            if (this.ruleForm.alias_name == 'shx_jw' && this.ruleForm.customer_designation == '') {
              this.$notify.error({
                message: "军网订单请填写客户标识，方便后续我们进行认款操作",
                title: "提示",
              });
              loading.close();
              return;
            }
            for (var i = 0; i < this.tableData.length; i++) {
              if (this.tableData[i].goods_id != "") {
                if (
                  this.tableData[i].price == 0 ||
                  this.tableData[i].count == 0
                ) {
                  this.$notify.error({
                    message: "商品金额、数量不能为0",
                    title: "提示",
                  });
                  loading.close();
                  return;
                }
                if (this.tableData[i].invoice_name == "") {
                  this.$notify.error({
                    message: "请填写开票名称",
                    title: "提示",
                  });
                  loading.close();
                  return;
                }
                if (this.tableData[i].invoice_unit == "") {
                  this.$notify.error({
                    message: "请填写开票单位",
                    title: "提示",
                  });
                  loading.close();
                  return;
                }
                if (this.tableData[i].invoice_cate == "") {
                  this.$notify.error({
                    message: "请填写开票类型",
                    title: "提示",
                  });
                  loading.close();
                  return;
                } else {
                  delete this.tableData[i].flag;
                  delete this.tableData[i].sku;
                  // this.tableData[i].is_gift =
                  //   this.tableData[i].is_gift == false ? 0 : 1;
                  // this.tableData[i].customer_id = this.customerId;
                  if (this.ruleForm.type == 2) {
                    this.tableData[i].price = this.tableData[i].price * -1;
                    this.tableData[i].count = this.tableData[i].count * -1;
                    this.tableData[i].amount = (
                      this.tableData[i].amount * -1
                    ).toString();
                  }
                  goods.push(this.tableData[i]);
                }
              } else {
                // this.$notify.error({
                //   message: "请填写商品明细",
                //   title: "提示",
                // });
                // loading.close();
                // return;
              }
              if (this.tableData[i].goods_id == '0') {

              } else {
                this.is_import = 0
              }
            }
            goods = JSON.parse(JSON.stringify(goods))
            for (var i = 0; i < goods.length; i++) {
              // goods[i].is_gift = goods[i].is_gift == false ? 0 : 1;
              if (goods[i].is_mod == true && goods[i].item_id != undefined) {
                delete goods[i].is_mod
                delete goods[i].flag
                delete goods[i].sku
                delete goods[i].invoice_cate_name;
                goods[i].amount = goods[i].amount.toString()
                this.update_goods.push(goods[i]);
              }
              if (goods[i].item_id == undefined) {
                delete goods[i].is_mod
                delete goods[i].flag
                delete goods[i].sku
                delete goods[i].invoice_cate_name;
                goods[i].amount = goods[i].amount.toString()
                this.create_goods.push(goods[i]);
              }
            }
            var good = {
              create: JSON.stringify(this.create_goods),
              update: JSON.stringify(this.update_goods),
              delete: JSON.stringify(this.del_goods)
            };
            order = {
              order_id: this.$route.params.id,
              customer_id: this.is_customer_group == true ? this.customer_group_id : this.customerId, //客户id
              department_id: this.ruleForm.bumenid, //部门id
              employee_id: this.ruleForm.user, //联系人id
              seller: this.ruleForm.saleman_id, //销售员id
              pattern: this.ruleForm.order, //订单模式
              phone: this.ruleForm.phone, //联系人电话
              pay_type: this.ruleForm.jiesuan, //结算方式
              invoice_type: this.ruleForm.invoice, //开票类型
              address: this.ruleForm.address, //地址
              payment_type: this.ruleForm.payment_type,
              goods: JSON.stringify(good), //商品集合
              is_import: this.is_import,
              remark: this.ruleForm.remark,
              gover_id: this.ruleForm.gover_id,
              gp_order_num: this.ruleForm.gp_order_num,
              customer_designation:this.ruleForm.customer_designation,
              agreementId:this.ruleForm.agreementId,
              bizTypeName:this.ruleForm.bizTypeName,
            };
            if (this.is_customer_group == true) {
              order.is_group = 1
              order.group_customer_id = this.customerId
            } else {
              order.is_group = ''
              order.group_customer_id = ''
            }
            this.$patchs("/api/service/order/order/" + this.$route.params.id, this.encode(order)).then(
              (res) => {

                loading.close();
                if (res.success == true) {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success",
                  });
                  var reset = {
                    mode: "normal",
                    company: "",
                    type: 1,
                    date: parseInt(new Date().getTime() + 3600 * 1000 * 24),
                    customer: "",
                    department: "",
                    linkman: "",
                    tel: "",
                    pay1: "",
                    pay2: "",
                    address: "",
                    textarea: "",
                    checked: false,
                    payment_type: "",
                    seller: "",
                    is_pay: false,
                    invoice_title: "",
                    duty: "",
                    invoice_bank_account: "",
                    remark: "",
                    payment_label: null,
                    customer_designation:'',
                    agreementId:'',
                    bizTypeName:'',
                    alias_name:'',
                  };
                  this.tableData = [];
                  this.departmentName = "";
                  this.staffName = "";
                  this.ruleForm = reset;
                  //成功之后跳转到订单列表
                  this.$router.push("/statisticaltable");
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message,
                  });
                }

              },
              (err) => {
                loading.close();
                this.$notify.error({
                  message: err.message,
                  title: "提示",
                });
              }
            );
          } else {
            return false;
          }
        });
      },
      //客户模糊查询联想的接口
      find(e) {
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
      changeGroup() {
        if (this.is_customer_group == true) {
          this.customer_group_id = ''
        } else {
          this.ruleForm.name = ''
          this.customerId = ''
          this.ruleForm.jiesuan = ''
          this.ruleForm.invoice = ''
          this.ruleForm.payment_type = ''
          this.ruleForm.saleman_id = ''
          this.ruleForm.saleman_name = ''
          this.ruleForm.address = ''
        }
      },
      pointCustomers() {
        let obj = {};
        obj = this.customer_group.find(item => {
          return item.customer_id === this.customer_group_id;
        });
        if (obj.detail != null) {
          this.ruleForm.jiesuan = obj.detail.pay_type == "月结" ? '2' : '1'
          this.ruleForm.invoice = obj.detail.invoice_type
          this.ruleForm.payment_type = obj.detail.payment_type == null ? '' : obj.detail.payment_type * 1
          this.ruleForm.saleman_id = obj.detail.saleman;
          var query = {
            admin_id: this.ruleForm.saleman_id,
          };
          this.$fetchs("api/pcadmin/admin/detail?" + this.encode(query)).then(res => {
            if (res.data == null) {
              this.ruleForm.saleman_name = ''
            } else {
              this.ruleForm.saleman_name = res.data.username
            }
          });
        } else {
          this.ruleForm.jiesuan = "1"
          this.ruleForm.invoice = "0"
          this.ruleForm.saleman_id = ""
          this.ruleForm.saleman_name = ''
          this.ruleForm.payment_type = 1
        }
        this.$fetchs("/api/service/customer/deparments/" + this.customer_group_id).then(
          (res) => {

            if (res.success == true) {
              // 部门的数据
              this.returnSection = res.data;
              this.ruleForm.bumenname = res.data[0].name;
              this.ruleForm.bumenid = res.data[0].c_department_id;
              if(this.ruleForm.name == '军队自行采购'){
                this.ruleForm.user = ''
                this.returnEmployee = []
                return
              }
              var user = {
                limit: 50,
                page: 1,
                department_id: this.ruleForm.bumenid,
                customer_id: this.customer_group_id,
              };
              this.$fetchs(
                "/api/service/customer/employees?" + this.encode(user)
              ).then((res) => {
                if (res.length !== 0) {
                  // 联系人的数据
                  this.returnEmployee = res.data;
                  this.ruleForm.user = res.data[0].c_employee_id;
                  this.ruleForm.phone = res.data[0].mobile_phone;
                  this.ruleForm.address = res.data[0].employee_address;
                } else {
                  this.returnEmployee = [];
                }
              });
            } else {
              this.returnSection = [];
            }
          }
        );
      },
      // 点击模糊查询结果
      pointCustomer(item) {
        this.disFlag = false;
        this.customerId = item.customer_id;
        this.ruleForm.name = item.full_name;
        this.customerFlag = false;
        this.is_open_group = item.is_open_group
        this.is_customer_group = false
        this.customer_group_id = ''
        this.customer_group = []
        if (this.is_open_group == 2) {
          this.$fetchs("/api/service/customer/groupCustomerIndex/" + item.customer_id).then(
            (res) => {
              this.customer_group = res
            }
          );
        }
        if (item.detail != null) {
          this.ruleForm.jiesuan = item.detail.pay_type == "月结" ? '2' : '1'
          this.ruleForm.invoice = item.detail.invoice_type
          this.ruleForm.payment_type = item.detail.payment_type == null ? '' : item.detail.payment_type * 1
          this.ruleForm.saleman_id = item.detail.saleman;
          var query = {
            admin_id: this.ruleForm.saleman_id,
          };
          this.$fetchs("api/pcadmin/admin/detail?" + this.encode(query)).then(res => {
            if (res.data == null) {
              this.ruleForm.saleman_name = ''
            } else {
              this.ruleForm.saleman_name = res.data.username
            }
          });
        } else {
          this.ruleForm.jiesuan = "1"
          this.ruleForm.invoice = "0"
          this.ruleForm.saleman_id = ""
          this.ruleForm.saleman_name = ''
          this.ruleForm.payment_type = 1
        }

        this.$fetchs("/api/service/customer/deparments/" + item.customer_id).then(
          (res) => {

            if (res.success == true) {
              // 部门的数据
              this.returnSection = res.data;
              this.ruleForm.bumenname = res.data[0].name;
              this.ruleForm.bumenid = res.data[0].c_department_id;
              if(this.ruleForm.name == '军队自行采购'){
                this.ruleForm.user = ''
                this.returnEmployee = []
                return
              }
              var user = {
                limit: 50,
                page: 1,
                department_id: this.ruleForm.bumenid,
                customer_id: this.customerId,
              };
              this.$fetchs(
                "/api/service/customer/employees?" + this.encode(user)
              ).then((res) => {
                if (res.length !== 0) {
                  // 联系人的数据
                  this.returnEmployee = res.data;
                  this.ruleForm.user = res.data[0].c_employee_id

                } else {
                  this.returnEmployee = [];
                }
              });
            } else {
              this.returnSection = [];
            }
          }
        );
      },
      //点击部门的时候那个联想框的关闭与否
      showTree() {
        this.departFlag = true;
      },
      showTrees() {
        this.departFlag = true;
      },
      filterNode(value, data) {
        if (!value) return true;
        return data.name.indexOf(value) !== -1;
      },
      //点击部门出现联想，然后渲染到输入框里
      handleNodeClick(data) {

        this.ruleForm.bumenname = data.name;
        this.ruleForm.bumenid = data.c_department_id;
        this.filterText = data.name;
        this.departFlag = false;
        if(this.ruleForm.name == '军队自行采购'){
          this.ruleForm.user = ''
          this.returnEmployee = []
          return
        }
        var user = {
          limit: 50,
          page: 1,
          department_id: this.ruleForm.bumenid,
          customer_id: this.is_customer_group == true ? this.customer_group_id : this.customerId,
        };
        this.$fetchs("/api/service/customer/employees?" + this.encode(user)).then(
          (res) => {
            if (res.length !== 0) {
              // 联系人的数据
              this.returnEmployee = res.data;
              this.ruleForm.user = res.data[0].c_employee_id;
              this.ruleForm.phone = res.data[0].mobile_phone;
              this.ruleForm.address = res.data[0].employee_address;
            } else {
              this.returnEmployee = [];
            }
          }
        );
      },
      //  改变联系人,电话和地址
      chooseLink() {
        for (var i = 0; i < this.returnEmployee.length; i++) {
          if (this.ruleForm.user == this.returnEmployee[i].c_employee_id) {
            this.ruleForm.phone = this.returnEmployee[i].mobile_phone;
            if (this.returnEmployee[i].default_address) {
              this.ruleForm.address = this.returnEmployee[i].default_address;
              this.receiver = this.returnEmployee[i].user_name;
            } else {
              if (this.returnEmployee[i].employee_address) {
                if (this.returnEmployee[i].employee_address == " ") {
                  this.ruleForm.address = this.returnEmployee[i].company_address;
                  this.receiver = this.returnEmployee[i].username;
                } else {
                  this.ruleForm.address = this.returnEmployee[i].employee_address;
                  this.receiver = this.returnEmployee[i].username;
                }
              } else {
                this.ruleForm.address = this.returnEmployee[i].company_address;
                this.receiver = this.returnEmployee[i].username;
              }
            }
          }
        }
      },
      //提示用户要先选择客户才能查询商品
      finds(row) {
        row.flag = false;
        this.chooseGood = row;
        var good = {
          name: row.name,
          // customer_id: this.customerId,
          // type: "all",
          // pattren: this.ruleForm.mode,
          // source: "self",
        };
        this.$fetchs("/api/service/good/goods?name=" + row.name).then((res) => {
          if (res.length !== 0) {
            this.returnGood = res;
            row.flag = true;
          } else {
            this.returnGood = [];
            row.flag = false;
          }
        });
      },
      //出现商品点击的每一项
      pointGood(item) {
        for (var i = 0; i < this.tableData.length; i++) {
          if (this.tableData[i].goods_id == item.goods_id) {
            this.$notify.error({
              title: "提示",
              message: "有重复商品",
            });
            return;
          }
        }
        if (item.duty == "" || item.duty == null || item.duty == "0") {
          this.$notify.error({
            title: "提示",
            message: "商品未配置税收编码，不能添加",
          });
        } else if (item.tax_rate == null || item.tax_rate == "") {
          this.$notify.error({
            title: "提示",
            message: "商品未配置税率，不能添加",
          });
        } else {
          this.chooseGood.name = item.full_name;
          this.chooseGood.goods_id = item.goods_id;
          this.chooseGood.flag = false;
          this.chooseGood.sku = item.sku;
          this.chooseGood.count = 1;
          this.chooseGood.price = 0;
          this.chooseGood.unit = item.unit;
          this.chooseGood.amount = 0;
          this.chooseGood.invoice_name = item.full_name
          this.chooseGood.invoice_cate = item.cate_id
          this.chooseGood.invoice_cate_name = item.category_one.cate_name
          this.chooseGood.invoice_unit = item.unit;
          this.chooseGood.invoice_model = item.model;
          this.totals();
        }
      },
      pointGoods(item) {
        console.log(item.goods_name)
        for (var i = 0; i < this.tableData.length; i++) {
          if (this.tableData[i].goods_id == item.goods_id) {
            this.$notify.error({
              title: "提示",
              message: "有重复商品",
            });
            return;
          }
        }
        if (item.duty == "" || item.duty == null || item.duty == "0") {
          this.$notify.error({
            title: "提示",
            message: "商品未配置税收编码，不能添加",
          });
        } else if (item.tax_rate == null || item.tax_rate == "") {
          this.$notify.error({
            title: "提示",
            message: "商品未配置税率，不能添加",
          });
        } else {
          this.chooseGood.name = item.goods_name;
          this.chooseGood.goods_id = item.goods_id;
          this.chooseGood.flag = false;
          this.chooseGood.sku = item.sku;
          this.chooseGood.count = 1;
          this.chooseGood.price = 0;
          this.chooseGood.unit = item.unit;
          this.chooseGood.amount = 0;
          this.chooseGood.invoice_name = item.goods_name;
          this.chooseGood.invoice_cate = item.cate_id;
          this.chooseGood.invoice_cate_name = item.cate_name;
          this.chooseGood.invoice_unit = item.unit;
          this.chooseGood.invoice_model = item.model;
          this.totals();
        }
      },
      // 表格添加/删除操作
      handleEdit(index, row) {},
      handleDelete(index, row) {},
      del(row, index) {
        if (row.item_id != undefined) {
          this.del_goods.push({
            item_id: row.item_id
          });
          this.tableData.splice(index, 1);
        } else {
          this.tableData.splice(index, 1);
        }
        this.totals();
        if (this.tableData.length == 0) {
          this.tableData.push({
            goods_id: "",
            name: "",
            unit: "",
            price: "",
            // inventory: "",
            count: "",
            // total_pri_mode: 0,
            amount: "",
            // in_remark: "",
            // goods_remark: "",
            // is_gift: false,
            invoice_name: "",
            invoice_unit: "",
            invoice_model: "",
            invoice_cate: "",
            invoice_cate_name: "",
            flag: false,
            sku: ''
          });
        }
      },
      mod1(row) {
        var reg = /^(\+|-)?([1-9][0-9]*(\.\d+)?|(0\.(?!0+$)\d+))$/;
        if (reg.test(row.price)) {
          row.amount = this.fixed(row.price * row.count);
          row.is_mod = true;
        } else {
          row.price = 1;
          row.amount = this.fixed(row.price * row.count);
          row.is_mod = true;
        }
        this.totals();
      },
      mod2(row) {
        var reg = /^([1-9][0-9]*(\.\d+)?|(0\.(?!0+$)\d+))$/;
        if (reg.test(row.count)) {
          row.amount = this.fixed(row.price * row.count);
          row.is_mod = true;
        } else {
          row.count = 1;
          row.amount = this.fixed(row.price * row.count);
          row.is_mod = true;
        }
        this.totals();
      },
      isMod(row) {
        row.is_mod = true;
      },
      totals() {
        this.totalAmount = 0;
        this.totalCount = 0;
        for (var i = 0; i < this.tableData.length; i++) {
          if (this.tableData[i].goods_id == "") {} else {
            this.totalAmount += this.tableData[i].amount * 1;
            this.totalCount += 1
          }
        }
        this.totalAmount = this.fixed(this.totalAmount * 1)
      },
    },

    created() {
      this.$fetchs("/api/common/period/list").then(res => {
      console.log(res);
      if (res.success == "true") {
          this.expressComps = res.data;
        } else {
          this.expressComps = [];
        }
    })
      this.$fetchs(
        "api/pcadmin/order/payment/label"
      ).then((res) => {
        this.payment = res.data
      });
      this.$fetch(
        "/government-platform-list/list/1"
      ).then((res) => {
        if (res.success == "true") {
          this.platform = res.result;
        } else {
          this.platform = [];
        }
        var id = this.$route.params.id
        this.$fetchs("/api/service/order/order/" + id +
          "?include=orderItems,company,customer,customerDepartment,seller,employee,orderItems.invoicesNames,orderItems.goods,groupCustomer,orderItems.invoicesNames.cate,zcyAgreement"
          ).then((res) => {
          if (res.is_group == 0) {
            this.ruleForm.order = res.pattern
            this.ruleForm.name = res.customer.full_name
            this.customerId = res.customer_id
            this.ruleForm.bumenname = res.customerDepartment.name
            this.ruleForm.bumenid = res.department_id
            this.ruleForm.gover_id = res.gover_id == 0 ? "" : res.gover_id
            this.goverchange(this.ruleForm.gover_id)
            this.ruleForm.gp_order_num = res.gp_order_num
            this.ruleForm.agreementId = res.zcyAgreement == null ? '' : res.zcyAgreement.agreementId * 1
            this.ruleForm.bizTypeName = res.zcyAgreement == null ? '' : res.zcyAgreement.bizTypeName
            this.admin_order_num = res.admin_order_num
            var c_employee_id = res.employee == null ? '' : res.employee.c_employee_id
            if(this.ruleForm.name == '军队自行采购'){
              if(c_employee_id != ''){
                this.returnEmployee = [{
                  username:res.employee.username,
                  c_employee_id:res.employee.c_employee_id,
                }]
                this.ruleForm.user = c_employee_id
              }
            }else{
              var user = {
                limit: 50,
                page: 1,
                department_id: this.ruleForm.bumenid,
                customer_id: this.customerId,
              };
              this.$fetchs(
                "/api/service/customer/employees?" + this.encode(user)
              ).then((res) => {
                if (res.length !== 0) {
                  // 联系人的数据
                  this.returnEmployee = res.data;
                  this.ruleForm.user = c_employee_id

                } else {
                  this.returnEmployee = [];
                }
              });
            }
          } else {
            this.is_open_group = 2
            this.is_customer_group = true
            this.ruleForm.order = res.pattern
            this.ruleForm.name = res.groupCustomer.full_name
            this.customerId = res.group_customer_id
            var customer_group_id = res.customer_id
            this.ruleForm.bumenname = res.customerDepartment.name
            this.ruleForm.bumenid = res.department_id
            this.ruleForm.gover_id = res.gover_id == 0 ? "" : res.gover_id
            this.goverchange(this.ruleForm.gover_id)
            this.ruleForm.gp_order_num = res.gp_order_num
            this.ruleForm.agreementId = res.zcyAgreement.agreementId * 1
            this.ruleForm.bizTypeName = res.zcyAgreement.bizTypeName
            var c_employee_id = res.employee == null ? '' : res.employee.c_employee_id
            this.$fetchs("/api/service/customer/groupCustomerIndex/" + res.groupCustomer.customer_id).then(
              (res) => {
                this.customer_group = res
                this.customer_group_id = customer_group_id
              }
            );
            if(this.ruleForm.name == '军队自行采购'){
              if(c_employee_id != ''){
                this.returnEmployee = [{
                  username:res.employee.username,
                  c_employee_id:res.employee.c_employee_id,
                }]
                this.ruleForm.user = c_employee_id
              }
            }else{
              var user = {
                limit: 50,
                page: 1,
                department_id: this.ruleForm.bumenid,
                customer_id: customer_group_id,
              };
              this.$fetchs(
                "/api/service/customer/employees?" + this.encode(user)
              ).then((res) => {
                if (res.length !== 0) {
                  // 联系人的数据
                  this.returnEmployee = res.data;
                  this.ruleForm.user = c_employee_id

                } else {
                  this.returnEmployee = [];
                }
              });
            }
          }
          this.ruleForm.phone = res.phone
          this.ruleForm.jiesuan = res.pay_type
          this.ruleForm.invoice = res.invoice_type.toString()
          this.ruleForm.payment_type = res.payment_type == null ? '' : res.payment_type * 1
          this.ruleForm.saleman_id = res.seller == null ? '' : res.seller.admin_id
          this.ruleForm.saleman_name = res.seller == null ? '' : res.seller.username
          this.ruleForm.address = res.address
          this.ruleForm.remark = res.remark
          this.ruleForm.payment_label = res.payment_label == 0 ? null : res.payment_label
          this.ruleForm.customer_designation = res.customer_designation
          var table = res.orderItems.data
          if (table.length == 0) {

          } else {
            this.tableData = []
            for (var i = 0; i < table.length; i++) {
              this.tableData.push({
                goods_id: table[i].goods_id.toString(),
                name: table[i].goods ? table[i].goods.goods_name : table[i].good_name,
                unit: table[i].unit,
                price: table[i].price,
                // inventory: "",
                count: table[i].count * 1,
                // total_pri_mode: 0,
                amount: this.fixed(table[i].price * table[i].count),
                // in_remark: table[i].in_remark,
                // goods_remark: table[i].goods_remark,
                // is_gift: table[i].is_gift,
                item_id: table[i].item_id,
                invoice_name: table[i].invoicesNames == null ? '' : table[i].invoicesNames.invoice_name,
                invoice_unit: table[i].invoicesNames == null ? '' : table[i].invoicesNames.invoice_unit,
                invoice_model: table[i].invoicesNames == null ? '' : table[i].invoicesNames.invoice_model,
                invoice_cate: table[i].invoicesNames == null ? '' : table[i].invoicesNames.invoice_cate,
                invoice_cate_name: table[i].invoicesNames == null ? '' : table[i].invoicesNames.cate == null ? '' : table[i].invoicesNames.cate.cate_name,
                flag: false,
                is_mod: false,
                sku: table[i].goods == null ? '' : table[i].goods.sku
              });
            }
            this.totals()
          }
        });
      });
      this.$postss("/api/zcy/product/agreement/get").then((res) => {
        if (res.status_code == 200) {
          this.agreement = res.data
        } else {
          this.agreement = []
        }
      });
    },
    watch: {
      //监听部门那个树
      filterText(val) {
        this.$refs.tree2.filter(val);
      },
    },
  };
</script>
<style lang="less" scoped>
  //表单浮动样式
  .floatLeft {
    width: 33.333%;
    padding: 0 20px;
    float: left;
    position: relative;
  }

  .wid100 {
    width: 100%;
  }

  .creatorder {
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
    margin-left: 20px;
  }

  // 基本信息部分
  .search-box {
    width: 100%;
    background-color: #fff;
    margin-top: 20px;
    margin-bottom: 30px;
    // overflow: hidden;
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

    >label {
      margin-left: 15px;
      font-size: 14px;
    }
  }

  // 图标的flex
  .icon-buju {
    display: flex;
    justify-content: space-between;
    cursor: pointer;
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
    margin: 30px 0 20px 0;
    width: 100px;
    height: 30px;
    background-color: #1943a9;
    color: #fff;
    text-align: center;
    line-height: 30px;
    cursor: pointer;
  }

  .font {
    font-size: 14px;
  }

  // 底部订单明细
  .foot-box {
    width: 100%;
    height: 452px;
    background-color: #fff;
  }

  .foot-boxs {
    width: 100%;
    height: 100%;
    background: white;
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;
  }

  .quanpingicon {
    width: 22px;
    height: 22px;
    font-size: 26px;
    color: #646565;
  }

  // 提交订单
  .submitorder {
    width: 120px;
    height: 32px;
    background-color: #1A43A9;
    color: #fff;
    text-align: center;
    line-height: 30px;
    cursor: pointer;
    font-size: 14px;
    float: center;
    margin: 10px;
    display: inline-block;
  }

  .total {
    height: 32px;
    line-height: 30px;
    font-size: 14px;
    float: left;
    margin: 10px;
    display: inline-block;

    label {
      color: #1a43a9;
      font-size: 16px;
      margin-right: 15px;
    }
  }

  // 图标样式
  .icon-daoru {
    width: 22px;
    height: 22px;
    font-size: 12px;
    margin-right: 15px;
  }

  .icon-quanping1 {
    width: 22px;
    height: 22px;
    font-size: 12px;
  }

  // 弹窗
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

      .top {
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
      }
    }

    .mains {
      width: 400px;
      height: 200px;
      background: white;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 101;
      padding: 10px;
      border-radius: 2px;

      .top {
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
      }
    }
  }

  .lianjie {
    font-size: 12px;
    text-align: center;
  }

  .xuxian {
    width: 792px;
    height: 300px;
    border: 1px dashed #ccc;
    margin: 15px auto;
    // display: flex;
    // justify-content: space-around;
    // align-items: center;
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

  // 部门树样式
  .tree {
    position: absolute;
    left: 0;
    top: 30px;
    z-index: 99;
    // width: 100%;
    // border: 1px solid #eaeaea;
  }

  .tree2 {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 99;
    width: 200px;
    // border: 1px solid #eaeaea;
  }

  .demo-ruleForm {
    position: relative;
    // margin-top: 20px;
  }

  // 商品点击的每一项的样式
  .goodList {
    background: white;
    z-index: 999;

    ul {
      list-style: none;
      max-height: 502px;
      overflow: hidden;

      li {
        width: 500px;
        height: 25px;
        line-height: 25px;
        text-indent: 10px;
        font-size: 12px;
        background-color: white;
        overflow: hidden;
      }

      li:hover {
        background-color: #eaf4fe;
        color: #2585eb;
        cursor: pointer;
      }
    }
  }
</style>

<style lang="less">
  .creatorder .shou-input .el-input__inner {
    background-color: #eaedf4;
    border: 1px solid #fff;
  }

  .creatorder .all-input .el-input__inner {
    background-color: #eaedf4;
    border: 1px solid #fff;
    // width: 220px;
  }

  .creatorder .row-bg {
    padding: 6px 0;
  }

  .creatorder .grid-content label {
    text-align-last: right;
  }

  .creatorder .el-button--danger {
    background-color: #fff;
    border-color: #fff;
  }

  .creatorder .el-button--primary {
    border-color: #fff;
  }

  .creatorder .el-upload--text {
    margin: 50px 0 0 225px;
  }

  .creatorder .el-upload__tip {
    margin-left: 222px;
  }
</style>
<style lang="less">
  .el-tree-node__expand-icon+span::before {
    display: inline-block;
    height: 18px;
    width: 18px;
    vertical-align: text-bottom;
  }

  .el-tree-node__content {
    .el-tree-node__expand-icon+span::before {
      content: url(../../../img/folder.png);
    }
  }

  .el-tree-node__children {
    .is-leaf+span::before {
      content: url(../../../img/Paper.png);
    }
  }

  .el-tree-node__label {
    line-height: 20px;
  }
</style>