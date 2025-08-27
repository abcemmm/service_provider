<template>
	<div class="approval_box">
		<div class="orderTop">
			<span class="guanli">军网 /</span>
			<span> 开票申请列表</span>
		</div>
		<div class="find-box">
			<div class="basedetails ">
				<!-- <span class="bule-icon"></span> -->
				<span class="bule-font">筛选</span>
				<i class="el-icon-refresh" @click="find"></i>
			</div>
			<div style="padding: 0 20px;display: flex; line-height: 28px;">
				<div style="width: 80px;">审批状态：</div>
				<el-select style="width: 200px;" v-model="adopt_status" placeholder="请选择">
					<el-option v-for="item in adopt_statusOptions" :key="item.value" :label="item.label" :value="item.value">
					</el-option>
				</el-select>
				<el-button style="margin-left: 10px;" size="mini" type="primary" @click='search'>查 询</el-button>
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
				<el-table ref="commodityList" :data="commodityList" v-loading="loading" style="width: 100%"
				   @selection-change="handleSelectionChange">
					<el-table-column type="selection" width="55"></el-table-column>
				  <el-table-column prop="admin.username" label="申请人" width="100"></el-table-column>
				  <el-table-column prop="add_date" label="申请时间" width="160">
					  <template slot-scope='scope'>
						  {{scope.row.add_date | formatDate}}
					  </template>
				  </el-table-column>
				  <el-table-column prop="invoice_money" label="申请金额" width="100"></el-table-column>
				  <el-table-column prop="adopt.username" label="审批人" width="100"></el-table-column>
				  <el-table-column prop="" label="审批状态" width="160" show-overflow-tooltip>
					  <template slot-scope='scope'>
						  <span v-if="scope.row.adopt_status == 1">申请中</span>
						  <span v-if="scope.row.adopt_status == 2">已通过</span>
						  <span v-if="scope.row.adopt_status == 3" style="color: red;">驳回（驳回原因:{{scope.row.reject_reason}}驳回时间:{{scope.row.reject_date}}）</span>
					  </template>
					</el-table-column>
				  <el-table-column prop="adopt_date" label="通过时间" width="100">
					  <template slot-scope='scope'>
					  		{{scope.row.adopt_date | formatDate}}
					  </template>
				  </el-table-column>
				  <!-- <el-table-column prop="reject_reason" label="驳回原因" width="100"></el-table-column> -->
				  <!-- <el-table-column prop="reject_date" label="驳回时间" width="100"></el-table-column> -->
				  
				  <el-table-column prop="invoice_apply.full_name" label="客户名称" width="200" show-overflow-tooltip></el-table-column>
				  <el-table-column prop="invoice_apply.duty" label="税号" width="100"></el-table-column>
				  <el-table-column prop="invoice_apply.bank" label="银行开户行" width="150" show-overflow-tooltip></el-table-column>
				  <el-table-column prop="invoice_apply.bank_num" label="银行号" width="150" show-overflow-tooltip></el-table-column>
				  <el-table-column prop="invoice_apply.title" label="发票抬头" width="150" show-overflow-tooltip></el-table-column>
				  <el-table-column prop="invoice_apply.content" label="发票内容" width="150" show-overflow-tooltip></el-table-column>
				  <el-table-column prop="invoice_apply.invoice_type" label="发票类型" width="100">
				    <template slot-scope="scope">
				      <span>{{
				        scope.row.invoice_apply.invoice_type == 1
				          ? "增票"
				          : scope.row.invoice_apply.invoice_type == 2
				          ? "普票"
				          : "电子发票"
				      }}</span>
				    </template>
				  </el-table-column>
				  <el-table-column prop="invoice_apply.contact" label="联系人" width="100"></el-table-column>
				  <el-table-column prop="invoice_apply.delivery_type" label="配送方式" width="100"></el-table-column>
				  <el-table-column prop="invoice_apply.email" label="邮箱" width="150" show-overflow-tooltip></el-table-column>
				  <el-table-column prop="invoice_apply.remark" label="备注" width="100" show-overflow-tooltip></el-table-column>
				  <el-table-column prop="invoice_apply.phone" label="电话" width="100"></el-table-column>
				  <el-table-column prop="invoice_apply.address" label="地址" width="200" show-overflow-tooltip></el-table-column>
				  <el-table-column prop="address" label="操作" width="130" fixed="right">
				    <template slot-scope="scope">
				      <el-button type="text"  @click="Revoke(scope.row)">撤销</el-button>
					  <el-button type="text"  @click="history(scope.row)">历史</el-button>
				    </template>
				  </el-table-column>
				</el-table>
			</div>
			<!-- 分页 -->
			<div style="position: relative; width: 100%;height: 50px;">
				<el-pagination background layout="prev, pager, next" :total="total" :page-size="15" :current-page="page"
				 @current-change="triggerpage">
				</el-pagination>
			</div>
		</div>
		<!-- 历史明细 -->
		<div class="goinvoice" v-if="dialoghistoryVisible">
			<div class="main">
				<div class="top">
					<span>历史明细列表</span>
				</div>
				<div v-loading='childLoading' style="display: flex;justify-content:center;flex-direction: column;">
					<div>
						<el-table :data="historyData"style="width: 100%" height="425">
						  <el-table-column prop="count" label="申请数量" width="100"></el-table-column>
						  <el-table-column prop="apply_item.count" label="总数量" width="100"></el-table-column>
						  <el-table-column prop="apply_item.order_item.name" label="申请名称" width="200"></el-table-column>
						  <el-table-column prop="apply_item.order_item.price" label="单价" width="100"></el-table-column>
						</el-table>
					</div>
					<div style=" display: flex;justify-content:center;">
						<el-button style="width: 100px;margin-top: 10px;" @click='dialoghistoryVisible = false'>关闭</el-button>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	import {
		formatDate
	} from '../date.js'
	export default {
		data() {
			return {
				adopt_status: '', //审批状态
				adopt_statusOptions: [{
					value: '',
					label: '全部'
				}, {
					value: '1',
					label: '申请中'
				}, {
					value: '2',
					label: '已通过'
				}, {
					value: '3',
					label: '驳回'
				}],
				loading: false,
				page: 1,
				total: 0,
				commodityList: [],
				dialoghistoryVisible:false,
				historyData:[],  //历史明细
			}
		},
		filters: {
			formatDate(time) {
				console.log(time)
				if (time == 0 || time == null) {
					return ''
				} else {
					time = time * 1000
					let date = new Date(time)
					return formatDate(date, 'yyyy-MM-dd hh:mm')
				}
			}
		},
		created() {
			this.search()
		},
		methods: {
			// 取消申请
			cancelApplication(row) {

				this.$confirm('确认取消, 是否继续?', '提示', {
					confirmButtonText: '确定',
					cancelButtonText: '取消',
					type: 'warning'
				}).then(() => {
					this.$posts("/api/service/offer/cancelApproval?" + this.encode({
						id: row.id
					})).then((res) => {
						console.log(res)
						if (res.status_code == 200) {
							this.$notify.success({
								message: res.message
							})
							this.find()
						} else {
							this.$notify.error({
								message: res.message
							})
						}
					}, err => {});
				}).catch(() => {
					this.$message({
						type: 'info',
						message: '已取消删除'
					});
				});



			},
			find() {
				this.page = 1;
				this.search();
			},
			triggerpage(val) {
				this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
				this.search(); //调用收款单列表数据方法
			},
			search() {
				this.loading = true
				this.$posts("/api/service/checkingOrder/apply/index?"+ this.encode({
					adopt_status:this.adopt_status,
					page: this.page,
					count: 20
				})).then((res) => {
					console.log(res)
					this.loading = false;
					if (res.success == true) {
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
			Revoke(row){
				this.$confirm('撤销, 是否继续?', '提示', {
				  confirmButtonText: '确定',
				  cancelButtonText: '取消',
				  type: 'warning'
				}).then(() => {
					
				  this.$posts("/api/service/checkingOrder/apply/delete", this.encode({
				  	service_apply_id:row.service_apply_id
				  })).then((res) => {
				  	console.log(res)
				  	this.loading = false;
				  	if (res.success == true) {
				  		this.commodityList = res.data.data;
				  		this.total = res.data.total;
				  	} else {
				  		this.commodityList = [];
				  		this.total = 0
				  	}
				  }, err => {
				  	this.loading = false;
				  });
				  
				}).catch(() => {
				  this.$message({
					type: 'info',
					message: '已取消'
				  });          
				});
			},
			history(row){
				this.historyData = []
				this.dialoghistoryVisible = true
				this.childLoading = true
				this.$posts("/api/service/checkingOrder/apply/item", this.encode({
					service_apply_id:row.service_apply_id
				})).then((res) => {
					console.log(res)
					if (res.success == true) {
						this.historyData = res.data
					} else {
						this.historyData = []
					}
					this.childLoading = false
				}, err => {
					this.childLoading = true
				});
			}
		}
	}
</script>

<style lang="less" scoped>
	.approval_box {
		padding: 20px;
		height: 100%;
	}

	// 文字
	.orderTop span {
		color: #0430a0;
		font-size: 14px;
	}

	.orderTop .guanli {
		color: #333435;
	}

	.find-box {
		width: 100%;
		height: 100px;
		background-color: #fff;
		margin-top: 20px;
		margin-bottom: 35px;
	}

	.font {
		font-size: 14px;
	}

	//文字
	.bule-font {
		color: #1A43A9;
		font-size: 12px;
	}

	.ml140 {
		margin-left: 120px;
	}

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

	.main-liao {
		width: 100%;
		background-color: #fff;
		position: relative;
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
			width: 560px;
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
			}
		}
	}
</style>
