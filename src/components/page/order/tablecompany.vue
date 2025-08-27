<template>
  <div class="tablecompany">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">订单管理 / </span>
      <span> {{ TEXT.company_name_short }}采购单</span>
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
              <el-form ref="form" label-width="110px">
                <el-form-item label="销售单号：">
                  <el-input v-model="admin_order_num" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple-light">
              <!-- 第二个表单框 -->
              <el-form ref="form" label-width="110px">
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
              <el-form ref="form" label-width="110px">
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
          <el-row type="flex" class="row-bg" justify="space-around">
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第一个表单框 -->
                <el-form ref="form" label-width="110px">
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
                <el-form ref="form" label-width="110px">
                  <el-form-item label="订单类型：">
                    <el-select v-model="order_type" class="wid100" clearable>
                      <el-option value="1" label="销售开单"></el-option>
                      <!-- <el-option value="2" label="销售退单"></el-option>
                    <el-option value="3" label="供应商直发"></el-option>
                    <el-option value="4" label="总部分配"></el-option>
                    <el-option value="5" label="领用单"></el-option>
                    <el-option value="6" label="赠品"></el-option> -->
                    </el-select>
                  </el-form-item>
                </el-form>
                <!-- 第二个表单框 -->
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第三个表单框 -->
                <el-form ref="form" label-width="110px">
                  <el-form-item label="收款状态：">
                    <el-select v-model="pay_status" class="wid100" clearable>
                      <el-option v-for="item in opt" :key="item.value" :label="item.label" :value="item.value">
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
          <el-row type="flex" class="row-bg" justify="space-around">
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第一个表单框 -->
                <el-form ref="form" label-width="110px">
                  <el-form-item label="上传发票：">
                    <el-select v-model="is_invoiced" class="wid100" clearable>
                      <el-option v-for="item in opts" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
            <!-- <el-col :span="8">
              <div class="grid-content bg-purple-light">
                <el-form ref="form" label-width="110px">
                  <el-form-item label="创建人：">
                    <el-input v-model="username"></el-input>
                  </el-form-item>
                </el-form>
              </div>
            </el-col> -->
            <el-col :span="8">
              <div class="grid-content bg-purple-light">
                <!-- 第三个表单框 -->
                <el-form ref="form" label-width="110px">
                  <el-form-item label="创建日期：">
                    <el-date-picker v-model="start_date" type="date" placeholder="开始日期" style="width:50%"
                      class="choosedate"></el-date-picker>
                    <el-date-picker v-model="end_date" type="date" placeholder="结束日期" class="choosedate"
                      style="width:50%"></el-date-picker>
                  </el-form-item>
                </el-form>
                <!-- 第三个表单框 -->
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple-light">
                <el-form ref="form" label-width="110px">
                  <el-form-item label="创建人：">
                    <el-input v-model="username" clearable></el-input>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
          </el-row>
          <el-row type="flex" class="row-bg" justify="space-around">
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第一个表单框 -->
                <el-form ref="form" label-width="110px">
                  <el-form-item label="平台订单号：">
                    <el-input v-model="gp_order_num" clearable></el-input>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第一个表单框 -->
                <el-form ref="form" label-width="110px">
                  <el-form-item label="上传采购单：">
                    <el-select v-model="upload_purchase" class="wid100" clearable>
                      <!-- <el-option label="全部" value="0"></el-option> -->
                      <el-option label="未上传" value="0"></el-option>
                      <el-option label="已上传" value="1"></el-option>
                    </el-select>
                  </el-form-item>
                </el-form>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grid-content bg-purple">
                <!-- 第一个表单框 -->
                <el-form ref="form" label-width="110px">
                  <el-form-item label="合并采购金额：">
                    <el-input v-model="checking_purchase_amount" clearable></el-input>
                  </el-form-item>
                </el-form>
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
          <span class="bule-font">订单列表</span>
        </div>
        <!-- 图标 -->
        <!-- <p style="height: 36px; padding-top: 6px;">
          <svg class="icon-fuzhi" aria-hidden="true">
            <use xlink:href="#icon-fuzhi" />
          </svg>
          <svg class="icon-xiazai" aria-hidden="true">
            <use xlink:href="#icon-xiazai" />
          </svg>
        </p> -->
        <p style="height:36px;padding-top:2px">
          <!-- <svg class="icon-fuzhi" aria-hidden="true" @click="fuzhi">
            <use xlink:href="#icon-fuzhi" />
          
          </svg> -->
          <el-popover placement="left-start" style="margin:0px 5px;" trigger="hover">
            <h3 style="text-align:center">
              已选中明细 明细合计：{{ amounts }}
              <i class="el-icon-refresh" style="float:right;font-size:16px;cursor: pointer;" @click="resets"></i>
            </h3>
            <el-table :data="gridData" :height="300">
              <el-table-column width="100" property="admin_order_num" label="采购单号"></el-table-column>
              <el-table-column prop="amount" label="采购金额" width="150">
                <template slot-scope="scope">
                  <span>{{ fixed(scope.row.amount) }}</span>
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
              :type="counts == 0 ? 'primary' : 'success'" plain>已选中明细 ({{ counts }})</el-button>
          </el-popover>
          <!-- <el-button style="margin-right:10px" size="mini" type="primary" @click="handleinvoice"
            v-if="is_invoiced_flag">合并上传发票</el-button> -->
          <el-button style="margin-right:10px" size="mini" type="primary" @click="handleinvoices">合并开票</el-button>
        </p>
      </div>
      <div>
        <!-- :row-class-name="rowClassName" 
            @cell-mouse-enter="handleMouseEnter"
            @cell-mouse-leave="handleMouseLeave"  -->
        <template>
          <el-table ref="multipleTable" :data="orderList" style="width: 100%" height="540" v-loading="loading" border
            @select="handleSelectChange" @selection-change="handleSelectionChange" @select-all="handleSelectAllChange"
            :span-method="objectSpanMethod" :row-class-name="tabRowClassName" v-if="tableflag" :cell-class-name="cellcb">
            <el-table-column type="selection" width="55" :selectable="disableCheckbox"></el-table-column>
            <el-table-column prop="admin_order_num" label="采购单号" width="100" fixed="left">
              <template slot-scope="scope">
                <span style="margin-right:3px;" :class="aon(scope.row.admin_order_num)">
                  {{ scope.row.admin_order_num }}</span>
                <i style="cursor: pointer;" v-if="scope.row.admin_order_num != ''"
                  class="el-icon-document-copy icon-hover-zpf" @click="documentCopy(scope.row.admin_order_num)"></i>
              </template>
            </el-table-column>
            <el-table-column prop="gp_order_num" label="关联平台订单号" width="200">
              <template slot-scope="scope">
                <span style="margin-right:3px;" :class="gon(scope.row.gp_order_num)">
                  {{ scope.row.gp_order_num }}</span>
                <i style="cursor: pointer;" v-if="scope.row.gp_order_num != ''"
                  class="el-icon-document-copy icon-hover-zpf" @click="documentCopy(scope.row.gp_order_num)"></i>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="checking_num" label="对账单号" width="100"></el-table-column> -->
            <el-table-column prop="cor_order_num" label="关联销售单号" width="100">
              <template slot-scope="scope">
                <el-button type="text" @click="todetails(scope.row)" style="margin-right:3px;">
                  {{ scope.row.cor_order_num }}</el-button>
                <i style="cursor: pointer;" v-if="scope.row.cor_order_num != ''"
                  class="el-icon-document-copy icon-hover-zpf" @click="documentCopy(scope.row.cor_order_num)"></i>
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="采购金额" width="100" show-overflow-tooltip>
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.amount * 1) }} </span>
                <el-popover placement="top-start" title="提示" width="200" v-if="scope.row.amount == 0" trigger="hover"
                  :content="TEXT.company_name_short + '未配置'">
                  <el-button icon="el-icon-question" type="text" slot="reference" style="font-size:16px"></el-button>
                </el-popover>
              </template>
            </el-table-column>
            <el-table-column prop="account" label="合并采购金额" width="100">
              <template slot-scope="scope">
                <span>{{ getObj(scope.row) }} </span>
              </template>
            </el-table-column>
            <el-table-column prop="pattern" label="订单模式" width="100">
              <template slot-scope="scope">
                <span>{{
                  scope.row.pattern == "cp"
                  ? "集采模式"
                  : scope.row.pattern == "gp"
                    ? "自采模式"
                    : "直供模式"
                }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="order_type_name" label="结算类型" width="100">
              <template slot-scope="scope">
                <span>{{ scope.row.pattern == "gp" ? "货款" : "销售款" }}</span>
              </template>
            </el-table-column> -->
            <el-table-column prop="customer_full_name" label="客户名称" min-width="200" show-overflow-tooltip>
            </el-table-column>
            <!-- <el-table-column prop="pay_status_name" label="收款状态" width="100">
              <template slot-scope="scope"><span
                  v-bind:class="colors(scope.row.pay_status_name)">{{scope.row.pay_status_name}}</span></template>
            </el-table-column> -->
            <el-table-column prop="is_invoiced" label="开票状态" width="100">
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
            <el-table-column prop="admin" label="审核人" width="100">
            </el-table-column>
            <el-table-column prop="remark" label="备注" width="100" show-overflow-tooltip></el-table-column>
            <el-table-column prop="add_date" label="创建时间" width="150"></el-table-column>
            <el-table-column prop="remark" label="采购单" width="160" fixed="right" key="upload_purchase"
              v-if="upload_purchase_flag">
              <template slot-scope="scope">
                <el-button size="mini" @click="purchase(scope.row)" type="text">下载采购单</el-button>
                <el-button type="text" @click="uploadOrderfile(scope.row)">上传</el-button>
                <el-button type="text" @click="check(scope.row)" v-if="scope.row.annex_type != 0">查看</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="is_invoiced_flag" label="操作" width="100" fixed="right" key="is_invoiced"
              v-if="is_invoiced_flag">
              <template slot-scope="scope">
                <el-button size="mini" type="text" @click="sc(scope.row)" :disabled="scope.row.is_invoiced == 2">上传发票
                </el-button>
                <el-button size="mini" type="text" @click="scs(scope.row)" style="margin-left: 0;">下载开票明细
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </template>
      </div>
      <!-- 分页 -->
      <div>
        <el-pagination background layout="total, prev, pager, next" :total="total" :current-page="page" :page-sizes="[10]"
          @current-change="triggerpage" @size-change="handleSizeChange"></el-pagination>
      </div>
      <!-- 分页 -->
    </div>
    <!-- 订单列表（客户）-->

    <el-dialog title="上传采购单" :visible.sync="dialogTableVisibleupload" width="600px">
      <div style="display: flex;justify-content: center;">
        <el-upload class="upload-demo" drag :data="uploadData" name="file" :show-file-list="false"
          :headers="uploadHeaders" :before-upload="beforeUpload" :on-success="fileSuccess" :on-error="fileError"
          :action="uploadAction">
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        </el-upload>
      </div>
    </el-dialog>

    <el-drawer size="80%" title="采购单凭证" :visible.sync="drawerisshow" direction="rtl">
      <div style="padding: 0 20px;">
        <div v-for="(i, index) in pdf_list" :key="index">
          <embed :src="i.url" type="application/pdf" width="90%" height="800" />
          <i class="el-icon-delete delete" @click="del(i)"></i>
        </div>
        <div v-for="(i, index) in img_list" :key="index">
          <img :src="i.url" style="width:90%" />
          <i class="el-icon-delete delete" @click="del(i)"></i>
        </div>
      </div>
    </el-drawer>
  </div>
</template>
<script>
import "../icon/iconfont.js";
export default {
  name: "tablecompany",
  data() {
    return {
      uploadData: {
        p_basic_id: "",
      },
      uploadAction:
        this.$store.state.baseUrls + "/api/service/order/certificateUpload",
      uploadHeaders: {
        Authorization: "Bearer " + sessionStorage.getItem("tokens"),
      },
      dialogTableVisibleupload: false,
      customerFlag: false, //客户搜索联想默认是关闭
      returnCustomer: [], //储存掉接口返回的客户联想的数据
      formflag: false, //控制展开收起的
      loading: true, //loading状态
      orderList: [], //储存客户列表返回的数据
      type: 2, //客户列表传1
      limit: 10, //每页条数
      page: 1, //页码
      total: 0, //分页总条数
      upload_purchase: "", // 未上传采购单
      checking_purchase_amount: "",
      gp_order_num: "",
      admin_order_num: "", //订单号
      customer_id: "", //客户id（名称）
      amount: "", //订单金额
      start_time: "", //开始时间
      end_time: "", //结束时间
      pattern: "", //	订单模式
      pay_status: "", //收款状态
      is_distribute: "", //通过状态
      is_invoiced: "", // 开票状态
      order_type: "", //订单类型
      username: "", //创建人
      start_date: "", //用户选择的开始日期
      end_date: "", //用户选择的结束日期
      ruleForm: {
        name: "",
      },
      opt: [
        {
          value: 0,
          label: "未付款",
        },
        {
          value: 1,
          label: "部分付款",
        },
        {
          value: 2,
          label: "已付款",
        },
      ], //收款状态下拉选择
      opts: [
        {
          label: "未上传",
          value: "0",
        },
        {
          label: "已上传",
          value: "2",
        },
      ], //开票状态下拉选择
      drawerisshow: false,
      pdf_list: [],
      img_list: [],
      order_id: "",
      cellIndex: -1,
      spanArr: [],
      multipleSelection: [],
      upload_purchase_flag: true,
      is_invoiced_flag: true,
      tableflag: true,
      gridData: [],
      counts: 0,
      amounts: 0,
    };
  },
  components: {},
  computed: {
    is_isolation() {
      return this.$store.state.is_isolation;
    },
    baseUrls() {
      return this.$store.state.baseUrls;
    },
  },
  beforeMount() { },
  mounted() { },
  methods: {
    aon(row) {
      if (this.admin_order_num.indexOf(row) != -1) {
        return "gl";
      } else {
        return "";
      }
    },
    gon(row) {
      if (this.gp_order_num.indexOf(row) != -1) {
        return "gl";
      } else {
        return "";
      }
    },
    resets() {
      this.$confirm("此操作将清空已选中明细, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.gridData = [];
          this.counts = 0;
          this.search();
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消清空",
          });
        });
    },
    dels(row) {
      this.delones(row);
      var count = 0;
      for (var i = 0; i < this.gridData.length; i++) {
        count += 1;
      }
      this.counts = count;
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
            if (this.gridData[i].order_id == obj.order_id) {
              flag = false;
              break;
            }
          }
          if (flag == true) {
            this.gridData.push(obj);
          } else {
          }
        }
      } else {
        this.delones(obj);
      }
      var count = 0;
      for (var i = 0; i < this.gridData.length; i++) {
        count += 1;
      }
      this.counts = count;
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    handleSelectAllChange() {
      if (this.multipleSelection.length == 0) {
        for (var i = 0; i < this.orderList.length; i++) {
          this.delones(this.orderList[i]);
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
      this.counts = count;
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
      } else {
      }
    },
    show() {
      if (this.gridData.length == 0) {
      } else {
        for (var i = 0; i < this.gridData.length; i++) {
          for (var j = 0; j < this.orderList.length; j++) {
            if (this.gridData[i].order_id == this.orderList[j].order_id) {
              this.$refs.multipleTable.toggleRowSelection(
                this.orderList[j],
                true
              );
            }
          }
        }
      }
    },
    getObj(row) {
      if (row.checking_num == "") {
        return "";
      } else {
        for (var key in this.obj) {
          if (key == row.checking_num) {
            if (this.obj[key].flag == true) {
              return row.checking_purchase_amount;
            } else {
              return "";
            }
          }
        }
      }
    },
    todetails(row) {
      sessionStorage.setItem("cor_order_num_2", row.cor_order_num);
      this.$router.push({
        path: "/statisticaltable",
      });
    },
    cellcb(row) {
      if (row.row.checking_num != "" && row.columnIndex === 0) {
        return "myCell";
      }
    },
    disableCheckbox(row, rowIndex) {
      if (row.checking_num == "") {
        return true;
      } else {
        return false;
      }
    },
    // 鼠标进入单元格
    // handleMouseEnter(row, column, cell, event) {
    //   this.orderList.forEach((item) => {
    //     if (row.order === item.order) {
    //       this.cellIndex = row.order;
    //     }
    //   })
    // },

    // 给相应的rowIndex添加类名
    // rowClassName({
    //   row,
    //   rowIndex
    // }) {
    //   let r = -1;
    //   this.orderList.forEach((item) => {
    //     if (this.cellIndex === row.order) {
    //       r = rowIndex;
    //     }
    //   });
    //   if (rowIndex === r) {
    //     return 'active';
    //   } else {
    //     return ''
    //   }
    // },
    // 鼠标离开
    // handleMouseLeave(row, column, cell, event) {
    //   this.cellIndex = -1;
    // },
    // 给相应的rowIndex添加类名
    tabRowClassName({ row, rowIndex }) {
      if (row.classStripe) {
        return "warning-row";
      }
    },
    handleData() {
      let order = 1;
      let data = this.orderList;
      for (let i = 0; i < data.length; i++) {
        if (i === 0) {
          data[i].order = order;
          data[i].classStripe = false;
        } else {
          if (
            data[i].checking_num == data[i - 1].checking_num &&
            data[i].checking_num != ""
          ) {
            data[i]["order"] = order;
            data[i].classStripe = data[i - 1].classStripe;
            // data[i]['order'] = data[i - 1]['order'] = data[i]['order']
            //   ? data[i]['order']
            //   : order;
          } else {
            order = order + 1;
            data[i]["order"] = order;
            data[i].classStripe = !data[i - 1].classStripe;
          }
        }
      }
    },
    sc(row) {
      var checking_num = row.checking_num == "" ? null : row.checking_num;
      var order_id = "";
      for (let i = 0; i < this.orderList.length; i++) {
        const element = this.orderList[i];
        if (element.order == row.order) {
          order_id += element.order_id + ",";
        }
      }
      order_id = order_id.substring(0, order_id.length - 1);
      this.$router.push({
        path: "/startinvoicess/" + order_id + "/" + checking_num,
      });
    },
    scs(row) {
      var checking_num = row.checking_num == "" ? null : row.checking_num;
      var order_id = "";
      for (let i = 0; i < this.orderList.length; i++) {
        const element = this.orderList[i];
        if (element.order == row.order) {
          order_id += element.order_id + ",";
        }
      }
      order_id = order_id.substring(0, order_id.length - 1);
      console.log(checking_num);
      console.log(order_id);
      if (checking_num == null) {
        var query = {
          order_id: order_id,
        };
        this.$confirm(
          "此操作会生成对账单，勾选订单的明细必须开在同一张发票上，请确认是否操作？",
          "提示",
          {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }
        )
          .then(() => {
            this.axios({
              method: "post",
              url:
                this.baseUrls +
                "api/service/checkingOrder/order/detail/download?" +
                this.encode(query),
              responseType: "blob",
            })
              .then((response) => {
                if (response.data.type == "application/json") {
                  var that = this;
                  let reader = new FileReader();
                  reader.readAsText(response.data, "utf-8");
                  reader.onload = function (e) {
                    let data = JSON.parse(e.target.result);
                    that.$notify.error({
                      title: "提示",
                      message: data.message,
                    });
                  };
                  return;
                } else {
                  const content = response.data;
                  const blob = new Blob([content]);
                  const temp = response.headers["content-disposition"]
                    .split(";")[2]
                    .split("''")[1];
                  const fileName = decodeURIComponent(temp);
                  if ("download" in document.createElement("a")) {
                    // 非IE下载
                    const elink = document.createElement("a");
                    elink.download = fileName;
                    elink.style.display = "none";
                    elink.href = URL.createObjectURL(blob);
                    document.body.appendChild(elink);
                    elink.click();
                    URL.revokeObjectURL(elink.href); // 释放URL 对象
                    document.body.removeChild(elink);
                    this.search();
                  } else {
                    // IE10+下载
                    navigator.msSaveBlob(blob, fileName);
                  }
                  // eslint-disable-next-line handle-callback-err
                }
              })
              .catch((error) => { });
          })
          .catch(() => {
            this.$message({
              type: "info",
              message: "已取消",
            });
          });
      } else {
        var query = {
          checking_num: checking_num,
        };
        this.axios({
          method: "post",
          url:
            this.baseUrls +
            "api/service/checkingOrder/order/detail/download?" +
            this.encode(query),
          responseType: "blob",
        })
          .then((response) => {
            if (response.data.type == "application/json") {
              var that = this;
              let reader = new FileReader();
              reader.readAsText(response.data, "utf-8");
              reader.onload = function (e) {
                let data = JSON.parse(e.target.result);
                that.$notify.error({
                  title: "提示",
                  message: data.message,
                });
              };
              return;
            } else {
              const content = response.data;
              const blob = new Blob([content]);
              const temp = response.headers["content-disposition"]
                .split(";")[2]
                .split("''")[1];
              const fileName = decodeURIComponent(temp);
              if ("download" in document.createElement("a")) {
                // 非IE下载
                const elink = document.createElement("a");
                elink.download = fileName;
                elink.style.display = "none";
                elink.href = URL.createObjectURL(blob);
                document.body.appendChild(elink);
                elink.click();
                URL.revokeObjectURL(elink.href); // 释放URL 对象
                document.body.removeChild(elink);
                this.search();
              } else {
                // IE10+下载
                navigator.msSaveBlob(blob, fileName);
              }
              // eslint-disable-next-line handle-callback-err
            }
          })
          .catch((error) => { });
      }
    },
    isAllEqual(array) {
      if (array.length > 0) {
        return !array.some(function (value, index) {
          return value !== array[0];
        });
      } else {
        return true;
      }
    },
    handleinvoice() {
      if (this.gridData.length == 0) {
        this.$notify.error({
          title: "提示",
          message: "请选择采购单",
        });
        return false;
      }
      if (this.gridData.length != 1) {
        var arr = [];
        for (let i = 0; i < this.gridData.length; i++) {
          const element = this.gridData[i];
          if (element.checking_num == "") {
            arr.push(0);
          } else {
            arr.push(1);
          }
        }
        if (this.isAllEqual(arr) == false) {
          this.$notify.error({
            title: "提示",
            message:
              "勾选采购单必须统一类型，要么都没有生成对账单，要么都生成对账单",
          });
          return false;
        }
        if (arr[0] == 0) {
          var cus = [];
          for (let i = 0; i < this.gridData.length; i++) {
            const element = this.gridData[i];
            cus.push(element.customer_id);
          }
          if (this.isAllEqual(cus) == false) {
            this.$notify.error({
              title: "提示",
              message: "勾选采购单为同一客户",
            });
            return false;
          }
        } else {
          var check = [];
          for (let i = 0; i < this.gridData.length; i++) {
            const element = this.gridData[i];
            check.push(element.checking_num);
          }
          if (this.isAllEqual(check) == false) {
            this.$notify.error({
              title: "提示",
              message: "勾选采购单为同一对账单",
            });
            return false;
          }
        }
      }
      var order_id = "";
      for (let i = 0; i < this.gridData.length; i++) {
        const element = this.gridData[i];
        order_id += element.order_id + ",";
      }
      order_id = order_id.substring(0, order_id.length - 1);
      this.gridData = [];
      this.counts = 0;
      this.$router.push({
        path: "/startinvoicess/" + order_id + "/" + null,
      });
    },
    handleinvoices() {
      if (this.gridData.length == 0) {
        this.$notify.error({
          title: "提示",
          message: "请选择采购单",
        });
        return false;
      }
      this.$confirm(
        "此操作会生成对账单，勾选订单的明细必须开在同一张发票上，请确认是否操作？",
        "提示",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      )
        .then(() => {
          var order_id = "";
          for (let i = 0; i < this.gridData.length; i++) {
            const element = this.gridData[i];
            order_id += element.order_id + ",";
          }
          order_id = order_id.substring(0, order_id.length - 1);
          var query = {
            order_id: order_id,
          };
          this.$posts(
            "/api/service/checkingOrder/checkingOrder",
            this.encode(query)
          ).then((res) => {
            if (res.success == "false") {
              this.$notify.error({
                title: "提示",
                message: res.message,
              });
            } else {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success",
              });
              this.search();
              this.gridData = [];
              this.counts = 0;
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
    },
    fileSuccess(response) {
      if (response.code == 0) {
        this.$notify.success({
          message: response.message,
        });
        this.search();
      } else {
        this.$notify.error({
          message: response.message,
        });
      }
    },
    fileError(err) {
      this.$notify.error({
        message: err.message,
      });
      this.search();
    },
    beforeUpload(file) {
      //pdf、zip、jpg、png、gif、jpeg
      let type = file.name
        .substring(file.name.lastIndexOf(".") + 1)
        .toLowerCase();
      if (file.size > 1024 * 1024 * 2) {
        this.$notify.error({
          title: "提示",
          message: "上传文件不能大于2MB",
        });
        return false;
      }
      if (
        type == "pdf" ||
        type == "jpg" ||
        type == "png" ||
        type == "gif" ||
        type == "jpeg"
      ) {
        this.dialogTableVisibleupload = false;
        return true;
      } else {
        this.$notify.error({
          title: "提示",
          message: "该文件必须是以下类型的文件：pdf、jpg、png、gif、jpeg",
        });
        return false;
      }
    },
    uploadOrderfile(row) {
      this.dialogTableVisibleupload = true;
      this.uploadData.p_basic_id = row.order_id;
    },
    purchase(row) {
      this.$router.push({
        path: "/purchaseForm/" + row.order_id + "/" + row.cor_order_id,
      });
    },
    check(row) {
      this.order_id = row.order_id;
      this.get_invoice(this.order_id);
    },
    get_invoice(id) {
      this.img_list = [];
      this.pdf_list = [];
      var query = {
        order_id: id,
      };
      this.$posts(
        "/api/service/order/seePurchaseOrderVoucher",
        this.encode(query)
      ).then((res) => {
        if (res.success == false) {
          this.$notify({
            title: "提示",
            message: res.msg,
            type: "warning",
          });
          this.drawerisshow = false;
        } else {
          var result = res.data;
          for (let i = 0; i < result.length; i++) {
            const element = result[i];
            if (element.url.toLowerCase().indexOf(".pdf") != -1) {
              this.pdf_list.push(element);
            } else {
              this.img_list.push(element);
            }
          }
          this.drawerisshow = true;
        }
      });
    },
    del(i) {
      this.$confirm("是否删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          var query = {
            annex_id: i.annex_id,
          };
          this.$posts(
            "/api/service/order/certificateUploadCancelOne",
            this.encode(query)
          ).then((res) => {
            if (res.success == false) {
              this.$notify({
                title: "提示",
                message: res.msg,
                type: "warning",
              });
            } else {
              this.$notify({
                title: "成功",
                message: res.msg,
                type: "success",
              });
              this.get_invoice(this.order_id);
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    colors(row) {
      if (row == "未付款") {
        return "red";
      }
      if ((row = "已付款")) {
        return "blue";
      }
    },
    invoicecolor(row) {
      if (row == 0) {
        return "invoicered";
      }
      if (row == 2) {
        return "invoiceblue";
      }
      if (row == 1) {
        return "invoiceccc";
      }
    },
    //判断后端返回的数据为null的情况的一个方法，取第三个参数判断
    formatType: function (row, column, cellValue) {
      if (cellValue == null) {
        return "";
      } else {
        return cellValue.username;
      }
    },
    cus_clear() {
      this.customer_id = "";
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
          type: "all",
          page: 1,
          count: 20,
          quarantine: this.$store.state.is_isolation,
        };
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
    //点击分页按钮事件，1,2,3,4那个
    triggerpage(val) {
      this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
      this.search(); //调用订单列表数据方法
    },
    handleSizeChange(val) {
      this.limit = val;
      this.page = 1;
      this.search();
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
    // 点击查询按钮
    find() {
      this.page = 1;
      this.search();
    },
    reset() {
      this.page = 1;
      this.admin_order_num = "";
      this.amount = "";
      this.customer_id = "";
      this.pattern = "";
      this.pay_status = "";
      this.is_invoiced = "";
      this.start_date = "";
      this.end_date = "";
      this.username = "";
      this.order_type = "";
      this.ruleForm.name = "";
      this.gp_order_num = "";
      this.upload_purchase = "";
      this.checking_purchase_amount = "";
      this.upload_purchase_flag = true;
      this.is_invoiced_flag = true;
      this.tableflag = false;
      this.search();
    },
    // 写一个search公共方法,用来查询用户输入的条件,重新渲染列表,分页也重新渲染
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
      // 使用正则如果this.admin_order_num存在中文逗号空格，则转换成空格符号，否则不做处理
      console.log(this.admin_order_num.replace(/[ \n，]|,,/g, ","));
      var nit = {
        // type: this.type, //必选客户列表
        page: this.page, //页码
        limit: this.limit, //每页条数
        admin_order_num: this.admin_order_num.replace(/[ \n，]|,,/g, ","), //用户输入的订单号
        amount: this.amount, //用户输入的订单金额
        customer_id: this.customer_id, //用户输入的客户名称
        pattern: this.pattern, //用户选择的订单模式
        pay_status: this.pay_status, //用户选择的收款状态
        is_invoiced: this.is_invoiced, //用户选择的开票状态
        upload_purchase: this.upload_purchase,
        checking_purchase_amount: this.checking_purchase_amount,
        username: this.username, //用户填写的创建人
        start_time: start_date, //用户输入的开始日期
        end_time: end_date, //用户输入的结束日期
        order_type: this.order_type, //用户选择的订单类型
        gp_order_num: this.gp_order_num,
      };
      this.$fetchs("/api/service/order/purchases?" + this.encode(nit)).then(
        (res) => {
          if (res.data.length != 0) {
            var result = res.data;
            this.obj = {};
            for (let i = 0; i < result.length; i++) {
              const element = result[i];
              element.account = 0;
              if (element.checking_num != "") {
                if (this.obj[element.checking_num]) {
                  var price =
                    this.obj[element.checking_num].price * 1 +
                    element.amount * 1;
                  this.obj[element.checking_num] = {
                    flag: true,
                    price: price,
                  };
                } else {
                  var price = element.amount * 1;
                  this.obj[element.checking_num] = {
                    flag: false,
                    price: price,
                  };
                }
              }
            }
            this.orderList = result;
            // 合并表格
            this.spanArr = [];
            var contactDot = 0;
            const newTabdata = this.orderList;
            this.orderList.forEach((item, index) => {
              if (index === 0) {
                this.spanArr.push(1);
              } else {
                // 遍历需要合并的名字 approval_id
                if (
                  item.checking_num === newTabdata[index - 1].checking_num &&
                  item.checking_num != ""
                ) {
                  this.spanArr[contactDot] += 1;
                  this.spanArr.push(0);
                } else {
                  contactDot = index;
                  this.spanArr.push(1);
                }
              }
            });
            this.handleData();
            this.total = res.meta.pagination.total;
            this.tableflag = true;
            this.$nextTick(function () {
              this.show();
            });
          } else {
            this.orderList = [];
          }
          this.loading = false;
        }
      );
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 0) {
        if (this.spanArr[rowIndex]) {
          return {
            rowspan: this.spanArr[rowIndex],
            colspan: 1,
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      }
      if (column.property == "is_invoiced_flag") {
        if (this.spanArr[rowIndex]) {
          return {
            rowspan: this.spanArr[rowIndex],
            colspan: 1,
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      }
      if (column.property == "account") {
        if (this.spanArr[rowIndex]) {
          return {
            rowspan: this.spanArr[rowIndex],
            colspan: 1,
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      }
    },
  },
  // 数据渲染成功后
  // created() {
  //   this.search();
  // },
  beforeRouteEnter(to, from, next) {
    next((vm) => {
      vm.upload_purchase_flag = true;
      vm.is_invoiced_flag = true;
      if (
        sessionStorage.cor_order_num_1 != "" &&
        sessionStorage.cor_order_num_1 != undefined
      ) {
        vm.page = 1;
        vm.admin_order_num = sessionStorage.cor_order_num_1;
        vm.amount = "";
        vm.customer_id = "";
        vm.pattern = "";
        vm.pay_status = "";
        vm.start_date = "";
        vm.end_date = "";
        vm.username = "";
        vm.order_type = "";
        vm.ruleForm.name = "";
        vm.gp_order_num = "";
        vm.upload_purchase = "";
        vm.checking_purchase_amount = "";
        vm.is_invoiced = "";
        sessionStorage.cor_order_num_1 = "";
      }
      if (
        sessionStorage.is_invoiced != "" &&
        sessionStorage.is_invoiced != undefined
      ) {
        vm.page = 1;
        vm.admin_order_num = "";
        vm.amount = "";
        vm.customer_id = "";
        vm.pattern = "";
        vm.pay_status = "";
        vm.start_date = "";
        vm.end_date = "";
        vm.username = "";
        vm.order_type = "";
        vm.ruleForm.name = "";
        vm.gp_order_num = "";
        vm.upload_purchase = "";
        vm.checking_purchase_amount = "";
        vm.is_invoiced = sessionStorage.is_invoiced;
        sessionStorage.is_invoiced = "";
        vm.upload_purchase_flag = false;
      }
      if (
        sessionStorage.upload_purchase != "" &&
        sessionStorage.upload_purchase != undefined
      ) {
        vm.page = 1;
        vm.admin_order_num = "";
        vm.amount = "";
        vm.customer_id = "";
        vm.pattern = "";
        vm.pay_status = "";
        vm.is_invoiced = "";
        vm.start_date = "";
        vm.end_date = "";
        vm.username = "";
        vm.order_type = "";
        vm.ruleForm.name = "";
        vm.gp_order_num = "";
        vm.checking_purchase_amount = "";
        vm.upload_purchase = sessionStorage.upload_purchase;
        sessionStorage.upload_purchase = "";
        vm.is_invoiced_flag = false;
      }
      vm.search();
    });
  },
  watch: {
    gridData(newVal, oldVal) {
      this.amounts = 0;
      if (newVal.length == 0) {
        return;
      }
      for (let i = 0; i < newVal.length; i++) {
        const element = newVal[i];
        this.amounts += element.amount * 1;
      }
      this.amounts = this.fixeds(this.amounts);
    },
  },
};
</script>
<style lang="less" scoped>
.gl {
  color: #67c23a;
  font-weight: bolder;
}

.delete {
  font-size: 30px;
  vertical-align: top;
  cursor: pointer;
  margin-left: 10px;
  color: #409eff;
}

.invoicered {
  display: inline-block;
  width: 60px;
  height: 22px;
  color: #ba2727;
  border: 1px solid #ba2727;
  text-align: center;
}

.invoiceblue {
  display: inline-block;
  width: 60px;
  height: 22px;
  color: #1a43a9;
  border: 1px solid #1a43a9;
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
  color: #ba2727;
}

.blue {
  color: #1a43a9;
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

.tablecompany {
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
}

.grid-content {
  border-radius: 4px;
  padding: 0 20px;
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
  border-radius: 4px;
  display: inline-block;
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
</style>

<style lang="less">
.tablecompany .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
}

.tablecompany .row-bg {
  padding: 6px 0;
}

.tablecompany .grid-content label {
  text-align-last: right;
}

.tablecompany .el-pagination {
  top: 95%;
}

.tablecompany .choosedate .el-input__inner {
  height: 32px;
}

.tablecompany .el-table th {
  background-color: #eaedf4;
}

.tablecompany .el-table {
  .active {
    background-color: #86c1ff !important;
    color: white;
  }
}

.tablecompany .myCell .el-checkbox__input {
  display: none;
}

.tablecompany .el-table tbody tr:hover>td {
  background: white !important;
  color: #606266;
}

.tablecompany .el-table__body tr.current-row>td.el-table__cell {
  background: white !important;
  color: #606266;
}

.tablecompany .el-table__body .el-table__row.hover-row td {
  background-color: white;
  color: #606266;
}

.tablecompany .el-table__body .warning-row {
  background: oldlace;
}

.tablecompany .el-table tbody .warning-row:hover>td {
  background: oldlace !important;
}

.tablecompany .el-table__body .warning-row.hover-row td {
  background: oldlace !important;
}
</style>
