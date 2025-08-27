<template>
  <div class="receivable">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">财务管理 /</span>
      <span> 待回款订单列表</span>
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
        <el-row class="row-bg">
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="130px">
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
              <el-form ref="form" label-width="130px">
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
              <el-form ref="form" label-width="130px">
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

        <el-row class="row-bg">
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="130px">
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
              <el-form ref="form" label-width="130px">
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
              <el-form ref="form" label-width="130px">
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
        <el-row type="flex" class="row-bg" justify="start">
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="130px">
                <el-form-item label="是否上传签收单：">
                  <el-select class="shewidth" v-model="is_archive" clearable>
                    <el-option label="否" :value="0"></el-option>
                    <el-option label="是" :value="1"></el-option>
                  </el-select>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple-light">
              <!-- 第二个表单框 -->
              <el-form ref="form" label-width="130px">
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
              <!-- 第三个表单框 -->
              <el-form ref="form" :model="form" label-width="130px">
                <el-form-item label="是否可回款：" class="customer">
                  <el-select class="shewidth" v-model="collection" clearable>
                    <el-option label="否" :value="0"></el-option>
                    <el-option label="是" :value="1"></el-option>
                  </el-select>
                </el-form-item>
              </el-form>
              <!-- 第三个表单框 -->
            </div>
          </el-col>
        </el-row>
        <el-row type="flex" class="row-bg" justify="start">
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="130px">
                <el-form-item label="申请状态：">
                  <el-select class="shewidth" v-model="collection_approval" clearable>
                    <el-option label="未申请" :value="1"></el-option>
                    <el-option label="部分申请" :value="2"></el-option>
                    <el-option label="全部申请" :value="3"></el-option>
                  </el-select>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            <div class="grid-content bg-purple">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="130px">
                <el-form-item label="平台订单号：">
                  <el-input v-model="gp_order_num" clearable></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div>
          </el-col>
          <el-col :span="8">
            
          </el-col>
        </el-row>
        <!--------------------------------------- 第一排表单框 ------------------------------------------>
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
          <!-- <el-button size="mini" type="primary" @click="point">申请回款</el-button> -->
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
            height="460" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column prop="admin_order_num" label="订单号" min-width="100">
              <template slot-scope="scope">
                <el-button type="text" @click="todetail(scope.row)">{{scope.row.admin_order_num}}</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="gp_order_num" label="平台订单号" width="160" show-overflow-tooltip></el-table-column>
            <el-table-column prop="cor_order_num" label="关联订单号" min-width="100"></el-table-column>
            <el-table-column prop="pattern" label="订单模式" min-width="100">
              <template slot-scope="scope">
                <span>{{
                  scope.row.pattern == 'cp' ? "集采模式" :  scope.row.pattern == 'gp' ? "自采模式" : "直供模式"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="订单金额" min-width="150">
              <template slot-scope="scope">
                <span>{{ fixed(scope.row.amount * 1) }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="customer.full_name" label="客户名称" min-min-width="200" show-overflow-tooltip>
            </el-table-column> -->
            <!-- <el-table-column prop="pattern" label="申请状态" min-width="100">
              <template slot-scope="scope">
                <span>{{
                  scope.row.collection_approval == 1 ? "未申请" :  scope.row.collection_approval == 2 ? "部分申请" : "全部申请"
                }}</span>
              </template>
            </el-table-column> -->
            <!-- <el-table-column
              prop="pay_status_name"
              label="收款状态"
              min-width="100"
            >
             <template slot-scope="scope"><span v-bind:class="colors(scope.row.pay_status_name)">{{scope.row.pay_status_name}}</span></template>
            </el-table-column> -->
            <el-table-column prop="is_invoiced" label="开票状态" min-width="100">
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
            <!-- <el-table-column prop="is_distribute" label="是否上传签收单" min-width="120" align="center">
              <template slot-scope="scope">
                <span v-bind:class="pass(scope.row.is_archive)">{{
                  scope.row.is_archive == 0 ? "否" : "是"
                }}</span>
              </template>
            </el-table-column> -->
            <el-table-column prop="is_distribute" label="是否可回款" min-width="120" align="center">
              <template slot-scope="scope">
                <span v-bind:class="pass(scope.row.collection)">{{
                  scope.row.collection == 0 ? "否" : "是"
                }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="admin" label="创建人" min-width="100" :formatter="formatType" align="center">
            </el-table-column>
            <el-table-column prop="add_date" label="创建时间" min-width="150"></el-table-column>
            <el-table-column prop="remark" label="备注" min-width="100" show-overflow-tooltip></el-table-column>
            <!-- <el-table-column prop="remark" label="发货" width="100" show-overflow-tooltip>
              <template slot-scope="scope">
                <el-button size="mini" @click="toDelivery(scope.row)">发货</el-button>
              </template>
            </el-table-column> -->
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
            <!-- <el-table-column prop="date" label="操作" width="150" fixed="right">
              <template slot-scope="scope">
                <el-dropdown size="mini" split-button type="primary" v-if="scope.row.is_distribute == 0 ? true : false"
                  @click="handleinvoice(scope.$index, scope.row)">
                  编 辑
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item command="1" @click.native="handlerepeal(scope.row)">删 除</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
                <el-button size="mini" @click="retreat(scope.$index, scope.row)"
                  v-if="scope.row.is_distribute != 0 && scope.row.retreat_apply == 0 && scope.row.amount > 0"
                  style="width:87px">申请退单</el-button>
              </template>
            </el-table-column> -->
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
          <el-button size="medium" type="primary" class="sure sure1" @click="nextForm('ruleForm')">修改</el-button>
        </div>
      </div>
    </div>
    <div class="darkBox" v-if="textflag">
      <div v-bind:class="fullflag == false? 'text' : 'texts'">
        <div class="text_head">
          <h3>
            申请{{te_name}}

            <i class="el-icon-close" @click="hide"></i>
            <i class="el-icon-monitor" @click="fullflag = !fullflag" v-if="fullflag == false"></i>
            <i class="el-icon-bottom-left" @click="fullflag = !fullflag" v-else></i>
            <!-- <i class="el-icon-document-copy" @click="details"></i> -->
          </h3>
        </div>
        <div class="text_main" v-bind:style="{ height: fullflag == false ? '500px' : bodyHeight - 120 +'px' }">
          <h6>付款信息</h6>
          <div class="left">
            <fm-generate-form :data="jsonData" :remote="remoteFuncs" :value="values" ref="generateForm">
            </fm-generate-form>
            <div v-if="imgflag">
              <span id="imgname"
                v-bind:style="'width:'+ labelWidth + 'px;text-aligh:'+labelPosition">{{imgname}}:</span>
              <img src="./img/up.png" alt id="imgpic" @click="choose" />
            </div>
            <form v-if="imgflag" id="form">
              <input type="file" @change="upload" name="file[]" id="upload" />
            </form>
            <div class="imgs">
              <div v-for="(item,index) in imgList" :key="index">
                <img :src="item.url" v-if="item.type == 1" />
                <img src="./img/op4.png" v-else />
                <span @click="del(index)">×</span>
              </div>
            </div>
          </div>

          <div class="person">
            <div class="canter">
              <div class="default">
                <p>审批人:</p>
              </div>
              <div class="superior" v-for="(item,key) in approve" :key="key">
                <div class="img">
                  <img :src="direct_s(item)" alt="直接上级" />
                  <!-- <a href="javascript:" @click="delete_s(item)">×</a> -->
                  <div>{{direct_ss(item)}}</div>
                  <div>{{direct_sss(item)}}</div>
                </div>
                <div class="omit">
                  <img src="./img/tims.png" alt />
                </div>
              </div>
              <!-- <div class="add" @click="click_img(0)" v-if="approver_is_edit == 1 ? true : false">
              <img src="/static/img/tianjia.png" alt="添加">
              </div>-->
              <div class="add">
                <img src="./img/duigou1.png" alt="添加" />
              </div>
              <div style="clear: both"></div>
              <div class="hr"></div>
              <div class="default" style="margin-top: 10px">
                <p>抄送人:</p>
              </div>
              <div class="superior" style="margin-top: 10px" v-for="(item,key) in copyTo" :key="key">
                <div class="img">
                  <img :src="direct_s(item)" alt="直接上级" />
                  <!-- <a @click="delete_s(item)" href="javascript:">×</a> -->
                  <div>{{direct_name(item)}}</div>
                </div>
                <div class="omit">
                  <img src="./img/tims.png" alt />
                </div>
              </div>
              <!-- <div class="add_s" style="margin-top: 10px" @click="click_img(1)" v-if="alert_others_is_edit == 1 ? true : false">
              <img src="/static/img/tianjia.png" alt="添加">
              </div>-->
              <div class="add_s" style="margin-top: 10px">
                <img src="./img/duigou1.png" alt="添加" />
              </div>
              <div style="clear: both"></div>
              <div class="hr"></div>
            </div>
          </div>
          <h6>进项票列表</h6>
          <div class="form">
            <el-table :data="tableDatas" border size="mini" @selection-change="handleSelectionChange2"
              @select-all="handleSelectionChange2s" ref="multipleTable" @select="rowClicks" :max-height="215"
              style="width: 100%">
              <el-table-column type="selection" width="50"></el-table-column>
              <el-table-column prop="purchase_checking_num" width="100" label="发票号码"></el-table-column>
              <el-table-column prop="receive_money" width="100" label="开票金额"></el-table-column>
              <el-table-column prop="approval_money" width="100" label="已收款金额"></el-table-column>
              <el-table-column prop="invoice_type" width="100" label="应收账款">
                <template slot-scope="scope">
                  <span style="color:#409eff;cursor: pointer;"
                    @click="money(scope.row)">{{fixeds(scope.row.receive_money - scope.row.approval_money)}}</span>
                </template>
              </el-table-column>
              <el-table-column prop="no_receipt_price" min-width="150" label="收款金额">
                <template slot-scope="scope">
                  <el-input size="mini" v-model="scope.row.no_receipt_price" @blur="changeMoney(scope.row)"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="invoice_type" width="100" label="开票类型"></el-table-column>
              <el-table-column prop="invoice_date" width="150" label="开票日期">
                <template slot-scope="scope">
                  <span>{{timestampToTime2(scope.row.invoice_date)}}</span>
                </template>
              </el-table-column>
            </el-table>
            <p style="text-align:right;color:#409eff;padding-right:15px;font-size:14px;line-height:20px">
              明细总金额：{{price1}}</p>
          </div>
          <h6>订单列表</h6>
          <div class="form">
            <el-table :data="tableDatass" border size="mini" @selection-change="handleSelectionChange3"
              @select-all="handleSelectionChange3s" ref="multipleTable" @select="rowClickss" :max-height="215"
              style="width: 100%">
              <el-table-column type="selection" width="50"></el-table-column>
              <el-table-column prop="admin_order_num" label="订单号"></el-table-column>
              <el-table-column prop="amount" label="总金额"></el-table-column>
              <el-table-column prop="collection_amount" label="已申请回款金额"></el-table-column>
              <el-table-column prop="invoice_type" width="100" label="可回款金额">
                <template slot-scope="scope">
                  <span style="color:#409eff;cursor: pointer;" v-if="scope.row.is_retention == 1"
                    @click="moneys(scope.row)">{{fixeds(scope.row.retention_amount - scope.row.collection_amount)}}</span>
                  <span style="color:#409eff;cursor: pointer;" v-else
                    @click="moneys(scope.row)">{{fixeds(scope.row.amount - scope.row.collection_amount)}}</span>
                </template>
              </el-table-column>
              <el-table-column prop="no_receipt_price" min-width="150" label="申请回款金额">
                <template slot-scope="scope">
                  <el-input size="mini" v-model="scope.row.no_receipt_price" @blur="changeMoneys(scope.row)"></el-input>
                </template>
              </el-table-column>
              <!-- <el-table-column prop="invoice_type" width="100" label="开票类型"></el-table-column>
              <el-table-column prop="invoice_date" width="150" label="开票日期">
                <template slot-scope="scope">
                  <span>{{timestampToTime2(scope.row.invoice_date)}}</span>
                </template>
              </el-table-column> -->
            </el-table>
            <p style="text-align:right;color:#409eff;padding-right:15px;font-size:14px;line-height:20px">
              明细总金额：{{price2}}</p>
          </div>
        </div>

        <div class="buts">
          <el-button size="mini" @click="submits" type="primary" :disabled="submitflag">提交</el-button>
          <el-button size="mini" @click="resets" type="warning">重置</el-button>
          <el-button size="mini" @click="hide">取消</el-button>
        </div>
      </div>
    </div>
    <el-dialog title="选择上级所在部门" :visible.sync="dialogTableVisible">
      <el-select v-model="department_name" style="width:400px">
        <el-option v-for="(item,index) in be_chooses" :key="index" :label="item.department_name"
          :value="item.department_name"></el-option>
      </el-select>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="sure">确 定</el-button>
      </div>
    </el-dialog>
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
        tableDatass:[],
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
        start_date: null, //用户选择的开始日期
        end_date: null, //用户选择的结束日期
        pauseflag: false,
        invoice_id: "",
        full_name: "",
        flag4: false,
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
            trigger: "blur"
          }, ],
          duty_num: [{
            required: true,
            message: "请输入客户税号",
            trigger: "blur"
          }, ],
          invoice_content: [{
            required: true,
            message: "请输入发票内容",
            trigger: "blur"
          }, ],
          phone: [{
              required: true,
              message: "请输入电话",
              trigger: "blur"
            },
            {
              pattern: /^[\d-\(\)\（\）\s]*$/,
              message: "请输入正确的电话",
            },
          ],
          address: [{
            required: true,
            message: "请输入地址",
            trigger: "blur"
          }],
          invoice_type: [{
            required: true,
            message: "请输入发票类型",
            trigger: "blur"
          }, ],

          bank: [{
            required: true,
            message: "请输入开户行",
            trigger: "blur"
          }],
          bank_num: [{
            required: true,
            message: "请输入银行账号",
            trigger: "blur"
          }, ],
          contact: [{
            required: true,
            message: "请输入联系人",
            trigger: "blur"
          }],
          delivery_type: [{
            required: true,
            message: "请输入配送方式",
            trigger: "blur",
          }, ],
          remark: [{
            required: true,
            message: "请输入备注",
            trigger: "blur"
          }],
          email: [{
              required: true,
              message: "请输入邮箱",
              trigger: "blur"
            },
            {
              pattern: /^\w+@[a-z0-9]+\.[a-z]{2,4}$/,
              message: "请输入正确的邮箱",
            },
          ],
        },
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
        ],
        is_invoiced: "",
        is_archive: "",
        collection: "",
        admin_order_num: '',
        amount: '',
        ruleForm: {
          name: "",
        },
        pattern: '',
        pay_status: '',
        // is_distribute: "",
        start_time: null,
        end_time: null,

        te_name: "",
        ap_te_id: "",
        jsonData: "",
        approve: [],
        copyTo: [],
        approver_is_edit: 0,
        alert_others_is_edit: 0,
        rule_node: [],
        cc_notice: null,
        submitflag: false,
        textflag: false,
        fullflag: false,
        remoteFuncs: {},
        values: {},
        labelWidth: 0,
        labelPosition: "",
        imgname: '',
        imgList: [],


        price1: 0,
        price2: 0,
        invoice: [],
        multipleSelection: [],
        multipleSelections: [],
        multipleSelectionss: [],
        detailed: "",
        bank: '',
        bank_account: '',
        tableDatas:[],
        dialogTableVisible:false,
        datas: null,
        imgobj: {},
        data2: null,
        node:[],
        be_choose:[],
        nodes:[],
        shangji: false,
        shangjilevel: 0,
        parentid: [],
        order_data:[],
        collection_approval:'',
        gp_order_num:''
      };
    },
    components: {},
    computed: {
      is_isolation() {
        return this.$store.state.is_isolation
      },
      bodyHeight() {
        return this.$store.state.bodyHeight;
      },
      service_name(){
        return sessionStorage.getItem('service_name')
      },
      supplier_id(){
        return sessionStorage.getItem('supplier_id')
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
      pass(row) {
        if (row == 0) {
          return "red"
        }
        if (row = 1) {
          return "blue"
        }
      },
      changes(e) {
        // console.log(e);
        if (e == 3) {
          this.ruleForm.bank = "",
            this.ruleForm.bank_num = ""
        }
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
        this.admin_order_num = "";
        this.gp_order_num = ''
        this.amount = "";
        this.customer_id = "";
        this.ruleForm.name = "";
        this.pattern = "";
        this.pay_status = "";
        this.is_invoiced = "";
        // this.is_distribute = "";
        this.start_date = null;
        this.end_date = null;
        this.is_archive = ''
        this.collection = ''
        this.collection_approval = ''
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
          if (this.start_date == null) {
            start_date = "";
          } else {
            start_date = parseInt(new Date(this.start_date).getTime() / 1000);
          }
          if (this.end_date == null) {
            end_date = "";
          } else {
            end_date = parseInt(new Date(this.end_date).getTime() / 1000);
          }
        }
        var nit = {
          num: this.limit,
          page: this.page,
          admin_order_num: this.admin_order_num,
          gp_order_num: this.gp_order_num,
          amount: this.amount,
          customer_id: this.customer_id,
          pattern: this.pattern, //用户选择的订单模式
          pay_status: this.pay_status, //用户选择的收款状态
          is_invoiced: this.is_invoiced,
          // is_distribute: this.is_distribute, //用户选择的审核状态
          is_archive: this.is_archive,
          collection: this.collection,
          // saleman_name: this.saleman_name,
          type: 2,
          // admin: this.admin,
          start_date: start_date, //用户输入的开始日期
          end_date: end_date, //用户输入的结束日期
          collection_approval:this.collection_approval
        };
        this.$fetchs(
          "/api/service/order/collection?" + this.encode(nit)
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
            type: 'all',
            page: 1,
            count: 20,
            quarantine: this.$store.state.is_isolation
          }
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
      },




      hide() {
        this.textflag = false;
      },
      choose() {
        document.getElementById("upload").click();
      },
      upload() {
        var file = document.getElementById("upload").files;
        if (file.length != 0) {
          var form = document.getElementById("form");
          var fd = new FormData(form);
          this.axios.post(this.baseUrls + "api/wechat/upload", fd).then(
            res => {
              if (res.data.msg == "上传成功") {
                for (var i = 0; i < res.data.data.length; i++) {
                  var type = 1;
                  var name = res.data.data[i].name;
                  console.log(name.split(".")[1]);
                  name = name.split(".")[1];
                  if (name == "png" || name == "jpg" || name == "gif") {
                    type = 1;
                  } else {
                    type = 2;
                  }
                  this.imgList.push({
                    type: type,
                    url: res.data.data[i].acl_url,
                    id: res.data.data[i].id
                  });
                }
                file.value = "";
              } else {}
            },
            err => {}
          );
        }
      },
      del(index) {
        this.imgList.splice(0, 1);
      },
      direct_name(row) {
        let name = row.approver.name;
        return name;
      },
      direct_sss(row) {
        if (row.approval_type === 1) {
          return "(或签)";
        } else if (row.approval_type === 2) {
          return "(会签)";
        } else if (row.approval_type === 0) {
          return "";
        }
      },
      direct_ss(row) {
        if (row.approver_type === 1) {
          return "直接上级";
        } else if (row.approver_type === 3) {
          return "标签";
        } else if (row.approver_type === 0) {
          let name = row.approver.name;
          return name;
        }
      },
      direct_s(row) {
        if (row.approver_type === 1) {
          return "/static/img/user_admin.png";
        } else if (row.approver_type === 3) {
          return "/static/img/user_admin.png";
        } else if (row.approver_type === 0) {
          let photo = row.approver.avatar;
          return photo;
        } else {
          let photo = row.approver.avatar;
          return photo;
        }
      },
      // point() {
      //   this.textflag = true;
      //   var obj = [];
      //   var list = [];
      //   this.labelWidth = this.jsonData.config.labelWidth;
      //   this.labelPosition = this.jsonData.config.labelPosition;
      // },
      point() {
        if(this.supplier_id == 0){
          this.$notify.error({
            title: "提示",
            message: "请联系管理员"
          });
          return
        }
        this.price1 = 0;
        this.invoice = [];
        this.multipleSelections = []
        this.detailed = "";
        this.fullflag = false
        if (this.multipleSelection.length == 0) {
          this.$notify.error({
            title: "提示",
            message: "请选择对账单"
          });
        } else {
          for (let i = 0; i < this.multipleSelection.length; i++) {
            const element = this.multipleSelection[i];
            // if(element.is_retention == 0){
            //   this.order_data.push({
            //     order_id:element.order_id,
            //     collection_approval:3,
            //     collection_amount:this.fixeds(element.amount * 1 - element.collection_amount * 1)
            //   })
            // }else{
            //   this.order_data.push({
            //     order_id:element.order_id,
            //     collection_approval:3,
            //     collection_amount:this.fixeds(element.retention_amount * 1 - element.collection_amount * 1)
            //   })
            // }
            if(element.is_invoiced == 0){
              this.$notify.error({
                title: "提示",
                message: element.admin_order_num + '未开票，无法进行付款审批'
              });
              return
            }
            // if(element.is_archive == 0){
            //   this.$notify.error({
            //     title: "提示",
            //     message: element.admin_order_num + '没有上传签收单，无法进行付款审批'
            //   });
            //   return
            // }
            if(element.collection == 0){
              this.$notify.error({
                title: "提示",
                message: element.admin_order_num + '不可回款，无法进行付款审批'
              });
              return
            }
          }
          this.bank = "";
          this.bank_account = "";
          var id = "";
          var num = "";
          var price = 0;
          var order_price = 0
          var name = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            // id += this.multipleSelection[i].purchase_checking_id + ",";
            id += this.multipleSelection[i].order_id + ",";
            // num += this.multipleSelection[i].purchase_checking_num + ",";
            // price += this.multipleSelection[i].non_payment * 1;
            order_price += this.multipleSelection[i].amount * 1;
          }
          price = this.fixeds(price);
          this.order_price = this.fixeds(order_price);
          id = id.substring(0, id.length - 1);
          num = num.substring(0, num.length - 1);
          name = this.service_name;
          var purchases = {
            // checking_id: id,
            order_id:id,
            // is_coordination: this.$store.state.is_coordination == false ? 0 : 1
          };
          this.$fetchs(
            // "api/pcadmin/finances/receives/detail",
            'api/service/order/receives/detail?'+
            this.encode(purchases)
          ).then(res => {
            if (res.success == false) {
              this.tableDatas = [];
            } else {
              var result = res;
              for (var i = 0; i < result.length; i++) {
                result[i].no_receipt_price = 0;
              }
              this.tableDatas = result;
            }
          });
          this.$post(
            // "/checking-for-purchases",
            'checking-for-orders-purchases',
            this.encode(purchases)
          ).then(res => {
            if (res.success == "true") {
              var purchase_date = res.result.purchase_date;
              var type = res.result.type;
              var purchase_checking_num = res.result.purchase_checking_num;
              this.textflag = true;
              var obj = [];
              var list = [];
              this.labelWidth = this.jsonData.config.labelWidth;
              this.labelPosition = this.jsonData.config.labelPosition;
              var results = res.result.service_order
              for (var i = 0; i < results.length; i++) {
                results[i].no_receipt_price = 0;
              }
              this.tableDatass = results;
              for (var i = 0; i < this.jsonData.list.length; i++) {
                if (this.jsonData.list[i].type == "imgupload") {
                  this.imgflag = true;
                  this.imgname = this.jsonData.list[i].name;
                  this.imgobj = this.jsonData.list[i];
                } else if (
                  this.jsonData.list[i].model == "supplier_name" ||
                  this.jsonData.list[i].model == "name"
                ) {
                  obj.push({
                    title: this.jsonData.list[i].name,
                    type: "text"
                  });
                  var objs = this.jsonData.list[i];
                  objs.options.defaultValue = name;
                  list.push(objs);
                } else if (this.jsonData.list[i].model == "dis") {
                  obj.push({
                    title: this.jsonData.list[i].name,
                    type: "text"
                  });
                  var objs = this.jsonData.list[i];
                  objs.options.defaultValue = purchase_date;
                  list.push(objs);
                } else if (
                  this.jsonData.list[i].model == "purchase_checking_num"
                ) {
                  obj.push({
                    title: this.jsonData.list[i].name,
                    type: "text"
                  });
                  var objs = this.jsonData.list[i];
                  objs.options.defaultValue = purchase_checking_num;
                  list.push(objs);
                } else if (this.jsonData.list[i].model == "amount") {
                  obj.push({
                    title: this.jsonData.list[i].name,
                    type: "text"
                  });
                  var objs = this.jsonData.list[i];
                  objs.options.defaultValue = price;
                  list.push(objs);
                } else if (this.jsonData.list[i].model == "bank") {
                  obj.push({
                    title: this.jsonData.list[i].name,
                    type: "text"
                  });
                  var objs = this.jsonData.list[i];
                  objs.options.defaultValue = this.bank;
                  list.push(objs);
                } else if (this.jsonData.list[i].model == "bank_account") {
                  obj.push({
                    title: this.jsonData.list[i].name,
                    type: "text"
                  });
                  var objs = this.jsonData.list[i];
                  objs.options.defaultValue = this.bank_account;
                  list.push(objs);
                } else if (this.jsonData.list[i].model == "object") {
                  obj.push({
                    title: this.jsonData.list[i].name,
                    type: "text"
                  });
                  var objs = this.jsonData.list[i];
                  objs.options.defaultValue = type;
                  list.push(objs);
                } else {
                  obj.push({
                    title: this.jsonData.list[i].name,
                    type: "text"
                  });
                  list.push(this.jsonData.list[i]);
                }
              }
              this.fieldList = obj;
              this.jsonData.list = list;
              this.jsonData.config.supplier_id = this.supplier_id;
            } else {}
          });
        }
      },
      handleSelectionChange2(val) {
        this.multipleSelections = val;
        this.updates();
      },
      handleSelectionChange3(val) {
        this.multipleSelectionss = val;
        this.updatess();
      },
      handleSelectionChange2s(val) {
        var total = 0;
        if (val.length == 0) {
          for (var i = 0; i < this.tableDatas.length; i++) {
            this.tableDatas[i].no_receipt_price = 0;
          }
        } else {
          for (var i = 0; i < this.tableDatas.length; i++) {
            this.tableDatas[i].no_receipt_price = this.fixeds(
              this.tableDatas[i].receive_money - this.tableDatas[i].approval_money
            );
            total +=
              1 *
              (this.tableDatas[i].receive_money -
                this.tableDatas[i].approval_money);
          }
        }
        this.updates();
      },
      handleSelectionChange3s(val) {
        var total = 0;
        if (val.length == 0) {
          for (var i = 0; i < this.tableDatass.length; i++) {
            this.tableDatass[i].no_receipt_price = 0;
          }
        } else {
          for (var i = 0; i < this.tableDatass.length; i++) {
            if(this.tableDatass[i].is_retention == 0){
              this.tableDatass[i].no_receipt_price = this.fixeds(
                this.tableDatass[i].amount - this.tableDatass[i].collection_amount
              );
            }else{
              this.tableDatass[i].no_receipt_price = this.fixeds(
                this.tableDatass[i].retention_amount - this.tableDatass[i].collection_amount
              );
            }
            total +=
              1 *
              (this.tableDatass[i].amount -
                this.tableDatass[i].collection_amount);
          }
        }
        this.updatess();
      },
      rowClicks(selection, row) {
        var flag = true;
        var total = 0;
        for (var i = 0; i < this.multipleSelections.length; i++) {
          if (row.receive_id == this.multipleSelections[i].receive_id) {
            flag = false;
            break;
          }
        }
        if (flag == true) {
          row.no_receipt_price = this.fixeds(row.receive_money - row.approval_money);
        } else {
          row.no_receipt_price = 0;
        }
        this.updates();
      },
      rowClickss(selection, row) {
        var flag = true;
        var total = 0;
        for (var i = 0; i < this.multipleSelectionss.length; i++) {
          if (row.order_id == this.multipleSelectionss[i].order_id) {
            flag = false;
            break;
          }
        }
        if (flag == true) {
          row.no_receipt_price = this.fixeds(row.amount - row.collection_amount);
          if(row.is_retention == 0){
            row.no_receipt_price = this.fixeds(
              row.amount - row.collection_amount
            );
          }else{
            row.no_receipt_price = this.fixeds(
              row.retention_amount - row.collection_amount
            );
          }
        } else {
          row.no_receipt_price = 0;
        }
        this.updatess();
      },
      money(row) {
        row.no_receipt_price = this.fixeds(row.receive_money - row.approval_money);
        this.updates();
      },
      moneys(row){
        if(row.is_retention == 0){
          row.no_receipt_price = this.fixeds(
            row.amount - row.collection_amount
          );
        }else{
          row.no_receipt_price = this.fixeds(
            row.retention_amount - row.collection_amount
          );
        }
      },
      updates() {
        this.invoice = [];
        this.detailed = "";
        var total = 0;
        for (var i = 0; i < this.multipleSelections.length; i++) {
          var objs = {
            receive_id: this.multipleSelections[i].receive_id,
            price: this.multipleSelections[i].no_receipt_price
          };
          this.detailed +=
            "发票号码：" +
            this.multipleSelections[i].purchase_checking_num +
            " , 金额：" +
            (1 * this.multipleSelections[i].no_receipt_price) +
            " / ";
          total += 1 * this.multipleSelections[i].no_receipt_price;
          this.invoice.push(objs);
        }
        this.price1 = this.fixeds(total);
        // console.log(this.price1)
        // var el = document.getElementsByClassName('fm-form-item')
        // for(var i=0;i<el.length;i++){
        //   if(el[i].querySelector('label').innerText == '付款金额'){
        //     var evt = el[i].querySelector('div').querySelector('div').querySelector('input')
        //     evt.value = this.price1;
        //     evt.dispatchEvent(new Event('input'));
        //   }
        // }
        this.$refs.generateForm.setData({
          amount: this.price1,
        })
      },
      updatess(){
        var total = 0;
        for (var i = 0; i < this.multipleSelectionss.length; i++) {
          total +=
            this.multipleSelectionss[i].no_receipt_price < 0 ?
            -1 * this.multipleSelectionss[i].no_receipt_price :
            1 * this.multipleSelectionss[i].no_receipt_price;
        }
        this.price2 = this.fixeds(total);
      },
      changeMoney() {
        this.updates();
      },
      changeMoneys() {
        this.updatess();
      },
      sure() {
        const loading = this.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        this.dialogTableVisible = false;
        if (this.shangjilevel == 20) {
          for (var i = 0; i < this.be_chooses.length; i++) {
            if (this.be_chooses[i].department_name == this.department_name) {
              for (var j = 0; j < this.be_chooses[i].leader.length; j++) {
                var obj = JSON.parse(JSON.stringify(this.nodes[0]));
                obj.userId = this.be_chooses[i].leader[j].userid;
                obj.admin_name = this.be_chooses[i].leader[j].name;
                obj.avatar = this.be_chooses[i].leader[j].avatar;
                this.node.push(obj);
              }
              break;
            }
          }

          function compare(property) {
            return function (a, b) {
              var value1 = a[property];
              var value2 = b[property];
              return value1 - value2;
            };
          }
          this.node = this.node.sort(compare("node_level"));
          if (this.node.length == 2) {
            if (this.node[0].admin_name == this.node[1].admin_name) {
              this.node.splice(1, 1);
              for (var i = 0; i < this.node.length; i++) {
                this.node[i].node_level = i + 1;
                if (i == this.node.length - 1) {
                  this.node[i].node_level = i;
                }
              }
            }
          }
        } else if (this.shangjilevel == 22) {
          var parentid = [];
          for (var i = 0; i < this.be_chooses.length; i++) {
            if (this.be_chooses[i].department_name == this.department_name) {
              parentid = this.be_chooses[i].tree;
              parentid = parentid.join("");
              for (var j = 0; j < this.be_chooses[i].leader.length; j++) {
                var obj = JSON.parse(JSON.stringify(this.nodes[0]));
                obj.userId = this.be_chooses[i].leader[j].userid;
                obj.admin_name = this.be_chooses[i].leader[j].name;
                obj.avatar = this.be_chooses[i].leader[j].avatar;
                this.node.push(obj);
              }
              break;
            }
          }
          for (var i = 0; i < this.be_choose[1].length; i++) {
            if (this.be_choose[1][i].length == 0) {} else {
              var parentids = this.be_choose[1][i].tree;
              parentids = parentids.join("");
              if (parentid == parentids) {
                for (var j = 0; j < this.be_choose[1][i].leader.length; j++) {
                  var obj = JSON.parse(JSON.stringify(this.nodes[1]));
                  obj.userId = this.be_choose[1][i].leader[j].userid;
                  obj.admin_name = this.be_choose[1][i].leader[j].name;
                  obj.avatar = this.be_choose[1][i].leader[j].avatar;
                  this.node.push(obj);
                }
                break;
              }
            }
          }
        }
        for (var i = 0; i < this.copyTo.length; i++) {
          // 个人
          var index = 0;
          if (this.copyTo[i].approver_type == 0) {
            this.node.push({
              type: this.copyTo[i].type,
              rule_node_id: this.copyTo[i].rule_node_id,
              userId: this.copyTo[i].approver.userid,
              avatar: this.copyTo[i].approver.avatar,
              node_level: index,
              admin_name: this.copyTo[i].approver.name,
              approval_node_type: 0
            });
          } else if (this.copyTo[i].approver_type == 1) {
            // 直接上级
            if (this.copyTo[i].approver.length > 1) {
              this.be_choose = this.copyTo[i].approver;
              this.department_name = this.copyTo[i].approver[0].department_name;
              this.dialogTableVisible = true;
              this.nodes = {
                type: this.copyTo[i].type,
                rule_node_id: this.copyTo[i].rule_node_id,
                userId: "",
                avatar: "",
                node_level: index,
                admin_name: "",
                approval_node_type: 0
              };
            } else if (this.copyTo[i].approver.length == 1) {
              this.node.push({
                type: this.copyTo[i].type,
                rule_node_id: this.copyTo[i].rule_node_id,
                userId: this.copyTo[i].approver[0].leader[0].userid,
                avatar: this.copyTo[i].approver[0].leader[0].avatar,
                node_level: index,
                admin_name: this.copyTo[i].approver[0].leader[0].name,
                approval_node_type: 0
              });
            } else {}
          } else if (this.copyTo[i].approver_type == 3) {
            // 标签
            var approver = this.copyTo[i].approver;
            for (var j = 0; j < approver.length; j++) {
              this.node.push({
                type: this.copyTo[i].type,
                rule_node_id: this.copyTo[i].rule_node_id,
                userId: approver[j].userid,
                avatar: approver[j].avatar,
                node_level: index,
                admin_name: approver[j].name,
                approval_node_type: 0
              });
            }
          }
        }
        var node = [];
        var nodes = [];
        for (var i = 0; i < this.node.length; i++) {
          if (this.node[i].type == 1) {
            node.push(this.node[i]);
          } else {
            nodes.push(this.node[i]);
          }
        }

        function unique(arr) {
          for (var i = 0; i < arr.length; i++) {
            for (var j = i + 1; j < arr.length; j++) {
              if (arr[i].admin_name == arr[j].admin_name) {
                //第一个等同于第二个，splice方法删除第二个
                arr.splice(i, 1);
                j--;
              }
            }
          }
          return arr;
        }
        nodes = unique(nodes);
        var level = 1
        var last_level = 1
        for (var i = 0; i < nodes.length; i++) {
          if (i == 0) {
            last_level = nodes[i].node_level
            nodes[i].node_level = 1
            level = nodes[i].node_level
          } else {
            if (nodes[i].node_level == last_level) {
              last_level = nodes[i].node_level
              nodes[i].node_level = level
              level = nodes[i].node_level
            } else {
              last_level = nodes[i].node_level
              level = level + 1
              nodes[i].node_level = level
            }
          }
        }
        nodes = nodes.concat(node);
        // 系统审批
        var approval = {
          ap_te_id: this.ap_te_id,
          ap_te_name: "付款",
          data: JSON.stringify(this.data2),
          node: JSON.stringify(nodes),
          check_status: 0,
          // admin_id: localStorage.getItem("user_id")
          is_coordination:this.$store.state.is_coordination == false ? 0 : 1,
          order_data:JSON.stringify(this.order_data)
        };
        this.$posts("api/wechat/approval", this.encode(approval)).then(
          res => {
            if (res.approval_num) {
              this.$notify({
                title: "成功",
                message: "申请成功",
                type: "success"
              });
              this.textflag = false;
              this.search();
              loading.close();
              // this.$store.commit("reconciliationPayments_gridData_clear", []);
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
              loading.close();
            }
          },
          err => {
            this.$notify.error({
              title: "提示",
              message: "申请失败"
            });
            loading.close();
          }
        );
      },
      submits() {
        // if(this.invoice.length == 0){
        //   this.$notify.error({
        //     title:'提示',
        //     message:'请选择明细'
        //   })
        // }else{
        this.$refs.generateForm
          .getData()
          .then(data => {
            if (this.tableDatas.length == 0) {

            } else {
              if (this.invoice.length == 0) {
                this.$notify.error({
                  title: '提示',
                  message: '请选择明细'
                })
                return
              }
              // var el = document.getElementsByClassName('fm-form-item')
              // for(var i=0;i<el.length;i++){
              //   if(el[i].querySelector('label').innerText == '付款金额'){
              //     var price = el[i].querySelector('div').querySelector('div').querySelector('input').value
              //   }
              // }
              var price = data.amount
              if (price * 1 != this.price1 * 1) {
                this.$notify.error({
                  title: '提示',
                  message: '付款金额与明细金额不符，无法提交审批，请检查'
                })
                return
              }
              // if(this.order_price * 1 != this.price1 * 1){
              //   this.$notify.error({
              //     title: '提示',
              //     message: '付款金额与选中订单金额不符，无法提交审批，请检查'
              //   })
              //   return
              // }
              if(this.tableDatass.length != 0){
                if(this.price2 * 1 != this.price1 * 1){
                  this.$notify.error({
                    title: '提示',
                    message: '服务商订单总金额与选中订单金额不符，无法提交审批，请检查'
                  })
                  return
                }
              }
            }
            const loading = this.$loading({
              lock: true,
              text: 'Loading',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            this.order_data = []
            for (let i = 0; i < this.multipleSelectionss.length; i++) {
              const element = this.multipleSelectionss[i];
              this.order_data.push({
                order_id:element.order_id,
                collection_approval:(element.no_receipt_price + element.collection_amount == element.amount) ? 3 : 2,
                collection_amount:element.no_receipt_price * 1,
                apply_collection_amount:element.collection_amount * 1,
              })
            }
            this.datas = data;
            var values = [];
            for (var key in this.datas) {
              if (key == "date") {
                var date = this.datas[key];
                date = new Date(date).getTime() / 1000;
                date = this.timestampToTime(date);
                values.push(date);
              } else {
                values.push(this.datas[key]);
              }
            }
            for (var i = 0; i < this.fieldList.length; i++) {
              this.fieldList[i].value = values[i];
            }
            var data2 = JSON.parse(JSON.stringify(this.jsonData));
            for (var i = 0; i < data2.list.length; i++) {
              data2.list[i].value = values[i];
              data2.list[i].editable = false;
            }
            var fieldList = [];
            if (this.imgList.length != 0) {
              var list = "";
              for (var i = 0; i < this.imgList.length; i++) {
                list += encodeURIComponent(this.imgList[i].id) + ",";
              }
              list = list.substring(0, list.length - 1);
              this.fieldList.push({
                title: this.imgname,
                type: "link",
                value: list
              });
              list = list.substring(0, list.length - 1);
              this.imgobj.value = list;
              this.imgobj.editable = false;
              data2.list.push(this.imgobj);
            }
            for (var i = 0; i < this.fieldList.length; i++) {
              fieldList.push({
                title: this.fieldList[i].title,
                type: this.fieldList[i].type,
                value: this.fieldList[i].value.toString()
              });
            }
            fieldList.push({
              title: "对账单明细",
              type: "text",
              value: JSON.stringify(this.invoice)
            });
            fieldList.push({
              title: "对账单详情",
              type: "text",
              value: this.detailed
            });
            var fieldLists = {
              fieldList: fieldList
            };
            data2.extData = fieldLists;
            this.data2 = data2;
            this.node = [];
            this.be_choose = [];
            this.nodes = [];
            var index = 1;
            for (var i = 0; i < this.approve.length; i++) {
              // 个人
              if (this.approve[i].approver_type == 0) {
                this.node.push({
                  type: this.approve[i].type,
                  rule_node_id: this.approve[i].rule_node_id,
                  userId: this.approve[i].approver.userid,
                  avatar: this.approve[i].approver.avatar,
                  node_level: this.approve[i].node_level,
                  approval_node_type: this.approve[i].approval_type,
                  admin_name: this.approve[i].approver.name,
                  // approval_node_type: 0
                });
                index = index + 1;
              } else if (this.approve[i].approver_type == 1) {
                // 直接上级
                var obj = [];
                for (var j = 0; j < this.approve[i].approver.length; j++) {
                  if (this.approve[i].approver[j].id != undefined) {
                    obj.push(this.approve[i].approver[j]);
                  }
                }
                if (obj.length > 1) {
                  this.be_choose.push(obj);
                  this.nodes.push({
                    type: this.approve[i].type,
                    rule_node_id: this.approve[i].rule_node_id,
                    userId: "",
                    avatar: "",
                    node_level: this.approve[i].node_level,
                    approval_node_type: this.approve[i].approval_type,
                    admin_name: "",
                    // approval_node_type: 0
                  });
                  index = index + 1;
                } else if (obj.length == 1) {
                  if (index == 1) {
                    this.parentid = obj[0].tree;
                    this.parentid = this.parentid.join("");
                  }
                  for (var j = 0; j < obj[0].leader.length; j++) {
                    this.node.push({
                      type: this.approve[i].type,
                      rule_node_id: this.approve[i].rule_node_id,
                      userId: obj[0].leader[j].userid,
                      avatar: obj[0].leader[j].avatar,
                      node_level: this.approve[i].node_level,
                      approval_node_type: this.approve[i].approval_type,
                      admin_name: obj[0].leader[j].name,
                      // approval_node_type: 0
                    });
                  }
                  index = index + 1;
                } else {}
              } else if (this.approve[i].approver_type == 3) {
                // 标签
                var approver = this.approve[i].approver;
                for (var j = 0; j < approver.length; j++) {
                  this.node.push({
                    type: this.approve[i].type,
                    rule_node_id: this.approve[i].rule_node_id,
                    userId: approver[j].userid,
                    avatar: approver[j].avatar,
                    node_level: this.approve[i].node_level,
                    approval_node_type: this.approve[i].approval_type,
                    admin_name: approver[j].name,
                    // approval_node_type: 0
                  });
                }
                index = index + 1;
              }
            }
            if (this.be_choose.length == 0) {
              this.shangji = false;
            } else if (this.be_choose.length == 1) {
              // 12      02 20 21
              // 12
              if (this.parentid != "") {
                this.shangjilevel = 12;
                this.shangji = false;
              } else {
                this.shangjilevel = 20;
                this.shangji = true;
              }
            } else {
              this.shangjilevel = 22;
              this.shangji = true;
            }
            if (this.shangji == true) {
              this.be_chooses = this.be_choose[0];
              this.department_name = this.be_chooses[0].department_name;
              this.dialogTableVisible = true;
              loading.close();
            } else {
              if (this.shangjilevel == 12) {
                for (var i = 0; i < this.be_choose[0].length; i++) {
                  if (this.be_choose[0][i].length == 0) {} else {
                    var parentids = this.be_choose[0][i].tree;
                    parentids = parentids.join("");
                    if (this.parentid == parentids) {
                      for (
                        var j = 0; j < this.be_choose[0][i].leader.length; j++
                      ) {
                        var obj = JSON.parse(JSON.stringify(this.nodes[0]));
                        obj.userId = this.be_choose[0][i].leader[j].userid;
                        obj.admin_name = this.be_choose[0][i].leader[j].name;
                        obj.avatar = this.be_choose[0][i].leader[j].avatar;
                        this.node.push(obj);
                      }
                      break;
                    }
                  }
                }
              }
              for (var i = 0; i < this.copyTo.length; i++) {
                // 个人
                var index = 0;
                if (this.copyTo[i].approver_type == 0) {
                  this.node.push({
                    type: this.copyTo[i].type,
                    rule_node_id: this.copyTo[i].rule_node_id,
                    userId: this.copyTo[i].approver.userid,
                    avatar: this.copyTo[i].approver.avatar,
                    node_level: index,
                    admin_name: this.copyTo[i].approver.name,
                    approval_node_type: 0
                  });
                } else if (this.copyTo[i].approver_type == 1) {
                  // 直接上级
                  if (this.copyTo[i].approver.length > 1) {
                    this.be_choose = this.copyTo[i].approver;
                    this.department_name = this.copyTo[
                      i
                    ].approver[0].department_name;
                    this.dialogTableVisible = true;
                    this.nodes = {
                      type: this.copyTo[i].type,
                      rule_node_id: this.copyTo[i].rule_node_id,
                      userId: "",
                      avatar: "",
                      node_level: index,
                      admin_name: "",
                      approval_node_type: 0
                    };
                  } else if (this.copyTo[i].approver.length == 1) {
                    this.node.push({
                      type: this.copyTo[i].type,
                      rule_node_id: this.copyTo[i].rule_node_id,
                      userId: this.copyTo[i].approver[0].leader[0].userid,
                      avatar: this.copyTo[i].approver[0].leader[0].avatar,
                      node_level: index,
                      admin_name: this.copyTo[i].approver[0].leader[0].name,
                      approval_node_type: 0
                    });
                  } else {}
                } else if (this.copyTo[i].approver_type == 3) {
                  // 标签
                  var approver = this.copyTo[i].approver;
                  for (var j = 0; j < approver.length; j++) {
                    this.node.push({
                      type: this.copyTo[i].type,
                      rule_node_id: this.copyTo[i].rule_node_id,
                      userId: approver[j].userid,
                      avatar: approver[j].avatar,
                      node_level: index,
                      admin_name: approver[j].name,
                      approval_node_type: 0
                    });
                  }
                }
              }
              var node = [];
              var nodes = [];
              for (var i = 0; i < this.node.length; i++) {
                if (this.node[i].type == 1) {
                  node.push(this.node[i]);
                } else {
                  nodes.push(this.node[i]);
                }
              }

              function unique(arr) {
                for (var i = 0; i < arr.length; i++) {
                  for (var j = i + 1; j < arr.length; j++) {
                    if (arr[i].admin_name == arr[j].admin_name) {
                      //第一个等同于第二个，splice方法删除第二个
                      arr.splice(i, 1);
                      j--;
                    }
                  }
                }
                return arr;
              }
              nodes = unique(nodes);
              var level = 1
              var last_level = 1
              for (var i = 0; i < nodes.length; i++) {
                if (i == 0) {
                  last_level = nodes[i].node_level
                  nodes[i].node_level = 1
                  level = nodes[i].node_level
                } else {
                  if (nodes[i].node_level == last_level) {
                    last_level = nodes[i].node_level
                    nodes[i].node_level = level
                    level = nodes[i].node_level
                  } else {
                    last_level = nodes[i].node_level
                    level = level + 1
                    nodes[i].node_level = level
                  }
                }
              }
              nodes = nodes.concat(node);
              // 系统审批
              var approval = {
                ap_te_id: this.ap_te_id,
                ap_te_name: "付款",
                data: JSON.stringify(this.data2),
                node: JSON.stringify(nodes),
                check_status: 0,
                // admin_id: localStorage.getItem("user_id")
                is_coordination:this.$store.state.is_coordination == false ? 0 : 1,
                order_data:JSON.stringify(this.order_data)
              };
              this.$posts("api/wechat/approval", this.encode(approval)).then(
                res => {
                  if (res.approval_num) {
                    this.$notify({
                      title: "成功",
                      message: "申请成功",
                      type: "success"
                    });
                    this.textflag = false;
                    this.search();
                    loading.close();
                    // this.$store.commit(
                    //   "reconciliationPayments_gridData_clear",
                    //   []
                    // );
                  } else {
                    this.$notify.error({
                      title: "提示",
                      message: res.message
                    });
                    loading.close();
                  }
                },
                err => {
                  this.$notify.error({
                    title: "提示",
                    message: "申请失败"
                  });
                  loading.close();
                }
              );
            }
          })
          .catch(e => {
            // 数据校验失败
          });
        // }
      },
      resets() {
        this.$refs.generateForm.reset();
        this.imgList = [];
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
        vm.$fetchs("api/pcadmin/approval/templates?page=1").then(res => {
          if (res.data.length == 0) {} else {
            for (var i = 0; i < res.data.length; i++) {
              if (res.data[i].ap_te_id == 21) {
                vm.te_name = res.data[i].te_name;
                vm.ap_te_id = res.data[i].ap_te_id;
                vm.jsonData = JSON.parse(res.data[i].data);
                vm.approve = [];
                vm.copyTo = [];
                var query = {
                  ap_te_id:res.data[i].ap_te_id
                }
                vm.$fetchs(
                  "api/wechat/approvalConfiguration?" + vm.encode(query)
                ).then(
                  res => {
                    vm.approver_is_edit = res.data.rule.approver_is_edit;
                    vm.alert_others_is_edit = res.data.rule.alert_others_is_edit;
                    vm.cc_notice = res.data.rule.cc_notice;
                    vm.rule_node = res.data.rule_node;
                    let data = res.data.rule_node;
                    data.forEach((item, i) => {
                      if (item.type === 0) {
                        vm.approve.push(item); // 审批人数据
                      } else if (item.type === 1) {
                        vm.copyTo.push(item); // 抄送人数据
                      }
                    });

                    function compare(property) {
                      return function (a, b) {
                        var value1 = a[property];
                        var value2 = b[property];
                        return value1 - value2;
                      };
                    }
                    vm.approve = vm.approve.sort(compare("node_level"));
                    vm.submitflag = false;
                  },
                  err => {
                    vm.submitflag = true;
                    vm.$notify.error({
                      title: "提示",
                      message: "获取审批节点失败，无法提交审批"
                    });
                  }
                );
              }
            }
          }
        });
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

  .receivable {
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
    // height: 285px;
    background-color: #fff;
    margin-top: 20px;
    margin-bottom: 20px;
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
    margin-right: 50px;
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

  .wid100 {
    width: 100%;
  }

  .wid50 {
    width: 50%;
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
    height: 550px;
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
          margin-left: 130px;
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
  .red {
    color: #BA2727;
  }

  .blue {
    color: #1A43A9;
  }
  .invoicered{
    display: inline-block;
    width: 60px;
    height: 22px;
    color: #BA2727;
    border: 1px solid #BA2727;
    text-align: center;
  }
  .invoiceblue{
    display: inline-block;
    width: 60px;
    height: 22px;
    color: #1A43A9;
    border: 1px solid #1A43A9;
    text-align: center;
  }
  .invoiceccc{
    display: inline-block;
    width: 60px;
    height: 22px;
    border: 1px solid #ccc;
    text-align: center;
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

  .darkBox {
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 99;
    background: rgba(0, 0, 0, 0.5);

    .text,
    .texts {
      width: 900px;
      height: 610px;
      background: white;
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translateX(-50%) translateY(-50%);

      .text_head {
        height: 45px;
        border-bottom: 2px solid #5162E8;
      }

      .text_main {
        margin: 15px 0;
        padding: 0 20px;
        height: 500px;
        overflow: auto;

        h6 {
          line-height: 20px;
          margin-bottom: 10px;
        }
      }

      .left {}

      .form {
        margin-bottom: 10px;
      }

      .person {
        margin-bottom: 10px;
      }

      h3 {
        line-height: 45px;
        padding-left: 20px;

        i {
          float: right;
          font-size: 20px;
          color: #999;
          width: 45px;
          height: 45px;
          text-align: center;
          line-height: 45px;
          cursor: pointer;
        }
      }

      #imgname {
        display: inline-block;
        height: 36px;
        line-height: 36px;
        text-align: right;
        padding-right: 12px;
        font-size: 14px;
      }

      #form {
        width: 100px;
        display: none;
      }

      #imgpic {
        width: 50px;
        height: 50px;
        vertical-align: middle;
      }

      .imgs {
        margin-top: 10px;
        overflow: hidden;
        padding-left: 125px;

        >div {
          position: relative;
          margin-right: 10px;
          float: left;

          img {
            height: 50px;
          }

          span {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translateX(-50%) translateY(-50%);
            display: inline-block;
            width: 25px;
            height: 25px;
            color: #26a2ff;
            font-weight: bold;
            font-size: 20px;
            border-radius: 50%;
            text-align: center;
            line-height: 25px;
            background: rgba(255, 255, 255, 0.5);
            cursor: pointer;
          }
        }
      }

      .buts {
        text-align: right;
        padding-right: 20px;
      }
    }

    .texts {
      width: 100%;
      height: 100%;
      background: white;
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translateX(-50%) translateY(-50%);
    }
  }

  .canter {
    padding: 10px;

    .default {
      width: 110px;
      height: 50px;
      line-height: 40px;
      padding-right: 10px;
      float: left;

      p {
        font-size: 13px;
        text-align: right;
      }
    }

    .superior {
      width: 80px;
      float: left;

      .img {
        width: 50px;
        height: 50px;
        float: left;
        position: relative;
        text-align: center;

        img {
          width: 30px;
          height: 30px;
        }

        a {
          display: inline-block;
          width: 14px;
          height: 14px;
          background-color: #0c1c3a;
          border-radius: 7px;
          color: #fff;
          text-align: center;
          line-height: 14px;
          position: absolute;
          top: -6px;
          right: 5px;
        }
      }

      .omit {
        float: left;
        font-size: 18px;

        img {
          width: 30px;
          height: 30px;
        }
      }
    }

    .add {
      float: left;

      img {
        width: 30px;
        height: 30px;
      }
    }

    .add_s {
      float: left;

      img {
        width: 30px;
        height: 30px;
      }
    }

    .jurisdiction {
      margin-top: 20px;

      .title {
        font-size: 13px;
        color: #787878;
        float: left;
        width: 100px;
        height: 48px;
      }

      .checkbox {
        float: left;

        .label {
          margin-bottom: 10px;
        }
      }

      .title_s {
        font-size: 13px;
        color: #787878;
        width: 100px;
        height: 28px;
        float: left;
      }

      .checkbox_s {
        float: left;

        .label {
          margin-bottom: 10px;
        }
      }
    }

    .save {
      margin-top: 20px;

      button {
        width: 50px;
        height: 26px;
        background-color: #2084ca;
        border: none;
        color: #fff;
        border-radius: 4px;
        cursor: pointer;
      }
    }
  }
</style>

<style lang="less">
  .receivable .el-input__inner {
    background-color: #eaedf4;
    border: 1px solid #fff;
    // width: 220px;
  }

  .receivable .row-bg {
    padding: 6px 0;
  }

  .receivable .grid-content label {
    text-align-last: right;
  }

  .receivable .el-pagination {
    top: 95%;
  }

  .receivable .el-table th {
    background-color: #eaedf4;
  }

  // .receivable .choosedate .el-input__inner {
  //   width: 129px;
  //   height: 32px;
  // }
  .receivable .left .fm-form-item:nth-of-type(2) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(3) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(4) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(5) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(6) {
    width: 100%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(7) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(8) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(9) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(10) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(11) {
    width: 100%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(12) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(13) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(14) {
    width: 50%;
    float: left;
  }

  .receivable .left .fm-form-item:nth-of-type(15) {
    width: 50%;
    float: left;
  }
</style>