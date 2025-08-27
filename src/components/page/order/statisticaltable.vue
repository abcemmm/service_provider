<template>
  <div class="statisticaltable">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">订单管理 / </span>
      <span> {{ TEXT.company_name_short }}销售单</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <!-- 头部创建订单小标题 -->
    <!-- 订单基本信息 -->
    <!-- v-bind:style="'height:' + (formflag == false ? '160px' : '260px')" -->
    <div class="search-box">
      <div style="padding-left:10px;border-bottom:2px solid #409eff">
        <el-radio-group v-model="radio" @change="hangdchange">
          <el-radio-button label="我提交的订单"></el-radio-button>
          <el-radio-button label="待确认"></el-radio-button>
          <el-radio-button label="待发货"></el-radio-button>
          <el-radio-button label="待开票"></el-radio-button>
          <!-- <el-radio-button label="开票中"></el-radio-button> -->
          <el-radio-button label="待收款"></el-radio-button>
          <el-radio-button label="已确认"></el-radio-button>
        </el-radio-group>
      </div>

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
        <!-- <div> -->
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
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="签收状态：">
                  <el-select v-model="platform_confirm_status" class="wid100" clearable>
                    <!-- <el-option label="全部" value="0"></el-option> -->
                    <el-option label="未签收" value="1"></el-option>
                    <el-option label="已签收" value="3"></el-option>
                  </el-select>
                </el-form-item>
              </el-form>
            </div>
          </el-col>
        </el-row>
        <!--------------------------------------- 第二排表单框 ------------------------------------------------------>

        <!---------------------------------- 第三排表单框 --------------------------------------------------->
        <el-row type="flex" class="row-bg" justify="start">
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
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="平台订单号：">
                  <el-input v-model="gp_order_num" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <!-- <el-col :span="8">
            <div class="grid-content bg-purple">
              <el-form ref="form" label-width="100px">
                <el-form-item label="审核状态：">
                  <el-select v-model="is_distribute" class="wid100" clearable>
                    <el-option label="未通过" value="0"></el-option>
                    <el-option label="已通过" value="1"></el-option>
                  </el-select>
                </el-form-item>
              </el-form>
            </div>
          </el-col> -->
          <el-col :span="8" v-if="radio != '待开票'">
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
        <!-- </div> -->
        <!--------------------------------------- 第三排表单框 ------------------------------------------------------>
        <!-- 展开收起 -->

        <el-row class="row-bg">
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="100px">
                <el-form-item label="商城订单号：">
                  <el-input v-model="user_order_num" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>

        </el-row>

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
      <div class="creatbutton reset" @click="download">
        <span class="font">导 出</span>
      </div>
      <!-- 查询按钮 -->
    </div>
    <!-- 订单基本信息 -->

    <!-- 订单列表（客户） -->
    <div class="foot-box" v-bind:style="'height:' + (630) + 'px'">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <span class="bule-font">订单列表</span>
        </div>
        <!-- 图标 -->
        <p style="height:36px;">
          <!-- <svg class="icon-fuzhi" aria-hidden="true" @click="fuzhi">
            <use xlink:href="#icon-fuzhi" />
          
          </svg> -->
          <el-button style="margin-right:10px" size="mini" @click="mod">批量修改开票信息</el-button>
          <el-button style="margin-right:10px" size="mini" type="text" @click="fuzhi">复制</el-button>
          <el-popover placement="left-start" style="margin:0px 5px;" trigger="hover">
            <h3 style="text-align:center">
              已选中明细 明细合计：{{ amounts }}
              <i class="el-icon-refresh" style="float:right;font-size:16px;cursor: pointer;" @click="resets"></i>
            </h3>
            <el-table :data="gridDatas" :height="300">
              <el-table-column width="100" property="admin_order_num" label="订单号"></el-table-column>
              <el-table-column prop="amount" label="订单金额" width="150">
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
              :type="gridDatas.length == 0 ? 'primary' : 'success'" plain>已选中明细 ({{ gridDatas.length }})</el-button>
          </el-popover>
          <el-button size="mini" type="primary" @click="CreateHt">生成合同</el-button>
          <!-- <el-button style="margin-right:10px" size="mini" type="text" @click="download">导出</el-button> -->
          <!-- <svg class="icon-xiazai" aria-hidden="true" @click="download">
            <use xlink:href="#icon-xiazai" />
          </svg> -->
        </p>
      </div>
      <div>
        <template>
          <el-table ref="multipleTable" tooltip-effect="dark" :data="orderList" style="width: 100%" :max-height="530"
            v-loading="loading" @selection-change="handleSelectionChange" @select="handleSelectChange"
            @select-all="handleSelectAllChange">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column prop="admin_order_num" label="订单号" width="100" fixed="left">
              <template slot-scope="scope">
                <el-button style="margin-right:3px;" type="text" @click="todetail(scope.row)">
                  {{ scope.row.admin_order_num }}</el-button>
                <i style="cursor: pointer;" v-if="scope.row.admin_order_num != ''"
                  class="el-icon-document-copy icon-hover-zpf" @click='documentCopy(scope.row.admin_order_num)'></i>
              </template>
            </el-table-column>
            <el-table-column prop="gp_order_num" label="平台订单号 / 平台订单状态" width="200">
              <template slot-scope="scope">
                <el-button type="text" @click="tohetong(scope.row)" v-if="scope.row.gover_id == 90 && radio != '待确认'">
                  {{ scope.row.gp_order_num == '' ? '--' : scope.row.gp_order_num }}</el-button>
                <span style="margin-right:3px;" v-else>{{ scope.row.gp_order_num == '' ? '--' :
                  scope.row.gp_order_num }}</span>
                <i style="cursor: pointer;" v-if="scope.row.gp_order_num != ''"
                  class="el-icon-document-copy icon-hover-zpf" @click='documentCopy(scope.row.gp_order_num)'></i>
                <br>
                <span v-if="scope.row.platform_order_status == 0" style="color:grey">无效订单号</span>
                <span v-if="scope.row.platform_order_status == 1" style="color:#E6A23c">待确认</span>
                <span v-if="scope.row.platform_order_status == 2" style="color:red">待发货</span>
                <span v-if="scope.row.platform_order_status == 3" style="color:#E6A23c">待支付</span>
                <span v-if="scope.row.platform_order_status == 4" style="color:blue">待收货</span>
                <span v-if="scope.row.platform_order_status == 5" style="color:#5daf34">已完成</span>
                <span v-if="scope.row.platform_order_status == 6" style="color:grey">已退货</span>
                <span v-if="scope.row.platform_order_status == 7" style="color:orange">已取消</span>
                <span v-if="scope.row.platform_order_status == 8" style="color:orange">待妥投</span>
                <span v-if="scope.row.platform_order_status == 9" style="color:grey">已废止</span>
                <span v-if="scope.row.platform_order_status == null" style="color:grey">--</span>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="platform_order_status" label="平台订单状态" width="160">
              <template slot-scope="scope">
                <span v-if="scope.row.platform_order_status == 0" style="color:grey">无效订单号</span>
                <span v-if="scope.row.platform_order_status == 1" style="color:#E6A23c">待确认</span>
                <span v-if="scope.row.platform_order_status == 2" style="color:red">待发货</span>
                <span v-if="scope.row.platform_order_status == 3" style="color:#E6A23c">待支付</span>
                <span v-if="scope.row.platform_order_status == 4" style="color:blue">待收货</span>
                <span v-if="scope.row.platform_order_status == 5" style="color:#5daf34">已完成</span>
                <span v-if="scope.row.platform_order_status == 6" style="color:grey">已退货</span>
                <span v-if="scope.row.platform_order_status == 7" style="color:orange">已取消</span>
                <span v-if="scope.row.platform_order_status == 8" style="color:orange">待妥投</span>
                <span v-if="scope.row.platform_order_status == 9" style="color:grey">已废止</span>
              </template>
            </el-table-column> -->
            <el-table-column prop="user_order_num" label="商城订单号" width="170">
              <template slot-scope="scope">
                <span style="margin-right:3px;">{{ scope.row.user_order_num }}</span>
                <i style="cursor: pointer;" v-if="scope.row.user_order_num != ''"
                  class="el-icon-document-copy icon-hover-zpf" @click='documentCopy(scope.row.user_order_num)'></i>
              </template>
            </el-table-column>
            <el-table-column prop="cor_order_num" label="关联采购单号" width="100">
              <template slot-scope="scope">
                <el-button type="text" @click="todetails(scope.row)" style="margin-right:3px;">
                  {{ scope.row.cor_order_num }}</el-button>
                <i style="cursor: pointer;" v-if="scope.row.cor_order_num != ''"
                  class="el-icon-document-copy icon-hover-zpf" @click='documentCopy(scope.row.cor_order_num)'></i>
              </template>
            </el-table-column>
            <el-table-column prop="pattern" label="订单模式" width="80">
              <template slot-scope="scope">
                <span>{{
                  scope.row.pattern == 'cp' ? "集采模式" : scope.row.pattern == 'gp' ? "自采模式" : "直供模式"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="pay_type" label="结算方式" width="80">
              <template slot-scope="scope">
                <span>{{
                  scope.row.pay_type == 1 ? "现结" : scope.row.pay_type == 2 ? "月结" : scope.row.pay_type
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="订单金额" width="100">
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.amount * 1) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="customer.full_name" label="客户名称 / 部门名称" min-width="200" show-overflow-tooltip>
              <template slot-scope="scope">
                <span>{{ scope.row.customer.full_name + (scope.row.customer_designation == '' ? '' : ' (' +
                  scope.row.customer_designation + ')') }}</span>
                <br>
                <span>{{ scope.row.customer_department == null ? '' : scope.row.customer_department.name }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="customer_department.name" label="部门名称" min-width="100" show-overflow-tooltip>
              <template slot-scope="scope">
                <span>{{ scope.row.customer_department == null ? '' : scope.row.customer_department.name }}</span>
              </template>
            </el-table-column> -->
            <!-- <el-table-column
              prop="pay_status_name"
              label="收款状态"
              width="100"
            >
             <template slot-scope="scope"><span v-bind:class="colors(scope.row.pay_status_name)">{{scope.row.pay_status_name}}</span></template>
            </el-table-column> -->
            <el-table-column prop="is_invoiced" label="开票状态与查看" width="110">
              <template slot-scope="scope">
                <!-- <span v-bind:class="invoicecolor(scope.row.is_invoiced)">{{
                  scope.row.is_invoiced == 0
                    ? "未开票"
                    : scope.row.is_invoiced == 1
                    ? "部分开票"
                    : "已开票"
                }}</span> -->
                <div v-if="scope.row.is_invoiced == 0">
                  <span class="invoicered">未开票</span>
                </div>
                <div v-else-if="scope.row.is_invoiced == 1">
                  <!-- <span class="invoiceccc">部分开票</span> -->
                  <el-button style="margin-left: 5px;" size="mini" @click="getBill(scope.row)">查看部分发票</el-button>
                </div>
                <div v-else>
                  <!-- <span class="">已开票</span> -->
                  <el-button size="mini" @click="getBill(scope.row)">查看发票</el-button>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="is_invoiced" label="发票文件下载" width="110">
              <template slot-scope="scope">
                <el-button style="margin-right:3px;" type="text" @click="getdownload(scope.row)">
                  查看</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="pattern" label="待完善开票分类" width="110">
              <template slot-scope="scope">
                <span v-bind:class="pass2(scope.row.order_invoices_names_status)">{{
                  scope.row.order_invoices_names_status == 2 ? "已完善" : scope.row.order_invoices_names_status == 1 ?
                    "待完善" :
                    "待完善"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="is_distribute" label="审核状态" width="80">
              <template slot-scope="scope">
                <span v-bind:class="pass(scope.row.is_distribute)">{{
                  scope.row.is_distribute == 0 ? "未通过" : "已通过"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="platform_delivery_status" label="发货状态" width="80" v-if="radio == '已确认'"
              key="platform_delivery_status">
              <template slot-scope="scope">
                <span v-bind:class="pass1(scope.row.platform_delivery_status)">{{
                  (scope.row.platform_delivery_status == 1 || scope.row.platform_delivery_status == 0) ? "未发货" :
                    scope.row.platform_delivery_status == 2 ? "部分发货" :
                      "已发货"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="platform_confirm_status" label="签收状态" width="80" v-if="radio == '已确认'"
              key="platform_confirm_status">
              <template slot-scope="scope">
                <span v-bind:class="pass1(scope.row.platform_confirm_status)"
                  v-if="scope.row.platform_confirm_status == 1 || scope.row.platform_confirm_status == 0">{{
                    (scope.row.platform_confirm_status == 1 || scope.row.platform_confirm_status == 0) ? "未签收" :
                      scope.row.platform_confirm_status == 2 ? "部分签收" :
                        "已签收"
                  }}</span>
                <span class="dianji" title="发货记录查看" v-bind:class="pass1(scope.row.platform_confirm_status)" v-else
                  @click="showDelivery(scope.row)">{{
                    (scope.row.platform_confirm_status == 1 || scope.row.platform_confirm_status == 0) ? "未签收" :
                      scope.row.platform_confirm_status == 2 ? "部分签收" :
                        "已签收"
                  }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="admin" label="创建人 / 创建时间" width="150">
              <template slot-scope="scope">
                <span>{{ formatType(scope.row.admin) }}</span>
                <br>
                <span>{{ scope.row.add_date }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="add_date" label="创建时间" width="150"></el-table-column> -->
            <el-table-column prop="remark" label="备注" width="100" show-overflow-tooltip></el-table-column>
            <el-table-column prop="finance_mode_company_name" label="融资方" width="150" show-overflow-tooltip
              v-if="is_finance_mode == 1"></el-table-column>
            <!-- <el-table-column prop="is_invoiced" label="退单状态" width="100">
              <template slot-scope="scope">
                <span v-bind:class="invoicecolors(scope.row.retreat_apply)">{{
                  scope.row.retreat_apply == 0
                    ? "未申请"
                    : scope.row.retreat_apply == 1
                    ? "已申请"
                    : "已驳回"
                }}</span>
              </template>
            </el-table-column> -->
            <el-table-column prop="date" label="供应商推荐" width="80" fixed="right">
              <template slot-scope="scope">
                <el-button size="mini" type="text" @click="confirmss(scope.row)"
                  v-if="scope.row.goods_quality_type == 1">查看采购</el-button>
                <span v-else>无</span>
              </template>
            </el-table-column>
            <el-table-column prop="date" v-if="radio == '待发货'" label="操作" width="100" fixed="right" key="cz1">
              <template slot-scope="scope">
                <el-button size="mini" @click="toDelivery(scope.row)"
                  :disabled="scope.row.is_distribute == 0 ? true : false" type="primary">发货</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="date" v-if="radio == '待确认'" label="操作" width="150" fixed="right" key="cz2">
              <template slot-scope="scope">
                <el-button size="mini" @click="confirm(scope.row, 1)" type="primary">确认</el-button>
                <el-button size="mini" @click="refuse(scope.row, 2)" type="danger">拒绝</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="date" v-if="radio == '待开票'" label="操作" width="100" fixed="right" key="cz3">
              <template slot-scope="scope">
                <el-button type="text" size="mini" @click="handleinvoices(scope.$index, scope.row)">申请开票
                </el-button>
              </template>
            </el-table-column>
            <el-table-column prop="date" v-if="radio == '开票中'" label="操作" width="100" fixed="right" key="cz4">
              <template slot-scope="scope">
                <el-button type="text" size="mini" @click="handleinvoices(scope.$index, scope.row)">申请开票
                </el-button>
              </template>
            </el-table-column>
            <el-table-column prop="date" v-if="radio == '我提交的订单'" label="操作" width="120" fixed="right" key="cz5">
              <template slot-scope="scope">
                <el-dropdown size="mini" split-button type="primary" v-if="scope.row.is_distribute == 0 ? true : false"
                  style="margin-right:5px" @click="handleinvoice(scope.$index, scope.row)">
                  编 辑
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item command="1" @click.native="handlerepeal(scope.row)">删 除</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </template>
            </el-table-column>

            <el-table-column prop="date" v-if="radio == '已确认'" label="操作" width="200" fixed="right" key="cz6">
              <template slot-scope="scope">
                <el-button size="mini" @click="toDelivery(scope.row)" v-if="scope.row.is_distribute == 1"
                  :type="(scope.row.platform_delivery_status == 0 || scope.row.platform_delivery_status == 1) ? '' : scope.row.platform_delivery_status == 2 ? 'primary' : 'success'"
                  :disabled="scope.row.is_distribute == 0 ? true : false">
                  {{ (scope.row.platform_delivery_status == 0 || scope.row.platform_delivery_status == 1) ? '未发货' :
                    scope.row.platform_delivery_status == 2 ? '部分发货' : '已发货' }}
                </el-button>
                <el-button @click="toDelivery(scope.row)" size="mini"
                  :type="(scope.row.platform_confirm_status == 0 || scope.row.platform_confirm_status == 1) ? '' : scope.row.platform_confirm_status == 2 ? 'primary' : 'success'">{{
                    (scope.row.platform_confirm_status == 1 || scope.row.platform_confirm_status == 0) ? "待签收" :
                      scope.row.platform_confirm_status == 2 ? "部分签收" :
                        "已签收"
                  }}</el-button>
              </template>
            </el-table-column>
          </el-table>
        </template>
      </div>
      <!-- 分页 -->
      <div>
        <el-pagination background layout="total, prev, pager, next" :total="total" :current-page="page"
          @current-change="triggerpage"></el-pagination>
      </div>
      <!-- 分页 -->
    </div>
    <!-- 订单列表（客户）-->
    <!-- 是否申请退单弹窗 -->
    <div class="goinvoice" v-if="retreatflag">
      <div class="main">
        <div class="top">
          <span>是否申请退单操作？</span>
        </div>
        <div class="bottom">
          <el-button size="small" type="primary" class="no" @click="retreatflag = false">否</el-button>
          <el-button size="small" type="primary" class="sure" @click="goretreat">是</el-button>
        </div>
      </div>
    </div>
    <!-- end 是否申请退单弹窗  -->
    <el-drawer size='60%' title="发票" :visible.sync="drawerisshow" direction="rtl">
      <div style="padding: 0 20px;">
        <div v-for="(i, index) in pdf_list" :key="index" @click="viewMaxImg()">
          <embed :src="i.local_pdf_url" type="application/pdf" width=90% height=800>
        </div>
        <div v-for="(i, index) in img_list" :key="index">
          <img :src="i.local_pdf_url" style="width:90%">
        </div>
      </div>
    </el-drawer>

    <!-- 签收状态点击弹窗 -->
    <el-drawer title="收货记录" :visible.sync="Deliverystatus" direction="rtl" size="70%">
      <el-table :data="tableData" v-loading="loadings" :style="{ height: (bodyHeight - 45) + 'px' }">
        <el-table-column type="index" label="序号" width="55">
        </el-table-column>
        <el-table-column prop="company_name" label="公司名称" min-width="200" show-overflow-tooltip>
        </el-table-column>
        <el-table-column prop="admin.username" label="创建人" width="100" align="center">
        </el-table-column>
        <el-table-column prop="type" label="类型">
          <template slot-scope="scope">
            <span>{{ scope.row.type == 1 ? "自运" : "第三方" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="创建日期">
          <template slot-scope="scope">
            <span>{{ timestampToTime2(scope.row.add_date) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="签收单">
          <template slot-scope="scope">
            <el-button type="text" @click="check(scope.row)"
              v-if="scope.row.confirm_img != null && scope.row.confirm_img != ''">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-drawer>
    <el-dialog title="查看图片" :visible.sync="dialogTableVisibles" width="500px" @close="dialogclose">
      <img :src="img" style="width:100%">
    </el-dialog>

    <el-dialog title="确认订单" :visible.sync="dialogTableVisible" width="1200px">
      <el-table :data="gridData" height="300">
        <el-table-column property="name" label="商品名称"></el-table-column>
        <el-table-column property="goods.sku" label="商品编号"></el-table-column>
        <el-table-column property="unit" label="单位"></el-table-column>
        <el-table-column property="price" label="单价"></el-table-column>
        <el-table-column property="count" label="数量"></el-table-column>
        <el-table-column property="amount" label="商品总价"></el-table-column>
        <el-table-column property="address" :label="TEXT.company_name_short + '集采供应商推荐'">
          <template slot-scope="scope">
            <span v-if="scope.row.goods_quality == null"></span>
            <span v-else style="color:#409eff">{{ '惠通佰嘉 单价:' + scope.row.goods_quality.price }}</span>
          </template>
        </el-table-column>
      </el-table>
      <p style="line-height:30px;font-size:15px;text-align:center">现在是待确认订单状态，是否确认订单？</p>
      <div slot="footer" class="dialog-footer" style="text-align:center">
        <el-button type="primary" @click="confirms(1)" style="width: 70px;">是</el-button>
        <el-button @click="dialogTableVisible = false" style="width: 70px;">否</el-button>
      </div>
    </el-dialog>

    <el-dialog title="合同信息新建" :visible.sync="htDialog" width="550px">
      <el-form ref="htForm" :model="htForm" label-width="130px" :rules="htrules">
        <el-form-item label="公司名称: " prop="company_name">
          <el-input v-model="htForm.company_name"></el-input>
        </el-form-item>
        <el-form-item label="联系人: " prop="contact_person">
          <el-input v-model="htForm.contact_person"></el-input>
        </el-form-item>
        <el-form-item label="电话号码: " prop="phone_number">
          <el-input v-model="htForm.phone_number"></el-input>
        </el-form-item>
        <el-form-item label="手机: " prop="mobile_phone">
          <el-input v-model="htForm.mobile_phone"></el-input>
        </el-form-item>
        <el-form-item label="开户银行: " prop="opening_Bank">
          <el-input v-model="htForm.opening_Bank"></el-input>
        </el-form-item>
        <el-form-item label="账户: " prop="account">
          <el-input v-model="htForm.account"></el-input>
        </el-form-item>
        <el-form-item label="税号: " prop="tax_id">
          <el-input v-model="htForm.tax_id"></el-input>
        </el-form-item>
        <el-form-item label="地址: " prop="address">
          <el-input v-model="htForm.address"></el-input>
        </el-form-item>
        <el-form-item label="合同日期: " prop="date">
          <el-date-picker v-model="htForm.date" type="month" placeholder="选择月" style="width: 100%;">
          </el-date-picker>
        </el-form-item>
        <!-- <el-form-item label="是否设为默认信息: ">
          <el-switch v-model="htForm.is_default" active-value="2" inactive-value="1"></el-switch>
        </el-form-item> -->
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="htDialog = false">取 消</el-button>
        <el-button type="primary" @click="htDialogSure('htForm')">确 定</el-button>
      </span>
    </el-dialog>
    <el-drawer size="80%" title="合同信息确认" :visible.sync="htDrawer" direction="rtl">
      <div style="padding: 0 20px;">
        <div>
          <el-button type="primary" size="mini" @click="newHt">新建</el-button>
        </div>
        <el-table style="width: 100%" :data="httableData" v-loading="htloading">
          <el-table-column prop="id" label="公司名称">
            <template slot-scope="scope">
              <el-input v-if="scope.row.isedit" v-model="scope.row.company_name"></el-input>
              <span v-else>{{ scope.row.company_name }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="contact_person" label="联系人">
            <template slot-scope="scope">
              <el-input v-if="scope.row.isedit" v-model="scope.row.contact_person"></el-input>
              <span v-else>{{ scope.row.contact_person }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="phone_number" label="电话号码">
            <template slot-scope="scope">
              <el-input v-if="scope.row.isedit" v-model="scope.row.phone_number"></el-input>
              <span v-else>{{ scope.row.phone_number }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="mobile_phone" label="手机">
            <template slot-scope="scope">
              <el-input v-if="scope.row.isedit" v-model="scope.row.mobile_phone"></el-input>
              <span v-else>{{ scope.row.mobile_phone }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="opening_Bank" label="开户银行">
            <template slot-scope="scope">
              <el-input v-if="scope.row.isedit" v-model="scope.row.opening_Bank"></el-input>
              <span v-else>{{ scope.row.opening_Bank }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="account" label="账户">
            <template slot-scope="scope">
              <el-input v-if="scope.row.isedit" v-model="scope.row.account"></el-input>
              <span v-else>{{ scope.row.account }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="tax_id" label="税号">
            <template slot-scope="scope">
              <el-input v-if="scope.row.isedit" v-model="scope.row.tax_id"></el-input>
              <span v-else>{{ scope.row.tax_id }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="address" label="地址">
            <template slot-scope="scope">
              <el-input v-if="scope.row.isedit" v-model="scope.row.address"></el-input>
              <span v-else>{{ scope.row.address }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="number" label="合同编号">
            <template slot-scope="scope">
              <el-input v-if="scope.row.isedit" v-model="scope.row.number"></el-input>
              <span v-else>{{ scope.row.number }}</span>
            </template>
          </el-table-column>
          <!-- <el-table-column prop="mobile" label="是否设为默认信息">
            <template slot-scope="scope">
              <el-switch v-model="scope.row.is_default" :active-value="2" :inactive-value="1"
                @change="switchChange(scope.row)"></el-switch>
            </template>
          </el-table-column> -->
          <el-table-column label="操作" width="160px" fixed="right">
            <template slot-scope="scope">
              <!-- <el-button type="text" size="mini" @click="edit(scope.row)" v-if="!scope.row.isedit">编辑</el-button> -->
              <!-- <el-button type="text" size="mini" @click="htsure(scope.row)" v-else>保存</el-button> -->
              <el-button type="text" size="mini" @click="htdelete(scope.row)">删除</el-button>
              <el-button type="text" size="mini" @click="ToHt(scope.row)">生成合同</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-drawer>
    <!-- 发票文件下载 -->
    <el-drawer title="发票文件" :visible.sync="fpDrawer" size="850px">
      <el-table v-loading="fploading" :data="fpFileData" align="center">
        <el-table-column prop="file_type" width="180" label="文件类型"></el-table-column>
        <el-table-column prop="testing_img" show-overflow-tooltip label="文件地址"></el-table-column>
        <el-table-column fixed="right" label="操作" width="100">
          <template slot-scope="scope">
            <el-button @click="downloadFP(scope.row)" type="text" size="small">下载</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-drawer>
  </div>
</template>
<script>
import "../icon/iconfont.js";
export default {
  name: "statisticaltable",
  data() {
    return {
      drawerisshow: false,
      retreatflag: false, //是否退单弹窗
      customerFlag: false, //客户搜索联想默认是关闭
      returnCustomer: [], //储存掉接口返回的客户联想的数据
      formflag: false, //控制展开收起
      loading: true, //loading状态
      orderList: [], //储存客户列表返回的数据
      type: 1, //客户列表传1
      limit: 10, //每页条数
      page: 1, //页码
      total: 0, //分页总条数
      order_id: '',
      confirm_status: '',
      confirm_status1: "",
      radio: '已确认',
      admin_order_num: "", //订单号
      gp_order_num: '',
      platform_confirm_status: '',
      data_type: '',
      activeName: 'second',
      customer_id: "", //客户id（名称）
      amount: "", //订单金额
      start_time: "", //开始时间
      end_time: "", //结束时间
      pattern: "", //	订单模式
      pay_status: "", //收款状态
      is_distribute: "", //审核状态

      is_invoiced: '', // 开票状态
      user_order_num: '',//商城订单号
      add_date: "", //创建日期
      order_id: "", //储存退单id
      dis: true,
      ruleForm: {
        name: "",
      },
      opt: [{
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
      multipleSelection: [],
      billData: [], //发票图片 
      Deliverystatus: false,
      loadings: false,
      tableData: [],
      img: '',
      dialogTableVisibles: false,
      pdf_list: [],
      img_list: [],

      dialogTableVisible: false,
      gridData: [],
      quality_flag: false,
      gover_id: '',
      address: '',
      phone: '',
      receiver: '',
      customer_designation: '',
      amounts: "",
      gridDatas: [],
      htDrawer: false,
      htloading: false,
      httableData: [],
      htDialog: false,
      htrules: {
        company_name: [
          { required: true, message: "请输入公司名称", trigger: "blur" },
        ],
        contact_person: [
          { required: true, message: "请输入联系人", trigger: "blur" },
        ],
        phone_number: [
          { required: true, message: "请输入电话号码", trigger: "blur" },
        ],
        mobile_phone: [
          { required: true, message: "请输入手机号码", trigger: "blur" },
        ],
        opening_Bank: [
          { required: true, message: "请输入开户银行", trigger: "blur" },
        ],
        account: [{ required: true, message: "请输入账户", trigger: "blur" }],
        tax_id: [{ required: true, message: "请输入税号", trigger: "blur" }],
        address: [{ required: true, message: "请输入地址", trigger: "blur" }],
        date: [
          { type: 'date', required: true, message: '请选择日期', trigger: 'change' }
        ],
      },
      htForm: {
        company_name: "",
        contact_person: "",
        phone_number: "",
        mobile_phone: "",
        opening_Bank: "",
        account: "",
        tax_id: "",
        address: "",
        date: null
      },
      fpDrawer: false,
      fploading: false,
      fpFileData: [],
      is_finance_mode: 0,
      order_ids: '',
      minTimestamp: null
    };
  },
  components: {},
  computed: {
    bodyHeight() {
      return this.$store.state.bodyHeight;
    },
    baseUrls() {
      return this.$store.state.baseUrls;
    },
    is_isolation() {
      return this.$store.state.is_isolation
    }
  },
  beforeMount() { },
  mounted() { },
  methods: {
    getdownload(row) {
      this.fpDrawer = true;
      this.fploading = true;
      let query = {
        order_id: row.order_id,
      };
      this.$fetchs("api/service/order/orderinvoicesTestingImgOne?" + this.encode(query)).then(
        (res) => {
          if (res.success == true) {
            this.fpFileData = res.data;
          } else {
            this.fpFileData = [];
            this.$notify.error(res.msg)
          }
          this.fploading = false;
        }
      );
    },
    downloadFP(row) {
      window.open(row.testing_img, '_blank');
    },
    htdelete(row) {
      let query = {
        id: row.id,
      };
      this.$confirm("是否确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$posts(
            "api/service/order/contract/company/status",
            this.encode(query)
          ).then((res) => {
            if (res.success == true) {
              this.$notify.success(res.msg);
              this.getHtList();
            } else {
              this.$notify.error(res.msg);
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
    htsure(row) {
      row.isedit = !row.isedit;
      let query = {
        id: row.id,
        company_name: row.company_name,
        contact_person: row.contact_person,
        phone_number: row.phone_number,
        mobile_phone: row.mobile_phone,
        opening_Bank: row.opening_Bank,
        account: row.account,
        tax_id: row.tax_id,
        address: row.address,
      };
      this.$posts(
        "api/service/order/contract/company/edit",
        this.encode(query)
      ).then((res) => {
        if (res.success == true) {
          this.$notify.success(res.msg);
          this.getHtList();
        } else {
          this.$notify.error(res.msg);
        }
      });
    },
    htDialogSure(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const date = new Date(this.htForm.date);
          const year = date.getFullYear();  // 返回完整四位年份 (如 2025)
          const month = date.getMonth() + 1; // 月份从0开始计数，因此需+1 (5月返回5)
          var query = JSON.parse(JSON.stringify(this.htForm))
          query.order_id = this.order_ids
          query.year = year
          query.month = month
          delete query.date
          this.$posts(
            "api/service/order/contract/company/add",
            this.encode(query)
          ).then((res) => {
            if (res.success == true) {
              this.$notify.success(res.msg);
              this.htDialog = false;
              this.getHtList();
            } else {
              this.$notify.error(res.msg);
            }
          });
        } else {
          return false;
        }
      });
    },
    edit(row) {
      row.isedit = !row.isedit;
    },
    ToHt(row) {
      this.htDrawer = false;
      let order_id = this.gridDatas.map((item) => item.cor_order_id).join(",");
      this.$router.push({
        path: "/productHt",
        query: {
          order_id: order_id,
          rowData: JSON.stringify(row),
        },
      });
    },
    newHt() {
      if(this.httableData.length == 0){
        this.htForm = {
          company_name: "",
          contact_person: "",
          phone_number: "",
          mobile_phone: "",
          opening_Bank: "",
          account: "",
          tax_id: "",
          address: "",
          date: this.minTimestamp
        }
      }else{
        this.htForm = {
          company_name: this.httableData[0].company_name,
          contact_person: this.httableData[0].contact_person,
          phone_number: this.httableData[0].phone_number,
          mobile_phone: this.httableData[0].mobile_phone,
          opening_Bank: this.httableData[0].opening_Bank,
          account: this.httableData[0].account,
          tax_id: this.httableData[0].tax_id,
          address: this.httableData[0].address,
          date: this.minTimestamp
        }
      }
     
      this.htDialog = true;
    },
    CreateHt() {
      if (this.gridDatas.length == 0) {
        this.$notify.error('请勾选明细')
        return;
      }
      const order_ids = this.gridDatas.map(item => item.order_id).join(',');
      const minTimestamp = this.gridDatas.length > 0
        ? Math.min(
          ...this.gridDatas.map(item =>
            new Date(item.add_date.replace(' ', 'T')).getTime()
          )
        )
        : null;
      this.order_ids = order_ids
      this.minTimestamp = minTimestamp
      this.htDrawer = true;
      this.htloading = true;
      this.getHtList();

    },
    getHtList() {
      this.$posts("api/service/order/contract/company/lists").then((res) => {
        if (res.success == true) {
          for (let i = 0; i < res.data.length; i++) {
            res.data[i].isedit = false;
          }
          this.httableData = res.data;
        } else {
          this.httableData = [];
          this.$notify.error(res.msg);
        }
        this.htloading = false;
      });
    },
    handleSelectChange(val, obj) {
      let selected = val.includes(obj);

      if (selected) {
        if (this.gridDatas.length == 0 || !this.gridDatas.some(item => item.order_id == obj.order_id)) {
          this.gridDatas.push(obj);
        }
      } else {
        this.delones(obj);
      }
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
    },
    delones(row) {
      const index = this.gridDatas.findIndex(item => item.order_id === row.order_id);
      if (index !== -1) {
        this.gridDatas.splice(index, 1);
      }
    },
    addones(row) {
      if (!this.gridDatas.some(item => item.order_id === row.order_id)) {
        this.gridDatas.push(row);
      }
    },
    show() {
      // 使用filter()方法过滤出具有相同order_id的对象，并使用forEach()方法设置选中状态。
      this.gridDatas.forEach(item => {
        this.orderList.filter(order => order.order_id == item.order_id).forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row, true);
        });
      });
    },
    resets() {
      this.$confirm("此操作将清空已选中明细, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.gridDatas = [];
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
      this.search();
    },
    sure() {
      this.dialogTableVisible = false
      this.$confirm('该订单中的商品明细配置有集采供应商，可到集采供应商订单列表进行查看采购！', '提示', {
        confirmButtonText: '去集采供应商采购',
        cancelButtonText: '留在当前页',
        type: 'warning'
      }).then(() => {
        this.$store.commit('add_quality_order_id', this.order_id)
        this.$store.commit('add_quality_good', this.gridData)
        this.$store.commit('add_address', this.address)
        this.$store.commit('add_receiver', this.receiver)
        this.$store.commit('add_phone', this.phone)
        this.$store.commit('add_quality_type', 2)
        this.$router.push('/ddhz')
      }).catch(() => {

      });
    },
    getBill(row) {
      const loading = this.$loading({
        lock: true,
        text: 'Loading',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      });
      this.$fetchs(
        "/api/service/order/viewInvoice?" + this.encode({
          order_id: row.order_id
        })
      ).then((res) => {
        if (res.success == true) {
          let data = res.data
          this.pdf_list = []
          this.img_list = []
          for (let i = 0; i < data.length; i++) {
            const item = data[i];
            if (item.local_pdf_url.toLowerCase().indexOf('.pdf') != -1) {
              this.pdf_list.push(item)
            } else {
              this.img_list.push(item)
            }
          }
          this.drawerisshow = true
        } else {
          this.pdf_list = []
          this.img_list = []
          this.$notify.error({
            message: res.msg
          })
        }
        console.log(this.pdf_list, this.img_list);
        loading.close();
      });

    },
    hangdchange() {
      this.page = 1
      this.reset()
    },
    viewMaxImg(url) {
      // 查看大图
      let aTag = document.createElement('a');
      let href = url;
      aTag.href = href;
      aTag.target = '_new'
      aTag.click();
      URL.revokeObjectURL(href);
    },
    toDelivery(row) {
      console.log(row)
      sessionStorage.setItem('gid', row.gover_id)
      sessionStorage.setItem('fh_full_name', row.customer.full_name)
      this.$router.push({
        path: "/delivery/" + row.order_id
      });
    },
    pass(row) {
      if (row == 0) {
        return "red"
      }
      if (row = 1) {
        return "blue"
      }
    },
    pass1(row) {
      if (row == 1 || row == 0) {
        return "red"
      } else
        if (row == 2) {
          return "green"
        } else
          if (row == 3) {
            return "blue"
          } else {
            return "blue"
          }
    },
    pass2(row) {
      if (row == 0) {
        return "red"
      } else
        if (row == 2) {
          return "green"
        } else
          if (row == 1) {
            return "red"
          } else {
            return "red"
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
    invoicecolors(row) {
      if (row == 2) {
        return "invoicered"
      }
      if (row == 1) {
        return "invoiceblue"
      }
      if (row == 0) {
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
    //申请退单
    retreat(index, row) {
      this.retreatflag = true;
      this.order_id = row.order_id
    },
    // 点击弹窗的是去掉接口
    goretreat() {
      this.retreatflag = false;
      var order = {
        order_id: this.order_id
      }
      this.$posts(
        "/api/service/order/apply/retreat", this.encode(order)
      ).then((res) => {
        if (res.success == true) {
          this.search()
          this.$notify({
            title: "成功",
            message: res.message,
            type: "success"
          });

        } else {
          this.$notify.error({
            title: "提示",
            message: res.message,
          });
        }
      });
    },
    formatType: function (cellValue) {
      if (cellValue == null) {
        return "";
      } else {
        return cellValue.username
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
            this.$router.push({
              path: "/orderdetail/" + res.result
            });
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message,
            });
          }
        });
      }
    },
    mod() {
      if (this.multipleSelection.length == 0) {
        this.$notify.error({
          title: '提示',
          message: '请选择明细进行修改操作'
        })
      } else {
        var id = ''
        for (let i = 0; i < this.multipleSelection.length; i++) {
          const element = this.multipleSelection[i];
          id += element.order_id + ','
        }
        id = id.substring(0, id.length - 1)
        console.log(id);
        this.$router.push({
          path: "/orderdetailss/" + id
        });
      }
    },
    // 拒绝发货状态
    refuse(row, tab) {
      console.log(row);
      this.order_id = row.order_id
      this.confirm_status1 = row.status
      console.log(this.order_id);
      this.$confirm('现在是待确认状态,是否拒绝订单?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        var query = {
          order_id: this.order_id,
          confirm_status: tab
        }
        this.$patchs('/api/service/order/confirm/' + this.order_id + '/' + query.confirm_status).then((res) => {
          console.log(res);
          if (res.code == 200) {
            this.$notify.success({
              title: '取消订单',
              message: res.data.message
            })
            this.search()
          } else {
            this.$notify.error({
              message: data.message
            })
          }
        })
      })
    },
    confirm(row, type) {
      this.quality_flag = false
      this.order_id = row.order_id
      this.gover_id = row.gover_id
      this.receiver = row.receiver
      this.phone = row.phone
      this.address = row.address
      this.customer_designation = row.customer_designation
      var query = {
        order_id: this.order_id,
      }
      this.$posts('api/service/order/order/centralized/pur/catalogue', this.encode(query)).then((res) => {
        if (res.success == true) {
          this.gridData = res.data
          this.dialogTableVisible = true
          for (let i = 0; i < this.gridData.length; i++) {
            const element = this.gridData[i];
            if (element.goods_quality != null && element.goods_quality.price) {
              this.quality_flag = true
              return
            }
          }
        } else {
          this.gridData = []
        }
      })
    },
    confirmss(row) {
      this.order_id = row.order_id
      this.gover_id = row.gover_id
      this.receiver = row.receiver
      this.phone = row.phone
      this.address = row.address
      var query = {
        order_id: this.order_id,
      }
      this.$posts('api/service/order/order/centralized/pur/catalogue', this.encode(query)).then((res) => {
        if (res.success == true) {
          this.gridData = res.data
          this.$store.commit('add_quality_order_id', this.order_id)
          this.$store.commit('add_quality_good', this.gridData)
          this.$store.commit('add_address', this.address)
          this.$store.commit('add_receiver', this.receiver)
          this.$store.commit('add_phone', this.phone)
          this.$store.commit('add_quality_type', 2)
          this.$router.push('/ddhz')
        } else {
          this.gridData = []
        }
      })

    },
    // 确认发货状态 
    confirms(tab) {
      if (this.gover_id != 90) {
        var query = {
          order_id: this.order_id,
          confirm_status: tab,
          customer_designation: ''
        }
        this.$posts('/api/service/order/confirm', this.encode(query)).then((res) => {
          console.log(res);
          if (res.code == 200) {
            this.$notify.success({
              title: '确认订单',
              message: res.data.message,
            })
            if (this.quality_flag == true) {
              this.sure()
            } else {
              this.dialogTableVisible = false
            }
            this.search()
          } else {
            this.$notify.error({
              message: data.message
            })
          }
        })
      } else {
        this.$prompt(
          '请填写客户标识，方便我们及时进行认款返款，可以是：<strong style="color:#F56C6C">部队番号、客户单位，客户简称，客户所在地</strong>等，如保密机构可以填写<strong style="color:#F56C6C">保密</strong>，确实不知道的可以填写<strong style="color:#F56C6C">其他</strong>等',
          '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputPattern: /\S/,
          inputPlaceholder: '部队番号、客户单位，客户简称，客户所在地,保密或其他',
          inputErrorMessage: '客户标识不能为空',
          inputValue: this.customer_designation,
          dangerouslyUseHTMLString: true
        }).then(({
          value
        }) => {
          var query = {
            order_id: this.order_id,
            confirm_status: tab,
            customer_designation: value
          }
          this.$posts('/api/service/order/confirm', this.encode(query)).then((res) => {
            console.log(res);
            if (res.code == 200) {
              this.$notify.success({
                title: '确认订单',
                message: res.data.message,
              })
              if (this.quality_flag == true) {
                this.sure()
              } else {
                this.dialogTableVisible = false
              }
              this.search()
            } else {
              this.$notify.error({
                message: data.message
              })
            }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '取消输入'
          });
        });
      }
    },
    download() {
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
      if (this.radio == '待确认') {
        this.data_type = 'confirm'
      } else if (this.radio == '待发货') {
        this.data_type = 'delivery'
      } else if (this.radio == '待开票') {
        this.data_type = 'invoice'
      } else if (this.radio == '开票中') {
        this.data_type = 'invoicing'
      } else if (this.radio == '待收款') {
        this.data_type = 'received'
      } else if (this.radio == '已确认') {
        this.data_type = 'all'
      } else if (this.radio == '我提交的订单') {
        this.data_type = 'service_write'
      }
      var nit = {
        type: this.type, //必选客户列表
        page: this.page, //页码
        limit: this.limit, //每页条数
        admin_order_num: this.admin_order_num, //用户输入的订单号
        gp_order_num: this.gp_order_num, //用户输入的订单号
        platform_confirm_status: this.platform_confirm_status,
        amount: this.amount, //用户输入的订单金额
        customer_id: this.customer_id, //用户输入的客户名称
        pattern: this.pattern, //用户选择的订单模式
        pay_status: this.pay_status, //用户选择的收款状态
        is_invoiced: this.is_invoiced, //用户选择的开票状态
        is_distribute: this.is_distribute, //用户选择的审核状态
        start_time: start_time, //用户输入的开始时间
        end_time: end_time, //用户输入的结束时间
        data_type: this.data_type,
        query_list: 'excel'
      };
      this.axios({
        method: "post",
        url: this.baseUrls + "api/service/order/orders/excel?" + this.encode(nit),
        responseType: "blob"
      })
        .then(response => {
          const content = response.data;
          const blob = new Blob([content]);
          const time = this.timestampToTime(new Date().getTime() / 1000);
          const fileName = time + "订单导出" + ".xls";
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
          } else {
            // IE10+下载
            navigator.msSaveBlob(blob, fileName);
          }
          // eslint-disable-next-line handle-callback-err
        })
        .catch(error => { });
    },
    //操作的编辑按钮事件跳转开票页
    handleinvoice(index, row) {
      this.$router.push({
        path: "/orderdetail/" + row.order_id
      });
    },
    handleinvoices(index, row) {
      var keywords = {
        order_id: row.order_id,
      }
      this.$fetchs(
        "/api/service/invoice/sale/invoiced?" + this.encode(keywords)
      ).then((res) => {
        if (res.code == '201') {
          this.$confirm('订单未上传进项票, 是否继续申请开票?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.$router.push({
              path: "/startinvoices/" + row.order_id + '/' + row.customer.customer_id
            });
          }).catch(() => {
            this.$message({
              type: 'info',
              message: '已取消'
            });
          });
        } else {
          this.$router.push({
            path: "/startinvoices/" + row.order_id + '/' + row.customer.customer_id
          });
        }
      });
    },
    todetail(row) {
      this.$router.push({
        path: "/orderdetails/" + row.order_id
      });
      sessionStorage.setItem('is_distribute', row.is_distribute)
    },
    todetails(row) {
      sessionStorage.setItem('cor_order_num_1', row.cor_order_num)
      this.$router.push({
        path: "/tablecompany"
      });
    },
    tohetong(row) {
      this.$router.push({
        path: "/jwhetong/" + row.gp_order_num
      });
    },
    purchase(row) {
      this.$router.push({
        path: "/purchaseForm/" + row.cor_order_id + '/' + row.order_id
      });
    },
    receipt(row) {
      this.$router.push({
        path: "/receiptForm/" + row.order_id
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
    handleEdit(index, row) { },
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
      this.gp_order_num = ''
      this.platform_confirm_status = ''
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
      console.log(this.radio);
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
      if (this.radio == '待确认') {
        this.data_type = 'confirm'
      } else if (this.radio == '待发货') {
        this.data_type = 'delivery'
      } else if (this.radio == '待开票') {
        this.data_type = 'invoice'
      } else if (this.radio == '开票中') {
        this.data_type = 'invoicing'
      } else if (this.radio == '待收款') {
        this.data_type = 'received'
      } else if (this.radio == '已确认') {
        this.data_type = 'all'
      } else if (this.radio == '我提交的订单') {
        this.data_type = 'service_write'
      }
      var nit = {
        type: this.type, //必选客户列表
        page: this.page, //页码
        limit: this.limit, //每页条数
        admin_order_num: this.admin_order_num, //用户输入的订单号
        gp_order_num: this.gp_order_num, //用户输入的订单号
        platform_confirm_status: this.platform_confirm_status,
        amount: this.amount, //用户输入的订单金额
        customer_id: this.customer_id, //用户输入的客户名称
        pattern: this.pattern, //用户选择的订单模式
        pay_status: this.pay_status, //用户选择的收款状态
        is_invoiced: this.is_invoiced, //用户选择的开票状态
        is_distribute: this.is_distribute, //用户选择的审核状态
        start_time: start_time, //用户输入的开始时间
        end_time: end_time, //用户输入的结束时间
        data_type: this.data_type,
        user_order_num: this.user_order_num
      };
      this.$fetchs(
        "/api/service/order/orders?include=customer,admin&" + this.encode(nit)
      ).then((res) => {

        if (res.data.length != 0) {
          this.data_type = res.data;
          this.orderList = res.data;
          this.total = res.meta.pagination.total;
          this.$nextTick(() => {
            this.show()
          });
        } else {
          this.orderList = [];
        }
        this.loading = false;
      });
    },
    showDelivery(row) {
      this.Deliverystatus = true;
      this.loadings = true;
      var query = {
        order_id: row.order_id
      }
      this.$fetchs(
        "/api/service/delivery/index?" +
        this.encode(query)
      ).then((res) => {
        this.loadings = false;
        if (res.success == true) {
          this.tableData = res.data;
        } else {
          this.tableData = [];
        }
      }, err => {
        this.loadings = false;
      });
    },
    check(row) {
      var query = {
        img_url: row.confirm_img
      }
      this.$posts('api/service/delivery/img?' + this.encode(query)).then(res => {
        this.img = res.data
        if (this.img.toLowerCase().indexOf('.pdf') != -1) {
          window.open(this.img)
        } else {
          this.dialogTableVisibles = true;
        }
      })
    },
    dialogclose() {
      this.img = '';
    }
  },
  // 数据渲染成功后
  // created() {
  //   this.search();
  // },
  beforeRouteEnter(to, from, next) {
    next(vm => {
      vm.is_finance_mode = sessionStorage.is_finance_mode
      console.log(sessionStorage.radio);
      if (sessionStorage.radio != '' && sessionStorage.radio != undefined) {
        vm.admin_order_num = ''
        vm.gp_order_num = ''
        vm.platform_confirm_status = ''
        vm.amount = ''
        vm.customer_id = ''
        vm.pattern = ''
        vm.pay_status = ''
        vm.is_invoiced = ''
        vm.is_distribute = ''
        vm.start_time = ''
        vm.end_time = ''
        vm.page = 1
        vm.ruleForm.name = ''
        if (sessionStorage.platform_confirm_status != '' && sessionStorage.platform_confirm_status != undefined) {
          vm.platform_confirm_status = sessionStorage.platform_confirm_status
          sessionStorage.platform_confirm_status = ''
        }
        vm.radio = sessionStorage.radio
        sessionStorage.radio = ''
      }
      if (sessionStorage.cor_order_num_2 != '' && sessionStorage.cor_order_num_2 != undefined) {
        vm.admin_order_num = sessionStorage.cor_order_num_2
        vm.gp_order_num = ''
        vm.platform_confirm_status = ''
        vm.amount = ''
        vm.customer_id = ''
        vm.pattern = ''
        vm.pay_status = ''
        vm.is_invoiced = ''
        vm.is_distribute = ''
        vm.start_time = ''
        vm.end_time = ''
        vm.page = 1
        vm.ruleForm.name = ''
        vm.radio = '已确认'
        sessionStorage.cor_order_num_2 = ''
      }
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
  color: #BA2727;
  border: 1px solid #BA2727;
  text-align: center;
  line-height: 26px;
}

.invoiceblue {
  display: inline-block;
  width: 60px;
  color: #1A43A9;
  border: 1px solid #1A43A9;
  text-align: center;
  line-height: 26px;
}

.invoiceccc {
  display: inline-block;
  width: 60px;
  border: 1px solid #ccc;
  text-align: center;
  line-height: 26px;
}

.red {
  color: #BA2727;
}

.blue {
  color: #1A43A9;
}

.green {
  color: green;
}

.dianji {
  cursor: pointer;
}

// 是否退单弹窗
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

.el-button {
  // margin-right:10px;
}

.el-radio-button--small .el-radio-button__inner {
  padding: 15px 20px;
  font-size: 16px;
  border-radius: 0;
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

.statisticaltable .el-table th {
  background-color: #eaedf4;
}

.statisticaltable .el-drawer__header {
  text-align: center;
  margin-bottom: 20px;
}

.statisticaltable .el-drawer__header span {
  font-size: 16px;
  color: #409eff;
}

.statisticaltable .el-drawer__body {
  padding: 20px 20px 0;
}
</style>