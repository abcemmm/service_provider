<!--
 * @Author: your name
 * @Date: 2022-01-20 20:02:04
 * @LastEditTime: 2022-01-20 20:23:37
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \service_provider\src\components\page\finance\asd.vue
-->
<template>
  <div class="content shadow" v-bind:style="{ height: bodyHeight - 112 + 'px' }">
    <div class="main">
      <div class="form">
        <div class="title">
          <span class="mess">发票预览</span>
        </div>

        <div class="wrap">
          <div class="header">
            <el-row>
              <el-col :span="1">
                <div class="hea-left">
                  <p style="height: 50px;line-height: 50px;color: #9a2300;font-size: 18px;">购</p>
                  <p style="height: 50px;line-height: 50px;color: #9a2300;font-size: 18px;">买</p>
                  <p style="height: 50px;line-height: 50px;color: #9a2300;font-size: 18px;">方</p>
                </div>
              </el-col>
              <el-col :span="15">
                <div class="hea-con">
                  <el-form :label-position="labelPosition" label-width="130px" :model="ruleForm" ref="form">
                    <el-form-item>
                      <label slot="label" style="font-size:18px;">名&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;称:</label>
                      <el-input v-model="ruleForm.invoice_title" disabled></el-input>
                      <!-- <el-button type="text" @click="Xnameclick" class="Xbutton" v-if="XnameFlag">
                        <i class="el-icon-lock"></i>
                      </el-button>-->
                    </el-form-item>
                    <el-form-item label="纳税人识别号:">
                      <el-input v-model="ruleForm.invoice_duty" :disabled="XdutyFlag" @blur="Xdutyblur"
                        ref="invoice_duty"></el-input>
                      <el-button type="text" @click="Xdutyclick(ruleForm)" class="Xbutton" v-if="XdutyFlag">
                        <i class="el-icon-lock"></i>
                      </el-button>
                    </el-form-item>
                    <el-form-item label="地址丶电话:">
                      <el-input v-model="ruleForm.address" style="width:65%;position:relative;" :disabled="XaddressFlag"
                        class="address" @blur="Xaddressblur" ref="address"></el-input>
                      <el-button type="text" @click="Xaddressclick(ruleForm)" v-if="XaddressFlag"
                        style="position: relative;top: 0;left: -20px;padding:0">
                        <i class="el-icon-lock"></i>
                      </el-button>
                      <el-input v-model="ruleForm.cust_phone" style="width:35%" :disabled="XphoneFlag"
                        @blur="Xphoneblur" ref="cust_phone"></el-input>
                      <el-button type="text" @click="Xphoneclick(ruleForm)" class="Xbutton" v-if="XphoneFlag">
                        <i class="el-icon-lock"></i>
                      </el-button>
                    </el-form-item>
                    <el-form-item label="开户行及账号:">
                      <el-input v-model="ruleForm.invoice_bank" style="width:65%" :disabled="GbankFlag"
                        class="invoice_bank" @blur="Gbankblur" ref="invoice_bank"></el-input>
                      <el-button type="text" @click="Gbankclick(ruleForm)" v-if="GbankFlag"
                        style="position: relative;top: 0;left: -20px;padding:0">
                        <i class="el-icon-lock"></i>
                      </el-button>
                      <el-input v-model="ruleForm.invoice_bank_account" style="width:35%" :disabled="GbankAccountFlag"
                        @blur="GbankAccountblur" ref="invoice_bank_account"></el-input>
                      <el-button type="text" @click="GbankAccountclick(ruleForm)" class="Xbutton"
                        v-if="GbankAccountFlag">
                        <i class="el-icon-lock"></i>
                      </el-button>
                    </el-form-item>
                  </el-form>
                </div>
              </el-col>
              <el-col :span="8"></el-col>
            </el-row>
          </div>

          <div class="contents">
            <div v-if="lengthStatus">
              <el-table ref="multipleTable" :data="tableData" tooltip-effect="dark"
                :header-cell-style="{background:'rgb(205,228,246)',textAlign:'center'}" border>
                <el-table-column type="index" width="50" label="序号"></el-table-column>
                <el-table-column prop="invoice_name" label="货物或应税劳务丶服务名称" :resizable="false" align="center" width="300"
                  show-overflow-tooltip>
                  <template slot-scope="scope">
                    <el-input v-model="scope.row.invoice_name" v-if="scope.row.isflag"></el-input>
                    <span v-else class="normal">{{ scope.row.invoice_name }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="invoice_model" label="规格型号" :resizable="false" align="center"
                  :show-overflow-tooltip="true">
                  <template slot-scope="scope">
                    <el-input v-model="scope.row.invoice_model" v-if="scope.row.isflag"></el-input>
                    <span v-else class="normal">{{ scope.row.invoice_model }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="unit" label="单位" :resizable="false" align="center">
                  <template slot-scope="scope">
                    <el-input v-model="scope.row.unit" v-if="scope.row.isflag"></el-input>
                    <span v-else class="normal">{{ scope.row.unit }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="invoice_count" label="数量" :resizable="false" align="center">
                  <template slot-scope="scope">{{ fixeds(scope.row.invoice_count * 1,2) }}</template>
                </el-table-column>
                <el-table-column label="单价" :resizable="false" align="center">
                  <template slot-scope="scope">{{ fixeds(scope.row.unit_price * 1,2) }}</template>
                </el-table-column>
                <el-table-column label="金额" :resizable="false" align="center">
                  <template slot-scope="scope">{{ fixeds(scope.row.price * 1,2 )}}</template>
                </el-table-column>
                <el-table-column prop="tax_rate" label="税率" :resizable="false" align="center" width="112">
                  <template slot-scope="scope">
                    <!-- <el-input v-model="scope.row.tax_rate" v-if="scope.row.isflag"></el-input> -->
                    <span class="normal">{{ fixeds(scope.row.tax_rate * 1,2)}}</span>
                  </template>
                </el-table-column>
                <el-table-column label="税额" :resizable="false" align="center">
                  <template slot-scope="scope">{{ fixeds(scope.row.tax_rate_price * 1,2)}}</template>
                </el-table-column>
                <el-table-column label="税收编码" :resizable="false" align="center">
                  <template slot-scope="scope">
                    <el-input v-model="scope.row.duty" v-if="scope.row.isflag"></el-input>
                    <span v-else class="normal">{{ scope.row.duty }}</span>
                  </template>
                </el-table-column>
                <el-table-column fixed="right" label="操作" align="center">
                  <template slot-scope="scope">
                    <!-- @click.native.prevent="deleteRow(scope.$index, tableData)" -->
                    <el-button type="primary" size="mini" v-if="!scope.row.isflag"
                      @click="EditButton(scope.$index, scope.row)">编辑</el-button>
                    <el-button type="primary" size="mini" v-if="scope.row.isflag"
                      @click="SureButton(scope.$index, scope.row)">确认</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <div v-if="lengthStatuss" class="details">
              <el-button type="primary" size="small" @click="showDrawer">查看货物或应税劳务丶服务名称清单</el-button>
            </div>
            <el-row style="margin-top: 30px;">
              <el-col :span="8">
                <span style="margin-right:140px;">合</span>
                <span style="margin-right:20px;">计</span>
              </el-col>
              <el-col :span="16" style="text-align:right;">
                <!-- 不含税金额 -->
                <span style="font-size:17px;color:#000;margin-right:176px">¥{{ fixeds(ruleForm.no_tax_price * 1,2)
                  }}</span>
                <span style="font-size:17px;color:#000;margin-right:123px">¥{{ fixeds(ruleForm.tax_price * 1 -
                  ruleForm.no_tax_price * 1,2) }}</span>
              </el-col>
            </el-row>
          </div>
          <div class="total">
            <el-row>
              <el-col :span="8">
                <div class="total-left">价税合计（大写）</div>
              </el-col>
              <el-col :span="16">
                <div class="total-right">
                  <span class="total-right-left">{{ convertCurrency(ruleForm.tax_price) }}</span>
                  <span class="total-right-right">
                    <!-- 含税 -->
                    <span>(小写)</span>
                    ¥{{ fixeds(ruleForm.tax_price,2)}}
                  </span>
                </div>
              </el-col>
            </el-row>
          </div>
          <div class="bottom">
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
                  <el-form :label-position="labelPosition" label-width="150px" :model="ruleForm" :rules="rules"
                    ref="ruleForm2">
                    <el-form-item prop="seller_name" style="margin-bottom:25px;">
                      <label slot="label" style="font-size:18px;">名&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;称:</label>
                      <el-input :disabled="seller_nameFlag" v-model="ruleForm.seller_name" @blur="seller_nameblur"
                        ref="seller_name"></el-input>
                      <el-button type="text" @click="seller_name(ruleForm)" v-if="seller_nameFlag" class="Xbutton">
                        <i class="el-icon-lock"></i>
                      </el-button>
                    </el-form-item>
                    <el-form-item label="纳税人识别号:" prop="seller_invoice_duty" style="margin-bottom:25px;">
                      <el-input :disabled="seller_invoice_dutyFlag" v-model="ruleForm.seller_invoice_duty"
                        @blur="seller_invoice_dutyblur" ref="seller_invoice_duty"></el-input>
                      <el-button type="text" @click="seller_invoice_duty(ruleForm)" v-if="seller_invoice_dutyFlag"
                        class="Xbutton">
                        <i class="el-icon-lock"></i>
                      </el-button>
                    </el-form-item>
                    <el-form-item label="地址丶电话:" class="XXX" style="margin-bottom:25px;">
                      <!-- <el-input value="北京市大兴区西红门镇京良路北侧4幢2层206-208  010-87868079" disabled></el-input> -->
                      <el-input v-model="ruleForm.seller_address" style="width:65%" :disabled="seller_addressFlag"
                        class="invoice_bank" @blur="seller_addressblur" ref="seller_address"></el-input>
                      <el-button type="text" @click="seller_addressclick(ruleForm)" v-if="seller_addressFlag"
                        style="position: relative;top: 0;left: -25px;padding:0">
                        <i class="el-icon-lock"></i>
                      </el-button>
                      <el-input v-model="ruleForm.seller_phone" style="width:35%" :disabled="seller_phoneFlag"
                        @blur="seller_phoneblur" ref="seller_phone"></el-input>
                      <el-button type="text" @click="seller_phoneclick(ruleForm)" class="Xbutton"
                        v-if="seller_phoneFlag">
                        <i class="el-icon-lock"></i>
                      </el-button>
                    </el-form-item>
                    <!-- <el-form-item label="开户行及账号:" class="XXX" style="margin-bottom:25px;">
                      <el-input v-model="ruleForm.bank_name" style="width:65%" :disabled="XbankFlag"
                        class="invoice_bank" @blur="Xbankblur" ref="bank_name"></el-input>
                      <el-button type="text" @click="Xbankclick(ruleForm)" v-if="XbankFlag"
                        style="position: relative;top: 0;left: -25px;padding:0">
                        <i class="el-icon-lock"></i>
                      </el-button>
                      <el-input v-model="ruleForm.bank_num" style="width:35%" :disabled="XbankAccountFlag"
                        @blur="XbankAccountblur" ref="bank_num"></el-input>
                      <el-button type="text" @click="XbankAccountclick(ruleForm)" class="Xbutton"
                        v-if="XbankAccountFlag">
                        <i class="el-icon-lock"></i>
                      </el-button>
                    </el-form-item> -->

                    <el-form-item label="开户行及账号:">
                      <div style="display: flex;justify-content: space-between;">
                        <div style="width: 95%;">
                          <el-select placeholder="请选择收款银行" size="mini" style="width:100%;"
                            v-model="ruleForm.bank_name_num" filterable clearable @change="bankchange"
                            :disabled="bank_nameFlag" @visible-change="bankvisiblechange">
                            <el-option :value="item.bank_name + '  ' + item.bank_id + '  '"
                              :label="item.bank_name + '  ' + item.bank_id + '  '" v-for="item in cardList"
                              :key="item.id">
                            </el-option>
                          </el-select>
                        </div>
                        <div>
                          <el-button type="text" @click="Xbank_nameClick" class="Xbutton" v-if="bank_nameFlag">
                            <i class="el-icon-lock"></i>
                          </el-button>
                        </div>
                      </div>
                    </el-form-item>
                  </el-form>
                </div>
              </el-col>
              <el-col :span="1">
                <div class="bot-right">
                  <p style="line-height:75px;">备</p>
                  <p style="line-height:75px;">注</p>
                </div>
              </el-col>
              <el-col :span="7">
                <el-input type="textarea" placeholder v-model="ruleForm.invoice_memo" resize="none"
                  :disabled="invoice_memoflag" @blur="invoice_memoblur" ref="invoice_memo" class="Txtareaparent">
                </el-input>
                <el-button type="text" @click="invoice_memoclick(ruleForm)" class="Txtarea" v-if="invoice_memoflag">
                  <i class="el-icon-lock"></i>
                </el-button>
                <span class="memolength">{{ruleForm.invoice_memo.length}} / 200</span>
              </el-col>
            </el-row>
          </div>
        </div>
        <div class="footer">
          <a-row>
            <a-col :span="24">
              <el-form :inline="true" :model="ruleForm" class="demo-form-inline" :rules="rules" ref="ruleForm1">
                <el-form-item label="收款人:">
                  <!-- <el-input v-model="payeeName" placeholder disabled size="mini"></el-input> -->
                  <el-select v-model="ruleForm.payee" size="mini" class="width50" filterable @change="changePayee"
                    placeholder="请选择">
                    <el-option v-for="(item,index) in payee" :key="index" :label="item.username" :value="item.admin_id">
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="复核:">
                  <!-- <el-input v-model="checkerName" placeholder disabled size="mini"></el-input> -->
                  <el-select v-model="ruleForm.checker" size="mini" class="width50" filterable @change="changeChecker"
                    placeholder="请选择">
                    <el-option v-for="(item,index) in checker" :key="index" :label="item.username"
                      :value="item.admin_id"></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="开票人:" prop="drawer">
                  <!-- <el-input v-model="drawerName" placeholder disabled size="mini"></el-input> -->
                  <el-select v-model="ruleForm.drawer" size="mini" class="width50" filterable @change="changeDrawer"
                    placeholder="请选择">
                    <el-option v-for="(item,index) in drawer" :key="index" :label="item.username"
                      :value="item.admin_id"></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="销售方:">
                  <span style="font-size:16px;color:#9a2300">（章）</span>
                </el-form-item>
              </el-form>
            </a-col>
          </a-row>
        </div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <!-- <el-form-item label="客户名称:" class="width51">
            <span>{{ruleForm.short_name}}</span>
          </el-form-item>
          <el-form-item label="开户行:" class="width51">
            <el-input
              v-model="ruleForm.invoice_bank"
              size="mini"
              class="width50"
              :disabled="bankFlag==true?true:false"
              @blur="bankblur"
            ></el-input>
            <el-button type="text" @click="bankclick" class="button" v-if="bankFlag">
              <i class="el-icon-lock"></i>
            </el-button>
          </el-form-item>
          <el-form-item label="银行账号:" class="width51">
            <el-input
              v-model="ruleForm.invoice_bank_account"
              size="mini"
              class="width50"
              :disabled="accountFlag==true?true:false"
              @blur="accountblur"
            ></el-input>
            <el-button type="text" @click="accountclick" class="button" v-if="accountFlag">
              <i class="el-icon-lock"></i>
            </el-button>
          </el-form-item>-->
          <!-- <el-form-item label="客户税号:" class="width51">
            <el-input
              v-model="ruleForm.invoice_duty"
              size="mini"
              class="width50"
              :disabled="dutyFlag==true?true:false"
              @blur="dutyblur"
            ></el-input>
            <el-button type="text" @click="dutyclick" class="button" v-if="dutyFlag">
              <i class="el-icon-lock"></i>
            </el-button>
          </el-form-item>
          <el-form-item label="客户地址:" class="width51">
            <el-input
              v-model="ruleForm.address"
              size="mini"
              class="width50"
              :disabled="addressFlag==true?true:false"
              @blur="addressblur"
          ></el-input>-->
          <!-- <el-button type="text" @click="addressclick" class="button" v-if="addressFlag">
              <i class="el-icon-lock"></i>
            </el-button>
          </el-form-item>-->
          <!-- <el-form-item label="手机号码:" class="width51">
            <el-input v-model="ruleForm.telphone" size="mini" class="width50"></el-input>
          </el-form-item>
          <el-form-item label="邮箱地址:" class="width51">
            <el-input v-model="ruleForm.cust_email" size="mini" class="width50"></el-input>
          </el-form-item>-->
          <!-- <el-form-item label="固定电话:" class="width51">
            <el-input v-model="ruleForm.cust_phone" size="mini" class="width50"></el-input>
          </el-form-item>
          <el-form-item label="发票抬头:" class="width51">
            <el-input
              v-model="ruleForm.invoice_title"
              size="mini"
              class="width50"
              :disabled="titleFlag==true?true:false"
              @blur="titleblur"
            ></el-input>
            <el-button type="text" @click="titleclick" class="button" v-if="titleFlag">
              <i class="el-icon-lock"></i>
            </el-button>
          </el-form-item>-->
          <!-- <el-form-item label="对账单金额:" class="width51">
            <span>{{ruleForm.checking_invoice}}</span>
          </el-form-item>
          <el-form-item label="对账单号:" class="width51">
            <span>{{ruleForm.checking_num}}</span>
          </el-form-item>
          <el-form-item label="待开票金额:" class="width51">
            <span>{{ruleForm.non_invoice}}</span>
          </el-form-item>
          <el-form-item label="已开票金额:" class="width51">
            <span>{{ruleForm.invoiced}}</span>
          </el-form-item>
          <el-form-item label="备注:" prop="remark">
            <el-input v-model="ruleForm.remark" size="mini" class="width52"></el-input>
          </el-form-item>-->

          <div class="title">
            <span class="changeinvoice">发票选项</span>
          </div>
          <p>
            <el-form-item label="企业类型:" prop="enterprise" class="width51">
              <el-select v-model="ruleForm.enterprise" placeholder="请选择" size="mini" class="width50"
                :disabled="enterpriseFlag" @change="enterprisechange">
                <el-option label="企业" value="01"></el-option>
                <el-option label="机关执业单位" value="02"></el-option>
                <el-option label="个人" value="03"></el-option>
                <el-option label="其他" value="04"></el-option>
              </el-select>
              <i class="el-icon-lock" @click="enterpriseclick" style="cursor:pointer" v-if="enterpriseFlag"></i>
            </el-form-item>
            <el-form-item label="发票类型:" prop="invoicetype" class="width51">
              <el-select v-model="ruleForm.invoicetype" placeholder="请选择" size="mini" class="width50"
                :disabled="invoicetypeFlag==true?true:false" @change="invoicetypechange">
                <el-option label="专票" value="专票"></el-option>
                <el-option label="普票" value="普票"></el-option>
                <el-option label="电子票" value="电子票"></el-option>
              </el-select>
              <i class="el-icon-lock" @click="invoicetypeclick" style="cursor:pointer" v-if="invoicetypeFlag"></i>
            </el-form-item>
          </p>
          <p>
            <!-- <el-form-item label="手机号码:" class="width51">
              <el-input v-model="ruleForm.telphone" size="mini" class="width50"></el-input>
            </el-form-item> -->
            <el-form-item label="邮箱地址:" class="width51">
              <el-input v-model="ruleForm.cust_email" size="mini" class="width50" @blur="cust_emailblur(ruleForm)"
                :disabled="cust_emailFlag" ref="cust_email"></el-input>
              <i class="el-icon-lock" @click="cust_emailclick(ruleForm)" style="cursor:pointer"
                v-if="cust_emailFlag"></i>
            </el-form-item>
            <el-form-item label="开票类型:" class="width51">
              <el-select v-model="ruleForm.billingtype" placeholder="请选择" size="mini" class="width50" disabled>
                <el-option label="蓝票" value="1"></el-option>
                <el-option label="红票" value="2"></el-option>
              </el-select>
            </el-form-item>
          </p>
          <p>
            <el-form-item label="购买方手机号:" class="width51">
              <el-input v-model="ruleForm.telphone" size="mini" class="width50" @blur="telphoneblur(ruleForm)"
                :disabled="telphoneFlag" ref="telphone"></el-input>
              <i class="el-icon-lock" @click="telphoneclick(ruleForm)" style="cursor:pointer" v-if="telphoneFlag"></i>
            </el-form-item>
          </p>
          <!-- <p>
            <el-form-item label="开票类型:" class="width51">
              <el-select
                v-model="ruleForm.billingtype"
                placeholder="请选择"
                size="mini"
                class="width50"
                disabled
              >
                <el-option label="蓝票" value="1"></el-option>
                <el-option label="红票" value="2"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="开票日期:" prop="invoicedata" class="width51">
              <el-date-picker
                type="date"
                placeholder="选择时间"
                v-model="ruleForm.invoicedata"
                class="width50"
                size="mini"
              ></el-date-picker>
            </el-form-item>
            <el-form-item label="红字信息表:" class="width51">
              <el-input v-model="ruleForm.red_table_number" size="mini" class="width50"></el-input>
            </el-form-item>
          </p> -->
          <p>
            <!-- <el-form-item label="对账单金额:" class="width51">
              <span>{{ruleForm.checking_invoice}}</span>
            </el-form-item> -->
            <el-form-item label="对账单号:" class="width51">
              <span style="margin-left:5px;">{{ruleForm.checking_num}}</span>
            </el-form-item>
            <el-form-item label="申请人:" class="width51">
              <span style="margin-left:5px;">{{ruleForm.apply_user_name}}</span>
            </el-form-item>
          </p>
          <!-- <p>
            <el-form-item label="待开票金额:" class="width51">
              <span>{{ruleForm.non_invoice}}</span>
            </el-form-item>
            <el-form-item label="已开票金额:" class="width51">
              <span>{{ruleForm.invoiced}}</span>
            </el-form-item>
          </p> -->
          <!-- <p v-if="ruleForm.billingtype == 1 ? true : false">
            <el-form-item label="蓝票代码:" class="width51">
              <el-input
                v-model="ruleForm.code"
                size="mini"
                class="width50"
                :disabled="ruleForm.billingtype == 1 ? true : false"
              ></el-input>
            </el-form-item>
            <el-form-item label="蓝票号码:" class="widthsan">
              <el-input
                v-model="ruleForm.number"
                size="mini"
                class="width50"
                :disabled="ruleForm.billingtype == 1 ? true : false"
              ></el-input>
            </el-form-item>
            <img src="../../../../static/img/u182.png" class="search" @click="moren">
          </p>-->
          <p v-if="ruleForm.billingtype == 1 ? false : true">
            <el-form-item label="蓝票代码:" prop="code" class="width51">
              <el-input v-model="ruleForm.code" size="mini" class="width50"
                :disabled="ruleForm.billingtype == 1 ? true : false"></el-input>
            </el-form-item>
            <el-form-item label="蓝票号码:" prop="number" class="widthsan">
              <el-input v-model="ruleForm.number" size="mini" class="width50"
                :disabled="ruleForm.billingtype == 1 ? true : false"></el-input>
            </el-form-item>
            <!-- <img src="../../../../static/img/u182.png" class="search" @click="moren"> -->
          </p>
          <p style="margin-top:5px;">
            <!-- <el-form-item label="冲红原因:">
              <el-input v-model="ruleForm.chresult" size="mini" class="width52"></el-input>
            </el-form-item>-->
          </p>
          <p>
            <el-form-item label="备注:" prop="remark">
              <el-input v-model="ruleForm.remark" size="mini" class="width52" :disabled="remarkFlag" @blur="remarkblur"
                ref="remark"></el-input>
              <el-button type="text" @click="remarkclick(ruleForm)" class="Xbutton" v-if="remarkFlag"
                style="top: 10px;right: 40px;">
                <i class="el-icon-lock"></i>
              </el-button>
            </el-form-item>
          </p>
          <!-- <p>
            <el-form-item label="开票员:" prop="drawer" class="widthsan">
              <el-input v-model="ruleForm.drawer" size='mini'  class="width50"></el-input>
              <el-select
                v-model="ruleForm.drawer"
                size="mini"
                class="width50"
                filterable
                @change="changeDrawer"
              >
                <el-option
                  v-for="(item,index) in drawer"
                  :key="index"
                  :label="item.username"
                  :value="item.admin_id"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="收款人:" prop class="widthsan">
              <el-input v-model="ruleForm.payee" size='mini'  class="width50"></el-input>
              <el-select
                v-model="ruleForm.payee"
                size="mini"
                class="width50"
                filterable
                @change="changePayee"
              >
                <el-option
                  v-for="(item,index) in payee"
                  :key="index"
                  :label="item.username"
                  :value="item.admin_id"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="复核人:" prop class="widthsan">
              <el-input v-model="ruleForm.checker" size='mini'  class="width50"></el-input>
              <el-select
                v-model="ruleForm.checker"
                size="mini"
                class="width50"
                filterable
                @change="changeChecker"
              >
                <el-option
                  v-for="(item,index) in checker"
                  :key="index"
                  :label="item.username"
                  :value="item.admin_id"
                ></el-option>
              </el-select>
            </el-form-item>
          </p> -->
          <!-- <p>
				        <el-form-item label="含税金额:" prop="tax_price" class="widthsan">
					      <el-input v-model="ruleForm.tax_price" size='mini'  class="width50"></el-input>
					    </el-form-item>
					    <el-form-item label="不含税金额:" prop="no_tax_price" class="widthsan">
					      <el-input v-model="ruleForm.no_tax_price" size='mini'  class="width50"></el-input>
					    </el-form-item>
					    <el-form-item label="开票金额:" prop="invoiceMoney" class="widthsan">
					      <el-input v-model="ruleForm.invoiceMoney" size='mini'  class="width50"></el-input>
					    </el-form-item>
          </p>-->
          <!-- <el-button class="detailbtn" size="mini" type="primary" @click="details">点击查看明细</el-button> -->
          <div v-if="detailsFlag" class="big" @click="pausedeta">
            <div class="ming">
              <h3>商品明细</h3>
            </div>
          </div>
          <p>
            <el-button class="btn btns" size="large" type="primary" @click="save('ruleForm','ruleForm1','ruleForm2')"
              style="padding:10px 10px;">开票</el-button>
            <el-button size="large" @click="pause" class="btns" style="padding:10px 10px;">取消</el-button>
          </p>
        </el-form>
      </div>
      <div class="dian" @click="hidetable" v-if="dianFlag"></div>
      <div class="tan" v-if="morenxz">
        <div class="content">
          <el-input placeholder="请输入内容" v-model="input5" class="inputselect" @focus="showtable">
            <el-select v-model="select" slot="append" placeholder="请选择">
              <el-option label="发票号码" value="1"></el-option>
              <el-option label="发票代码" value="2"></el-option>
              <el-option label="客户名称" value="3"></el-option>
              <el-option label="对账单号" value="4"></el-option>
              <el-option label="开票金额" value="5"></el-option>
            </el-select>
          </el-input>
        </div>
        <div class="table" v-if="tableFlag">
          <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="date" label="客户名称" width="240" align="center"></el-table-column>
            <el-table-column prop="name" label="发票代码" align="center"></el-table-column>
            <el-table-column prop="address" label="发票号码" align="center"></el-table-column>
            <el-table-column prop="address" label="流水号" align="center"></el-table-column>
            <el-table-column prop="address" label="开票金额" align="center"></el-table-column>
          </el-table>
        </div>
      </div>
    </div>
    <!-- <InvoicePreview
      v-if="InvoceStatus"
      @InvoceClose="fn"
      :invoiceData="ruleForm"
      :tableData="tableDatas"
      @dialogSure1="billing()"
      :drawerName="drawerName"
      :payeeName="payeeName"
      :checkerName="checkerName"
    ></InvoicePreview>-->

    <!-- 查看货物或应税劳务丶服务名称清单 -->
    <el-drawer title="查看货物或应税劳务丶服务名称清单" size="1050px" :visible.sync="DrawerStatus" :with-header="true"
      @close="closeDrawer" custom-class="drawerstyle">
      <el-table ref="multipleTable" :data="tableData" tooltip-effect="dark" style="width: 1050px;"
        :header-cell-style="{background:'rgb(205,228,246)',textAlign:'center'}" border :height="bodyHeight - 187"
        :summary-method="getSummaries" show-summary>
        <el-table-column type="index" width="50" label="序号" fixed></el-table-column>
        <el-table-column prop="invoice_name" label="货物或应税劳务丶服务名称" width="200" :resizable="false" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoice_name" v-if="scope.row.isflag"></el-input>
            <span v-else class="normal">{{ scope.row.invoice_name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="invoice_model" label="规格型号" :resizable="false" align="center"
          :show-overflow-tooltip="true" width="80">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoice_model" v-if="scope.row.isflag"></el-input>
            <span v-else class="normal">{{ scope.row.invoice_model }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="unit" label="单位" :resizable="false" align="center" width="80">
          <template slot-scope="scope">
            <el-input v-model="scope.row.unit" v-if="scope.row.isflag"></el-input>
            <span v-else class="normal">{{ scope.row.unit }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="invoice_count" label="数量" :resizable="false" align="center" width="80">
          <template slot-scope="scope">{{ fixeds(scope.row.invoice_count * 1,2)}}</template>
        </el-table-column>
        <el-table-column label="单价" :resizable="false" align="center" width="80">
          <template slot-scope="scope">{{ fixeds(scope.row.unit_price * 1,2)}}</template>
        </el-table-column>
        <el-table-column label="金额" :resizable="false" align="center" prop="totalamount" width="80">
          <template slot-scope="scope">{{ fixeds(scope.row.price * 1,2)}}</template>
        </el-table-column>
        <el-table-column prop="tax_rate" label="税率" :resizable="false" align="center" width="80">
          <template slot-scope="scope">
            <!-- <el-input v-model="scope.row.tax_rate" v-if="scope.row.isflag" class="hei"></el-input> -->
            <span class="normal">{{ fixeds(scope.row.tax_rate * 1,2)}}</span>
          </template>
        </el-table-column>
        <el-table-column label="税额" :resizable="false" align="center" prop="taxamount" width="80">
          <template slot-scope="scope">{{ fixeds(scope.row.tax_rate_price * 1,2)}}</template>
        </el-table-column>
        <el-table-column label="税收编码" :resizable="false" align="center" width="80">
          <template slot-scope="scope">
            <el-input v-model="scope.row.duty" v-if="scope.row.isflag"></el-input>
            <span v-else class="normal">{{ scope.row.duty }}</span>
          </template>
        </el-table-column>
        <el-table-column fixed="right" label="操作" align="center" width="80">
          <template slot-scope="scope">
            <!-- @click.native.prevent="deleteRow(scope.$index, tableData)" -->
            <el-button type="primary" size="mini" v-if="!scope.row.isflag" @click="EditButton(scope.$index, scope.row)">
              编辑</el-button>
            <el-button type="primary" size="mini" v-if="scope.row.isflag" @click="SureButton(scope.$index, scope.row)">
              确认</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="tabletotal">
        <span class="wid50">总计</span>
        <span class="wid200">--</span>
        <span class="wid80">--</span>
        <span class="wid80">--</span>
        <span class="wid80">--</span>
        <span class="wid80">--</span>
        <!-- 单价合计 -->
        <span class="wid80">{{ fixeds(ruleForm.no_tax_price * 1) }}</span>
        <span class="wid80">--</span>
        <!-- 税额合计 -->
        <span class="wid80">{{ fixeds(ruleForm.tax_price * 1 - ruleForm.no_tax_price * 1) }}</span>
        <span class="wid80">--</span>
      </div>
      <div class="paging">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[25]" :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper" :total="total1">
        </el-pagination>
      </div>
    </el-drawer>
  </div>
</template>

<script>
  // import InvoicePreview from "@/components/InvoicePreview";
  export default {
    data() {
      return {
        activeNames: ["1"],
        tableData: [],
        invoiceInfor: [],
        getPrice: "",
        detailsFlag: false,
        bankFlag: true,
        accountFlag: true,
        dutyFlag: true,
        addressFlag: true,
        titleFlag: true,
        XnameFlag: true,
        XdutyFlag: true,
        XaddressFlag: true,
        XphoneFlag: true,
        XbankFlag: true,
        XbankAccountFlag: true,
        GbankFlag: true,
        GbankAccountFlag: true,
        morenxz: false,
        tableFlag: false,
        dianFlag: false,
        invoicetypeFlag: true,
        bank_nameFlag: true,
        select: "",
        drawer: [],
        drawerName: "",
        payee: [],
        payeeName: "",
        checker: [],
        checkerName: "",
        ruleForm: {
          short_name: "", //客户名称
          invoice_bank: "", //开户行
          invoice_bank_account: "", //银行账号
          invoice_duty: "", //客户税号
          address: "", //客户地址
          telphone: "", //手机号码
          cust_phone: "",
          email: "", //邮箱
          phone: "", //固定电话
          invoice_title: "", //发票抬头
          checking_invoice: "", //对账单金额
          checking_num: "", //对账单号
          apply_user_name: "", //申请人
          non_invoice: "", //待开票金额
          invoiced: "", //已开票金额
          remark: "", //备注
          invoice_memo: "", //发票备注
          seller_address: "", //销售方地址
          seller_phone: "", //销售方电话
          enterprise: "", //企业类型
          invoicetype: "", //发票类型
          billingtype: "1", //开票类型
          red_table_number: "", //退货单号
          code: "", //蓝票代码
          number: "", //蓝票号码
          chresult: "", //冲红原因
          drawer: "", //开票员
          payee: "", //收款人
          checker: "", //复核人
          tax_price: "", //含税金额
          no_tax_price: "", //不含税金额
          invoiceMoney: "", //开票金额
          invoicedata: parseInt(new Date().getTime()), //开票日期
          invoice_id: "",
          bank_name: "",
          bank_num: "",
          bank_name_num: "",
          seller_name: "", //销方名称
          seller_invoice_duty: "", //销方纳税人识别号
          cust_email: "",
          telphone: ""
        },
        rules: {
          enterprise: [{
            required: true,
            message: "请选择企业类型",
            trigger: "change"
          }],
          invoicetype: [{
            required: true,
            message: "请选择发票类型",
            trigger: "change"
          }],
          tax_price: [{
            required: true,
            message: "请输入含税金额",
            trigger: "blur"
          }],
          no_tax_price: [{
            required: true,
            message: "请输入不含税金额",
            trigger: "blur"
          }],
          invoiceMoney: [{
            required: true,
            message: "请输入开票金额",
            trigger: "blur"
          }],
          invoice_number: [{
            required: true,
            message: "请输入发票号码",
            trigger: "blur"
          }],
          drawer: [{
            required: true,
            message: "请选择开票人",
            trigger: "change"
          }],
          invoicedata: [{
            required: true,
            message: "请选择时间",
            trigger: "change"
          }],
          code: [{
            required: true,
            message: "请输入蓝票代码",
            trigger: "blur"
          }],
          number: [{
            required: true,
            message: "请输入蓝票号码",
            trigger: "blur"
          }],
          seller_name: [{
            required: true,
            message: "请输入销售方名称",
            trigger: "blur"
          }],
          seller_invoice_duty: [{
            required: true,
            message: "请输入销售方纳税人识别号",
            trigger: "blur"
          }]
        },
        tableDatas: [],
        cardList: [],
        lengthStatus: false,
        lengthStatuss: false,
        DrawerStatus: false,
        pagesize: 20,
        currentPage: 1,
        total1: 0,
        editstatus: false,
        enterpriseFlag: true,
        remarkFlag: true,
        seller_addressFlag: true,
        seller_phoneFlag: true,
        invoice_memoflag: true,
        ruleFormValid: false,
        ruleForm1Valid: false,
        ruleForm2Valid: false,
        seller_nameFlag: true,
        seller_invoice_dutyFlag: true,
        cust_emailFlag: true,
        telphoneFlag: true,
      };
    },
    filters: {
    },
    methods: {
      getSummaries(param) {
        const {
          columns,
          data
        } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 0) {
            sums[index] = '小计';
            return;
          }
          if (column.property == "taxamount") {
            sums[index] = [...this.tableData.map(item => item.invoice_price * 1 * item.invoice_count * 1 * item
              .tax_rate)].reduce((pre, next) => {
                return pre + next;
              }, 0);
            sums[index] = this.fixeds(sums[index], 2)
          } else if (column.property == "totalamount") {
            sums[index] = [...this.tableData.map(item => item.invoice_price * 1 * item.invoice_count * 1)].reduce((
              pre, next) => {
              return pre + next;
            }, 0);
            sums[index] = this.fixeds(sums[index], 2)
          } else {
            sums[index] = "--";
          }

        });
        return sums;
      },
      EditButton(index, row) {
        row.isflag = !row.isflag;
        row.oldunit = row.unit;
        row.oldtax_rate = row.tax_rate;
        row.oldduty = row.duty;
        row.oldinvoice_name = row.invoice_name;
        row.oldinvoice_model = row.invoice_model;
      },
      SureButton(index, row) {
        if (row.oldunit == row.unit && row.oldtax_rate == row.tax_rate && row.oldduty == row.duty && row.oldinvoice_name == row.invoice_name && row.oldinvoice_model == row.invoice_model) {
          row.isflag = !row.isflag;
          return
        } else {
          row.isflag = !row.isflag;
          let msg = {
            invoice_item_id: row.invoice_item_id,
            unit: row.unit,
            tax_rate: row.tax_rate,
            duty: row.duty,
            invoice_name: row.invoice_name,
            invoice_model: row.invoice_model
          };
          this.$posts(
            "/api/pcadmin/Invoices/invoiceItemAlter",
            this.encodes(msg)
          ).then(res => {
            if (res.code == "200") {
              this.$notify({
                title: "成功",
                message: res.msg,
                type: "success"
              });
            } else {
              this.$notify.error({
                title: "提示",
                message: res.msg
              });
            }
          })
            .catch(() => { });
        }

      },
      // 获取分页
      search() {
        var info = {
          page: this.currentPage,
          count: this.pagesize,
          invoice_id: this.invoiceId
        };
        this.$fetchs(
          "/api/pcadmin/Invoices/invoiceSee?" + this.encode(info)
        ).then(res => {
          let tab = res.data.items.data;
          for (const item of tab) {
            item.isflag = false;
          }
          this.tableData = tab;
          this.total1 = res.data.items.total;
        })
          .catch(() => { });
      },
      // 修改发票-主信息
      Editinvoice() {
        let msg = {
          invoice_id: this.invoiceId,
          invoice_duty: this.ruleForm.invoice_duty,
          invoice_type: this.ruleForm.invoicetype,
          cust_addr: this.ruleForm.address,
          cust_tel_phone: this.ruleForm.telphone,
          cust_phone: this.ruleForm.cust_phone,
          cust_email: this.ruleForm.email,
          cust_bank: this.ruleForm.invoice_bank,
          cust_bank_account: this.ruleForm.invoice_bank_account,
          cust_type: this.ruleForm.enterprise,
          bank_name: this.ruleForm.bank_name,
          bank_num: this.ruleForm.bank_num,
          remark: this.ruleForm.remark,
          reviewer_id: this.ruleForm.checker,
          admin_id: this.ruleForm.drawer,
          payee_id: this.ruleForm.payee,
          seller_address: this.ruleForm.seller_address,
          seller_phone: this.ruleForm.seller_phone,
          invoice_memo: this.ruleForm.invoice_memo,
          seller_name: this.ruleForm.seller_name,
          seller_invoice_duty: this.ruleForm.seller_invoice_duty,
          cust_email: this.ruleForm.cust_email,
          telphone: this.ruleForm.telphone
        };
        this.$posts("/api/pcadmin/Invoices/invoiceAlter", this.encodes(msg)).then(
          res => {
            if (res.code == "200") {
              this.$notify({
                title: "成功",
                message: res.msg,
                type: "success"
              });
            } else {
              this.$notify.error({
                title: "提示",
                message: res.msg
              });
            }
          }
        )
          .catch(() => { });
      },
      bankchange(val) {
        let bank_name = val.replace(/[^\u4e00-\u9fa5]/ig, '')
        let bank_num = val.replace(/[^0-9]/ig, '');
        this.ruleForm.bank_name = bank_name;
        this.ruleForm.bank_num = bank_num;
        this.bank_nameFlag = true;
        this.Editinvoice();
      },
      bankvisiblechange(val) {
        if (val == false) {
          this.bank_nameFlag = true;
        }
      },
      handleSizeChange(val) {
        this.pagesize = val;
        this.currentPage = 1;
        this.search();
      },
      handleCurrentChange(val) {
        this.currentPage = val;
        this.search();
      },
      // 金额转大写
      convertCurrency(money) {
        //汉字的数字
        var cnNums = new Array('零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖');
        //基本单位
        var cnIntRadice = new Array('', '拾', '佰', '仟');
        //对应整数部分扩展单位
        var cnIntUnits = new Array('', '万', '亿', '兆');
        //对应小数部分单位
        var cnDecUnits = new Array('角', '分', '毫', '厘');
        //整数金额时后面跟的字符
        var cnInteger = '整';
        //整型完以后的单位
        var cnIntLast = '元';
        //最大处理的数字
        var maxNum = 999999999999999.9999;
        //金额整数部分
        var integerNum;
        //金额小数部分
        var decimalNum;
        //输出的中文金额字符串
        var chineseStr = '';
        //分离金额后用的数组，预定义
        var parts;
        if (money == '') {
          return '';
        }
        money = parseFloat(money);
        if (money >= maxNum) {
          //超出最大处理数字
          return '';
        }
        if (money == 0) {
          chineseStr = cnNums[0] + cnIntLast + cnInteger;
          return chineseStr;
        }
        //转换为字符串
        money = money.toString();
        if (money.indexOf('.') == -1) {
          integerNum = money;
          decimalNum = '';
        } else {
          parts = money.split('.');
          integerNum = parts[0];
          decimalNum = parts[1].substr(0, 4);
        }
        //获取整型部分转换
        if (parseInt(integerNum, 10) > 0) {
          var zeroCount = 0;
          var IntLen = integerNum.length;
          for (var i = 0; i < IntLen; i++) {
            var n = integerNum.substr(i, 1);
            var p = IntLen - i - 1;
            var q = p / 4;
            var m = p % 4;
            if (n == '0') {
              zeroCount++;
            } else {
              if (zeroCount > 0) {
                chineseStr += cnNums[0];
              }
              //归零
              zeroCount = 0;
              chineseStr += cnNums[parseInt(n)] + cnIntRadice[m];
            }
            if (m == 0 && zeroCount < 4) {
              chineseStr += cnIntUnits[q];
            }
          }
          chineseStr += cnIntLast;
        }
        //小数部分
        if (decimalNum != '') {
          var decLen = decimalNum.length;
          for (var i = 0; i < decLen; i++) {
            var n = decimalNum.substr(i, 1);
            if (n != '0') {
              chineseStr += cnNums[Number(n)] + cnDecUnits[i];
            }
          }
        }
        if (chineseStr == '') {
          chineseStr += cnNums[0] + cnIntLast + cnInteger;
        } else if (decimalNum == '') {
          chineseStr += cnInteger;
        }
        return chineseStr;
      },


      // 金额
      // amount(row) {
      //   return row.invoice_price * 1 * (row.invoice_count * 1);
      // },
      // 税额
      // TaxAmount(row) {
      //   let money = this.amount(row);
      //   return money * row.tax_rate;
      // },
      details() {
        this.detailsFlag = true;
      },
      pausedeta() {
        this.detailsFlag = false;
      },
      bankclick() {
        this.$confirm("确认解锁【开户行】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.bankFlag = false;
          })
          .catch(() => {
            //
          });
      },
      enterpriseclick() {
        this.$confirm("确认解锁【企业类型】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.enterpriseFlag = false;
          })
          .catch(() => {
            //
          });
      },
      enterprisechange(val) {
        this.enterpriseFlag = true;
        this.Editinvoice();
      },
      invoicetypechange(val) {
        this.invoicetypeFlag = true;
        this.Editinvoice();
      },
      invoicetypeclick() {
        this.$confirm("确认解锁【发票类型】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.invoicetypeFlag = false;
          })
          .catch(() => {
            //
          });
      },
      cust_emailclick(val) {
        this.$confirm("确认解锁【邮箱地址】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.cust_emailFlag = false;
            val.oldcust_email = val.cust_email;
            this.$nextTick(() => {
              this.$refs.cust_email.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      cust_emailblur(val) {
        if (val.oldcust_email == val.cust_email) {

        } else {
          this.Editinvoice();
        }
        this.cust_emailFlag = true;
      },
      telphoneclick(val) {
        this.$confirm("确认解锁【购买方手机号】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            val.oldtelphone = val.telphone;
            this.telphoneFlag = false;
            this.$nextTick(() => {
              this.$refs.telphone.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      telphoneblur(val) {
        if (val.oldtelphone == val.telphone) {
        } else {
          this.Editinvoice();
        }
        this.telphoneFlag = true;
      },
      bankblur() {
        this.bankFlag = true;
      },
      accountclick() {
        this.$confirm("确认解锁【银行账号】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.accountFlag = false;
          })
          .catch(() => {
            //
          });
      },
      accountblur() {
        this.accountFlag = true;
      },
      dutyclick() {
        this.$confirm("确认解锁【客户税号】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.dutyFlag = false;
          })
          .catch(() => {
            //
          });
      },
      dutyblur() {
        this.dutyFlag = true;
      },
      addressclick() {
        this.$confirm("确认解锁【客户地址】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.addressFlag = false;
          })
          .catch(() => {
            //
          });
      },
      addressblur() {
        this.addressFlag = true;
      },
      titleclick() {
        this.$confirm("确认解锁【发票抬头】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.titleFlag = false;
          })
          .catch(() => {
            //
          });
      },
      titleblur() {
        this.titleFlag = true;
      },
      Xdutyclick(val) {
        this.$confirm("确认解锁【纳税人识别号】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.XdutyFlag = false;
            val.orderduty = val.invoice_duty;
            this.$nextTick(() => {
              this.$refs.invoice_duty.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      Xdutyblur() {
        this.XdutyFlag = true;
        if (this.ruleForm.orderduty == this.ruleForm.invoice_duty) {
          return
        } else {
          this.Editinvoice();
        }
      },
      Xaddressclick(val) {
        this.$confirm("确认解锁【地址】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.XaddressFlag = false;
            val.oldaddress = val.address;
            this.$nextTick(() => {
              this.$refs.address.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      Xaddressblur() {
        this.XaddressFlag = true;
        if (this.ruleForm.oldaddress == this.ruleForm.address) {
          return
        } else {
          this.Editinvoice();
        }
      },
      Xphoneclick(val) {
        this.$confirm("确认解锁【电话】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.XphoneFlag = false;
            val.oldcust_phone = val.cust_phone;
            this.$nextTick(() => {
              this.$refs.cust_phone.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      Xphoneblur() {
        this.XphoneFlag = true;
        if (this.ruleForm.oldcust_phone == this.ruleForm.cust_phone) {
          return
        } else {
          this.Editinvoice();
        }
      },
      // 购买方开户行
      Gbankclick(val) {
        this.$confirm("确认解锁【开户行】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.GbankFlag = false;
            val.oldinvoice_bank = val.invoice_bank;
            this.$nextTick(() => {
              this.$refs.invoice_bank.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      Gbankblur() {
        this.GbankFlag = true;
        if (this.ruleForm.oldinvoice_bank == this.ruleForm.invoice_bank) {
          return
        } else {
          this.Editinvoice();
        }
      },
      // 销售方开户行
      Xbankclick(val) {
        this.$confirm("确认解锁【开户行】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.XbankFlag = false;
            val.oldbank_name = val.bank_name;
            this.$nextTick(() => {
              this.$refs.bank_name.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      Xbankblur() {
        this.XbankFlag = true;
        if (this.ruleForm.oldbank_name == this.ruleForm.bank_name) {
          return
        } else {
          this.Editinvoice();
        }
      },
      // 购买方账号
      GbankAccountclick(val) {
        this.$confirm("确认解锁【账号】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.GbankAccountFlag = false;
            val.oldinvoice_bank_account = val.invoice_bank_account;
            this.$nextTick(() => {
              this.$refs.invoice_bank_account.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      GbankAccountblur() {
        this.GbankAccountFlag = true;
        if (this.ruleForm.oldinvoice_bank_account == this.ruleForm.invoice_bank_account) {
          return
        } else {
          this.Editinvoice();
        }
      },
      // 销售方账号
      XbankAccountclick(val) {
        this.$confirm("确认解锁【账号】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.XbankAccountFlag = false;
            val.oldbank_num = val.bank_num;
            this.$nextTick(() => {
              this.$refs.bank_num.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      XbankAccountblur() {
        this.XbankAccountFlag = true;
        if (this.ruleForm.oldbank_num == this.ruleForm.bank_num) {
          return
        } else {
          this.Editinvoice();
        }
      },
      // 销方名称
      seller_name(val) {
        this.$confirm("确认解锁【名称】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          this.seller_nameFlag = false;
          val.oldseller_name = val.seller_name;
          this.$nextTick(() => {
            this.$refs.seller_name.focus();
          })
        }).catch(() => {

        })
      },
      seller_nameblur() {
        this.seller_nameFlag = true;
        if (this.ruleForm.oldseller_name == this.ruleForm.seller_name) {
          return
        } else {
          this.Editinvoice();
        }
      },
      // 销方纳税人识别号
      seller_invoice_duty(val) {
        this.$confirm("确认解锁【纳税人识别号】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          this.seller_invoice_dutyFlag = false;
          val.oldseller_invoice_duty = val.seller_invoice_duty;
          this.$nextTick(() => {
            this.$refs.seller_invoice_duty.focus();
          })
        }).catch(() => {

        })
      },
      seller_invoice_dutyblur() {
        this.seller_invoice_dutyFlag = true;
        if (this.ruleForm.oldseller_invoice_duty == this.ruleForm.seller_invoice_duty) {
          return
        } else {
          this.Editinvoice();
        }
      },
      // 销方地址
      seller_addressclick(val) {
        this.$confirm("确认解锁【地址】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          this.seller_addressFlag = false;
          val.oldseller_address = val.seller_address;
          this.$nextTick(() => {
            this.$refs.seller_address.focus();
          })
        }).catch(() => {

        })
      },
      seller_addressblur() {
        this.seller_addressFlag = true;
        if (this.ruleForm.oldseller_address == this.ruleForm.seller_address) {
          return
        } else {
          this.Editinvoice();
        }
      },
      // 销方电话
      seller_phoneclick(val) {
        this.$confirm("确认解锁【电话】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          this.seller_phoneFlag = false;
          val.oldseller_phone = val.seller_phone;
          this.$nextTick(() => {
            this.$refs.seller_phone.focus();
          })
        }).catch(() => {

        })
      },
      seller_phoneblur() {
        this.seller_phoneFlag = true;
        if (this.ruleForm.oldseller_phone == this.ruleForm.seller_phone) {
          return
        } else {
          this.Editinvoice();
        }
      },
      // 销方开户行及账号
      Xbank_nameClick() {
        this.$confirm("确认解锁【开户行及账号】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          this.bank_nameFlag = false;
        }).catch(() => {

        })
      },
      // 发票备注
      invoice_memoclick(val) {
        this.$confirm("确认解锁【备注】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.invoice_memoflag = false;
            val.oldinvoice_memo = val.invoice_memo;
            this.$nextTick(() => {
              this.$refs.invoice_memo.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      invoice_memoblur() {
        this.invoice_memoflag = true;
        if (this.ruleForm.oldinvoice_memo == this.ruleForm.invoice_memo) {
          return;
        } else {
          if (this.ruleForm.invoice_memo.length > 200) {
            this.$message({
              message: '请输入200字以内的字符。',
              type: 'warning'
            });
          } else {
            this.Editinvoice();
          }

        }
      },
      remarkclick(val) {
        this.$confirm("确认解锁【备注】?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.remarkFlag = false;
            val.oldremark = val.remark;
            this.$nextTick(() => {
              this.$refs.remark.focus();
            })
          })
          .catch(() => {
            //
          });
      },
      remarkblur() {
        this.remarkFlag = true;
        if (this.ruleForm.oldremark == this.ruleForm.remark) {
          return
        } else {
          this.Editinvoice();
        }
      },
      moren() {
        this.morenxz = true;
        this.dianFlag = true;
        this.tableFlag = false;
      },
      showtable() {
        this.tableFlag = true;
      },
      hidetable() {
        this.morenxz = false;
        this.dianFlag = false;
      },
      // 开票
      save(formName, formName1, forName2) {
        this.$refs[formName].validate(valid => {
          if (valid) {
            this.ruleFormValid = true;

          } else {
            this.$message({
              message: '发票选项有必填项，请进行选择。',
              type: 'warning'
            });
            return;
          }
        });
        this.$refs[formName1].validate(valid => {
          if (valid) {
            this.ruleForm1Valid = true;
          } else {
            this.$message({
              message: '开票人不能为空。',
              type: 'warning'
            });
            return;
          }
        });
        this.$refs[forName2].validate(valid => {
          if (valid) {
            this.ruleForm2Valid = true;
          } else {
            this.$message({
              message: '销售方名称和纳税人识别号不能为空',
              type: 'warning'
            });
            return;
          }
        });
        if (this.ruleForm.invoice_memo.length > 200) {
          this.$message({
            message: '请输入200字以内的发票备注。',
            type: 'warning'
          });
          return;
        }
        if (this.ruleFormValid && this.ruleForm1Valid && this.ruleForm2Valid) {
          if (this.ruleForm.billingtype == "2") {
            if (this.ruleForm.code == "" || this.ruleForm.number == "") {
              this.$notify.error({
                title: "提示",
                message: "开红票，蓝票代码和号码不能为空"
              });
            } else {
              this.$confirm('请确认发票信息是否正确?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
              }).then(() => {
                this.billing();
              }).catch(() => {

              });

            }
          } else {
            this.$confirm('请确认发票信息是否正确?确认开票?', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              this.billing();
            }).catch(() => {

            });
          }
        }
      },
      // 开票
      billing() {
        const loading = this.$loading({
          lock: true,
          text: "Loading",
          spinner: "el-icon-loading",
          background: "rgba(0, 0, 0, 0.7)"
        });
        this.ruleForm.invoice_id = this.invoiceId;
        var info = {
          invoice_id: this.ruleForm.invoice_id,
          // invoice_code: this.ruleForm.code,
          // bill_type: this.ruleForm.billingtype,
          // actual_invoice_money:this.ruleForm.invoiceMoney,
          // no_tax_price:this.ruleForm.no_tax_price,
          // tax_price:this.ruleForm.tax_price,
          // customer_id: this.ruleForm.customer_id,
          // invoice_type: this.ruleForm.invoicetype,
          // email: this.ruleForm.cust_email,
          // phone: this.ruleForm.cust_phone,
          // invoice_duty: this.ruleForm.invoice_duty,
          // address: this.ruleForm.address,
          // invoice_title: this.ruleForm.invoice_title,
          // order_checking_id: this.ruleForm.order_checking_id,
          // submit_date: parseInt(
          //   new Date(this.ruleForm.invoicedata).getTime() / 1000
          // ),
          // remark: this.ruleForm.remark,
          // customer_type: this.ruleForm.enterprise,
          // open_admin_name: this.drawerName,
          // // collect_admin_name:this.payeeName,
          // // verify_admin_name:this.checkerName,
          // open_admin_id: this.ruleForm.drawer,
          // collect_admin_id: this.ruleForm.payee,
          // verify_admin_id: this.ruleForm.checker,
          // invoice_number: this.ruleForm.number,
          // chyy: this.ruleForm.chresult,
          // red_table_number: this.ruleForm.red_table_number
        };
        var form = {
          method: "e.invoice.apply",
          info: JSON.stringify(info)
        };
        this.$post("/v2/invoice", this.encode(form)).then(
          res => {
            if (res.success == "true") {
              loading.close();
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              this.$router.push({
                name: "tobeInvoiced"
              });
            } else {
              loading.close();
              this.$notify.error({
                title: "提示",
                message: res.message
              });
            }
          },
          err => {
            loading.close();
          }
        )
          .catch(() => { });
      },
      pause() {
        this.$router.push({
          name: "tobeInvoiced"
        });
      },
      changeDrawer(val) {
        let obj = {};
        obj = this.drawer.find(item => {
          return item.admin_id === val;
        });
        this.drawerName = obj.username;
        this.Editinvoice();
      },
      changePayee(val) {
        let obj = {};
        obj = this.drawer.find(item => {
          return item.admin_id === val;
        });
        this.payeeName = obj.username;
        this.Editinvoice();
      },
      changeChecker(val) {
        let obj = {};
        obj = this.drawer.find(item => {
          return item.admin_id === val;
        });
        this.checkerName = obj.username;
        this.Editinvoice();
      },
      fn() {
        this.InvoceStatus = false;
      },
      showDrawer() {
        this.DrawerStatus = true;
        this.search();
      },
    },
    components: {
      // InvoicePreview
    },
    computed: {
      invoiceId() {
        return this.$store.state.invoiceId;
      },
      billingTypes() {
        return this.$store.state.billingTypes;
      },
      bodyHeight() {
        return this.$store.state.bodyHeight;
      }
    },
    watch: {},
    // beforeRouteEnter(to, from, next) {
    //   next(vm => {
    //     // if (vm.billingTypes == true) {
    //     //   vm.ruleForm.billingtype = "2";
    //     // } else {
    //     //   vm.ruleForm.billingtype = "1";
    //     // }
    //     // 开票员列表
    //     vm.$fetch("/finance-admin-query").then(res => {
    //       if (res.success == "true") {
    //         vm.drawer = res.result;
    //         vm.payee = res.result;
    //         vm.checker = res.result;
    //         var info = {
    //           invoice_id: vm.invoiceId
    //         };
    //         // var basic = {
    //         //   method: "invoice.one.detail.query",
    //         //   info: JSON.stringify(info)
    //         // };

    //         vm.$fetchs("/api/pcadmin/Invoices/invoiceSee?" + vm.encode(info)).then(
    //           res => {
    //             if (res.success == true) {
    //               let data = res.data.invoice;

    //               vm.ruleForm.short_name = data.short_name;
    //               // vm.ruleForm.invoice_bank = data.invoice_bank;
    //               vm.ruleForm.invoice_bank = data.cust_bank;
    //               // vm.ruleForm.invoice_bank_account = data.invoice_bank_account;
    //               vm.ruleForm.invoice_bank_account = data.cust_bank_account;
    //               vm.ruleForm.invoice_duty = data.invoice_duty;
    //               vm.ruleForm.invoice_title = data.invoice_title;
    //               vm.ruleForm.checking_invoice = data.amount;
    //               vm.ruleForm.checking_num = data.checking_num;
    //               vm.ruleForm.apply_user_name = data.apply_user_name;
    //               vm.ruleForm.non_invoice = data.non_invoice;
    //               vm.ruleForm.invoiced = data.invoiced;
    //               vm.ruleForm.remark = data.remark;
    //               vm.ruleForm.invoice_memo = (data.invoice_memo == null || data.invoice_memo == "") ? "" : data
    //                 .invoice_memo;
    //               vm.ruleForm.seller_address = (data.seller_address == null || data.seller_address == "") ?
    //                 "北京市大兴区西红门镇京良路北侧4幢2层206-208" : data.seller_address;
    //               vm.ruleForm.seller_phone = (data.seller_phone == null || data.seller_phone == "") ? "010-87868079" :
    //                 data.seller_phone;
    //               // vm.ruleForm.address = data.address;
    //               vm.ruleForm.address = data.cust_addr;
    //               vm.ruleForm.telphone = data.cust_tel_phone;
    //               vm.ruleForm.enterprise = data.cust_type;
    //               vm.ruleForm.customer_id = data.customer_id;
    //               vm.ruleForm.invoiceMoney = data.non_invoice;
    //               vm.ruleForm.invoicetype = data.invoice_type;
    //               vm.ruleForm.order_checking_id = data.order_checking_id;
    //               vm.ruleForm.cust_email = data.cust_email;
    //               vm.ruleForm.cust_phone = data.cust_phone;
    //               vm.ruleForm.billingtype = data.invoice_money > 0 ? "1" : "2";
    //               vm.ruleForm.seller_name = data.seller_name;
    //               vm.ruleForm.seller_invoice_duty = data.seller_invoice_duty;
    //               vm.ruleForm.drawer = data.admin_id;
    //               // vm.ruleForm.payee = data.payee_id;
    //               vm.ruleForm.checker = data.reviewer_id;
    //               vm.ruleForm.payee = "";
    //               for (const item of vm.payee) {
    //                 if (data.payee_id == item.admin_id) {
    //                   vm.ruleForm.payee = item.admin_id;
    //                   break;
    //                 } else {
    //                   vm.ruleForm.payee = '';
    //                 }
    //               };
    //               vm.ruleForm.drawer = "";
    //               for (const item of vm.drawer) {
    //                 if (data.admin_id == item.admin_id) {
    //                   vm.ruleForm.drawer = item.admin_id;
    //                   break;
    //                 } else {
    //                   vm.ruleForm.drawer = '';
    //                 }
    //               };
    //               vm.ruleForm.checker = "";
    //               for (const item of vm.checker) {
    //                 if (data.reviewer_id == item.admin_id) {
    //                   vm.ruleForm.checker = item.admin_id;
    //                   break;
    //                 } else {
    //                   vm.ruleForm.checker = '';
    //                 }
    //               };
    //               vm.ruleForm.tax_price = data.tax_price;
    //               vm.ruleForm.no_tax_price = data.no_tax_price;
    //               vm.ruleForm.bank_name = data.bank_name;
    //               vm.ruleForm.bank_num = data.bank_num;
    //               if (vm.ruleForm.bank_name && vm.ruleForm.bank_num) {
    //                 vm.ruleForm.bank_name_num = `${vm.ruleForm.bank_name}  ${vm.ruleForm.bank_num} `;
    //               } else {
    //                 vm.ruleForm.bank_name_num = '';
    //               }
    //               let table = res.data.items.data;
    //               for (let item of table) {
    //                 item.isflag = false;
    //               }
    //               vm.tableData = table;

    //               if (vm.tableData.length > 8) {
    //                 vm.lengthStatus = false;
    //                 vm.lengthStatuss = true;
    //               } else {
    //                 vm.lengthStatus = true;

    //                 vm.lengthStatuss = false;
    //               }
    //             } else {
    //               vm.tableData = [];
    //             }
    //           }
    //         )
    //           .catch(() => { });

    //       } else {
    //         vm.drawer = [];
    //         vm.payee = [];
    //         vm.checker = [];
    //       }
    //     })
    //       .catch(() => { });

    //   });
    // },
    created() {
     var query = {
         incoice_id:this.$route.params.id
     }
     console.log(query);
     this.$fetchs("/api/service/invoice/plat/sale?" + this.encode(query)).then(res=>{
         console.log(res);
         this.tableData = res.data.data
     })
      // this.$fetch("/invoice-order-item-query/" + this.invoiceId).then(res => {
      //   if (res.success == "true") {
      //     res.result.forEach(item => {
      //       if (item.invoice_unit === null || item.invoice_unit === "") {
      //         item.invoice_unit = item.unit;
      //       }
      //     });
      //     this.tableData = res.result;

      //     if (this.tableData.length > 8) {
      //       this.lengthStatus = false;
      //       this.lengthStatuss = true;
      //     } else {
      //       this.lengthStatus = true;

      //       this.lengthStatuss = false;
      //     }
      //     for (let item of this.tableData) {
      //       this.tableDatas.push({
      //         name: item.name,
      //         model: item.invoice_model,
      //         unit: item.unit,
      //         price: item.price,
      //         count: item.count,
      //         amount: item.amount,
      //         tax_rate: item.tax_rate
      //       });
      //     }
      //   } else {
      //     this.tableData = [];
      //   }
      // });
    },
  };

</script>

<style scoped lang='less'>
  .content {
    width: 80%;
    overflow-y: scroll;
    border: 1px solid #ccc;
    margin: 15px auto;
    min-width: 860px;

    .main {
      width: 100%;
      padding: 10px;
      position: relative;

      .title {
        border-bottom: 1px solid #bcbcbc;
        width: 98%;
        margin: 13px 0px;

        .mess {
          display: inline-block;
          width: 90px;
          height: 30px;
          background: #409eff;
          color: white;
          text-align: center;
          line-height: 30px;
          font-weight: 700;
          border-top-left-radius: 5px;
          border: 1px solid #d7d7d7;
          border-bottom: none;
        }

        .changeinvoice {
          display: inline-block;
          width: 90px;
          height: 30px;
          /*background:#3399cc ;*/
          background: #409eff;
          color: white;
          text-align: center;
          line-height: 30px;
          font-weight: 700;
          border-top-left-radius: 5px;
          border: 1px solid #d7d7d7;
          border-bottom: none;
          margin-top: 20px;
        }
      }

      .form {
        /*height: 550px;*/
        padding: 0 10px;

        // width: 1100px;
        p {
          line-height: 50px;

          span {
            width: 100px;
            display: inline-block;
            color: #606266;
            font-size: 14px;
            margin-left: 34px;
          }

          label {
            width: 375px;
            display: inline-block;
          }

          .width {
            width: 460px;
          }

          .width50 {
            width: 180px !important;
            margin-right: 10px;
          }
        }

        .sandis {
          display: flex;
          align-items: center;
        }

        .btn {
          margin: 20px 20px 0px 30px;
        }

        .btns {
          width: 120px;
        }

        .detailbtn {
          margin-left: 30px;
          margin-top: 20px;
        }
      }

      .tan {
        position: absolute;
        top: 20%;
        left: 20%;
        width: 600px;

        .content {
          width: 600px;
          height: 42px;
          border: 1px solid #007aff;
          border-radius: 4px;

          .el-input-group__append,
          .el-select {
            width: 100px !important;
            background: white !important;
          }
        }

        .table {
          border: 1px solid #007aff;

          .el-table,
          th {
            background: white !important;
            color: black !important;
          }
        }
      }
    }

    .dian {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    .width52 {
      width: 98%;
    }

    .width51 {
      width: 49% !important;
      display: inline-block;

      span {
        display: inline-block;
      }
    }

    .widthsan {
      width: 30% !important;
      display: inline-block;
    }

    .search {
      display: inline-block;
      height: 25px;
      width: 25px;
      margin-left: 10px;
      cursor: pointer;
      vertical-align: middle;
    }

    .big {
      width: 100%;
      height: 100%;
      position: fixed;
      top: 0;
      left: 0;
      z-index: 98;
      background: rgba(1, 1, 1, 0.4);

      .ming {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translateX(-50%) translateY(-50%);
        width: 1000px;
        height: 200px;
        z-index: 99;
        background: white;

        h3 {
          text-align: center;
          line-height: 35px;
          font-size: 16px;
        }

        .pause {
          display: inline-block;
          width: 30px;
          height: 30px;
          background: #eaeaea;
          position: absolute;
          top: 0;
          right: 0;
          font-size: 15px;
          text-align: center;
          line-height: 30px;
        }
      }
    }
  }

  .el-button--text {
    color: #32323a;
  }

  .el-date-editor {
    width: 100%;
  }

  .el-form-item {
    margin-bottom: 10px;
  }

  .el-form-item__error {
    padding-top: 0px !important;
  }

  .el-input__suffix {
    z-index: 55 !important;
  }

  .el-form-item__content {
    position: relative;

    .button {
      position: absolute;
      top: 11px;
      right: 14px;
      cursor: pointer;
      background: none;
      padding: 0px;
    }
  }

  .Txtareaparent {
    position: relative;
  }

  .Txtarea {
    position: absolute;
    top: 60px;
    right: 10px;
    cursor: pointer;
    background: none;
    padding: 0px;

    span i {
      font-size: 18px;
    }
  }

  .memolength {
    position: absolute;
    bottom: 10px;
    right: 10px;
    color: brown;
  }

  .el-form-item__content {
    position: relative;

    .Xbutton {
      position: absolute;
      top: 5px;
      right: 14px;
      cursor: pointer;
      background: none;
      padding: 0px;
    }
  }

  .el-row {
    font-size: 18px;
    text-align: center;
  }

  .wrap {
    width: 100%;
    min-width: 1040px;
    border: 2px solid #9a2300;
    margin: 0 auto;
    font-family: "KaiTi";
  }

  .header {
    width: 100%;
    height: 150px;
    border-bottom: 2px solid #9a2300;
     background-color: #fff;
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
    padding: 10px;
  }

  .contents {
    border-bottom: 2px solid #9a2300;
    position: relative;
  }

  .contents span {
    font-size: 18px;
    color: #9a2300;
  }

  .contents .normal {
    font-size: 12px;
    font-family: "Microsoft YaHei";
    color: #000;
  }

  .contents .el-row {
    height: 38px;
    line-height: 38px;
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
    border-bottom: 2px solid #9a2300;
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

  .bottom {
    height: 200px;

    p {
      height: 66px;
      line-height: 66px;
      color: #9a2300;
      font-size: 18px;
      // font-weight: 600;
    }
  }

  .bot-left,
  .bot-con {
    height: 200px;
    border-right: 2px solid #9a2300;
    text-align: center;
  }

  .bot-con {
    padding-left: 10px;
    border-right: 2px solid #9a2300;
    padding: 10px;
  }

  .bot-right {
    border-right: 2px solid #9a2300;
  }

  .bot-right p {
    height: 100px;
    line-height: 100px;
    color: #9a2300;
    font-size: 18px;
    //   font-weight: 600;
  }

  .footer {
    width: 100%;
    height: 30px;
    margin: 15px auto;
    font-family: "Microsoft YaHei";
    color: #9a2300;
    font-size: 14px;
  }

  .paging {
    padding: 10px 0;
    width: 100%;
    background-color: #FFF;
    position: absolute;
    bottom: 5px;
    /*left: 845px;*/
    right: 0;

    .el-pagination {
      float: right;
      margin-right: 20px;
    }
  }

  .tabletotal {
    width: 100%;
    height: 35px;
    line-height: 35px;
    background: #F5F7FA;
    font-size: 0;
    -webkit-text-size-adjust: none;
  }

  .tabletotal span {
    display: inline-block;
    text-align: center;
    padding: 0 10px;
    border-right: 1px solid #EBEEF5;
  }

  .tabletotal .wid50 {
    width: 50px;
    color: #606266;
  }

  .tabletotal .wid200 {
    width: 200px;
  }

  .tabletotal .wid80 {
    width: 80px;
  }
</style>
<style lang="less">
  .XXX .el-form-item__content {
    display: flex;
    justify-content: space-between;
  }

  .el-textarea.is-disabled .el-textarea__inner {
    color: #000;
  }

  .el-drawer {
    padding: 0 20px;
  }

  .el-drawer__header {
    span {
      font-size: 16px;
      font-weight: 600;
      color: #409eff;
      text-align: center;
    }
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

  .hea-con .el-form-item__content {
    display: flex;
  }

  .hei .el-input__inner {
    padding: 0;
    height: 28px;
  }

  .wrap .el-input__inner {
    font-family: "Microsoft YaHei";
    color: #000;
    height: 22px;
    padding: 0 10px;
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

  .bottom .el-textarea.is-disabled .el-textarea__inner {
    padding: 5px 40px 5px 5px;
    height: 200px;
  }

  .footer .el-form-item {
    color: #9a2300;
  }

  .footer .el-form-item__label {
    font-size: 16px;
    color: #9a2300;
  }

  .footer .el-form-item:nth-child(4) {
    float: right;
  }

  .footer .el-input__inner {
    font-family: "Microsoft YaHei";
  }

  .footer .el-input.is-disabled .el-input__inner {
    font-family: "Microsoft YaHei";
    font-size: 16px;
    color: #000;
  }
</style>