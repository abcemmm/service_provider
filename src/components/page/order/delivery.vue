<template>
  <div class="delivery">
    <!-- 头部收款单小标题 -->
    <div class="orderTop">
      <span class="guanli">{{ TEXT.company_name_short }}销售单 /</span>
      <span> 发货</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <!-- 头部收款单小标题 -->
    <!-- 创建收款单 -->
    <div class="creatreceipt" @click="gobill">
      <span>
        <svg class="icon-bianji" aria-hidden="true">
          <use xlink:href="#icon-bianji"></use>
        </svg>
      </span>
      <span>发货</span>
    </div>
    <!-- 创建收款单 -->
    <!-- 订单基本信息 -->
    <div class="find-box" style="display:none">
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
                <el-form-item label="收款单号：">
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

    <!-- 收款单信息 -->
    <div class="main-liao">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <span class="bule-font">发货记录</span>
          <i class="el-icon-refresh" style="margin-left:20px" @click="reset"></i>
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
          <!-- <div class="darkBox" v-if="imgFlag" @click="hide">
            <div v-drag class="imgArea">
              <el-carousel height="800" arrow="always">
                <el-carousel-item v-for="item in imgList" :key="item">
                  <img :src="item.img_url" alt="送货单查看" width="100%">
                </el-carousel-item>
              </el-carousel>
            </div>
          </div> -->
          <el-drawer size='80%' title="采购单凭证" :visible.sync="imgFlag" direction="rtl">
            <div style="padding: 0 20px;">
              <div v-for="(i, index) in pdf_list" :key="index">
                <embed :src="i.img_url" type="application/pdf" width=90% height=800>
                <!-- <i class="el-icon-delete delete" @click="del(i)"></i> -->
              </div>
              <div v-for="(i, index) in img_list" :key="index">
                <img :src="i.img_url" style="width:90%">
                <!-- <i class="el-icon-delete delete" @click="del(i)"></i> -->
              </div>
            </div>
          </el-drawer>
          <el-table ref="multipleTable" tooltip-effect="dark" :data="tableData" style="width: 100%" height="560"
            v-loading="loading">

            <el-carousel height="800" arrow="always">
              <el-carousel-item v-for="item in imgList" :key="item">
                <img :src="item.img_url" alt="送货单查看" width="100%">
              </el-carousel-item>
            </el-carousel>
            <el-table-column type="selection"> </el-table-column>
            <el-table-column type="index" label="序号" width="55">
            </el-table-column>
            <!-- <el-table-column label="收款单号" width="100" align="center">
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
<el-table-column prop="date" label="操作" width="100" align="center" fixed="right"><template slot-scope="scope">
                <el-button type="text" size="mini" @click="handleinvoice(scope.$index, scope.row)"
                  :disabled="scope.row.invoice_status != 2 ? false : true">开 票</el-button>
                <el-dropdown>
                  <span class="el-dropdown-link">
                    <i class="el-icon-arrow-down el-icon--right" style="color:#06c"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item @click.native="handlerepeal(scope.row)" v-if="scope.row.invoice_status == 0">撤 销
                    </el-dropdown-item>
                    <el-dropdown-item @click.native="handlereceipt(scope.row)">收款记录</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </template>
</el-table-column> -->
            <!-- <el-table-column prop="company_name" label="公司名称" min-width="200" show-overflow-tooltip>
            </el-table-column> -->
            <el-table-column prop="admin.username" label="创建人" width="100" align="center">
            </el-table-column>
            <el-table-column prop="type" label="类型" width="100">
              <template slot-scope="scope">
                <span>{{ scope.row.type == 1 ? "自运" : "第三方" }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="company_name" label="快递信息/自运信息" min-width="200" show-overflow-tooltip>
              <template slot-scope="scope">
                <p v-if="scope.row.type == 2">物流公司：{{ scope.row.company_name }}</p>
                <p v-if="scope.row.type == 2">物流单号：{{ scope.row.package_num }}</p>
                <p v-if="scope.row.type == 1">送货人：{{ scope.row.courier }}</p>
                <p v-if="scope.row.type == 1">电话：{{ scope.row.courier_phone }}</p>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="package_num" label="快递单号" width="200" align="center">
            </el-table-column> -->
            <el-table-column prop="arrival_date" label="预计送达时间" v-if="fh_full_name === '佛山市地铁运营有限公司'">
            </el-table-column>
            <el-table-column prop="type" label="创建日期">
              <template slot-scope="scope">
                <span>{{ timestampToTime2(scope.row.add_date) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="type" label="签收单">
              <template slot-scope="scope">
                <!-- <el-button type="text" @click="check(scope.row)"
                  v-if="scope.row.confirm_img != null && scope.row.confirm_img != ''">查看</el-button> -->
                <!-- <el-button type="text" @click="confirm(scope.row)" v-else>上传签收单</el-button> -->
                <el-button type="text" @click="confirm(scope.row)"
                  v-if="scope.row.confirm_img == null || scope.row.confirm_img == ''">上传签收单</el-button>
                <el-button type="text" @click="revoke(scope.row)"
                  v-if="scope.row.confirm_img != null && scope.row.confirm_img != ''">撤销签收单</el-button>
                <el-button size="mini" @click="receipt(scope.row)" type="text">下载签收单</el-button>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="type" label="采购单">
              <template slot-scope="scope">
                <el-button type="text" @click="checks(scope.row)"
                  v-if="scope.row.delivery_img != null && scope.row.delivery_img != ''">查看</el-button>
                <el-button type="text" @click="confirms(scope.row)"
                  v-if="scope.row.delivery_img != null && scope.row.delivery_img != ''">重新上传</el-button>
                <el-button type="text" @click="confirms(scope.row)" v-else>上传采购单</el-button>
              </template>
            </el-table-column> -->
            <el-table-column prop="type" label="操作">
              <template slot-scope="scope">
                <!-- <el-button type="text" @click="del(scope.row)"
                  :disabled="(scope.row.confirm_img != null && scope.row.confirm_img != '') ? true : false">删除
                </el-button> -->
                <el-button type="text" @click="detail(scope.row)">明细
                </el-button>
                <el-button type="text" @click="see(scope.row)" v-if="scope.row.files != null && scope.row.files != ''">
                  查看签收单
                </el-button>
                <el-button type="text" v-if="scope.row.type == 2" @click="logistics(scope.row)">物流信息</el-button>
              </template>
            </el-table-column>

          </el-table>

        </template>
      </div>
      <!-- 分页 -->
      <!-- <div>
        <el-pagination background layout="prev, pager, next" :total="total" class="fenye" :current-page="page"
          @current-change="triggerpage">
        </el-pagination>
      </div> -->
      <!-- 分页 -->
    </div>
    <!-- 收款单信息-->

    <!-- 创建收款单弹窗 弹窗 -->
    <div class="darkBoxs" v-if="copyflag">
      <div class="main">
        <div class="top">
          <span>发货</span>
          <i class="el-icon-close right" @click="copyflag = false"></i>
        </div>
        <div class="form1">
          <!---------------------------------- 弹框一排表单 --------------------------------------------------->
          <!-- 第一个表单框 -->
          <el-form ref="form" label-width="100px" :inline="true">
            <el-form-item label="类型">
              <el-select class="inputwidth" v-model="type">
                <el-option label="自运" value="1"></el-option>
                <el-option label="第三方" value="2"></el-option>
              </el-select>
            </el-form-item>
            <!-- 第一个表单框 -->
            <!-- 第二个表单框 -->
            <el-form-item label="快递公司" class="customer" v-if="type == 2">
              <el-select class="inputwidth" v-model="id" @change="changes" filterable>
                <el-option v-for="(item, index) in expressComps" :key="index" :label="item.company" :value="item.id">
                </el-option>
              </el-select>
              <!-- 搜索客户联想 -->
            </el-form-item>
            <!-- 第二个表单框 -->
            <!-- 第三个表单框 -->
            <el-form-item label="单号" class="customer" v-if="type == 2">
              <el-input v-model="package_num" clearable class="inputwidth">
              </el-input>
            </el-form-item>
            <el-form-item label="送货人" class="customer" v-if="type == 1">
              <el-input v-model="courier" clearable class="inputwidth">
              </el-input>
            </el-form-item>
            <el-form-item label="送货人电话" class="customer" v-if="type == 1">
              <el-input v-model="courier_phone" clearable class="inputwidth">
              </el-input>
            </el-form-item>
          </el-form>
          <el-form ref="forms" :model="forms" label-width="100px">
            <el-form-item label="是否厂家发货:">
              <el-radio-group v-model="radios">
                <el-radio :label="0">否</el-radio>
                <el-radio :label="1">是</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="发货地址:">
              <div style="display:flex">
                <el-form-item style="width: 220px;">
                  <el-select v-model="province" placeholder="请选择" clearable>
                    <el-option v-for="(item, index) in optionss" :key="index" :label="item.name" :value="item.name">
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item style="width: 220px;">
                  <el-select v-model="city" placeholder="请选择" clearable>
                    <el-option v-for="(item, index) in options2" :key="index" :label="item.name" :value="item.name">
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item style="width: 220px;">
                  <el-select v-model="district" placeholder="请选择" clearable>
                    <el-option v-for="(item, index) in options3" :key="index" :label="item.name" :value="item.name">
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-popover placement="right" width="440" trigger="click">
                  <el-table :data="deliveryAddressList" height="400px">
                    <el-table-column width="300" property="value" :show-overflow-tooltip="true"
                      label="历史地址"></el-table-column>
                    <el-table-column width="100" property="address" label="操作">
                      <template slot-scope="scope">
                        <el-button size="mini" type="primary" @click="tests(scope.row)">选择地址</el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                  <el-button slot="reference">历史地址</el-button>
                </el-popover>
              </div>
            </el-form-item>

            <el-form-item label=" " style="margin-top:-20px">
              <el-input v-model="deliveryAddress" placeholder="街道、门牌号、房间号" style="width:825px"></el-input>
            </el-form-item>

            <el-form-item v-if="fh_full_name === '佛山市地铁运营有限公司'" label="预计送达时间:">
              <el-date-picker style="width: 200px" v-model="value1" type="date" placeholder="选择日期"
              value-format="yyyy-MM-dd" format="yyyy-MM-dd">
              </el-date-picker>
            </el-form-item>
          </el-form>
          <!-- 第三个表单框 -->
          <!-- <div class="chaxun" @click="findtan">查询</div> -->
          <!--------------------------------------- 弹框一排表单 ------------------------------------------------------>
        </div>
        <!-- 收款单列表 -->
        <div class="main-liao">
          <div>
            <template>
              <el-table ref="multipleTable" tooltip-effect="dark" :data="tableDatas" style="width: 100%" height="320"
                v-loading="loadingtan" @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55" :selectable="disableCheckbox"> </el-table-column>
                <el-table-column type="index" width="55" label="序号">
                </el-table-column>
                <el-table-column prop="goods.sku" label="商品编号">
                </el-table-column>
                <el-table-column prop="name" label="商品名称">
                </el-table-column>
                <el-table-column prop="price" label="单价">
                </el-table-column>
                <el-table-column prop="unit" label="单位">
                </el-table-column>
                <el-table-column prop="count" label="数量">
                </el-table-column>
                <el-table-column prop="delivery_count" label="已发货数量">
                </el-table-column>
                <el-table-column prop="delivery_count" label="发货数量">
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.no_delivery_count" @blur="modcount(scope.row)"></el-input>
                  </template>
                </el-table-column>
              </el-table>
            </template>
          </div>
          <!-- <div class="ordernumber">
            <div>
              已选订单数量： <span>{{ count }}</span>个
            </div>
            <div>
              已选订单金额：
              <span>{{ amounttan }}</span>
            </div>
            <i class="el-icon-refresh" @click="resets"></i>
          </div> -->
          <!-- 分页 -->
          <!-- <div class="tanfenye">
            <el-pagination background layout="prev, pager, next" :current-page="pagetan" :total="totaltan"
              @current-change="triggerpagetan">
            </el-pagination>
          </div> -->
          <!-- 分页 -->
        </div>
        <!-- 收款单列表-->
        <div class="bottom">
          <el-button size="medium" type="primary" class="sure" @click="delivery">发货</el-button>
        </div>
      </div>
    </div>
    <!-- 创建收款单弹窗  弹窗 -->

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
          <span>是否继续撤销该收款单？</span>
        </div>
        <div class="bottom">
          <el-button size="small" type="primary" class="no" @click="pauseflag = false">否</el-button>
          <el-button size="small" type="primary" class="sure" @click="sure">是</el-button>
        </div>
      </div>
    </div>
    <!-- 是否继续开票弹窗 -->
    <el-dialog :title="delivery_type == 1 ? '上传签收单' : '上传采购单'" :visible.sync="dialogTableVisible" width="400px">
      <el-upload class="upload-demo" drag ref="upload" action="123" :before-upload="beforeUpload" multiple name="file">
        <i class="el-icon-upload"></i>
        <div class="el-upload__text">
          将文件拖到此处，或<em>点击上传</em>
        </div>
        <div class="el-upload__tip" slot="tip">
          <!-- 只能上传jpg/png文件，且不超过500kb -->
        </div>
      </el-upload>
    </el-dialog>
    <el-dialog title="查看图片" :visible.sync="dialogTableVisibles" width="500px">
      <img :src="img" style="width:100%">
    </el-dialog>
    <el-dialog title="发货明细" :visible.sync="dialogTableVisibless" width="500px">
      <el-table :data="tableDatass" style="width: 100%" height="400">
        <el-table-column prop="sku" label="sku" width="100">
        </el-table-column>
        <el-table-column prop="item[0].name" label="商品名称" show-overflow-tooltip>
        </el-table-column>
        <el-table-column prop="count" label="发货数量" width="100">
        </el-table-column>
      </el-table>
    </el-dialog>


    <!-- 物流信息 -->
    <el-drawer title="物流信息" :visible.sync="drawerVisible" :direction="direction" :before-close="handleClose">
      <div v-for="(item, index) in Logistics" :key="index" class="Logisticsclass">
        <p>{{ item.time }}</p>
        <p>{{ item.status }}</p>
      </div>
    </el-drawer>
  </div>
</template>
<script>
import '../icon/iconfont.js'
import {
  provinceAndCityData,
  regionData,
  provinceAndCityDataPlus,
  regionDataPlus,
  CodeToText,
  TextToCode,
} from 'element-china-area-data'
export default {
  name: 'delivery',
  data() {
    return {
      value1: '',
      fh_full_name: '',
      drawerVisible: false,
      radios: 0,
      historyAddress: [],
      optionss: regionData,
      options2: [],
      options3: [],
      province: '',
      city: '',
      district: '',
      imgFlag: false,
      imgList: [],
      pdf_list: [],
      img_list: [],
      loading: false, //loading效果
      copyflag: false, //创建单弹窗
      invoiceflag: false, //开票弹窗
      receiptList: [], //储存收款单列表返回的数据
      limit: 10, //每页条数
      page: 1, //页码
      checking_num: '', //收款单号
      amount: '', //总金额
      amounttan: 0, //弹窗算总金额的
      admin_order_num: '', //订单号
      full_name: '', //客户名称
      pattern: '', //	订单模式
      pay_status: '', //收款状态
      invoice_status: '', // 开票状态
      username: '', //创建人
      add_date: '', //创建日期
      total: 0, //分页总条数
      // 以下是弹窗需要的数据、、、、、、、、、、、、、、、、、、
      start_time: '', //开始日期
      end_time: '', //结束日期
      start_date: '', //用户选择的开始日期
      end_date: '', //用户选择的结束日期
      customer_id: '', //弹窗客户名称id
      tableDatas: [], //收款单弹窗返回的数据
      type: '1', //	弹窗订单模式
      company_name: '',
      coding: '',
      id: '',
      package_num: '',
      courier: '',
      courier_phone: '',
      expressComps: [],
      multipleSelection: [],
      limittan: 10, //每页条数
      pagetan: 1, //页码
      totaltan: 0, //分页总条数
      loadingtan: false, //弹窗loading效果
      count: 0, //弹窗默认选中的数据
      order_id: '', //点击创建收款单弹窗客户的id
      disabled: true, //按钮禁用
      gridData: [], //存选中的订单的数组
      result: '', //开票要用到的对账单id
      ruleForm: {
        name: '',
      },
      customerFlag: false, //客户搜索联想默认是关闭
      returnCustomer: [], //储存掉接口返回的客户联想的数据
      pauseflag: false,
      order_checking_id: '',

      tableData: [],
      dialogTableVisible: false,
      order_delivery_id: '',
      item_data: [],
      delivery_type: 1,
      dialogTableVisibles: false,
      dialogTableVisibless: false,
      img: '',
      deliveryAddress: '',
      deliveryAddressList: [],
      Logistics: [],   //物流信息
    }
  },
  components: {},
  computed: {
    is_isolation() {
      return this.$store.state.is_isolation
    },
    service_name() {
      return sessionStorage.getItem('service_name')
    },
  },
  beforeMount() { },
  mounted() { },
  methods: {
    async logistics(row) {
      const loading = this.$loading({
        lock: true,
        text: 'Loading',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      });

      let type = row.coding;
      let number = row.coding === "SFEXPRESS" ? `${row.package_num}:${row.courier_phone.substr(-4)}` : row.package_num;
      let query = { type, number };

      try {
        const res = await this.$postsss("api/getLogisticsInfo", this.encode(query));
        if (res.code === 0) {
          this.drawerVisible = true;
          this.Logistics = res.data.msg;
        } else {
          this.Logistics = [];
          this.$notify.error(res.msg);
        }
      } catch (error) {
        console.error(error);
        this.$notify.error("获取物流信息时出错");
      } finally {
        loading.close();
      }
    },
    tests(row) {
      var arr = row.value
      this.historyAddress = arr.split('/')
      console.log(this.historyAddress)
      this.province = this.historyAddress[0]
      setTimeout(() => {
        this.city = this.historyAddress[1]
      }, 100)
      setTimeout(() => {
        this.district = this.historyAddress[2]
      }, 100)

      this.deliveryAddress = this.historyAddress[3]
    },
    querySearch(queryString, cb) {
      console.log(this.gover_id)
      var restaurants = this.deliveryAddressList
      var results = queryString
        ? restaurants.filter(this.createFilter(queryString))
        : restaurants
      cb(results)
    },
    createFilter(queryString) {
      return (restaurant) => {
        return (
          restaurant.value.toLowerCase().indexOf(queryString.toLowerCase()) ===
          0
        )
      }
    },
    hide() {
      if (this.imgFlag === true) {
        this.imgFlag = false
      }
    },

    changes(val) {
      let obj = {}
      obj = this.expressComps.find((item) => {
        return item.id === val
      })
      this.company_name = obj.company
      this.coding = obj.coding
    },
    receipt(row) {
      console.log(row)
      this.$store.commit('add_delivery', row)
      this.$router.push({
        path: '/receiptForm/' + this.order_id,
      })
    },
    disableCheckbox(row, rowIndex) {
      if (row.count - row.delivery_count == 0) {
        return false
      } else {
        return true
      }
    },
    modcount(row) {
      var reg = /^([1-9][0-9]*(\.\d+)?|(0\.(?!0+$)\d+))$/
      if (reg.test(row.no_delivery_count)) {
        if (row.no_delivery_count * 1 <= row.count - row.delivery_count) {
        } else {
          row.no_delivery_count =
            this.fixeds(row.count - row.delivery_count) * 1
        }
      } else {
        row.no_delivery_count = this.fixeds(row.count - row.delivery_count) * 1
      }
    },
    confirm(row) {
      console.log(row)
      this.order_delivery_id = row.order_delivery_id
      var item = row.item
      this.item_data = []
      for (let i = 0; i < item.length; i++) {
        const element = item[i]
        this.item_data.push({
          item_id: element.item_id,
          count: element.count * 1,
        })
      }
      console.log(this.item_data)
      this.dialogTableVisible = true
      this.delivery_type = 1
    },
    confirms(row) {
      console.log(row)
      this.order_delivery_id = row.order_delivery_id
      var item = row.item
      this.item_data = []
      for (let i = 0; i < item.length; i++) {
        const element = item[i]
        this.item_data.push({
          item_id: element.item_id,
          count: element.count * 1,
        })
      }
      this.dialogTableVisible = true
      this.delivery_type = 2
    },
    beforeUpload(file) {
      // loading效果
      var status = true
      const loading = this.$loading({
        lock: true,
        text: 'Loading',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      let { uploadFiles } = this.$refs.upload
      if (this.delivery_type == 1) {
        uploadFiles.forEach((item) => {
          var testmsg = item.name.substring(item.name.lastIndexOf('.') + 1)
          const extension =
            testmsg === 'jpg' ||
            testmsg === 'JPG' ||
            testmsg === 'png' ||
            testmsg === 'PNG' ||
            testmsg === 'gif' ||
            testmsg === 'GIF' ||
            testmsg === 'jpeg' ||
            testmsg === 'JPEG'
          if (!extension) {
            this.$notify.error({
              title: '提示',
              message: '上传图片只能是jpg / png / gif / jpeg格式!',
            })
            status = false
            loading.close()
            return
          }
        })
        if (status == false) {
          return
        }
        let fd = new FormData()
        fd.append('file', file)
        fd.append('order_delivery_id', this.order_delivery_id)
        fd.append('item_data', JSON.stringify(this.item_data))
        // 上传文件掉后台接口
        // this.tableData = [];
        this.$posts('/api/service/delivery/confirm', fd).then((res) => {
          if (res.success == true) {
            this.$notify({
              title: '成功',
              message: res.data,
              type: 'success',
            })
            this.search()
            this.dialogTableVisible = false
            loading.close()
          } else {
            this.$notify.error({
              title: '提示',
              message: res.data,
            })
          }
        })
        return false // 返回false不会自动上传
      } else {
        let fd = new FormData()
        fd.append('file', file)
        fd.append('order_delivery_id', this.order_delivery_id)
        // 上传文件掉后台接口
        // this.tableData = [];
        this.$posts('/api/service/delivery/delevery/img', fd).then((res) => {
          if (res.success == true) {
            this.$notify({
              title: '成功',
              message: res.data,
              type: 'success',
            })
            this.search()
            this.dialogTableVisible = false
            loading.close()
          } else {
            this.$notify.error({
              title: '提示',
              message: res.data,
            })
          }
        })
        return false // 返回false不会自动上传
      }
    },
    check(row) {
      var query = {
        img_url: row.confirm_img,
      }
      this.$posts('api/service/delivery/img?' + this.encode(query)).then(
        (res) => {
          this.img = res.data
          if (this.img.toLowerCase().indexOf('.pdf') != -1) {
            window.open(this.img)
          } else {
            this.dialogTableVisibles = true
          }
        }
      )
    },
    checks(row) {
      var query = {
        img_url: row.delivery_img,
      }
      this.$posts('api/service/delivery/img?' + this.encode(query)).then(
        (res) => {
          this.img = res.data
          if (this.img.toLowerCase().indexOf('.pdf') != -1) {
            window.open(this.img)
          } else {
            this.dialogTableVisibles = true
          }
        }
      )
    },
    detail(row) {
      this.dialogTableVisibless = true
      this.tableDatass = row.item
    },
    // 显示签收单
    see(row) {
      this.img_list = []
      this.pdf_list = []
      this.imgList = row.files
      var result = this.imgList
      for (let i = 0; i < result.length; i++) {
        const element = result[i]
        if (element.img_url.toLowerCase().indexOf('.pdf') != -1) {
          this.pdf_list.push(element)
        } else {
          this.img_list.push(element)
        }
      }
      console.log(this.pdf_list, this.img_list)
      this.imgFlag = true
    },
    del(row) {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          var query = {
            order_delivery_id: row.order_delivery_id,
          }
          console.log(query)
          this.$posts('api/service/delivery/delete', this.encode(query)).then(
            (res) => {
              if (res.success == true) {
                this.$notify({
                  title: '成功',
                  message: res.data,
                  type: 'success',
                })
                this.search()
              } else {
                this.$notify.error({
                  title: '提示',
                  message: res.data,
                })
              }
            }
          )
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    revoke(row) {
      this.$confirm('是否撤销签收单?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          var query = {
            order_delivery_id: row.order_delivery_id,
          }
          console.log(query)
          this.$posts(
            'api/service/delivery/confirm/revoke',
            this.encode(query)
          ).then((res) => {
            if (res.success == true) {
              this.$notify({
                title: '成功',
                message: res.data,
                type: 'success',
              })
              this.search()
            } else {
              this.$notify.error({
                title: '提示',
                message: res.data,
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消撤销',
          })
        })
    },
    invoicecolor(row) {
      if (row == 0) {
        return 'invoicered'
      }
      if (row == 2) {
        return 'invoiceblue'
      }
      if (row == 1) {
        return 'invoiceccc'
      }
    },
    colors(row) {
      if (row == 0) {
        return 'red'
      }
      if ((row = 2)) {
        return 'blue'
      }
    },
    //客户模糊查询联想的接口
    finds(e) {
      if (this.ruleForm.name == '') {
        this.returnCustomer = []
        this.departFlag = false
        this.ruleForm.customers = ''
      } else {
        var keywords = {
          keyword: this.ruleForm.name,
          type: 'all',
          page: 1,
          count: 20,
          quarantine: this.$store.state.is_isolation,
        }
        this.$fetchs(
          '/api/service/customer/customer/list?' + this.encode(keywords)
        ).then((res) => {
          if (res.data.data.length !== 0) {
            this.returnCustomer = res.data.data
            this.customerFlag = true
            this.departFlag = false
          } else {
            this.returnCustomer = []
          }
        })
      }
    },
    // 点击模糊查询结果
    pointCustomer(item) {
      this.disFlag = false
      this.customer_id = item.customer_id
      this.ruleForm.name = item.full_name
      this.customerFlag = false
    },
    //判断后端返回的数据为null的情况的一个方法，取第三个参数判断
    formatType: function (row, column, cellValue) {
      if (cellValue === null) {
        return ''
      } else {
        return cellValue.username
      }
    },
    //点否的时候关闭弹窗，刷新页面
    no() {
      this.invoiceflag = false
      this.search()
    },
    //分页事件,点击分页按钮事件，1,2,3,4那个
    triggerpage(val) {
      this.page = val //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
      this.search() //调用收款单列表数据方法
    },
    //弹窗分页事件,点击分页按钮事件，1,2,3,4那个
    triggerpagetan(val) {
      this.pagetan = val //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
      this.searchs() //调用收款单弹窗数据方法
    },
    // 点击创建收款单按钮
    gobill() {
      this.province = ''
      this.city = ''
      this.district = ''
      this.gridData = []
      this.count = 0
      this.amounttan = 0
      this.pagetan = 1
      this.type = '1'
      this.id = ''
      this.package_num = ''
      this.courier = ''
      this.courier_phone = ''
      this.deliveryAddress = ''
      this.copyflag = true
      this.searchs()
      var query = {
        order_id: this.order_id,
      }
      // 记忆地址
      this.$fetchs('api/service/delivery/address?' + this.encode(query)).then(
        (res) => {
          if (res.status_code == 200) {
            var list = res.data
            var newArr = []
            newArr = list.map((item) => ({ value: item }))
            this.deliveryAddressList = newArr
          } else {
            this.deliveryAddressList = []
          }
        }
      )
    },
    // 点击查询按钮
    find() {
      this.page = 1
      this.search()
    },
    // 点击弹窗查询
    findtan() {
      this.pagetan = 1
      this.searchs()
    },
    //弹窗接口，一个公共的方法，列表弹窗和查询都可以调
    searchs() {
      // this.count=0//清空之前选中的数量
      // this.amounttan=0//清空之前选中的金额
      this.loadingtan = true
      this.multipleSelection = []

      var query = {
        order_id: this.order_id,
      }
      this.$posts(
        '/api/service/delivery/detail/index',
        this.encode(query)
      ).then((res) => {
        if (res.success == true) {
          var result = res.data
          for (let i = 0; i < result.length; i++) {
            const element = result[i]
            element.no_delivery_count =
              this.fixeds(element.count - element.delivery_count) * 1
          }
          this.tableDatas = result
          console.log(this.tableDatas)
        } else {
          this.tableDatas = []
        }
        this.loadingtan = false
      })
    },
    delivery() {
      const loading = this.$loading({
        lock: true,
        text: 'Loading',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      var gid = sessionStorage.getItem('gid')
      var delivery_address = ''
      if (gid == 90) {
        if (
          this.deliveryAddress == '' ||
          this.province == '' ||
          this.city == '' ||
          this.district == ''
        ) {
          this.$notify.error({
            title: '提示',
            message: '发货地址不能为空',
          })
          loading.close()
          return
        } else {
          delivery_address = this.province +
            '/' +
            this.city +
            '/' +
            this.district +
            '/' +
            this.deliveryAddress
        }
      } else {
        if (this.deliveryAddress != '') {
          if (this.province == '' ||
            this.city == '' ||
            this.district == ''
          ) {
            this.$notify.error({
              title: '提示',
              message: '请填写完整发货地址',
            })
            loading.close()
            return
          } else {
            delivery_address = this.province +
              '/' +
              this.city +
              '/' +
              this.district +
              '/' +
              this.deliveryAddress
          }
        }
      }
      if (this.type == 2) {
        if (this.company_name == '') {
          this.$notify.error({
            title: '提示',
            message: '第三方物流公司不能为空',
          })
          loading.close()
          return
        }
        if (this.package_num == '') {
          this.$notify.error({
            title: '提示',
            message: '第三方物流单号不能为空',
          })
          loading.close()
          return
        }
      }
      if (this.type == 1) {
        if (this.courier == '') {
          this.$notify.error({
            title: '提示',
            message: '送货人不能为空',
          })
          loading.close()
          return
        }
        if (this.courier_phone == '' || this.courier_phone.length != 11) {
          this.$notify.error({
            title: '提示',
            message: '请输入正确送货人电话',
          })
          loading.close()
          return
        }
      }
      if (this.fh_full_name === '佛山市地铁运营有限公司') {
        if (this.value1 == '') {
          this.$notify.error({
            title: '提示',
            message: '预计送达时间不能为空',
          })
          loading.close()
          return
        }
      }
      if (this.multipleSelection.length == 0) {
        this.$notify.error({
          title: '提示',
          message: '请选择商品明细',
        })
        loading.close()
        return
      }
      var good = this.multipleSelection
      var item_data = []
      for (let i = 0; i < good.length; i++) {
        const element = good[i]
        item_data.push({
          item_id: element.item_id,
          count: element.no_delivery_count,
        })
      }

      var query = {
        is_factory: this.radios,
        order_id: this.order_id,
        company_name: this.type == 1 ? this.service_name : this.company_name,
        coding: this.type == 1 ? '' : this.coding,
        package_num: this.type == 1 ? 0 : this.package_num,
        courier: this.courier,
        courier_phone: this.courier_phone,
        type: this.type,
        item_data: JSON.stringify(item_data),
        delivery_address: delivery_address
      }
      if (this.fh_full_name === '佛山市地铁运营有限公司') {
        query.arrival_date = this.value1
      }
      this.$posts('api/service/delivery/create', this.encode(query)).then(
        (res) => {
          if (res.success == true) {
            this.copyflag = false
            this.$notify({
              title: '成功',
              message: res.data,
              type: 'success',
            })
            let order_delivery_id = res.order_delivery_id
            let query = {
              id: order_delivery_id,
              goverId: gid,
            }
            this.$postss("/api/order/addDeliver",this.encode(query)).then(res => {
              if(res.code == 200) {
                this.$notify({
                  title: '提示',
                  message: res.message,
                  type: 'success',
                })
              }else {
                this.$notify.error({
                  title: '提示',
                  message: res.message,
                })
              }
            })
            loading.close()
            this.search()
          } else {
            this.$notify.error({
              title: '提示',
              message: res.data,
            })
            loading.close()
          }
        }
      )
    },
    // 收款单列表的serch方法用来查询用户输入的条件,重新渲染列表,分页也重新渲染
    reset() {
      this.page = 1
      // this.checking_num = "";
      // this.admin_order_num = "";
      // this.amount = "";
      // this.full_name = "";
      // this.pattern = "";
      // this.invoice_status = "";
      // this.pay_status = "";
      // this.start_date = "";
      // this.end_date = "";
      // this.username = "";
      this.search()
    },
    search() {
      this.loading = true
      var query = {
        order_id: this.order_id,
      }
      this.$fetchs('/api/service/delivery/index?' + this.encode(query)).then(
        (res) => {
          this.loading = false
          if (res.success == true) {
            this.tableData = res.data
          } else {
            this.tableData = []
          }
        },
        (err) => {
          this.loading = false
        }
      )
    },
    // 去开票页,并传递id过去
    gostartinvoice() {
      this.$router.push({
        path: '/startinvoice/' + this.result + '/' + this.type + '/null',
      })
    },
    // 收款单详情接口
    // 点击收款单每一项的单号，跳转到详情页
    receiptDetails(row) {
      this.$router.push('/receiptDetails/' + row.order_checking_id)
    },
    // 点创建收款单关闭弹窗弹出开票弹窗并调创建收款单的接口
    tiaoinvoice() {
      var order_id = ''
      if (this.gridData.length == 0) {
        this.$notify.error({
          title: '提示',
          message: '请选择明细',
        })
      } else {
        for (let i = 0; i < this.gridData.length; i++) {
          order_id = order_id + this.gridData[i].order_id + ','
        }
        order_id = order_id.substring(0, order_id.length - 1)
        const loading = this.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)',
        })
        var creatbill = {
          order_id: order_id,
        }

        this.$posts(
          '/api/service/checkingOrder/checkingOrder',
          this.encode(creatbill)
        ).then(
          (res) => {
            loading.close()
            if (res.success == 'true') {
              this.copyflag = false
              this.invoiceflag = true
              this.result = res.result
              this.$notify({
                title: '成功',
                message: res.message,
                type: 'success',
              })
            } else {
              this.invoiceflag = false
              this.$notify.error({
                title: '提示',
                message: res.message,
              })
            }
          },
          (err) => {
            loading.close()
            this.$notify.error({
              title: '提示',
              message: '创建收款单失败',
            })
          }
        )
      }
    },
    //操作的开票按钮事件跳转开票页
    handleinvoice(index, row) {
      this.$router.push({
        path:
          '/startinvoice/' +
          row.order_checking_id +
          '/' +
          row.withOrder.pattern +
          '/' +
          row.invoice_check_id,
      })
    },
    // 收款记录跳转
    handlereceipt(row) {
      this.$router.push('/collectionRecord/' + row.order_checking_id)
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
        background: 'rgba(0, 0, 0, 0.7)',
      })
      this.$posts(
        'api/service/checkingOrder/checkingOrder/' + this.order_checking_id
      ).then(
        (res) => {
          loading.close()
          if (res.success == 'true') {
            this.$notify({
              title: '成功',
              message: res.message,
              type: 'success',
            })
            this.pauseflag = false
            this.search()
          } else {
            this.$notify.error({
              title: '提示',
              message: res.message,
            })
            this.pauseflag = false
          }
        },
        (err) => {
          loading.close()
        }
      )
    },
    // 点翻页的时候把已经勾选的数据保留方法
    handleSelectChange(val, obj) {
      this.multipleSelection = val
      let selected = val.length && val.indexOf(obj) !== -1
      if (selected == true) {
        if (this.gridData.length == 0) {
          this.gridData.push(obj)
        } else {
          var flag = true
          for (var i = 0; i < this.gridData.length; i++) {
            if (this.gridData[i].order_id == obj.order_id) {
              flag = false
              break
            }
          }
          if (flag == true) {
            this.gridData.push(obj)
          } else {
          }
        }
      } else {
        this.delones(obj)
      }
      var count = 0
      var amounttan = 0
      if (this.gridData.length == 0) {
        this.disabled = true
      } else {
        this.disabled = false
        for (var i = 0; i < this.gridData.length; i++) {
          count += 1
          amounttan = amounttan + (this.gridData[i].amount * 100) / 100 //返回的amounttan是个字符串乘1就是num类型，
        }
      }
      this.count = count
      this.amounttan = amounttan //在赋值给amounttan，进行模板绑定
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    resets() {
      this.$confirm('此操作将清空已选中明细, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.gridData = []
          this.count = 0
          this.searchs()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消清空',
          })
        })
    },
    handleSelectAllChange() {
      if (this.multipleSelection.length == 0) {
        for (var i = 0; i < this.tableDatas.length; i++) {
          this.delones(this.tableDatas[i])
        }
      } else {
        for (var i = 0; i < this.multipleSelection.length; i++) {
          this.addones(this.multipleSelection[i])
        }
      }
      var count = 0
      for (var i = 0; i < this.gridData.length; i++) {
        count += 1
      }
      this.count = count
      var amounttan = 0
      for (let i = 0; i < this.gridData.length; i++) {
        amounttan += (this.gridData[i].amount * 100) / 100
      }
      this.amounttan = amounttan
    },

    delones(row) {
      for (var i = 0; i < this.gridData.length; i++) {
        if (row.order_id == this.gridData[i].order_id) {
          this.gridData.splice(this.gridData.indexOf(this.gridData[i]), 1)
        }
      }
    },
    addones(row) {
      var flag = true
      for (var i = 0; i < this.gridData.length; i++) {
        if (this.gridData[i].order_id == row.order_id) {
          flag = false
          break
        }
      }
      if (flag == true) {
        this.gridData.push(row)
      } else {
      }
    },
    show() {
      if (this.gridData.length == 0) {
      } else {
        for (var i = 0; i < this.gridData.length; i++) {
          for (var j = 0; j < this.tableDatas.length; j++) {
            if (this.gridData[i].order_id == this.tableDatas[j].order_id) {
              this.$refs.multipleTable.toggleRowSelection(
                this.tableDatas[j],
                true
              )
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
  created() {
    this.$fetch('/address').then((res) => {
      this.optionss = res.result
    })
    // this.getreceiptList();
    this.order_id = this.$route.params.id
    this.search()
    this.$fetchs('api/pcadmin/couriers').then((res) => {
      this.expressComps = res.data
    })
    this.fh_full_name = sessionStorage.getItem('fh_full_name')
  },
  // beforeRouteEnter(to, from, next) {
  //   next(vm => {
  //     vm.order_id = vm.$route.params.id
  //     vm.search();
  //   });
  // },
  watch: {
    province(newVal, oldVal) {
      this.districtFlag = false
      this.city = ''
      for (var i = 0; i < this.optionss.length; i++) {
        if (this.optionss[i].name == newVal) {
          if (this.optionss[i].children == null) {
            this.cityFlag = false
            this.districtFlag = false
            this.cityName = ' '
            this.districtName = ' '
            this.city = 0
            this.district = 0
            this.provinceName = this.optionss[i].name
          } else {
            this.options2 = this.optionss[i].children
            this.provinceName = this.optionss[i].name
            this.cityFlag = true
          }
        }
      }
    },
    city(newVal, oldVal) {
      this.district = ''
      for (var i = 0; i < this.options2.length; i++) {
        if (this.options2[i].name == newVal) {
          if (this.options2[i].children == null) {
            this.districtFlag = false
            this.districtName = ' '
            this.district = 0
            this.cityName = this.options2[i].name
          } else {
            this.options3 = this.options2[i].children
            this.cityName = this.options2[i].name
            this.districtFlag = true
          }
        }
      }
    },
    district(newVal, oldVal) {
      for (var i = 0; i < this.options3.length; i++) {
        if (this.options3[i].name == newVal) {
          this.districtName = this.options3[i].name
        }
      }
    },
  },
}
</script>
<style lang="less" scoped>
.Logisticsclass {
  background-color: #f1f1f1;
  padding: 10px 5px;
  margin: 10px 0;
  border-radius: 5px;

  p {
    margin-bottom: 8px;
  }
}

.delete {
  font-size: 30px;
  vertical-align: top;
  cursor: pointer;
  margin-left: 10px;
  color: #409eff;
}

.darkBox {
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  background-color: rgba(0, 0, 0, 0.5);
  position: fixed;
  z-index: 9999;

  .imgArea {
    width: 600px;
    height: 400px;
    text-align: center;
    position: fixed;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    background-color: white;

    img {
      display: inline-block;
      // width: 100%;
      height: 100%;
      // line-height: 600px;
      // margin-top: -50px;
    }
  }

  .codeArea {
    width: 200px;
    position: fixed;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    background-color: white;
  }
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

.inputwidth {
  width: 200px;
}

.choose1 {
  margin-right: 30px;
}

.choose {
  width: 130px;
}

.delivery {
  padding: 20px;
}

.wid100 {
  width: 100%;
}

.wid50 {
  width: 50%;
}

// 创建收款单样式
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
  height: 240px;
  background-color: #fff;
  //   margin-top: 20px;
  margin-bottom: 35px;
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
    width: 90%;
    height: 660px;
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
  max-height: 440px;
  background-color: #fff;
  position: relative;
}

// 分页旁边订单数量金额
.ordernumber {
  width: 400px;
  // display: flex;
  // justify-content: space-around;
  font-size: 12px;
  padding: 34px 0;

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
.delivery .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
  // width: 220px;
}

.delivery .allinput {
  // width: 220px;
}

.delivery .row-bg {
  padding: 6px 0;
}

.delivery .grid-content label {
  text-align-last: right;
}

.delivery .fenye.el-pagination {
  top: 95%;
}

.delivery .edit {
  color: #2d54b1;
  background-color: rgb(222, 229, 241);
}

.delivery .del {
  color: red;
  background-color: rgb(238, 214, 211);
  border: #fff;
}

.delivery .tanfenye .el-pagination {
  top: 83%;
}

.delivery .el-button--primary {
  border-color: #ccc;
  background-color: #fff;
  color: #606266;
}

.delivery .sure.el-button+.el-button {
  margin-left: 103px;
}

.delivery .no.el-button+.el-button {
  margin-left: 103px;
}

.delivery .el-table th {
  background-color: #eaedf4;
}

.delivery .el-drawer__body {
  padding: 0 10px;
  overflow: auto;
}
</style>