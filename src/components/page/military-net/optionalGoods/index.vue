<template>
    <div class="receipt">
        <!-- 头部收款单小标题 -->
        <div class="orderTop">
            <span class="guanli">军网 /</span>
            <span> 商品报价</span>
            <!-- <div class="top-icon"></div> -->
        </div>
        <!-- 订单基本信息 -->

        <div class="find-box">
            <!-- 查询按钮 -->
            <span>选择平台：</span>
            <el-select placeholder="请选择平台" class="input margin" v-model="gover_ids" @change="changes" size="mini"
                filterable>
                <el-option v-for="item in platform" :label="item.name" :key="item.id" :value="item.id"></el-option>
            </el-select>
            <div style="padding:5px;display: flex;flex-direction: column;flex-wrap:wrap;line-height: 28px;">

                <div style="padding:5px;display: flex;flex-wrap:wrap;">

                    <div class="text">平台审核状态：</div>
                    <el-select v-model="approve_status" placeholder="请选择" size="mini" class="input2 margin"
                        style="width: 120px;">
                        <el-option label="全部" value=""></el-option>
                        <el-option label="待审核" value="0"></el-option>
                        <el-option label="审核通过" value="1"></el-option>
                        <el-option label="审核不通过" value="2"></el-option>
                        <el-option label="待推送审核" value="3"></el-option>
                        <el-option label="已推送审核" value="4"></el-option>
                        <el-option label="敏感词复核" value="5"></el-option>
                    </el-select>
                    <div class="w240">
                        <div class="text" style="width:80px">商品编码：</div>
                    <el-input style="width: 120px;" size="mini" placeholder="请输入商品编码" v-model="jw_sku">
                    </el-input>
                    </div>
                    <div class="w240" style="width:180px">
                        <div class="text" style="width:40px">sku：</div>
                    <el-input style="width: 120px;" size="mini" placeholder="请输入关键字" v-model="jw_name" clearable>
                    </el-input>
                    </div>
                    <div class="w240">
                        <div class="text">{{TEXT.company_name_short}}审核状态：</div>
                    <el-select v-model="shx_approve_status" placeholder="请选择" size="mini" class="input2 margin"
                        style="width: 120px;">
                        <el-option label="全部" value=""></el-option>
                        <el-option label="待审核" value="0"></el-option>
                        <el-option label="审核通过" value="1"></el-option>
                        <el-option label="审核驳回" value="2"></el-option>
                    </el-select>
                    </div>
                    <div class="w240" style="width:220px">
                        <div class="text">商品名称：</div>
                        <el-input style="width: 150px;" size="mini" placeholder="请输入商品名称" v-model="goods_name">
                        </el-input>
                    </div>
                    <el-button style="margin-left: 10px; width: 59.34px; height:28px" size="mini" type="primary"
                        @click='find'>查 询
                    </el-button>
                </div>
                <div style="padding:5px;display: flex;">
                    <div class="text">操作：</div>
                    
                    <el-button size="mini" type="primary" @click="putoff(0)" style="width: 59.34px; height:28px">上架</el-button>
                    <el-button size="mini" type="primary" @click="putoff(1)" style="width: 59.34px; height:28px">下架</el-button>
                </div>
            </div>
        </div>
        <div class="main-liao">
            <div class="basedetails icon-buju">
                <div>
                    <!-- <span class="bule-icon"></span> -->
                    <!-- <span class="bule-font">xxxxxx</span> -->
                </div>
            </div>
            <div>
                <el-table ref="commodityList" :data="commodityList" :max-height="bodyHeight - 300 + 'px'"
                    v-loading="loading" @select="handleSelectChange" @selection-change="handleSelectionChange"
                    @select-all="handleSelectAllChange">
                    <el-table-column type="selection"> </el-table-column>
                    <el-table-column type="index" label="序号" width="55">
                    </el-table-column>
                    <el-table-column prop="productcode" label="商品编码" width="130" align="center">
                    </el-table-column>
                    <el-table-column prop="goods.full_name" label="商品名称" width="340" align="center">
                    </el-table-column>
                    <el-table-column label="商品类型" width="100" align="center">
                        <template slot-scope="scope">
                            {{scope.row.is_important == 0 ? '自选' : scope.row.is_important == 1 ? '重点' : ''}}
                        </template>
                    </el-table-column>
                    <!-- <el-table-column prop="jw_sku" label="重点商品sku" width="260" align="center">
          </el-table-column> -->
                    <el-table-column prop="sku" label="sku" width="100" align="center">
                        <!-- <template slot-scope="scope">
                            <el-button type="text" @click="showpic(scope.row)">{{scope.row.sku}}</el-button>
                        </template> -->
                    </el-table-column>
                    <el-table-column prop="gover.name" label="平台名称" width="100" align="center">
                    </el-table-column>
                    <el-table-column prop="cate.cate_name" label="平台分类" width="100" align="center">
                    </el-table-column>
                    <!-- <el-table-column prop="cid" label="类目编号" width="" align="center">
					</el-table-column> -->
                    <!-- <el-table-column prop="model" label="型号" width="100" align="center">
                    </el-table-column> -->
                    <el-table-column prop="brand.brand_name" label="平台品牌" width="180" align="center">
                    </el-table-column>
                    <el-table-column prop="state" label="上下架状态" width="140" align="center">
                        <template slot-scope='scope'>
                            <span v-if="scope.row.state == 1" style="color:green">上架</span>
                            <span v-else style="color:red">下架</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="price" label="金额" width="100" align="center">
                        <!-- <template slot-scope='scope'>
                            <span style="color: #409EFF;">{{scope.row.price}}</span>
                        </template> -->
                    </el-table-column>
                    <!-- <el-table-column prop="shop_price" label="报价" width="120" align="center">
                    </el-table-column> -->
                    <!-- introduction -->
                    <el-table-column prop="stock" label="库存" width="100" align="center">
                    </el-table-column>
                    <el-table-column prop="" label="审核时间" width="200" align="center">
                        <template slot-scope='scope'>
                            <span>{{scope.row.platform_approve_date | timestampToTime}}</span>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="是否报价" width="100" align="center">
                        <template slot-scope='scope'>
                            <span v-if="scope.row.is_put == 2" style="color:red">未报价</span>
                            <span v-else style="color:red">已报价</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="platform_approve_status" label="平台审核状态" :show-overflow-tooltip="true"
                        align="center" width="120">
                        <template slot-scope='scope'>
                            <span v-if=' scope.row.platform_approve_status == 0' style="color: orange;">待审核</span>
                            <span v-if=' scope.row.platform_approve_status == 1' style="color: #67C23A;">审核通过</span>
                            <span v-if=' scope.row.platform_approve_status == 2' style="color: red;">审核不通过</span>
                            <span v-if=' scope.row.platform_approve_status == 3' style="color: red;">待推送审核</span>
                            <span v-if=' scope.row.platform_approve_status == 4' style="color: #E6A23C;">已推送审核</span>
                            <span v-if=' scope.row.platform_approve_status == 5' style="color: #E6A23C;">敏感词复核</span>

                        </template>
                    </el-table-column>

                    <el-table-column prop="shx_approve_status" :label="TEXT.company_name_short+'审核状态'" :show-overflow-tooltip="true"
                        align="center" width="120">
                        <template slot-scope='scope'>
                            <span v-if=' scope.row.shx_approve_status == 0' style="color: orange;">待审核</span>
                            <span v-if=' scope.row.shx_approve_status == 1' style="color: #67C23A;">审核通过</span>
                            <span v-if=' scope.row.shx_approve_status == 2' style="color: red;">审核驳回</span>
                            <!-- <span v-if=' scope.row.approve_status == 3' style="color: red;">审批取消</span>
							<span v-if=' scope.row.approve_status == 4' style="color: #E6A23C;">审批失败</span> -->
                        </template>
                    </el-table-column>
                    <el-table-column prop="platform_approve_details" label="审核详情" width="200" align="center">
                    </el-table-column>
                    <el-table-column prop="add_date" label="添加时间" width="200" align="center">
                        <template slot-scope='scope'>
                            <span>{{scope.row.add_date | formatDate}}</span>
                        </template>
                    </el-table-column>
                    
                    <!-- <el-table-column prop="edit_date" label="修改时间" width="140" align="center">
                        <template slot-scope='scope'>
                            <span>{{scope.row.edit_date | formatDate}}</span>
                        </template>
                    </el-table-column> -->
                    <!-- <el-table-column prop="" label="报价方" width="100" align="center">
						<template slot-scope='scope'>
							{{ scope.row.is_success == 1 && scope.row.offer_approval_id == 0 ? '申和信':
							( scope.row.is_success == 1 && scope.row.offer_approval_id > 0 ? '服务商':'')}}
						</template>
					</el-table-column> -->
                    <!-- <el-table-column prop="error_num" label="错误次数" width="100" align="center">
					</el-table-column>
					<el-table-column prop="error_content_text" show-overflow-tooltip label="错误原因" width="120" align="center">
					</el-table-column> -->
                    <el-table-column prop="date" label="操作" width="100" align="center" fixed="right">
                        <template slot-scope="scope">
                            <!-- <el-button type='text' @click="quotation(scope.row)" v-if="scope.row.is_important == 0">报价</el-button> -->
                            <el-button type='text' @click="quotationhistoryQuery(scope.row)" v-if="scope.row.is_important == 0">历史</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <!-- 分页 -->
            <div style="position: relative; width: 100%;height: 50px;">
                <el-popover placement="top-start" style="margin: 2px 5px; position: absolute" trigger="hover">
                    <h3 style="text-align: center">
                        已选中明细
                        <i class="el-icon-refresh" style="float: right; font-size: 16px; cursor: pointer"></i>
                    </h3>
                    <el-table :data="gridData" :height="300">
                        <el-table-column width="200" property="goods.full_name" label="商品名称" show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column prop="sku" label="sku" width="80">
                        </el-table-column>
                        <el-table-column width="100" property="address" label="操作">
                            <template slot-scope="scope">
                                <i class="el-icon-remove-outline"
                                    style="font-size: 16px; cursor: pointer; color: #409eff"
                                    @click="delss(scope.row)"></i>
                                <i style="font-size: 13px; cursor: pointer; color: #409eff"
                                    @click="delss(scope.row)">取消选中</i>
                            </template>
                        </el-table-column>
                    </el-table>
                    <el-button slot="reference" size="mini" icon="el-icon-s-cooperation"
                        :type="counts == 0 ? 'primary' : 'success'" plain>已选中明细 ({{ counts }})</el-button>
                </el-popover>
                <el-pagination @size-change="handleSizeChange" @current-change="triggerpage" :current-page="page"
                    :page-sizes="[15]" :page-size="15" layout="total, sizes, prev, pager, next, jumper" :total="total">
                </el-pagination>
            </div>
            <!-- 分页 -->
        </div>
        <!-- -->
        <div class="goinvoice" v-if="dialogquotationVisible">
            <div class="main">
                <div class="top">
                    <span>报价</span>
                </div>
                <div>
                    <el-form :model="approveFrom" status-icon :rules="rules" ref="approveFrom" label-width="100px">
                        <!-- <el-form-item label="sku">
                            <el-input disabled v-model="approveFrom.gover_sku"></el-input>
                        </el-form-item>
                        <el-form-item label="参考价">
                            <el-input disabled v-model="approveFrom.price"></el-input>
                        </el-form-item> -->
                        <el-form-item prop="offer" label="报价">
                            <!-- placeholder="报价应在参考价的85% - 100%之间" -->
                            <el-input v-model="approveFrom.offer"></el-input>
                        </el-form-item>
                        <el-form-item prop="cost_price" label="拿货价">
                            <el-input v-model="approveFrom.cost_price"></el-input>
                        </el-form-item>
                        <el-form-item prop="offer_effective_date" label="报价有效期" :rules="[
					      { required: true, message: '必填', trigger: 'change' }
					    ]">
                            <el-select v-model="approveFrom.offer_effective_date" disabled>
                                <!-- <el-option label="24小时" value="1"></el-option> -->
                                <el-option label="2小时" value="4"></el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item prop="stock" label="库存">
                            <el-input v-model="approveFrom.stock" placeholder="库存必须大于0"></el-input>
                        </el-form-item>
                        <!-- <el-form-item prop="checked" label="" :rules="[
					      {type: 'array', required: true, message: '必须勾选', trigger: 'chenge' }
					    ]">
                            <el-checkbox-group v-model="approveFrom.checked">
                                <el-checkbox label="是否全国供货" name="type"></el-checkbox>
                            </el-checkbox-group>
                        </el-form-item>
                        <el-form-item prop="checked1" label="" :rules="[
					      {type: 'array', required: true, message: '必须勾选', trigger: 'chenge' }
					    ]">
                            <el-checkbox-group v-model="approveFrom.checked1">
                                <el-checkbox label="在报价期间自然流量自己承担供货" name="type"></el-checkbox>
                            </el-checkbox-group>
                        </el-form-item> -->
                        <el-form-item>
                            <el-button type="primary" @click="submitForm('approveFrom')">提交调价申请</el-button>
                            <el-button size="small" class="no"
                                @click="dialogquotationVisible = false;$refs['approveFrom'].resetFields();">取消
                            </el-button>
                        </el-form-item>
                    </el-form>
                </div>
            </div>
        </div>
        <el-drawer size='60%' custom-class='drawerstyle' title="报价历史" :visible.sync="dialogFormVisible">
            <el-table ref="historyData" :data="historyData" :max-height='bodyHeight - 100'
                v-loading="historyDataLoading" style="width: 100%;">
                <el-table-column prop="gover_sku" label="平台商品sku" width="160" align="center">
                </el-table-column>
                <el-table-column prop="offer" label="报价" width="100" align="center">
                </el-table-column>
                <el-table-column prop="cost_price" width="100" label="进价" align="center">
                </el-table-column>
                <el-table-column prop="stock" label="库存" width="80" align="center">
                </el-table-column>
                <el-table-column prop="" label="报价类型" width="80" align="center">
                    <template slot-scope="scope">
                        <span>{{scope.row.producttype == 0 ? '自选' : scope.row.producttype == 1 ? '重点' : ''}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="admin_name" label="报价人姓名" width="100" align="center">
                </el-table-column>
                <el-table-column prop="company_name" label="报价公司名称" width="240" align="center">
                </el-table-column>
                <el-table-column prop="created_at" label="报价时间" width="140" align="center">
                </el-table-column>
                <el-table-column prop="updated_at" label="更新时间" width="140" align="center">
                </el-table-column>
            </el-table>
            <div style="position: relative; width: 100%;height: 40px;">
                <el-pagination style="float:right;bottom:5px" background layout="prev, pager, next"
                    :total="historyTotal" :page-size="15" :current-page="historypage"
                    @current-change="historytriggerpage">
                </el-pagination>
            </div>
        </el-drawer>
        <!-- <div class="goinvoice" v-if="dialogFormVisible">
            <div class="main main1">
                <div class="top">
                    <span>报价历史</span>
                </div>
                <div>
                    <div style="height: 450px;">
                        <el-table ref="historyData" :data="historyData" style="width: 100%" max-height='450'
                            v-loading="historyDataLoading">
                            <el-table-column prop="gover_sku" label="平台商品sku" width="260" align="center">
                            </el-table-column>
                            <el-table-column prop="offer" label="报价" width="100" align="center">
                            </el-table-column>
                            <el-table-column prop="cost_price" width="100" label="进价" align="center">
                            </el-table-column>
                            <el-table-column prop="stock" label="库存" width="80" align="center">
                            </el-table-column>
                            <el-table-column prop="admin_name" label="报价人姓名" width="100" align="center">
                            </el-table-column>
                            <el-table-column prop="company_name" label="报价公司名称" width="240" align="center">
                            </el-table-column>
                            <el-table-column prop="created_at" label="报价时间" width="140" align="center">
                            </el-table-column>
                            <el-table-column prop="updated_at" label="更新时间" width="140" align="center">
                            </el-table-column>
                        </el-table>
                    </div>
                    <div style="position: relative; width: 100%;height: 40px;">
                        <el-pagination style="left: 0 !important;" background layout="prev, pager, next"
                            :total="historyTotal" :page-size="15" :current-page="historypage"
                            @current-change="historytriggerpage">
                        </el-pagination>
                    </div>
                </div>
                <div class="buttom">
                    <el-button style="margin-right: 20px" @click='dialogFormVisible = false'>关闭</el-button>
                </div>
            </div>
        </div> -->

        <el-drawer size='60%' custom-class='drawerstyle' :title="drawerrow.name" :visible.sync="drawerisshow"
            direction="rtl">
            <div style="padding: 0 20px;">
                <h3 style="line-height: 80px;font-size: 16px;color: #606266; font-weight: 400;">基本信息：</h3>
                <div style="display: flex;flex-wrap: wrap;color: #999;">
                    <div style="width: 100%; line-height: 30px;display: flex;">
                        <span style="display: block;width: 200px;text-align: center;">军网sku：</span>
                        <span style="flex: 1;">{{drawerrow.jw_sku}}</span>
                    </div>
                    <div style="width: 100%; line-height: 30px;display: flex;">
                        <span style="display: block;width: 200px;text-align: center;">系统sku：</span>
                        <span style="flex: 1;">{{drawerrow.sku}}</span>
                    </div>
                    <div style="width: 100%; line-height: 30px;display: flex;">
                        <span style="display: block;width: 200px;text-align: center;">上下架状态：</span>
                        <span style="flex: 1;">{{drawerrow.state ==1 ?'上架':'下架' }}</span>
                    </div>
                    <div style="width: 100%; line-height: 30px;display: flex;">
                        <span style="display: block;width: 200px;text-align: center;">参考价：</span>
                        <span style="flex: 1;">{{drawerrow.price}}</span>
                    </div>
                    <div style="width: 100%; line-height: 30px;display: flex;">
                        <span style="display: block;width: 200px;text-align: center;">报价：</span>
                        <span style="flex: 1;">{{drawerrow.shop_price}}</span>
                    </div>
                </div>
                <h3 style="line-height: 80px;font-size: 16px;color: #606266; font-weight: 400;">商品属性：</h3>
                <div style="display: flex;flex-wrap: wrap;color: #999;">
                    <div v-for="(item,index) in  productParam" :key="index"
                        style="width: 50%; line-height: 30px;display: flex;">
                        <span style="display: block;width: 200px;text-align: center;">{{item.paramname}}:</span>
                        <span style="flex: 1;">{{item.paramvalue}}</span>
                    </div>
                </div>
                <h3 style="line-height: 80px;font-size: 16px;color: #606266; font-weight: 400;">商品详情：</h3>
                <div class="drawerimg">
                    <div v-html="introduction"></div>
                </div>
            </div>
        </el-drawer>
    </div>
</template>
<script>
    import "../../icon/iconfont.js";
    import {
        formatDate
    } from '../date.js'
    export default {
        name: "report",
        data() {
            var checkAge = (rule, value, callback) => {
                setTimeout(() => {
                    var reg = /^-?\d{1,10}(?:\.\d{1,2})?$/
                    if (value >= 1) {
                        if (reg.test(value)) {
                            callback()
                        } else {
                            callback(new Error('库存数量不正确并且只能保留两位小数'))
                        }
                    } else {
                        callback(new Error('库存数量不正确'))
                    }
                }, 100);
            };
            var cost_price = (rule, value, callback) => {
                setTimeout(() => {
                    var reg = /^-?\d{1,10}(?:\.\d{1,2})?$/
                    if (value > 0) {
                        if (reg.test(value)) {
                            callback()
                        } else {
                            callback(new Error('金额不正确（保留两位小数）'))
                        }
                    } else {
                        callback(new Error('金额不正确'))
                    }
                }, 100);
            }
            var offer = (rule, value, callback) => {
                setTimeout(() => {
                    var reg = /^-?\d{1,10}(?:\.\d{1,2})?$/
                    if (value > 0) {
                        if (reg.test(value)) {
                            callback()
                        } else {
                            callback(new Error('金额不正确（保留两位小数）'))
                        }
                    } else {
                        callback(new Error('金额不正确'))
                    }
                }, 100);
            }

            return {
                loading: false, //loading效果
                reportList: [], //储存收款单列表返回的数据
                approve_status: '1',
                shx_approve_status: '1',
                limit: 10, //每页条数
                page: 1, //页码
                historypage: 1,
                historyTotal: 0,
                amounttan: 0, //弹窗算总金额的
                admin_order_num: "", //订单号
                full_name: "", //客户名称
                pattern: "", //	订单模式
                pay_status: "", //收款状态
                invoice_status: "", // 开票状态
                username: "", //创建人
                add_date: "", //创建日期
                total: 0, //分页总条数
                // 以下是弹窗需要的数据、、、、、、、、、、、、、、、、、、
                start_time: "", //开始日期
                end_time: "", //结束日期
                start_date: "", //用户选择的开始日期
                end_date: "", //用户选择的结束日期
                customer_id: "", //弹窗客户名称id
                receiptTanList: [], //收款单弹窗返回的数据
                patterntan: "gp", //	弹窗订单模式
                limittan: 10, //每页条数
                pagetan: 1, //页码
                totaltan: 0, //分页总条数
                loadingtan: false, //弹窗loading效果
                count: 15, //弹窗默认选中的数据
                order_id: "", //点击创建收款单弹窗客户的id
                disabled: true, //按钮禁用
                gridData: [], //存选中的订单的数组
                result: "", //开票要用到的对账单id
                customerFlag: false, //客户搜索联想默认是关闭
                returnCustomer: [], //储存掉接口返回的客户联想的数据
                pauseflag: false,
                platform: [],

                gover_ids: '90',

                alias_name: '',
                plat_code: '',
                order_checking_id: '',
                dialogFormVisible: false,
                dialogquotationVisible: false,
                commodityList: [],
                approveFrom: {
                    price: '',
                    gover_sku: '',
                    row_offer: '',
                    offer: '', //报价
                    cost_price: '', //拿货价
                    offer_effective_date: '4', //有效期
                    stock: '', //库存
                    checked: [],
                    checked1: []
                },
                historyDataLoading: false,
                historyData: [], //历史数据
                jw_sku: '', //搜索条件
                goods_name: '',
                jw_name: '',
                rules: {
                    stock: [{
                        required: true,
                        validator: checkAge,
                        trigger: 'blur'
                    }],
                    offer: [{
                        required: true,
                        validator: offer,
                        trigger: 'blur'
                    }],
                    cost_price: [{
                        required: true,
                        validator: cost_price,
                        trigger: 'blur'
                    }],
                },
                Height: '',
                cateData: [],
                catechildrenData: [],
                pRadio: '',
                cate_numArr: [],
                cate_num: '',
                commodityOptions: [{
                    value: '',
                    label: '全部'
                }, {
                    value: '1',
                    label: '我的报价'
                }, {
                    value: '2',
                    label: '申和信报价'
                }, {
                    value: '3',
                    label: '未报价'
                }],
                commodityOptionsValue: '',
                historyRow: {},
                introduction: '',
                drawerisshow: false,
                drawerrow: {},
                productParam: [],
                gover_id: '1', // 同步状态
                my_offer_flag: false,
                counts: 0,
                multipleSelection: []
            };
        },
        components: {},
        computed: {
            is_isolation() {
                return this.$store.state.is_isolation
            },
            bodyHeight() {
                return this.$store.state.bodyHeight
            }
        },
        filters: {
            formatDate(time) {
                time = time * 1000
                let date = new Date(time)
                // console.log(new Date(time))
                return formatDate(date, 'yyyy-MM-dd hh:mm')
            }
        },
        created() {
            this.getCategroy()
            this.search()

            this.Height = document.body.clientHeight
            this.$fetch("/government-platform-list/list/" + 1).then((res) => {
                if (res.success == 'true') {

                    console.log(res);
                    this.platform = res.result
                    this.gover_ids = 90
                }
            })

        },
        methods: {
            historyQuerys(row) {
                console.log(row);
                var query = {
                    jw_sku: row.sku
                }
                this.$postss("/api/jw/selectGoodsInfo", this.encode(query)).then((res) => {
                    console.log(res);
                    if (res.status_code == 200) {
                        this.$notify.success({
                            title: '提示',
                            message: res.message
                        })
                    } else {
                        this.$notify.error({
                            message: res.message
                        })
                    }
                    this.search()
                })
            },
            // showpic(row) {
            //     console.log(row)
            //     if (row.introduction == '') {
            //         this.$notify({
            //             title: "提示",
            //             message: '商品暂无详情图片',
            //             type: "warning",
            //         });
            //     } else {
            //         this.drawerrow = row
            //         this.introduction = row.introduction
            //         let param = JSON.parse(row.param)
            //         this.productParam = param
            //         this.drawerisshow = true
            //     }
            // },
            handleChange(value) {
                // console.log(value,this.cate_num);
                if (value.length) {
                    this.cate_num = value[1]
                } else {
                    this.cate_num = ''
                }
            },

            radioChange() {
                console.log(this.pRadio)
                for (let i in this.cateData) {
                    if (this.cateData[i].cate_num == this.pRadio) {
                        this.catechildrenData = this.cateData[i].children
                    }
                }
            },
            getCategroy() {
                this.$fetchs("/api/service/offer/categroy?" + this.encode())
                    .then((res) => {
                        console.log(res)
                        if (res.status_code == 200) {
                            this.cateData = res.data
                        } else {
                            this.cateData = []
                        }

                    });
            },
            // 选择平台
            changes(val) {
                // for (let i = 0; i < this.platform.length; i++) {
                //     if (this.gover_ids == this.platform[i].name) {
                //         this.gover_ids = this.platform[i].id
                //     }
                //     console.log(this.gover_ids);
                // }
                // for (let i = 0; i < platform.length; i++) {
                //     const element = platform[i].name;
                //     if (this.gover_ids == element) {
                //         this.gover_ids = element.id
                //     }
                //     console.log(element);
                // }

                let obj = {};
                obj = this.platform.find((item) => {
                    return item.id === val;
                });
                this.alias_name = obj.alias_name
                this.plat_code = obj.plat_code
                // this.reset()
            },
            // 报价历史查询
            quotationhistoryQuery(row) {
                // console.log(row);
                this.historyData = []
                this.dialogFormVisible = true
                this.historyDataLoading = true
                // console.log(row.jw_sku)
                this.historyRow = row
                this.$fetchs("/api/service/offer/offerLogs?" + this.encode({
                        page: this.historypage,
                        count: 15,
                        gover_sku: row.sku
                    }))
                    .then((res) => {
                        console.log(res)
                        if (res.status_code == 200) {
                            this.historyData = res.data.data
                            this.historyDataLoading = false
                            this.historyTotal = res.data.total
                        } else {
                            this.historyDataLoading = false
                            this.historyData = []
                            this.historyTotal = 0
                        }
                    }, err => {
                        this.historyDataLoading = false
                    });

            },
            //重新抓取
            // reCrawl(row){

            // 	this.$postss("/api/jw/reset" , this.encode({
            // 			id:row.id
            // 		}))
            // 		.then((res) => {
            // 			console.log(res)
            // 			if (res.status_code == 200) {
            // 				this.$notify.success({
            // 					message:res.message
            // 				})
            // 			} else {
            // 				this.$notify.error({
            // 					message:res.message
            // 				})
            // 			}
            // 			this.search();
            // 		});
            // },
            quotation(row) {
                // var query = {
                //     jw_sku: row.sku
                // }
                // this.$postss("/api/jw/selectGoodsInfo", this.encode(query)).then((res) => {
                //     this.approveFrom.gover_sku = row.sku
                //     this.approveFrom.row_offer = res.data

                //     let minPrice = Number(res.data) * 0.85

                //     this.approveFrom.price = minPrice.toFixed(2) + ' --- ' + Number(this.approveFrom.row_offer)
                //         .toFixed(2)
                    
                //     if (res.status_code !== 200) {
                //         this.$notify.error({
                //             message: res.message
                //         })
                //     }
                // })
                this.approveFrom.gover_sku = row.sku
                this.dialogquotationVisible = true
            },
            submitAnOffer() {
                this.$posts("/api/service/offer/offer", this.encode({
                        page: this.page,
                        count: 15
                    }))
                    .then((res) => {
                        console.log(res)
                        this.loading = false;
                        if (res.status_code == 200) {
                            this.commodityList = res.data.data;
                            this.total = res.data.total;
                        } else {
                            this.commodityList = [];
                            this.total = 0
                        }
                    }, err => {
                        this.loading = false;
                    });
            },
            submitForm(formName) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        // console.log(this.approveFrom.row_offer)
                        // let minPrice = this.approveFrom.row_offer * 0.85
                        // console.log(Number(this.approveFrom.offer) < Number(minPrice.toFixed(2)))
                        // if (Number(this.approveFrom.offer) < Number(minPrice.toFixed(2))) {
                        //     this.$notify.error({
                        //         message: '报价小于参考价的85%'
                        //     })
                        //     return
                        // }
                        // if (Number(this.approveFrom.offer) > Number(this.approveFrom.row_offer)) {
                        //     this.$notify.error({
                        //         message: '报价大于参考价的100%'
                        //     })
                        //     return
                        // }
                        this.approveFrom.producttype = 0
                        this.$posts("/api/service/offer/offer", this.encode({
                            ...this.approveFrom
                        })).then(
                            (res) => {
                                console.log(res)
                                if (res.status_code === 200) {
                                    this.$notify.success({
                                        message: res.message
                                    })
                                } else {
                                    this.$notify.error({
                                        message: res.message
                                    })
                                }
                                this.dialogquotationVisible = false
                                this.$refs[formName].resetFields();
                            }
                        )
                    } else {
                        console.log('error submit!!');
                        return false;
                    }
                });
            },
            //分页事件,点击分页按钮事件，1,2,3,4那个
            triggerpage(val) {
                this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
                this.search(); //调用收款单列表数据方法
            },
            historytriggerpage(val) {
                this.historypage = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page

                this.$fetchs("/api/service/offer/offerLogs?" + this.encode({
                        page: this.historypage,
                        count: 15,
                        gover_sku: this.historyRow.jw_sku
                    }))
                    .then((res) => {
                        console.log(res)
                        if (res.status_code == 200) {
                            this.historyData = res.data.data
                            this.historyDataLoading = false
                            this.historyTotal = res.data.total
                        } else {
                            this.historyDataLoading = false
                            this.historyData = []
                            this.historyTotal = 0
                        }
                    }, err => {
                        this.historyDataLoading = false
                    });


            },
            resetForm(formName) {
                this.$refs[formName].resetFields();
                this.reportData.customerOrderN = '' //客户单号
                this.reportData.orderAmount = '' //订单金额
                this.reportData.estimatedOrderT = '' //预计下单时间
                this.reportData.sku = [{
                    value: ''
                }]
                this.reportData.remark = '' //预计下单时间
            },
            // 点击查询按钮
            find() {
                this.page = 1;
                this.search();
            },
            // exportFile() {
            //     this.axios({
            //             method: "get",
            //             url: "/api/service/offer/lists?" + this.encode({
            //                 type: 'excel', //导出 1
            //                 cate_num: this.cate_num,
            //                 productcode: this.jw_sku,
            //                 name: this.jw_name,
            //                 page: this.page,
            //                 cont: 15,
            //                 my_offer: this.commodityOptionsValue,
            //                 gover_id: this.gover_id
            //             }),
            //             responseType: "blob",
            //         })
            //         .then((response) => {
            //             const content = response.data;
            //             const blob = new Blob([content]);
            //             const time = this.timestampToTime(new Date().getTime() / 1000);
            //             const fileName = time + "商品报价" + ".xlsx";
            //             if ("download" in document.createElement("a")) {
            //                 // 非IE下载
            //                 const elink = document.createElement("a");
            //                 elink.download = fileName;
            //                 elink.style.display = "none";
            //                 elink.href = URL.createObjectURL(blob);
            //                 document.body.appendChild(elink);
            //                 elink.click();
            //                 URL.revokeObjectURL(elink.href); // 释放URL 对象
            //                 document.body.removeChild(elink);
            //             } else {
            //                 // IE10+下载
            //                 navigator.msSaveBlob(blob, fileName);
            //             }
            //             // eslint-disable-next-line handle-callback-err
            //         })


            // },
            search() {

                // if (this.gover_ids == '军网') {
                //   this.$message({
                //     message: '请先选择平台进行检索',
                //     type: 'warning'
                //   });
                //   this.commodityList = []
                //   this.total = 0
                //   return
                // }
                this.loading = true
                //   if (this.commodityOptionsValue == 1) {
                //     this.my_offer_flag = true
                //   } else {
                //     this.my_offer_flag = false
                //   }
                this.$fetchs("/api/service/good/getSelfGoods?" + this.encode({
                    // type: '0', //查询 0 
                    // cate_num: this.cate_num,
                    productcode: this.jw_sku,
                    goods_name: this.goods_name,
                    sku: this.jw_name,
                    // page: this.page,
                    // cont: 15,
                    // my_offer: this.commodityOptionsValue,
                    // state: this.gover_id,
                    shx_approve_status: this.shx_approve_status,
                    platform_approve_status: this.approve_status,
                    gover_id: this.gover_ids ? this.gover_ids : 90,
                    page: this.page,
                    count: this.count
                })).then((res) => {
                    console.log(res)
                    this.loading = false;
                    if (res.status_code == 200) {
                        this.commodityList = res.data.data;
                        this.total = res.data.total;
                        // for (let i in this.commodityList) {
                        //     this.commodityList[i].error_content_text = eval('(' + this.commodityList[i]
                        //         .error_content + ')')[0].returnMsg
                        // }
                        this.$nextTick(function () {
                            this.show();
                        });
                    } else {
                        this.commodityList = [];
                        this.total = 0
                    }
                }, err => {
                    this.loading = false;
                });
            },
            // 取消报备弹窗
            gostartinvoice() {
                this.dialogFormVisible = false
            },
            delss(row) {
                this.delones(row);
                var count = 0;
                for (var i = 0; i < this.gridData.length; i++) {
                    count += 1;
                }
                this.counts = count;
                this.search();
            },
            handleSelectionChange(val) {
                this.multipleSelection = val
            },
            handleSelectChange(val, obj) {
                let selected = val.length && val.indexOf(obj) !== -1;
                if (selected == true) {
                    if (this.gridData.length == 0) {
                        this.gridData.push(obj);
                    } else {
                        var flag = true;
                        for (var i = 0; i < this.gridData.length; i++) {
                            if (this.gridData[i].goods_id == obj.goods_id) {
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
                var count = 0;
                for (var i = 0; i < this.gridData.length; i++) {
                    count += 1;
                }
                this.counts = count;
            },
            handleSelectAllChange() {
                if (this.multipleSelection.length == 0) {
                    for (var i = 0; i < this.commodityList.length; i++) {
                        this.delones(this.commodityList[i]);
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
                    if (row.goods_id == this.gridData[i].goods_id) {
                        this.gridData.splice(this.gridData.indexOf(this.gridData[i]), 1);
                    }
                }
            },
            addones(row) {
                var flag = true;
                for (var i = 0; i < this.gridData.length; i++) {
                    if (this.gridData[i].goods_id == row.goods_id) {
                        flag = false;
                        break;
                    }
                }
                if (flag == true) {
                    this.gridData.push(row);
                } else {}
            },
            show() {
                console.log(1);
                if (this.gridData.length == 0) {} else {
                    for (var i = 0; i < this.gridData.length; i++) {
                        for (var j = 0; j < this.commodityList.length; j++) {
                            if (this.gridData[i].goods_id == this.commodityList[j].goods_id) {
                                console.log(this.commodityList[j]);
                                this.$refs.commodityList.toggleRowSelection(
                                    this.commodityList[j],
                                    true
                                );
                            }
                        }
                    }
                }
            },
            putoff(val) {
                if (this.gridData.length == 0) {
                    this.$notify.error({
                        message: '请先进行勾选'
                    })
                    return
                }
                let goods_id = this.gridData.map(item => item.goods_id)
                let data = {
                    goods_id,
                    gover_id: this.gover_ids ? this.gover_ids : 90,
                    approve_content: ''
                }
                // 上架
                if (val == 0) {
                    data.approve_type = 2
                } else {
                    data.approve_type = 3
                }
                this.$confirm('是否确认?', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.$posts("/api/service/good/approve", this.encode(
                        data
                    )).then(res => {
                        if (res.status_code == 200) {
                            this.$notify.success({
                                message: res.message
                            })
                        } else {
                            this.$notify.error({
                                message: res.message
                            })
                        }
                    })
                }).catch(() => {

                });


            }
        },
        // beforeRouteEnter(to, from, next) {
        //     next(vm => {
        //         // vm.search();
        //     });
        // },
        watch: {},
    };
</script>
<style lang="less">
    .drawerstyle {
        .el-drawer__header {
            >span {
                font-size: 16px;
                color: #000 !important;
                font-weight: 600;
                text-align: center;
            }

            .el-dialog__close {
                color: #000;
                font-size: 16px;
            }
        }

        .el-drawer__body {
            padding: 0 15px;
        }
    }

    .drawerimg {
        img {
            width: 100%;
        }

        div {
            color: #999;
            line-height: 40px;

            div:nth-child(2) {
                display: flex;
                flex-direction: row;
            }

            div:nth-child(1) {
                display: flex;
                flex-direction: column;

                div {
                    display: flex;
                    flex-direction: row;
                    border-bottom: 1px solid #eee;

                    >dl {
                        display: flex;
                        flex-direction: column;

                        >dl {
                            display: flex;
                            flex-direction: row;

                            dt {
                                width: 150px;
                            }

                            dd {
                                flex: 1;
                            }
                        }
                    }
                }
            }

            h3 {
                width: 200px;
                text-align: center;
                font-weight: 400;
            }

            dl {
                flex: 1;
                width: 100%;
            }
        }

        ul {
            padding-left: 80px;
            display: flex;
            flex-wrap: wrap;

            li {
                width: 50%;
                list-style: none;
            }
        }
    }
</style>
<style lang="less" scoped>
    .w240 {
        width: 240px;
        display: flex;
    }
    .colstyle {
        display: flex;
        line-height: 32px;

        .span1 {
            width: 60px;
            display: block;
        }

        .span3 {
            width: 120px;
            display: block;
        }

        .span2 {
            width: 80px;
            display: block;
        }

        .rolinput {
            flex: 1;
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
        width: 140px;
    }

    .choose1 {
        margin-right: 30px;
    }

    .choose {
        width: 130px;
    }

    .receipt {
        padding: 20px;
        height: 100%;
    }

    .wid100 {
        width: 100%;
    }

    .wid50 {
        width: 50%;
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
        // height: 125px;
        background-color: #fff;
        margin-top: 10px;
        margin-bottom: 15px;
        padding-top: 10px;

        >span {
            width: 100px;
            display: inline-block;
            margin-left: 15px;
            text-align: center;
        }

        .text {
            width: 100px;
            margin-left: 5px;
            text-align: center;
            margin-bottom: 5px;
        }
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
            width: 1010px;
            height: 560px;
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
            width: 570px;
            height: 350px;
            overflow: scroll;
            background: white;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 101;
            padding: 10px;
            border-radius: 8px;

            .top {
                text-align: center;
                line-height: 40px;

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

        .main1 {
            width: 80%;
            height: 600px !important;
            position: relative;

            .buttom {
                position: absolute;
                bottom: 20px;
                right: 20px;
            }
        }
    }

    // 底部订单明细
    .main-liao {
        width: 100%;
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