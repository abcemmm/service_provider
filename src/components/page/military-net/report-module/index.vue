<template>
	<div class="receipt">
		<div class="orderTop">
			<span class="guanli">军网 /</span>
			<span> 报备模块</span>
			<!-- <div class="top-icon"></div> -->
		</div>
		<div style="display: flex;">
			<div class="creatreceipt" @click="gobill">
				<span>报备</span>
			</div>
			<div class="creatreceipt" style="margin-left: 10px;" @click="searchBoxDialog  = true">
				<span>检索</span>
			</div>
		</div>
		<div class="find-box">
			<!-- <div style="padding: 0 20px;">
				<el-row :gutter="24">
					<el-col :span="6">
						<div class="colstyle">
							<span class="span1">客户单号:</span>
							<div class="rolinput">
								<el-input placeholder="请输入内容" v-model="serchData.order_num" clearable>
								</el-input>
							</div>
						</div>
					</el-col>
					<el-col :span="10">
						<div class="colstyle">
							<span class="span2">报备时间:</span>
							<div class="rolinput">
								<el-date-picker style="width: 100%;" v-model="serchData.reportDate" type="daterange" range-separator="至"
								 start-placeholder="开始日期" end-placeholder="结束日期" @change="reportDateChange">
								</el-date-picker>
							</div>

						</div>
					</el-col>
					<el-col :span="6">
						<div class="colstyle">
							<span class="span3">报备状态:</span>
							<div class="rolinput">
								<el-select v-model="serchData.approval_status" placeholder="请选择">
									<el-option v-for="item in approval_statusOptions" :key="item.value" :label="item.label" :value="item.value">
									</el-option>
								</el-select>
							</div>

						</div>
					</el-col>
				</el-row>
				<el-row :gutter="24">
					<el-col :span="6">
						<div class="colstyle">
							<span class="span1">订单金额:</span>
							<div class="rolinput">
								<el-input style="width: 42%;" v-model="serchData.start_amount" clearable>
								</el-input>
								至
								<el-input style="width: 42%;" v-model="serchData.end_amount" clearable>
								</el-input>
							</div>

						</div>
					</el-col>
					<el-col :span="10">
						<div class="colstyle">
							<span class="span2">预计下单时间:</span>
							<div class="rolinput">
								<el-date-picker style="width: 100%;" v-model="serchData.estimatedOrderT" type="daterange" range-separator="至"
								 start-placeholder="开始日期" end-placeholder="结束日期" @change='expectedDateChange'>
								</el-date-picker>
							</div>

						</div>
					</el-col>
					<el-col :span="6">
						<div class="colstyle">
							<span class="span3">客户:</span>
							<div class="rolinput">
								<el-input placeholder="请输入内容" v-model="serchData.customer_name" clearable>
								</el-input>
							</div>

						</div>
					</el-col>
				</el-row>
				<el-row :gutter="24">
					<el-col :span="6">
						<div class="colstyle">
							<span class="span1">sku:</span>
							<div class="rolinput">
								<el-input placeholder="多个','分割" v-model="serchData.sku" clearable>
								</el-input>
							</div>
						</div>
					</el-col>
					<el-col :span="10">
						<div class="colstyle">
							<span class="span2">客户联系人:</span>
							<div class="rolinput">
								<el-input placeholder="请输入内容" v-model="serchData.customer_contact" clearable>
								</el-input>
							</div>

						</div>
					</el-col>
					<el-col :span="6">
						<div class="colstyle">
							<span class="span3">客户联系人电话:</span>
							<div class="rolinput">
								<el-input placeholder="请输入手机号" v-model="serchData.contact_phone" maxlength="11" oninput="value=value.replace(/[^\d]/g,'')"
								 clearable>
								</el-input>
							</div>

						</div>
					</el-col>
				</el-row>
				<el-row :gutter="24">
					<el-col :span="10">
						<div class="colstyle" style="margin-top: 2px;">
							<span class="span1">区域:</span>
							<div class="rolinput">
								<el-select style="width: 100%;" multiple :multiple-limit='5' v-model="serchData.province_id" placeholder=""
								 clearable>
									<el-option v-for="item in address" :key="item.value" :label="item.name" :value="item.address_id">
									</el-option>
								</el-select>
							</div>
						</div>


					</el-col>
					<el-col :span="5">
						<div class="colstyle">
							<div class="creatbutton" @click="find">
								<span class="font">查 询</span>
							</div>
						</div>
					</el-col>
				</el-row>
			</div> -->
		</div>
		<div class="main-liao">
			<div class="basedetails icon-buju">
				<div>
					<!-- <span class="bule-icon"></span> -->
					<!-- <span class="bule-font">xxxxxx</span> -->
				</div>
			</div>
			<div>
				<template>
					<el-table ref="multipleTable" :data="receiptList" style="width: 100%" :max-height="Height -200" v-loading="loading">

						<el-table-column prop="report_num" label="报备单号" width="120" align="center">
						</el-table-column>
						<el-table-column prop="order_num" label="客户订单号" width="140" align="center">
						</el-table-column>
						<el-table-column prop="customer_name" label="客户" width="100" align="center">
						</el-table-column>
						<el-table-column prop="customer_contact" label="客户联系人" width="100" align="center">
						</el-table-column>
						<el-table-column prop="contact_phone" label="客户联系人电话" width="120" align="center">
						</el-table-column>

						<el-table-column prop="areas" label="区域" width="160" align="center">
						</el-table-column>
						<el-table-column prop="sku" label="sku" width="200" align="center" show-overflow-tooltip>
						</el-table-column>
						<el-table-column prop="amount" label="金额" width="100" align="center">
						</el-table-column>
						<el-table-column prop="" label="报备状态" width="100" align="center">
							<template slot-scope='scope'>
								<span v-if=' scope.row.approval_status == 0' style="color: #303133;">未发起审批</span>
								<span v-if=' scope.row.approval_status == 1' style="color: #67C23A;">审批中</span>
								<span v-if=' scope.row.approval_status == 2' style="color: #409EFF;">已通过</span>
								<span v-if=' scope.row.approval_status == 3' style="color: red;">已驳回</span>
								<span v-if=' scope.row.approval_status == 4' style="color: #E6A23C;">已取消</span>
							</template>
						</el-table-column>
						<el-table-column prop="create_order_date" label="预计下单时间" width="160" align="center">
							<template slot-scope='scope'>
								<span>{{scope.row.create_order_date | formatDate}}</span>
							</template>
						</el-table-column>
						<el-table-column prop="created_at" label="报备时间" width="160" align="center">
							<template slot-scope='scope'>
								<span>{{scope.row.created_at | formatDate}}</span>
							</template>
						</el-table-column>
						<el-table-column prop="reject_reason" label="驳回理由" width="100" align="center">
						</el-table-column>
						<el-table-column prop="remark" label="备注" width="100" align="center">
						</el-table-column>
						<el-table-column prop="date" label="操作" width="100" align="center" fixed="right">
							<template slot-scope="scope">
								<el-button type='text' v-if="scope.row.approval_status == 1" @click="applicationCanceled(scope.row)">撤销</el-button>
								<el-button type='text' v-if="scope.row.approval_status == 1 || scope.row.approval_status == 3" @click="editItem(scope.row)">修改</el-button>
							</template>
						</el-table-column>
					</el-table>
				</template>
			</div>

			<div style="position: relative; width: 100%;height: 50px;">
				<el-pagination background layout="prev, pager, next" :total="total" :current-page="page" @current-change="triggerpage"
				 :page-size="15">
				</el-pagination>
			</div>
		</div>
		<!-- 收款单信息-->
		<div class="goinvoice" v-if="dialogFormVisible"  v-loading="formLoading">
			<div class="main">
				<div class="top">
					<span>报备</span>
				</div>
				<div>
					<el-form :model="reportData" ref="reportData" :rules="rules" label-width="120px" class="demo-dynamic">
						<el-form-item prop="order_num" label="客户单号">
							<el-input v-model="reportData.order_num"></el-input>
						</el-form-item>
						<el-form-item prop="customer_name" label="客户" :rules="[
						  { required: false, message: '必填', trigger: 'blur' }
						]">
							<el-input v-model="reportData.customer_name"></el-input>
						</el-form-item>
						<el-form-item prop="customer_contact" label="客户联系人" :rules="[
						  { required: false, message: '必填', trigger: 'blur' }
						]">
							<el-input v-model="reportData.customer_contact"></el-input>
						</el-form-item>
						<el-form-item prop="contact_phone" label="客户联系人电话" :rules="[
						  { required: false, message: '必填', trigger: 'blur' }
						]">
							<el-input v-model.number="reportData.contact_phone" maxlength="11"></el-input>
						</el-form-item>
						<el-form-item prop="province_id" label="省" :rules="[
						  { required: true, message: '必填', trigger: 'blur' }
						]">
							<el-select v-model="reportData.province_id" placeholder="请选择">
								<el-option v-for="item in address" :key="item.value" :label="item.name" :value="item.address_id">
								</el-option>
							</el-select>
						</el-form-item>
						<el-form-item prop="city_id" label="市" :rules="[
						  { required: true, message: '必填', trigger: 'blur' }
						]">
							<el-select v-model="reportData.city_id" placeholder="请选择">
								<el-option v-for="item in address2" :key="item.value" :label="item.name" :value="item.address_id">
								</el-option>
							</el-select>
						</el-form-item>
						<el-form-item prop="area_id" label="区" :rules="[
						  { required: true, message: '必填', trigger: 'blur' }
						]">
							<el-select v-model="reportData.area_id" placeholder="请选择">
								<el-option v-for="item in address3" :key="item.value" :label="item.name" :value="item.address_id">
								</el-option>
							</el-select>
						</el-form-item>
						<el-form-item prop="address" label="详细地址">
							<el-input v-model="reportData.address"></el-input>
						</el-form-item>
						<el-form-item prop="amount" label="预计金额">
							<el-input v-model="reportData.amount"></el-input>
						</el-form-item>
						<el-form-item prop="estimatedOrderT" label="预计下单时间">
							<el-date-picker v-model="reportData.estimatedOrderT" @change="yujidatechange" type="date" placeholder="选择日期">
							</el-date-picker>
						</el-form-item>
						<el-form-item prop="skus" v-for="(item, index) in reportData.skus" :label="'sku' + index" :key="item.key">
							<el-input style="width: 80%;" v-model="item.value"></el-input>
							<el-button style="margin-left: 10px;" icon="el-icon-plus" v-if="index == 0" @click.prevent="addDomain()"></el-button>
						</el-form-item>

						<el-form-item prop="remark" label="备注">
							<el-input type="textarea" :rows="2" placeholder="请输入内容" v-model="reportData.remark">
							</el-input>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" @click="submitForm('reportData')">提交</el-button>
							<!-- <el-button @click.prevent="addDomain()">新增SKU</el-button> -->
							<el-button @click="resetForm('reportData')">重置</el-button>
							<el-button size="small" class="no" @click="gostartinvoice">取消</el-button>
						</el-form-item>
					</el-form>
				</div>
			</div>
		</div>




		<!-- 收款单信息-->
		<div class="goinvoice" v-if="dialogEditFormVisible">
			<div class="main">
				<div class="top">
					<span>报备</span>
				</div>
				<div v-loading='childLoading'>
					<child @childFn='parentFn' @childCancel='parentCancelFn' ref='mychild'></child>
					<!-- <el-button @click='dialogEditFormVisible = false'>关闭</el-button> -->
				</div>
			</div>
		</div>
		
		
		<el-dialog
		  title="检索条件"
		  :visible.sync="searchBoxDialog"
		  width="90%">
		  <div>
			  <div style="padding: 0 20px;">
			  	<el-row :gutter="24">
			  		<el-col :span="6">
			  			<div class="colstyle">
			  				<span class="span1">客户单号:</span>
			  				<div class="rolinput">
			  					<el-input placeholder="请输入内容" v-model="serchData.order_num" clearable>
			  					</el-input>
			  				</div>
			  			</div>
			  		</el-col>
			  		<el-col :span="10">
			  			<div class="colstyle">
			  				<span class="span2">报备时间:</span>
			  				<div class="rolinput">
			  					<el-date-picker style="width: 100%;" v-model="serchData.reportDate" type="daterange" range-separator="至"
			  					 start-placeholder="开始日期" end-placeholder="结束日期" @change="reportDateChange">
			  					</el-date-picker>
			  				</div>
			  
			  			</div>
			  		</el-col>
			  		<el-col :span="6">
			  			<div class="colstyle">
			  				<span class="span3">报备状态:</span>
			  				<div class="rolinput">
			  					<el-select v-model="serchData.approval_status" placeholder="请选择">
			  						<el-option v-for="item in approval_statusOptions" :key="item.value" :label="item.label" :value="item.value">
			  						</el-option>
			  					</el-select>
			  				</div>
			  			</div>
			  		</el-col>
			  	</el-row>
			  	<el-row :gutter="24">
			  		<el-col :span="6">
			  			<div class="colstyle">
			  				<span class="span1">订单金额:</span>
			  				<div class="rolinput">
			  					<el-input style="width: 42%;" v-model="serchData.start_amount" clearable>
			  					</el-input>
			  					至
			  					<el-input style="width: 42%;" v-model="serchData.end_amount" clearable>
			  					</el-input>
			  				</div>
			  			</div>
			  		</el-col>
			  		<el-col :span="10">
			  			<div class="colstyle">
			  				<span class="span2">预计下单时间:</span>
			  				<div class="rolinput">
			  					<el-date-picker style="width: 100%;" v-model="serchData.estimatedOrderT" type="daterange" range-separator="至"
			  					 start-placeholder="开始日期" end-placeholder="结束日期" @change='expectedDateChange'>
			  					</el-date-picker>
			  				</div>
			  			</div>
			  		</el-col>
			  		<el-col :span="6">
			  			<div class="colstyle">
			  				<span class="span3">客户:</span>
			  				<div class="rolinput">
			  					<el-input placeholder="请输入内容" v-model="serchData.customer_name" clearable>
			  					</el-input>
			  				</div>
			  
			  			</div>
			  		</el-col>
			  	</el-row>
			  	<el-row :gutter="24">
			  		<el-col :span="6">
			  			<div class="colstyle">
			  				<span class="span1">sku:</span>
			  				<div class="rolinput">
			  					<el-input placeholder="多个','分割" v-model="serchData.sku" clearable>
			  					</el-input>
			  				</div>
			  			</div>
			  		</el-col>
			  		<el-col :span="10">
			  			<div class="colstyle">
			  				<span class="span2">客户联系人:</span>
			  				<div class="rolinput">
			  					<el-input placeholder="请输入内容" v-model="serchData.customer_contact" clearable>
			  					</el-input>
			  				</div>
			  
			  			</div>
			  		</el-col>
			  		<el-col :span="6">
			  			<div class="colstyle">
			  				<span class="span3">客户联系人电话:</span>
			  				<div class="rolinput">
			  					<el-input placeholder="请输入手机号" v-model="serchData.contact_phone" maxlength="11" oninput="value=value.replace(/[^\d]/g,'')"
			  					 clearable>
			  					</el-input>
			  				</div>
			  
			  			</div>
			  		</el-col>
			  	</el-row>
			  	<el-row :gutter="24">
			  		<el-col :span="10">
			  			<div class="colstyle" style="margin-top: 2px;">
			  				<!-- province city -->
			  				<span class="span1">区域:</span>
			  				<div class="rolinput">
			  					<el-select style="width: 100%;" multiple :multiple-limit='5' v-model="serchData.province_id" placeholder=""
			  					 clearable>
			  						<el-option v-for="item in address" :key="item.value" :label="item.name" :value="item.address_id">
			  						</el-option>
			  					</el-select>
			  					<!-- <el-select v-show="cityFlagS" style="width: 33%;" v-model="serchData.city_id" placeholder="市" clearable>
			  	  						<el-option v-for="item in address2" :key="item.value" :label="item.name" :value="item.address_id">
			  	  						</el-option>
			  	  					</el-select>
			  	  					<el-select v-show="districtFlagS" style="width: 33%;" v-model="serchData.area_id" placeholder="区" clearable>
			  	  						<el-option v-for="item in address3" :key="item.value" :label="item.name" :value="item.address_id">
			  	  						</el-option>
			  	  					</el-select> -->
			  				</div>
			  			</div>
			  
			  
			  		</el-col>
			  		<el-col :span="5">
			  			<div class="colstyle">
			  				<div class="creatbutton" @click="find">
			  					<span class="font">查 询</span>
			  				</div>
			  			</div>
			  		</el-col>
			  	</el-row>
			  </div>
		  </div>
		  <!-- <span slot="footer" class="dialog-footer">
		    <el-button @click="searchBoxDialog = false">取 消</el-button>
		    <el-button type="primary" @click="searchBoxDialog = false">确 定</el-button>
		  </span> -->
		</el-dialog>
	</div>
</template>
<script>
	import "../../icon/iconfont.js";
	import {
		formatDate
	} from '../date.js'
	import Child from './editFromComponent'
	export default {
		name: "report",
		components: {
			child: Child
		},
		data() {
			var phone = (rule, value, callback) => {
				setTimeout(() => {
					console.log(value)
					if (!Number.isInteger(value)) {
						callback(new Error('请输入数字'));
					} else {
						const reg = /^1[3|4|5|7|8][0-9]\d{8}$/
						if (reg.test(value)) {
							callback();
						} else {
							return callback(new Error('请输入正确的手机号'));
						}
					}
				}, 100);
			}
			var amount = (rule, value, callback) => {
				setTimeout(() => {
					var reg = /^-?\d{1,10}(?:\.\d{1,2})?$/
					if (value == '') {
						callback()
						return
					}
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
				searchBoxDialog:false, //检索弹窗
				rules: {
					contact_phone: [{
						required: false,
						validator: phone,
						trigger: 'blur'
					}],
					amount: [{
						required: false,
						validator: amount,
						trigger: 'blur'
					}]
				},
				loading: false, //loading效果
				reportList: [], //储存收款单列表返回的数据
				limit: 10, //每页条数
				page: 1, //页码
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
				count: 0, //弹窗默认选中的数据
				order_id: "", //点击创建收款单弹窗客户的id
				disabled: true, //按钮禁用
				gridData: [], //存选中的订单的数组
				result: "", //开票要用到的对账单id
				ruleForm: {
					name: "",
				},
				customerFlag: false, //客户搜索联想默认是关闭
				returnCustomer: [], //储存掉接口返回的客户联想的数据
				pauseflag: false,
				order_checking_id: '',
				childLoading: false,
				editItemData: {},
				dialogEditFormVisible: false,
				dialogFormVisible: false,
				formLoading:false,
				approval_statusOptions: [{
					value: '',
					label: '全部'
				}, {
					value: '2',
					label: '已通过'
				}, {
					value: '1',
					label: '审批中'
				}, {
					value: '4',
					label: '取消报备'
				}],
				serchData: {
					order_num: '', //客户单号
					reportDate: '', //报备时间
					start_time: '',
					end_time: '',
					approval_status: '', //报备状态
					start_amount: '', //订单金额
					end_amount: '', //订单金额
					estimatedOrderT: '', //预计下单时间
					start_create_order_date: '',
					end_create_order_date: '',
					customer_name: '', //客户
					province_id: '', //省
					city_id: '', //市
					area_id: '',
					customer_contact: '', //客户联系人
					contact_phone: '', //客户联系人电话
					sku: '', //多个逗号分割
				},
				reportData: {
					order_num: '', //客户单号
					customer_name: '', //客户
					amount: '', //预计金额
					estimatedOrderT: '', //预计下单时间
					create_order_date: '', //秒
					province_id: [], //省
					city_id: '', //市
					area_id: '',
					address: '',
					customer_contact: '', //客户联系人
					contact_phone: '', //客户联系人电话
					skus: [{
						value: ''
					}],
					sku: [],
					remark: '' //备注
				},
				address: [],
				address2: [],
				address3: [],
				cityFlag: false,
				districtFlag: false,
				cityFlagS: false,
				districtFlagS: false,
				receiptList: [],
				Height: ''

			};
		},
		filters: {
			formatDate(time) {

				if (time == 0) {
					return ''
				} else {
					time = time * 1000
					let date = new Date(time)
					// return formatDate(date, 'yyyy-MM-dd hh:mm')
					return formatDate(date, 'yyyy-MM-dd')
				}

			}
		},
		mounted() {},
		computed: {
			is_isolation() {
				return this.$store.state.is_isolation
			}
		},
		methods: {
			parentFn(payload) {
				this.search()
				this.dialogEditFormVisible = false
			},
			// 关闭修改组件的弹窗
			parentCancelFn() {
				this.dialogEditFormVisible = false
				this.search()
			},
			// 报备时间转秒
			reportDateChange() {
				if (this.serchData.reportDate != null) {
					this.serchData.start_time = new Date(this.serchData.reportDate[0]).getTime() / 1000
					this.serchData.end_time = new Date(this.serchData.reportDate[1]).getTime() / 1000
				} else {
					this.serchData.start_time = ''
					this.serchData.end_time = ''
				}
			},
			// 预计下单时间
			expectedDateChange() {
				if (this.serchData.estimatedOrderT != null) {
					this.serchData.start_create_order_date = new Date(this.serchData.estimatedOrderT[0]).getTime() / 1000
					this.serchData.end_create_order_date = new Date(this.serchData.estimatedOrderT[1]).getTime() / 1000
				} else {
					this.serchData.start_create_order_date = ''
					this.serchData.end_create_order_date = ''
				}
			},
			// 修改
			editItem(row) {
				this.childLoading = true
				// console.log(row)
				console.log(this.reportData)
				//  {...this.reportData,...row}
				let aa = this.reportData

				let _this = this
				this.dialogEditFormVisible = true
				setTimeout(function() {

					_this.$refs.mychild.sonFun(row, _this.address)
					_this.childLoading = false
				}, 1000);





				// this.editItemData = row
				// let newobj = {}
				// Object.assign(newobj,this.reportData,row)
				// // console.log(this.reportData)
				// this.reportData = {}
				// // this.reportData = newobj
				// console.log(this.reportData)
			},
			// 撤销按钮
			applicationCanceled(row) {
				this.$confirm('确定撤销, 是否继续?', '提示', {
					confirmButtonText: '确定',
					cancelButtonText: '取消',
					type: 'warning'
				}).then(() => {
					this.$posts(
						"/api/service/reporting/revokeReport", this.encode({
							id: row.id,
							approval_status: 4
						})
					).then((res) => {
						console.log(res)
						if (res.success == true && res.code == 200) {
							this.$notify.success({
								message: res.data
							});
							this.search()
						} else {
							this.$notify.error({
								message: res.data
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
			//预计下单时间
			yujidatechange() {
				// console.log(this.reportData.estimatedOrderT)
				if (this.reportData.estimatedOrderT == null) {
					this.reportData.estimatedOrderT = 0
					console.log(this.reportData.estimatedOrderT)
					this.reportData.create_order_date = ''
				} else {
					this.reportData.create_order_date = new Date(this.reportData.estimatedOrderT).getTime() / 1000
				}

				// console.log(this.reportData.create_order_date )
			},
			//分页事件,点击分页按钮事件，1,2,3,4那个
			triggerpage(val) {
				console.log(val)
				this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
				this.search(); //调用收款单列表数据方法
			},
			// 点报备按钮
			gobill() {
				this.dialogFormVisible = true
			},
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						
						// 循环每一项
						let whether = this.reportData.skus.every(function(item, index, array) {
							return item.value == '';
						});
						console.log(whether)
						if (this.reportData.order_num == '' && whether) {
							console.log('kong')
							this.$notify.error({
								message: '客户订单号与sku必须填写一个'
							})
						} else {
							this.formLoading = true
							// 执行接口
							console.log('非kong')
							console.log(this.reportData)
							this.reportData.sku = []
							for (let i in this.reportData.skus) {
								this.reportData.sku.push(this.reportData.skus[i].value)
							}
							this.reportData.sku = JSON.stringify(this.reportData.sku)

							console.log(this.reportData)
							let query = {
								customer_name: this.reportData.customer_name,
								customer_contact: this.reportData.customer_contact,
								contact_phone: this.reportData.contact_phone,
								address: this.reportData.address,
								province_id: this.reportData.province_id,
								city_id: this.reportData.city_id,
								area_id: this.reportData.area_id,
								order_num: this.reportData.order_num,
								create_order_date: this.reportData.create_order_date,
								remark: this.reportData.remark,
								sku: this.reportData.sku,
								amount: this.reportData.amount
							}
							this.$posts(
								"/api/service/reporting/createReport", this.encode(query)
							).then((res) => {
								console.log(res)
								if (res.success == true && res.code == 200) {
									this.dialogFormVisible = false
									this.$notify.success({
										message: res.data
									});
									this.$refs[formName].resetFields();
									this.reportData.skus = [{
										value: ''
									}]
									this.search()
								} else {
									this.$notify.error({
										message: res.data
									});
								}
								this.formLoading = false
							});
						}
					} else {
						console.log('error submit!!');
						return false;
					}
				});
			},
			addDomain() {
				this.reportData.skus.push({
					value: ''
				});
			},
			resetForm(formName) {
				this.$refs[formName].resetFields();
				this.reportData.contact_phone = '' //客户单号
				this.reportData.skus = [{
					value: ''
				}]

				// this.reportData.amount = '' //订单金额
				// this.reportData.estimatedOrderT = '' //预计下单时间
				// this.reportData.skus = [{
				// 	value: ''
				// }]
				// this.reportData.remark = '' //预计下单时间

			},
			// 点击查询按钮
			find() {
				this.page = 1;
				this.search();
			},
			search() {
				console.log(this.serchData)
				//  this.encode   值为null 转换失败
				if (this.serchData.reportDate == null || this.serchData.estimatedOrderT == null) {
					this.serchData.reportDate = ''
					this.serchData.estimatedOrderT = ''
				}
				this.loading = true
				this.$fetchs(
					"/api/service/reporting/getReportOrder?" + this.encode({
						page: this.page,
						count: 15,
						...this.serchData
					})
				).then((res) => {
					console.log(res)
					if (res.data.length != 0) {
						this.receiptList = res.data.data
						this.total = res.data.total
					} else {
						this.receiptList = []
						this.total = 0
					}
					this.loading = false
				})
			},
			// 取消报备弹窗
			gostartinvoice() {
				this.dialogFormVisible = false
			},

			getAddress() {
				this.$fetchs('/api/service/address')
					.then((res) => {
						console.log(res)
						this.address = res
					})
			}


		},
		created() {

			this.getAddress()
			this.search()
			this.Height = document.body.clientHeight
		},
		watch: {
			'reportData.province_id'(newVal, oldVal) {
				this.districtFlag = false
				this.reportData.city_id = ''
				for (var i = 0; i < this.address.length; i++) {
					if (this.address[i].address_id == newVal) {
						if (this.address[i].children == null) {
							this.cityFlag = false
							this.districtFlag = false
							this.reportData.city_id = 0
							console.log(this.address[i].name)
						} else {
							this.address2 = this.address[i].children
							this.cityFlag = true
						}
					}
				}
			},
			'reportData.city_id'(newVal, oldVal) {
				console.log(newVal, oldVal)
				this.reportData.area_id = ''
				for (var i = 0; i < this.address2.length; i++) {
					if (this.address2[i].address_id == newVal) {
						if (this.address2[i].children == null) {
							this.districtFlag = false
							this.reportData.area_id = 0

						} else {
							this.address3 = this.address2[i].children
							this.districtFlag = true
						}
						console.log(this.address2[i].name)
					}
				}
			},
			'reportData.area_id'(newVal, oldVal) {
				for (var i = 0; i < this.address3.length; i++) {
					if (this.address3[i].address_id == newVal) {}
				}
			},
			'serchData.province_id'(newVal, oldVal) {
				this.districtFlagS = false
				this.cityFlagS = false
				this.serchData.city_id = ''
				for (var i = 0; i < this.address.length; i++) {
					if (this.address[i].address_id == newVal) {
						if (this.address[i].children == null) {
							this.cityFlagS = false
							this.districtFlagS = false
							this.serchData.city_id = 0
							console.log(this.address[i].name)
						} else {
							this.address2 = this.address[i].children
							// this.cityFlagS = true
						}
					}
				}
			},
			// 'serchData.city_id'(newVal, oldVal) {
			// 	this.districtFlagS = false
			// 	this.serchData.area_id = ''
			// 	for (var i = 0; i < this.address2.length; i++) {
			// 		if (this.address2[i].address_id == newVal) {
			// 			if (this.address2[i].children == null) {
			// 				this.districtFlagS = false
			// 				this.serchData.area_id = 0

			// 			} else {
			// 				this.address3 = this.address2[i].children
			// 				this.districtFlagS = true
			// 			}
			// 			console.log(this.address2[i].name)
			// 		}
			// 	}
			// },
			// 'serchData.area_id'(newVal, oldVal) {
			// 	for (var i = 0; i < this.address3.length; i++) {
			// 		if (this.address3[i].address_id == newVal) {}
			// 	}
			// },
		},
	};
</script>
<style lang="less" scoped>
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
		color: #BA2727;
		border: 1px solid #BA2727;
		text-align: center;
	}

	.invoiceblue {
		display: inline-block;
		width: 60px;
		height: 22px;
		color: #1A43A9;
		border: 1px solid #1A43A9;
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
		color: #BA2727;
	}

	.blue {
		color: #1A43A9;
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
		cursor: pointer;
		border-radius: 5px;
		margin: 5px 0;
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
		background-color: #fff;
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
		margin: 4px 0 0 5px;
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
		height: 540px;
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
			width: 620px;
			height: 580px;
			overflow: scroll;
			background: white;
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			z-index: 101;
			padding: 10px;
			border-radius: 2px;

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
