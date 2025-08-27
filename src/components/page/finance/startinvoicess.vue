<template>
  <div class="startinvoice">
    <!-- 头部小标题 -->
    <div class="orderTop">
      <span class="guanli">财务管理 /</span>
      <span class="shoukuan"> {{ TEXT.company_name_short }}采购单 /</span>
      <span class="detail"> 上传发票</span>
    </div>
    <!-- 头部小标题 -->
    <!-- 顶部开票信息 -->
    <div class="top">
      <div class="message">发票信息</div>
      <!-- flex盒子 -->
      <div class="bigbox">
        <!-- 左右分别一个盒子 -->
        <!-- 左边盒子 -->
        <div class="topleft">
          <div>
            <span>发票号码：</span>
            <span>{{ invoiceNumber }}</span>
          </div>
          <div>
            <span>发票代码：</span>
            <span>{{ invoiceCode }}</span>
          </div>
          <div>
            <span>发票金额：</span>
            <span>{{ totalAmount }}</span>
          </div>
          <div>
            <span>税额：</span>
            <span>{{ totalTax }}</span>
          </div>
          <div>
            <span>开票日期：</span>
            <span>{{ billingDate }}</span>
          </div>
          <!-- <div>
            <span>发票内容：</span>
            <span>{{ 无 }}</span>
          </div> -->
          <div>
            <span>是否上传发票：</span>
            <span>{{ file == null ? '否' : '是' }}</span>
          </div>
        </div>
        <!-- 右边盒子 -->
        <div class="topright">
          <div class="leftborder">
            <div class="buy">购买方</div>
            <div class="details">
              <div>
                <span class="title">名称：</span>
                <span class="text">{{ purchaserName }}</span>
              </div>
              <div>
                <span class="title">纳税人识别号：</span>
                <span class="text">{{ purchaserTaxNo }}</span>
              </div>
              <div>
                <span class="title">地址、电话：</span>
                <span class="text" :title="purchaserAddressPhone">{{ purchaserAddressPhone }}</span>
              </div>
              <div>
                <span class="title">开户行及账号：</span>
                <span class="text" :title="purchaserBank">{{ purchaserBank }}</span>
              </div>
            </div>
          </div>
          <div class="rightborder">
            <div class="buy">销售方</div>
            <div class="details">
              <div>
                <span class="title">名称：</span>
                <span class="text">{{ salesName }}</span>
              </div>
              <div>
                <span class="title">纳税人识别号：</span>
                <span class="text">{{ salesTaxNo }}</span>
              </div>
              <div>
                <span class="title">地址、电话：</span>
                <span class="text" :title="salesAddressPhone">{{ salesAddressPhone }}</span>
              </div>
              <div>
                <span class="title">开户行及账号：</span>
                <span class="text" :title="salesBank">{{ salesBank }}</span>
              </div>
            </div>
          </div>
        </div>
        <!-- 左右分别一个盒子 -->
      </div>
      <!-- flex盒子 -->
    </div>
    <!-- 顶部开票信息 -->
    <!-- 中间应收劳务 -->
    <div class="top">
      <div class="message">
        货物或应税劳务、服务名称
        <span>
          <svg class="icon fuchuang" aria-hidden="true" @click="invoiceflag = true">
            <use xlink:href="#icon-mc-ywjc"></use>
          </svg>
        </span>
      </div>
      <!-- 劳务列表 -->
      <div class="foot-box">
        <div>
          <template>
            <el-table ref="multipleTable" tooltip-effect="dark" :data="tableData" style="width: 100%" height="197">
              <el-table-column type="index" width="50" label="序号">
              </el-table-column>
              <el-table-column prop="commodityName" label="货物（劳务）名称" min-width="150" show-overflow-tooltip>
              </el-table-column>
              <el-table-column prop="specificationModel" label="规格型号" min-width="150" show-overflow-tooltip>
              </el-table-column>
              <el-table-column prop="unit" label="单位" width="100">
              </el-table-column>
              <el-table-column prop="quantity" label="数量" width="100">
              </el-table-column>
              <el-table-column prop="unitPrice" label="单价" width="150">
                <template slot-scope="scope">
                  <span>{{ fixed(scope.row.unitPrice * 1) }}</span>
                </template></el-table-column>
              <el-table-column prop="amount" label="金额" width="150">
                <template slot-scope="scope">
                  <span>{{ fixed(scope.row.amount * 1) }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="taxRate" label="税率" width="100">
              </el-table-column>
              <el-table-column prop="tax" label="税额" width="150">
                <template slot-scope="scope">
                  <span>{{ fixed(scope.row.tax * 1) }}</span>
                </template>
              </el-table-column>
            </el-table>
          </template>
        </div>
      </div>
      <!-- 劳务列表-->

      <!-- 悬浮弹窗 -->
      <!-- <el-dialog
        v-el-drag-dialog
        :visible.sync="dialogTableVisible"
        title="Shipping address"
        @dragDialog="handleDrag"
      > -->
      <div class="goinvoice" v-if="invoiceflag">
        <div class="main">
          <!-- 中间应收劳务 -->
          <div class="top">
            <div class="message guanbi">
              <div>
                货物或应税劳务、服务名称
                <span>
                  <svg class="icon" aria-hidden="true">
                    <use xlink:href="#icon-mc-ywjc"></use>
                  </svg>
                </span>
              </div>
              <i class="el-icon-close right" @click="invoiceflag = false"></i>
            </div>
            <!-- 劳务列表 -->
            <div class="foot-box">
              <div>
                <template>
                  <el-table ref="multipleTable" tooltip-effect="dark" :data="tableData" style="width: 100%" height="197">
                    <el-table-column type="index" width="50" label="序号">
                    </el-table-column>
                    <el-table-column prop="commodityName" label="货物（劳务）名称" min-width="150" show-overflow-tooltip>
                    </el-table-column>
                    <el-table-column prop="specificationModel" label="规格型号" min-width="150" show-overflow-tooltip>
                    </el-table-column>
                    <el-table-column prop="unit" label="单位" width="100">
                    </el-table-column>
                    <el-table-column prop="quantity" label="数量" width="100">
                    </el-table-column>
                    <el-table-column prop="unitPrice" label="单价" width="150">
                      <template slot-scope="scope">
                        <span>{{ fixed(scope.row.unitPrice * 1) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column prop="amount" label="金额" width="150">
                      <template slot-scope="scope">
                        <span>{{ fixed(scope.row.amount * 1) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column prop="taxRate" label="税率" width="100">
                    </el-table-column>
                    <el-table-column prop="tax" label="税额" width="150">
                      <template slot-scope="scope">
                        <span>{{ fixed(scope.row.tax * 1) }}</span>
                      </template>
                    </el-table-column>
                  </el-table>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- </el-dialog> -->
      <!-- 悬浮弹窗 -->
    </div>
    <!-- 中间应收劳务 -->
    <!-- 底部选择订单明细 -->
    <div class="footorder">
      <div class="message">选择订单明细</div>
      <!-- 劳务列表 -->
      <div class="foot-box">
        <div>
          <template>
            <el-table ref="multipleTables" tooltip-effect="dark" :data="billDate" style="width: 100%" height="520"
              @selection-change="handleSelectionChange">
              <el-table-column type="selection" width="55" :selectable="disableCheckbox"> </el-table-column>
              <el-table-column prop="order.admin_order_num" label="订单号" width="100">
              </el-table-column>
              <el-table-column prop="name" label="商品名称" min-width="300" show-overflow-tooltip>
              </el-table-column>
              <el-table-column prop="price" label="单价" width="100">
                <template slot-scope="scope">
                  <span>{{ fixed(scope.row.price * 1) }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="count" label="数量" width="100">
                <template slot-scope="scope">
                  <span>{{ fixed(scope.row.count * 1) }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="amount" label="总金额" width="150">
                <template slot-scope="scope">
                  <span>{{ fixed(scope.row.amount * 1) }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="pay_status" label="收款状态" width="100">
              </el-table-column>
              <el-table-column prop="receive_payment_price" label="已收款金额" width="150">
                <template slot-scope="scope">
                  <span>{{
                    fixed(scope.row.receive_payment_price * 1)
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="is_invoiced" label="开票状态" width="100">
                <template slot-scope="scope">
                  <span>{{
                    scope.row.is_invoiced == 0
                    ? "未开票"
                    : scope.row.is_invoiced == 1
                      ? "部分开票"
                      : "已开票"
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="invoice_price" label="已开票金额" width="130">
                <template slot-scope="scope">
                  <span>{{ fixed(scope.row.invoice_price * 1) }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="invoice_price" label="已开票数量" width="130">
                <template slot-scope="scope">
                  <span>{{ fixed(scope.row.invoice_count * 1) }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="invoice_price" label="申请数量" width="150">
                <template slot-scope="scope" prop="count">
                  <el-input v-model="scope.row.apply_count" @blur="modcount(scope.row)"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="admin.username" label="创建人" width="100">
              </el-table-column>
              <el-table-column prop="add_date" label="创建时间" width="150">
              </el-table-column>
            </el-table>
          </template>
        </div>
      </div>
      <!-- 劳务列表-->
    </div>
    <!-- 底部选择订单明细 -->
    <!-- 最底部开票按钮 -->
    <div class="buttonbox">
      <div class="total">
        <span>明细数量：</span>
        <label>{{ total_count }}</label>
        <span>金额：</span>
        <label>{{ total_amount }}</label>
      </div>
      <el-button size="medium " class="buttoncss" @click="openwidow">确定</el-button>
      <el-button size="medium " class="buttoncsss" @click="flag1 = true">重新上传发票</el-button>
    </div>
    <!-- 最底部开票按钮 -->
    <!--上传发票照片 弹窗 -->
    <div class="darkBoxs" v-if="flag1">
      <div class="main">
        <div class="top1">
          <span>上传进项票发票照片</span>
          <i class="el-icon-close right" @click="$router.go(-1)"></i>
        </div>
        <div class="xuxian">
          <el-upload class="upload-demo" drag ref="upload" action="123" :before-upload="beforeUpload" multiple name="file" accept=".pdf,.jpg,.png,.jpeg"
            :data="paramsData" :headers="myHeaders">
            <i class="el-icon-upload"></i>
            <div class="el-upload__text">
              将文件拖到此处，或<em>点击上传</em>
            </div>
            <div class="el-upload__tip" slot="tip">
              只能上传jpg/png/pdf文件，且图片不能超过500kb，pdf不能超过8mb
            </div>
          </el-upload>
          <div class="usehead">
            无法识别？试试
            <span @click="usehead">手动输入</span>
          </div>
        </div>
        <!-- <div class="bottom">
          <el-button
            size="medium"
            type="primary"
            class="sure"
            @click="uploadpic"
            >开始识别</el-button
          >
        </div> -->
      </div>
    </div>
    <div class="darkBoxs" v-if="flag6">
      <div class="main">
        <div class="top1">
          <span>电子发票必须重新上传图片！</span>
          <i class="el-icon-close right" @click="$router.go(-1)"></i>
        </div>
        <div class="xuxian">
          <el-upload class="upload-demo" drag ref="upload" action="123" :before-upload="beforeUploads" multiple name="file"
            :data="paramsData" :headers="myHeaders">
            <i class="el-icon-upload"></i>
            <div class="el-upload__text">
              将文件拖到此处，或<em>点击上传</em>
            </div>
            <div class="el-upload__tip" slot="tip">
              只能上传jpg/png文件，且不超过500kb
            </div>
          </el-upload>
          <!-- <div class="usehead">
            无法识别？试试
            <span @click="usehead">手动输入</span>
          </div> -->
        </div>
      </div>
    </div>
    <!--上传发票照片 弹窗 -->
    <!--手动输入四要素 弹窗 -->
    <div class="darkBoxs" v-if="flag2">
      <div class="main main1">
        <div class="top1">
          <span>进项票四要素填写</span>
          <i class="el-icon-close right" @click="flag2 = false; flag1 = true"></i>
        </div>
        <div class="formlist">
          <el-tabs v-model="activeName" @tab-click="handleClick">
            <el-tab-pane label="旧版发票" name="first">
              <el-form ref="form" :model="formData" label-width="110px" :rules="ruless">
                <el-form-item label="发票代码" prop="invoiceCode">
                  <el-input v-model="formData.invoiceCode" class="invoice1"></el-input>
                </el-form-item>
                <el-form-item label="发票号码" prop="invoiceNumber">
                  <el-input v-model="formData.invoiceNumber" class="invoice1"></el-input>
                </el-form-item>
                <el-form-item label="开票日期" prop="billingDate">
                  <el-date-picker v-model="formData.billingDate" type="date" class="invoice1" placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
                <el-form-item label="不含税金额" prop="totalAmount">
                  <el-input v-model="formData.totalAmount" class="invoice1"></el-input>
                </el-form-item>
                <el-form-item label="校验码后6位" required v-show="formData.invoiceCode.length > 10 ? true : false">
                  <el-input v-model="formData.checkCode" class="invoice1"></el-input>
                </el-form-item>
              </el-form>
            </el-tab-pane>
            <el-tab-pane label="新版电子发票" name="second">
              <el-form ref="forms" :model="formDatas" label-width="110px" :rules="ruless">
                <el-form-item label="发票号码" prop="invoiceNumber">
                  <el-input v-model="formDatas.invoiceNumber" class="invoice1"></el-input>
                </el-form-item>
                <el-form-item label="开票日期" prop="billingDate">
                  <el-date-picker v-model="formDatas.billingDate" type="date" class="invoice1" placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
                <el-form-item label="含税金额" prop="totalAmount">
                  <el-input v-model="formDatas.totalAmount" class="invoice1"></el-input>
                </el-form-item>
                <!-- <div class="zhuyi" style="margin-bottom: 8px;margin-top: 5px;">注：填写价税合计金额</div> -->

              </el-form>

            </el-tab-pane>
          </el-tabs>

        </div>
        <div class="bottom">
          <el-button v-if="activeName == `first`" size="medium" type="primary" class="sure"
            @click="submitForms('form')">开始识别</el-button>
          <el-button v-else size="medium" type="primary" class="sure" @click="submitFormss('forms')">开始识别</el-button>
        </div>
      </div>
    </div>
    <!--手动输入 弹窗 -->
    <!--校验中 成功  失败 三个 弹窗 -->
    <div class="darkBoxs" v-if="flag3">
      <div class="main main1 main3">
        <div class="top1">
          <span>上传进项票发票照片</span>
          <i class="el-icon-close right" @click="fanhui" v-if="jiaoyan == 1 ? false : true"></i>
        </div>
        <div class="checkout" v-if="jiaoyan == 1 ? true : false">
          <div class="picgif">
            <img src="../../../img/jiaoyan.gif" alt="" />
          </div>
          <div class="check">校验中...</div>
        </div>
        <div class="checkout" v-if="jiaoyan == 2 ? true : false">
          <div class="pic"><img src="../../../img/success.png" alt="" /></div>
          <div class="check">校验成功</div>
        </div>
        <div class="checkout" v-if="jiaoyan == 3 ? true : false">
          <div class="pic"><img src="../../../img/loser.png" alt="" /></div>
          <div class="check loser">
            {{ errormsg }}
          </div>
          <br />
          <div class="new" @click="repeat">重新上传</div>
        </div>
        <div class="checkout" v-if="jiaoyan == 4 ? true : false">
          <div class="pic"><img src="../../../img/success.png" alt="" /></div>
          <div class="check">获取上次发票信息成功</div>
        </div>
      </div>
    </div>
    <!--校验中 成功  失败 三个 弹窗 -->
    <!--后加的填写客户发票信息 弹窗 -->
    <div class="darkBoxs" v-if="flag4">
      <div class="main">
        <div class="top1">
          <span>{{ title }}</span>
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
              <el-select v-model="ruleForm.invoice_type">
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
          <div class="zhuyi">
            注：请务必填写客户的开票信息，填写之后系统会自动生成客户的开票申请单，并推送给{{ TEXT.company_name_short }}财务部进行销项开票
          </div>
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
          <el-button size="medium" type="primary" class="sure sure1" @click="nextForm('ruleForm')">
            {{ customerGet.length == 0 ? '填写完成' : '填写下一个' }}</el-button>
        </div>
      </div>
    </div>
    <!--后加的填写客户开票信息 弹窗 -->
    <div class="darkBoxs" v-if="flag5">
      <div class="mains">
        <div class="top1">
          <span>全部客户开票信息</span>
          <i class="el-icon-close right" @click="flag5 = false; flag4 = false"></i>
        </div>
        <div>
          <el-table ref="multipleTable" tooltip-effect="dark" :data="customerPost" style="width: 100%" height="300">
            <el-table-column type="index" width="50" label="序号">
            </el-table-column>
            <el-table-column prop="customer_id" label="客户名称" width="150" show-overflow-tooltip :formatter="formatType1">
            </el-table-column>
            <el-table-column prop="invoice_title" label="发票抬头" width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="contact" label="联系人" width="100">
            </el-table-column>
            <el-table-column prop="phone" label="电话" width="120">
            </el-table-column>
            <el-table-column prop="invoice_type" label="发票类型" width="100" :formatter="formatType2">
            </el-table-column>
            <el-table-column prop="bank" label="开户行" width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="bank_num" label="银行账号" width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="duty_num" label="税号" width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="invoice_content" label="发票内容" width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="remark" label="备注" width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="delivery_type" label="配送方式" width="100">
            </el-table-column>
            <el-table-column prop="address" label="地址" width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="email" label="邮箱" width="100" show-overflow-tooltip>
            </el-table-column>
          </el-table>
          <div class="zhuyi">
            注：请仔细检查所有开票信息是否正确
          </div>
        </div>
        <div class="bottom">
          <!-- <el-button
            size="medium"
            type="primary"
            class="sure sure1"
            @click="submitForm('ruleForm')"
            >确定</el-button
          > -->
          <el-button size="medium" type="primary" class="sure sure1" @click="submitForm">立即开票</el-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import "../icon/iconfont.js";
import elDragDialog from "@/directive/el-drag-dialog";
// var tokens = sessionStorage.getItem("tokens");
export default {
  directives: {
    elDragDialog
  },
  name: "",
  data() {
    return {
      activeName: 'first',
      jiaoyan: "",
      // loading:true,//loading效果
      invoiceflag: false, //悬浮弹窗
      flag1: true, //上传发票照片弹窗
      flag2: false, //手动输入，发票四要素弹窗
      flag3: false, //校验中弹窗
      flag4: false, //填写客户发票信息弹窗
      flag5: false, //校验成功
      flag6: false, //校验失败
      formData: {
        invoiceCode: "",
        invoiceNumber: "",
        billingDate: "",
        totalAmount: "",
        checkCode: ''
      }, //表单数据
      formDatas: {
        invoiceCode: "",
        invoiceNumber: "",
        billingDate: "",
        totalAmount: "",
        checkCode: ''
      }, //表单数据
      tableData: [], //订单明细列表数据
      billDate: [], //对账单列表数据
      id: "", //验证真伪那个id
      invoiceNumber: "", //发票号码
      invoiceCode: "", //发票代码
      totalAmount: "", //发票金额
      totalTax: "", //税额
      billingDate: "", //开票日期
      purchaserName: "", //购方名称
      purchaserTaxNo: "", //购方税号
      purchaserAddressPhone: "", //购方地址电话
      purchaserBank: "", //购方开户行及账号
      salesName: "", //销售方名称
      salesTaxNo: "", //销售方税号
      salesAddressPhone: "", //销售方地址电话
      salesBank: "", //销售方开户和账户
      commodityName: "", //货物名称
      specificationModel: "", //规格型号
      unit: "", //单位
      quantity: "", //数量
      unitPrice: "", //单价
      amount: "", //金额
      taxRate: "", //税率
      tax: "", //税额
      count: "", //数量
      //点开票弹出客户绑定的数据
      full_name: "", //客户名称
      multipleSelection: [],
      ruleForm: {
        customer_id: "", //客户id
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
        email: ""
      },
      //表单验证规则
      rules: {
        invoice_title: [{
          required: true,
          message: "请输入发票抬头",
          trigger: "blur"
        },],
        duty_num: [{
          required: true,
          message: "请输入客户税号",
          trigger: "blur"
        },],
        invoice_content: [{
          required: true,
          message: "请输入发票内容",
          trigger: "blur"
        },],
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
        },],

        bank: [{
          required: true,
          message: "请输入开户行",
          trigger: "blur"
        }],
        bank_num: [{
          required: true,
          message: "请输入银行账号",
          trigger: "blur"
        },],
        contact: [{
          required: true,
          message: "请输入联系人",
          trigger: "blur"
        }],
        delivery_type: [{
          required: true,
          message: "请输入配送方式",
          trigger: "blur",
        },],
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
      ruless: {
        invoiceCode: [{
          required: true,
          message: "请输入发票代码",
          trigger: "blur"
        },],
        invoiceNumber: [{
          required: true,
          message: "请输入发票号码",
          trigger: "blur"
        },],
        billingDate: [{
          required: true,
          message: "请选择日期",
          trigger: "change"
        },],
        totalAmount: [{
          required: true,
          message: "请输入发票金额",
          trigger: "blur"
        },],
      },
      errormsg: '',
      customer_invoice: [],
      total_count: 0,
      total_amount: 0,
      customer: [],
      customerGet: [],
      customerPost: [],
      title: '填写客户开票信息',
      file:null,
      invoiceType:null,
      obj:null
    };
  },
  components: {},
  computed: {
    paramsData: function () {
      let params = {
        type: 2,
      };
      return params;
    },
  },
  beforeMount() { },
  mounted() { },
  methods: {
    formatType1: function (row, column, cellValue) {
      for (var i = 0; i < this.customer.length; i++) {
        if (cellValue == this.customer[i].customer_id) {
          return this.customer[i].customer.full_name
        }
      }
    },
    formatType2: function (row, column, cellValue) {
      if (cellValue == 1) {
        return '增票'
      } else if (cellValue == 2) {
        return '普票'
      } else if (cellValue == 3) {
        return '电子票'
      }
    },
    disableCheckbox(row, rowIndex) {
      if (row.count * 1 - row.invoice_count == 0) {
        return false;
      } else {
        return true;
      }
    },
    modcount(row) {
      var reg = /^([1-9][0-9]*(\.\d+)?|(0\.(?!0+$)\d+))$/;
      if (reg.test(row.apply_count)) {
        if (row.apply_count * 1 <= (row.count * 1 - row.invoice_count * 1) / 1) {

        } else {
          row.apply_count = (row.count * 1 - row.invoice_count * 1) / 1
        }
      } else {
        // row.apply_count = (row.count * 1- row.invoice_count * 1) / 1
      }
      this.totals()
    },
    fanhui() {
      if (this.jiaoyan == 3) {
        this.flag3 = false
        this.flag1 = true
      } else if (this.jiaoyan == 2) {
        this.flag3 = false
      } else {

      }
    },
    //文件上传调用的方法
    beforeUpload(file) {
      // loading效果
      // const loading = this.$loading({
      //   lock: true,
      //   text: "Loading",
      //   spinner: "el-icon-loading",
      //   background: "rgba(0, 0, 0, 0.7)",
      // });
      this.flag1 = false;
      this.jiaoyan = 1;
      if (this.jiaoyan == 1) {
        this.flag3 = true;
      }
      let fd = new FormData();
      console.log(file);
      fd.append("file", file);
      fd.append("type", 2);
      // 上传文件掉后台接口
      // this.tableData = [];
      this.$posts("/api/service/invoice/upload", fd).then(
        (res) => {
          if (res.success == "true") {
            this.file = file
            this.id = res.id;
            // loading.close();
            // this.loading=false
            // 校验中弹框
            this.jiaoyan = 2;
            if (this.jiaoyan == 2) {
              this.flag3 = true;
              var that = this;
              setTimeout(function () {
                that.flag3 = false;
              }, 2000);
            }
            // this.$notify({
            //   title: "上传发票成功",
            //   message: res.message,
            //   type: "success",
            // });
            var result = res.ver_invoice[0].veritem;

            for (var i = 0; i < result.length; i++) {
              if (result[i].name == "invoiceNumber") {
                this.invoiceNumber = result[i].content;
              }
              if (result[i].name == "invoiceCode") {
                this.invoiceCode = result[i].content;
              }
              if (result[i].name == "totalAmount") {
                this.totalAmount = result[i].content;
              }
              if (result[i].name == "totalTax") {
                this.totalTax = result[i].content;
              }
              if (result[i].name == "billingDate") {
                this.billingDate = result[i].content;
              }
              //购方和销售方数据渲染
              if (result[i].name == "purchaserName") {
                this.purchaserName = result[i].content;
              }
              if (result[i].name == "purchaserTaxNo") {
                this.purchaserTaxNo = result[i].content;
              }
              if (result[i].name == "purchaserAddressPhone") {
                this.purchaserAddressPhone = result[i].content;
              }
              if (result[i].name == "purchaserBank") {
                this.purchaserBank = result[i].content;
              }
              if (result[i].name == "salesName") {
                this.salesName = result[i].content;
              }
              if (result[i].name == "salesTaxNo") {
                this.salesTaxNo = result[i].content;
              }
              if (result[i].name == "salesAddressPhone") {
                this.salesAddressPhone = result[i].content;
              }
              if (result[i].name == "salesBank") {
                this.salesBank = result[i].content;
              }
              if (result[i].name == "invoiceType") {
                this.invoiceType = result[i].content * 1;
              }
            }
            //货物名称等列表渲染
            if (res.ver_invoice[0].invoiceLists[0].length !== 0) {
              this.tableData = res.ver_invoice[0].invoiceLists[0];
            } else {
              this.tableData = [];
              return;
            }

            //成功之后再去调对账单订单明细接口
            var billid = {
              //receipt页面传过来的对账单id
              order_id: this.$route.params.order_id,
              checking_num: this.$route.params.checking_num == 'null' ? '' : this.$route.params.checking_num,
              //验证id是上传发票返回的id，传给订单明细
              invoiceCheck_id: res.id,
            };
            this.$fetchs(
              "/api/service/orderItem/inputInvoice/items?" + this.encode(billid)
            ).then((res) => {
              if (res.success == 'false') {
                this.$notify.error({
                  title: "提示",
                  message: res.message,
                  duration: 5000
                });
                this.$router.go(-1)
                return
              }
              // this.customer = res.customer
              // this.customer_invoice = res.customer_invoice
              var billDate = res.data
              for (var i = 0; i < billDate.length; i++) {
                billDate[i].apply_count = this.fixed(billDate[i].count * 1 - billDate[i].invoice_count * 1, 6) * 1 / 1
              }
              var billDates = []
              for (var i = 0; i < billDate.length; i++) {
                // if (billDate[i].apply_count != 0) {
                billDates.push(billDate[i])
                // }
              }
              this.billDate = billDates;
              var that = this
              setTimeout(function () {
                for (let i = 0; i < that.billDate.length; i++) {
                  const element = that.billDate[i];
                  if (element.default == 1 && element.count * 1 != element.invoice_count * 1) {
                    that.$refs.multipleTables.toggleRowSelection(element, true)
                  }
                }
              }, 500)
              // if(res.customer_invoice == null){
              //   this.customer_invoice = null
              // }else{
              //   this.customer_invoice = res.customer_invoice
              // }
            });
          } else {
            // this.$notify.error({
            //   title: "提示",
            //   message: "上传发票失败，请重新上传",
            // });
            this.jiaoyan = 3;
            if (this.jiaoyan == 3) {
              this.flag3 = true;
              this.errormsg = res.message
            }
          }
        },
        (err) => {
          this.jiaoyan = 3;
          if (this.jiaoyan == 3) {
            this.flag3 = true;
            this.errormsg = '扫描失败请重试!'
          }
        }
      );
      return false; // 返回false不会自动上传
    },
    beforeUploads(file) {
      const loading = this.$loading({
        lock: true,
        text: "Loading",
        spinner: "el-icon-loading",
        background: "rgba(0, 0, 0, 0.7)",
      });
      let fd = new FormData();
      fd.append("file", file);
      fd.append("orderItem", JSON.stringify(this.obj));
      fd.append("invoiceCheck_id", this.id);
      this.$posts(
        "/api/service/invoice/orderItem/invoice",
        fd
      ).then((res) => {
        loading.close();
        if (res.success == "true") {
          this.flag6 = false;
          this.$notify({
            title: "成功",
            message: res.message,
            type: "success",
            duration: 5000,
          });
          var flag = [0, 0, 0, 0, 0, 1, 0];
          this.$store.commit('add_workflag', flag)
          this.$router.push("/invoiceList");
        } else {
          this.$notify.error({
            title: "提示",
            message: res.message,
          });
        }
      });
      return false; // 返回false不会自动上传
    },

    //点击开票弹出填写客户信息弹框
    submitForm() {
      // this.$refs[formName].validate((valid) => {
      //   if (valid) {

      const loading = this.$loading({
        lock: true,
        text: "Loading",
        spinner: "el-icon-loading",
        background: "rgba(0, 0, 0, 0.7)",
      });
      // this.flag4 = false
      //客户输入的信息必选的
      // let customer = {
      //   customer_id: this.ruleForm.customer_id,
      //   invoice_title: this.ruleForm.invoice_title,
      //   duty_num: this.ruleForm.duty_num,
      //   invoice_content: this.ruleForm.invoice_content,
      //   phone: this.ruleForm.phone,
      //   address: this.ruleForm.address,
      //   invoice_type: this.ruleForm.invoice_type,
      //   bank: this.ruleForm.bank,
      //   bank_num: this.ruleForm.bank_num,
      //   contact: this.ruleForm.contact,
      //   delivery_type: this.ruleForm.delivery_type,
      //   remark: this.ruleForm.remark,
      //   email:this.ruleForm.email
      // };
      //后端返回的必传的数据的信息需要循环

      var allprice = 0;
      var obj = [];
      for (let i = 0; i < this.multipleSelection.length; i++) {
        var items = {
          item_id: this.multipleSelection[i].item_id,
          order_id: this.multipleSelection[i].order_id,
          count: this.multipleSelection[i].apply_count,
          goods_id: this.multipleSelection[i].goods_id,
          price: this.multipleSelection[i].price,
          goods_name: this.trim(this.multipleSelection[i].name),
        };
        obj.push(items);
      }
      //循环算总金额
      for (let i = 0; i < this.multipleSelection.length; i++) {
        allprice +=
          this.multipleSelection[i].price * this.multipleSelection[i].apply_count;
      }

      allprice = this.fixed(allprice * 1);
      let invoice = {
        customer: JSON.stringify(this.customerPost), //所有客户填
        orderItem: JSON.stringify(obj), //订单，选哪个传哪个
        invoiceCheck_id: this.id, //验证id
        order_checking_id: this.$route.params.order_checking_id,
        money: allprice, //计算总金额
      };

      this.$posts(
        "/api/service/invoice/invoice",
        this.encode(invoice)
      ).then((res) => {
        loading.close();
        if (res.success == "true") {
          this.flag4 = false;
          this.$notify({
            title: "成功",
            message: res.message,
            type: "success",
            duration: 5000,
          });
          this.$router.push("/invoiceList");
        } else {
          this.flag4 = false
          this.flag5 = false
          this.$notify.error({
            title: "提示",
            message: res.message,
          });
        }
      }, err => {
        loading.close();
        this.flag4 = false
        this.flag5 = false
      });
      //   } else {
      //     return false;
      //   }
      // });
    },
    nextForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const loading = this.$loading({
            lock: true,
            text: "Loading",
            spinner: "el-icon-loading",
            background: "rgba(0, 0, 0, 0.7)",
          });
          if (this.customerGet.length == 0) {
            let customer = {
              customer_id: this.ruleForm.customer_id,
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
              email: this.ruleForm.email
            };
            this.customerPost.push(customer)

            loading.close();
            if (this.customerPost.length == 1) {
              this.submitForm()
            } else {
              this.flag5 = true
            }
          } else {
            let customer = {
              customer_id: this.ruleForm.customer_id,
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
              email: this.ruleForm.email
            };
            this.customerPost.push(customer)

            this.full_name = this.customerGet[0].customer.full_name; //赋值给data里
            var customer_id = this.customerGet[0].customer_id
            this.customerGet.splice(0, 1);
            var that = this
            setTimeout(function () {
              that.$refs['ruleForm'].resetFields();
              that.ruleForm.invoice_type = '1'
              var customer_invoice = that.customer_invoice[customer_id]
              if (customer_invoice != null) {
                if (customer_invoice.invoice_type == 3) {
                  that.ruleForm.invoice_title = customer_invoice.invoice_title
                  that.ruleForm.contact = customer_invoice.contact
                  that.ruleForm.phone = customer_invoice.phone
                  that.ruleForm.invoice_type = customer_invoice.invoice_type.toString()
                  that.ruleForm.email = customer_invoice.email
                  that.ruleForm.invoice_content = customer_invoice.invoice_content
                  that.ruleForm.delivery_type = customer_invoice.delivery_type
                  that.ruleForm.address = customer_invoice.address
                  that.ruleForm.duty_num = customer_invoice.duty_num
                  that.ruleForm.remark = customer_invoice.remark
                } else {
                  that.ruleForm.invoice_title = customer_invoice.invoice_title
                  that.ruleForm.contact = customer_invoice.contact
                  that.ruleForm.phone = customer_invoice.phone
                  that.ruleForm.invoice_type = customer_invoice.invoice_type.toString()
                  that.ruleForm.bank = customer_invoice.bank
                  that.ruleForm.bank_num = customer_invoice.bank_num
                  that.ruleForm.invoice_content = customer_invoice.invoice_content
                  that.ruleForm.delivery_type = customer_invoice.delivery_type
                  that.ruleForm.address = customer_invoice.address
                  that.ruleForm.duty_num = customer_invoice.duty_num
                  that.ruleForm.remark = customer_invoice.remark
                }
                that.ruleForm.customer_id = customer_id; //赋值给客户id
              } else {
                var reset = {
                  customer_id: "", //客户id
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
                  email: ""
                }
                that.ruleForm = reset
                that.ruleForm.customer_id = customer_id; //赋值给客户id
              }
              loading.close();
            }, 500)
          }
        } else {
          return false;
        }
      });
    },
    submitForms(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.jiaoyan = 1;
          this.flag3 = true;
          this.flag2 = false;
          var query = {
            invoiceCode: this.formData.invoiceCode,
            invoiceNumber: this.formData.invoiceNumber,
            billingDate: this.timestampToTime(parseInt(new Date(this.formData.billingDate).getTime() / 1000)),
            totalAmount: this.formData.totalAmount,
            // checkCode:this.formData.checkCode
          }
          if (this.formData.checkCode == '' && this.formData.invoiceCode.length > 10) {
            this.$notify.error({
              title: '提示',
              message: '增值税普通发票请填写校验码后6位'
            })
            this.flag2 = true
            this.flag3 = false
            return
          } else {
            query.checkCode = this.formData.checkCode

          }
          this.$posts(
            "api/service/invoice/ver_invoice",
            this.encode(query)
          ).then((res) => {
            if (res.success == "false") {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
              this.flag2 = true
              this.flag3 = false
            } else {
              this.id = res.id;
              // loading.close();
              // this.loading=false
              // 校验中弹框
              this.jiaoyan = 2;
              if (this.jiaoyan == 2) {
                this.flag3 = true;
                var that = this;
                setTimeout(function () {
                  that.flag3 = false;
                }, 2000);
              }
              // this.$notify({
              //   title: "上传发票成功",
              //   message: res.message,
              //   type: "success",
              // });
              var result = res.ver_invoice[0].veritem;

              for (var i = 0; i < result.length; i++) {
                if (result[i].name == "invoiceNumber") {
                  this.invoiceNumber = result[i].content;
                }
                if (result[i].name == "invoiceCode") {
                  this.invoiceCode = result[i].content;
                }
                if (result[i].name == "totalAmount") {
                  this.totalAmount = result[i].content;
                }
                if (result[i].name == "totalTax") {
                  this.totalTax = result[i].content;
                }
                if (result[i].name == "billingDate") {
                  this.billingDate = result[i].content;
                }
                //购方和销售方数据渲染
                if (result[i].name == "purchaserName") {
                  this.purchaserName = result[i].content;
                }
                if (result[i].name == "purchaserTaxNo") {
                  this.purchaserTaxNo = result[i].content;
                }
                if (result[i].name == "purchaserAddressPhone") {
                  this.purchaserAddressPhone = result[i].content;
                }
                if (result[i].name == "purchaserBank") {
                  this.purchaserBank = result[i].content;
                }
                if (result[i].name == "salesName") {
                  this.salesName = result[i].content;
                }
                if (result[i].name == "salesTaxNo") {
                  this.salesTaxNo = result[i].content;
                }
                if (result[i].name == "salesAddressPhone") {
                  this.salesAddressPhone = result[i].content;
                }
                if (result[i].name == "salesBank") {
                  this.salesBank = result[i].content;
                }
                if (result[i].name == "invoiceType") {
                  this.invoiceType = result[i].content * 1;
                }
              }
              //货物名称等列表渲染
              if (res.ver_invoice[0].invoiceLists[0].length !== 0) {
                this.tableData = res.ver_invoice[0].invoiceLists[0];
              } else {
                this.tableData = [];
                return;
              }

              //成功之后再去调对账单订单明细接口
              var billid = {
                //receipt页面传过来的对账单id
                order_id: this.$route.params.order_id,
                checking_num: this.$route.params.checking_num == 'null' ? '' : this.$route.params.checking_num,
                //验证id是上传发票返回的id，传给订单明细
                invoiceCheck_id: res.id,
              };
              this.$fetchs(
                "/api/service/orderItem/inputInvoice/items?" + this.encode(billid)
              ).then((res) => {
                if (res.success == 'false') {
                  this.$notify.error({
                    title: "提示",
                    message: res.message,
                    duration: 5000
                  });
                  this.$router.go(-1)
                  return
                }
                // this.customer = res.customer
                // this.customer_invoice = res.customer_invoice
                var billDate = res.data
                for (var i = 0; i < billDate.length; i++) {
                  billDate[i].apply_count = this.fixed(billDate[i].count * 1 - billDate[i].invoice_count * 1, 6) * 1 / 1
                }
                var billDates = []
                for (var i = 0; i < billDate.length; i++) {
                  // if (billDate[i].apply_count != 0) {
                  billDates.push(billDate[i])
                  // }
                }
                this.billDate = billDates;
                var that = this
                setTimeout(function () {
                  for (let i = 0; i < that.billDate.length; i++) {
                    const element = that.billDate[i];
                    if (element.default == 1 && element.count * 1 != element.invoice_count * 1) {
                      that.$refs.multipleTables.toggleRowSelection(element, true)
                    }
                  }
                }, 500)
                // if(res.customer_invoice == null){
                //   this.customer_invoice = null
                // }else{
                //   this.customer_invoice = res.customer_invoice
                // }
              });
            }
          }, err => {
            this.$notify.error({
              title: "提示",
              message: '识别超时'
            });
            this.flag2 = true
            this.flag3 = false
          });
        } else {
          return false;
        }
      });
    },
    submitFormss(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.jiaoyan = 1;
          this.flag3 = true;
          this.flag2 = false;
          var query = {
            invoiceCode: this.formDatas.invoiceCode,
            invoiceNumber: this.formDatas.invoiceNumber,
            billingDate: this.timestampToTime(parseInt(new Date(this.formDatas.billingDate).getTime() / 1000)),
            totalAmount: this.formDatas.totalAmount,
            checkCode: ''
          }
          if (this.formDatas.checkCode == '' && this.formDatas.invoiceCode.length > 10) {
            this.$notify.error({
              title: '提示',
              message: '增值税普通发票请填写校验码后6位'
            })
            this.flag2 = true
            this.flag3 = false
            return
          } else {
            // query.checkCode = this.formData.checkCode

          }
          this.$posts(
            "api/service/invoice/ver_invoice",
            this.encode(query)
          ).then((res) => {
            if (res.success == "false") {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
              this.flag2 = true
              this.flag3 = false
            } else {
              this.id = res.id;
              // loading.close();
              // this.loading=false
              // 校验中弹框
              this.jiaoyan = 2;
              if (this.jiaoyan == 2) {
                this.flag3 = true;
                var that = this;
                setTimeout(function () {
                  that.flag3 = false;
                }, 2000);
              }
              // this.$notify({
              //   title: "上传发票成功",
              //   message: res.message,
              //   type: "success",
              // });
              var result = res.ver_invoice[0].veritem;

              for (var i = 0; i < result.length; i++) {
                if (result[i].name == "invoiceNumber") {
                  this.invoiceNumber = result[i].content;
                }
                if (result[i].name == "invoiceCode") {
                  this.invoiceCode = result[i].content;
                }
                if (result[i].name == "totalAmount") {
                  this.totalAmount = result[i].content;
                }
                if (result[i].name == "totalTax") {
                  this.totalTax = result[i].content;
                }
                if (result[i].name == "billingDate") {
                  this.billingDate = result[i].content;
                }
                //购方和销售方数据渲染
                if (result[i].name == "purchaserName") {
                  this.purchaserName = result[i].content;
                }
                if (result[i].name == "purchaserTaxNo") {
                  this.purchaserTaxNo = result[i].content;
                }
                if (result[i].name == "purchaserAddressPhone") {
                  this.purchaserAddressPhone = result[i].content;
                }
                if (result[i].name == "purchaserBank") {
                  this.purchaserBank = result[i].content;
                }
                if (result[i].name == "salesName") {
                  this.salesName = result[i].content;
                }
                if (result[i].name == "salesTaxNo") {
                  this.salesTaxNo = result[i].content;
                }
                if (result[i].name == "salesAddressPhone") {
                  this.salesAddressPhone = result[i].content;
                }
                if (result[i].name == "salesBank") {
                  this.salesBank = result[i].content;
                }
                if (result[i].name == "invoiceType") {
                  this.invoiceType = result[i].content * 1;
                }
              }
              //货物名称等列表渲染
              if (res.ver_invoice[0].invoiceLists[0].length !== 0) {
                this.tableData = res.ver_invoice[0].invoiceLists[0];
              } else {
                this.tableData = [];
                return;
              }

              //成功之后再去调对账单订单明细接口
              var billid = {
                //receipt页面传过来的对账单id
                order_id: this.$route.params.order_id,
                checking_num: this.$route.params.checking_num == 'null' ? '' : this.$route.params.checking_num,
                //验证id是上传发票返回的id，传给订单明细
                invoiceCheck_id: res.id,
              };
              this.$fetchs(
                "/api/service/orderItem/inputInvoice/items?" + this.encode(billid)
              ).then((res) => {
                if (res.success == 'false') {
                  this.$notify.error({
                    title: "提示",
                    message: res.message,
                    duration: 5000
                  });
                  this.$router.go(-1)
                  return
                }
                // this.customer = res.customer
                // this.customer_invoice = res.customer_invoice
                var billDate = res.data
                for (var i = 0; i < billDate.length; i++) {
                  billDate[i].apply_count = this.fixed(billDate[i].count * 1 - billDate[i].invoice_count * 1, 6) * 1 / 1
                }
                var billDates = []
                for (var i = 0; i < billDate.length; i++) {
                  // if (billDate[i].apply_count != 0) {
                  billDates.push(billDate[i])
                  // }
                }
                this.billDate = billDates;
                var that = this
                setTimeout(function () {
                  for (let i = 0; i < that.billDate.length; i++) {
                    const element = that.billDate[i];
                    if (element.default == 1 && element.count * 1 != element.invoice_count * 1) {
                      that.$refs.multipleTables.toggleRowSelection(element, true)
                    }
                  }
                }, 500)
                // if(res.customer_invoice == null){
                //   this.customer_invoice = null
                // }else{
                //   this.customer_invoice = res.customer_invoice
                // }
              });
            }
          }, err => {
            this.$notify.error({
              title: "提示",
              message: '识别超时'
            });
            this.flag2 = true
            this.flag3 = false
          });
        } else {
          return false;
        }
      });
    },
    //点击开票验证订单明细，和商品数量
    openwidow() {
      console.log(this.file);
      if (this.multipleSelection.length === 0) {
        this.$notify.error({
          title: "提示",
          message: "请选择订单明细",
        });
        return;
      } else {
        var countflag = true;
        var allprice = 0;
        var allcount1 = 0;
        var allcount2 = 0;
        for (let i = 0; i < this.multipleSelection.length; i++) {
          if (
            this.multipleSelection[i].apply_count == 0 ||
            this.multipleSelection[i].apply_count == ""
          ) {
            countflag = false;
            this.$notify.error({
              title: "提示",
              message: "请填写商品数量",
            });
            return;
          } else {
            allprice +=
              Math.abs(this.multipleSelection[i].price) * this.multipleSelection[i].apply_count;
            allcount1 += this.multipleSelection[i].apply_count * 1;
          }
        }
        allprice = this.fixed(allprice * 1);
        for (let i = 0; i < this.tableData.length; i++) {
          allcount2 += this.tableData[i].quantity * 1;
        }

        if (allcount1 !== allcount2) {
          countflag = false;
          this.$notify.error({
            title: "提示",
            message: "已选明细总数量与发票不匹配",
          });
          return;
        }
        if (Math.abs((this.totalAmount * 1 + this.totalTax * 1) - allprice * 1) * 100 > 0.5 * 100) {
          countflag = false;
          this.$notify.error({
            title: "提示",
            message: "已选明细总金额不等于发票金额加税额",
          });
        }

        if (countflag == true) {
          const loading = this.$loading({
            lock: true,
            text: "Loading",
            spinner: "el-icon-loading",
            background: "rgba(0, 0, 0, 0.7)",
          });
          // this.flag4 = false
          //客户输入的信息必选的
          //后端返回的必传的数据的信息需要循环

          var allprice = 0;
          var obj = [];
          for (let i = 0; i < this.multipleSelection.length; i++) {
            var items = {
              item_id: this.multipleSelection[i].item_id,
              order_id: this.multipleSelection[i].order_id,
              count: this.multipleSelection[i].apply_count,
              goods_id: this.multipleSelection[i].goods_id,
              price: this.multipleSelection[i].price,
              goods_name: this.trim(this.multipleSelection[i].name),
            };
            obj.push(items);
          }
          this.obj = obj
          //循环算总金额
          for (let i = 0; i < this.multipleSelection.length; i++) {
            allprice +=
              this.multipleSelection[i].price * this.multipleSelection[i].apply_count;
          }

          allprice = this.fixed(allprice * 1);
          if(this.invoiceType == 8 || this.invoiceType == 9 || this.invoiceType == 10 || this.invoiceType == 61 || this.invoiceType == 62 || this.invoiceType == 83 || this.invoiceType == 91 || this.invoiceType == 92){
            if(this.file != null){
              let fd = new FormData();
              fd.append("file", this.file);
              fd.append("orderItem", JSON.stringify(obj));
              fd.append("invoiceCheck_id", this.id);
              this.$posts(
                "/api/service/invoice/orderItem/invoice",
                fd
              ).then((res) => {
                loading.close();
                if (res.success == "true") {
                  this.flag4 = false;
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success",
                    duration: 5000,
                  });
                  var flag = [0, 0, 0, 0, 0, 1, 0];
                  this.$store.commit('add_workflag', flag)
                  this.$router.push("/invoiceList");
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message,
                  });
                }
              });
            }else{
              loading.close();
              this.flag6 = true
            }
          }else{
            let invoice = {
              orderItem: JSON.stringify(obj), //订单，选哪个传哪个
              invoiceCheck_id: this.id, //验证id
              // order_checking_id: this.$route.params.order_checking_id,
              // money: allprice, //计算总金额
            };
            this.$posts(
              "/api/service/invoice/orderItem/invoice",
              this.encode(invoice)
            ).then((res) => {
              loading.close();
              if (res.success == "true") {
                this.flag4 = false;
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success",
                  duration: 5000,
                });
                var flag = [0, 0, 0, 0, 0, 1, 0];
                this.$store.commit('add_workflag', flag)
                this.$router.push("/invoiceList");
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message,
                });
              }
            });
          }
        }
      }
    },
    //选中的订单，通过val获取
    handleSelectionChange(val) {
      this.multipleSelection = val;
      this.totals()
    },
    totals() {
      this.total_amount = 0;
      this.total_count = 0;
      for (var i = 0; i < this.multipleSelection.length; i++) {
        this.total_amount += this.multipleSelection[i].apply_count * Math.abs(this.multipleSelection[i].price);
        this.total_count += 1
      }
      this.total_amount = this.fixed(this.total_amount * 1)
    },
    // 点击手动输入四要素弹窗的时候，要关闭发票照片上传弹窗
    usehead() {
      this.flag2 = true;
      this.flag1 = false;
      var reset = {
        invoiceCode: "",
        invoiceNumber: "",
        billingDate: "",
        totalAmount: "",
        checkCode: ''
      }
      this.formData = reset
    },
    // 校验失败重新上传弹窗
    repeat() {
      this.flag1 = true;
      this.flag3 = false;
    },
    // 第一个上传发票照片弹窗的开始识别按钮
    uploadpic() {
      this.flag3 = true;
      this.flag1 = false;
    },
  },
  watch: {},
  created() { }
};
</script>
<style scoped lang="less">
.startinvoice {
  .formhight {
    height: 215px;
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

  padding: 20px;

  .icon {
    width: 1em;
    height: 1em;
    vertical-align: -0.15em;
    fill: currentColor;
    overflow: hidden;
    font-size: 15px;
    margin-left: 10px;
  }

  // 头部文字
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

  .top {
    height: 265px;
    background-color: #fff;
    margin-bottom: 30px;

    .message {
      color: #0430a0;
      font-size: 14px;
      padding: 20px 0 20px 20px;

      .fuchuang {
        cursor: pointer;
      }
    }

    // 悬浮关闭按钮
    .guanbi {
      display: flex;
      justify-content: space-between;

      .right {
        margin-right: 15px;
        cursor: pointer;
      }
    }

    .bigbox {
      display: flex;

      .topleft {
        width: 250px;
        font-size: 14px;
        margin-left: 35px;

        div {
          height: 30px;
          line-height: 30px;
        }
      }

      .topright {
        // flex: 1;
        width: 70%;
        border: 1px solid #ccc;
        display: flex;
        flex: 1;
        margin-right: 20px;

        .leftborder {
          width: 50%;
          border-right: 1px solid #ccc;
          display: flex;
        }

        .rightborder {
          display: flex;
          width: 50%;
        }

        .buy {
          border-right: 1px solid #ccc;
          width: 36px;
          line-height: 29px;
          font-size: 18px;
          text-align: center;
          padding-top: 48px;
        }

        .details {
          padding: 20px;
          flex: 1;
          overflow: hidden;

          div {
            height: 35px;
            line-height: 35px;
            font-size: 14px;
            display: flex;
            width: 100%;

            .title {
              width: 100px;
              display: inline-block;
            }

            .text {
              display: inline-block;
              flex: 1;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }
    }
  }

  .footorder {
    background-color: #fff;
    margin-bottom: 30px;

    .message {
      color: #0430a0;
      font-size: 14px;
      padding: 20px 0 20px 20px;

      .fuchuang {
        cursor: pointer;
      }
    }

    // 悬浮关闭按钮
    .guanbi {
      display: flex;
      justify-content: space-between;

      .right {
        margin-right: 15px;
        cursor: pointer;
      }
    }

    .bigbox {
      display: flex;

      .topleft {
        width: 250px;
        font-size: 14px;
        margin-left: 35px;

        div {
          height: 30px;
          line-height: 30px;
        }
      }

      .topright {
        // flex: 1;
        width: 70%;
        border: 1px solid #ccc;
        display: flex;
        flex: 1;
        margin-right: 20px;

        .leftborder {
          width: 50%;
          border-right: 1px solid #ccc;
          display: flex;
        }

        .rightborder {
          display: flex;
        }

        .buy {
          border-right: 1px solid #ccc;
          width: 36px;
          line-height: 29px;
          font-size: 18px;
          text-align: center;
          padding-top: 48px;
        }

        .details {
          padding: 20px;

          div {
            height: 35px;
            line-height: 35px;
            font-size: 14px;
          }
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
      width: 95%;
      min-height: 280px;
      background: white;
      position: absolute;
      top: 28%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 101;
      padding: 10px;
      border-radius: 2px;
    }
  }

  .buttonbox {
    text-align: center;
    margin-bottom: 30px;

    .buttoncss {
      background-color: #403cdb;
      width: 130px;
      color: #fff;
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

  // 上传发票照片弹窗
  .darkBoxs {
    width: 100%;
    height: 100%;
    position: fixed;
    left: 0;
    top: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 100;

    .main,
    .mains {
      width: 890px;
      // height: 400px;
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

    // 手动输入四要素修改样式
    .main1 {
      width: 520px;
      min-height: 350px;
      background: white;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 101;
      padding: 10px;
      border-radius: 2px;
    }

    // 校验中样式
    .main3 {
      width: 420px;
      height: 250px;
      background: white;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 101;
      padding: 10px;
      border-radius: 2px;
    }

    .mains {
      width: 1000px;
    }
  }

  // 发票四要素样式
  .formlist {
    width: 100%;
    margin: 13px auto;

    .invoice1 {
      width: 335px;
    }
  }

  // 校验三个弹窗样式
  .checkout {
    width: 100%;
    text-align: center;
    margin-top: 40px;

    .pic {
      margin-bottom: 20px;
      vertical-align: middle;
    }

    .picgif {
      img {
        width: 183px;
        height: 94px;
      }
    }

    .check {
      vertical-align: middle;
    }

    .loser {
      font-size: 14px;
    }

    .new {
      font-size: 14px;
      color: red;
      cursor: pointer;
    }
  }

  .kehu {
    color: blue;
    font-size: 14px;
    margin-bottom: 20px;
    margin-top: 40px;
    padding: 0 20px;
  }

  .zhuyi {
    color: red;
    font-size: 12px;
    padding-left: 73px;
  }

  .zhuyis {
    color: red;
    font-size: 12px;
    padding-left: 73px;
  }
}
</style>

<style lang="less">
.startinvoice .el-upload--text {
  margin: 10px 0 0 180px;
  height: 154px;
}

.startinvoice .el-upload__tip {
  // margin-left: 184px;
  text-align: center;
}

.startinvoice .el-upload--text .el-icon-upload {
  margin: 25px 0 16px;
}

.startinvoice .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
}

.startinvoice .grid-content label {
  text-align-last: right;
}

.startinvoice .all-input .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
  width: 170px;
}

.startinvoice .shou-input .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
}
</style>