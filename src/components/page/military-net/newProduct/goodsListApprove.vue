<template>
	<div class="approval_box">
		<div class="find-box">
			<div style="padding: 10px;display: flex; line-height: 28px;">
				<div>审批状态: </div>
				<el-select v-model="approve_status" @change="selsctChange" placeholder="请选择" size="mini"
					class="input2 margin">
					<el-option label="全部" value=""></el-option>
					<el-option label="待审核" value="0"></el-option>
					<el-option label="审核通过" value="1"></el-option>
					<el-option label="审批驳回" value="2"></el-option>
					<el-option label="审批取消" value="3"></el-option>
				</el-select>
			</div>
		</div>
		<div class="main-liao">
			<div>
				<el-table ref="commodityList" :data="commodityList" style="width: 100%" :max-height="Height - 300"
					v-loading="loading">
					<el-table-column label="商品编号" align="center">
						<template slot-scope="scope">
							<el-button size="mini" type="text" @click="checkGood(scope.row)">{{ scope.row.sku }}
							</el-button>
						</template>
					</el-table-column>
					<el-table-column prop="goods_name" label="商品名称" :show-overflow-tooltip="true" align="center"
						width="260"></el-table-column>
					<el-table-column prop="approve_type" label="审批类型" align="center" width="100"
						:formatter="formatState"></el-table-column>
					<el-table-column prop="username" label="姓名" :show-overflow-tooltip="true" align="center">
					</el-table-column>
					<el-table-column prop="company_name" label="公司名称" :show-overflow-tooltip="true" align="center"
						width="260"></el-table-column>
					<el-table-column prop="gover.name" label="平台" :show-overflow-tooltip="true" align="center">
					</el-table-column>
					<el-table-column prop="category.cate_name" label="分类" align="center"></el-table-column>
					<el-table-column prop="add_time" label="创建时间" :show-overflow-tooltip="true" align="center" width="150">
						<template slot-scope='scope'>
							{{scope.row.add_time | formatDate}}
						</template>
					</el-table-column>
					<el-table-column prop="approve_admin_name" label="审批人" :show-overflow-tooltip="true" align="center"
						width="100"></el-table-column>
					<el-table-column prop="approve_time" label="审批时间" :show-overflow-tooltip="true" align="center" width="150">
						<template slot-scope='scope'>
							{{scope.row.approve_time | formatDate}}
						</template>
					</el-table-column>
					<el-table-column prop="approve_status" label="审批状态" :show-overflow-tooltip="true" align="center">
						<template slot-scope='scope'>
							<span v-if=' scope.row.approve_status == 0' style="color: #303133;">待审核</span>
							<span v-if=' scope.row.approve_status == 1' style="color: #67C23A;">审核通过</span>
							<span v-if=' scope.row.approve_status == 2' style="color: red;">审批驳回</span>
							<span v-if=' scope.row.approve_status == 3' style="color: red;">审批取消</span>
							<span v-if=' scope.row.approve_status == 4' style="color: #E6A23C;">审批失败</span>
						</template>
					</el-table-column>
					<el-table-column prop="reason" label="驳回原因" :show-overflow-tooltip="true" align="center">
						<template slot-scope='scope'>
							<span style="color: red;">{{scope.row.reason}}</span>
						</template>
					</el-table-column>
					<el-table-column prop="date" label="操作" width="100" align="center" fixed="right">
						<template slot-scope="scope">
							<el-button v-if="scope.row.approve_status == 0" type='text'
								@click="cancelApplication(scope.row)">取消审批申请</el-button>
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
	</div>
</template>

<script>
	import {
		formatDate
	} from '../date.js'
	export default {
		data() {
			return {
				approve_status: '',
				loading: false,
				page: 1,
				total: 0,
				commodityList: [],
				Height: ''
			}
		},
		filters: {
			formatDate(time) {
				console.log(time)
				if (time == 0) {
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
			this.Height = document.body.clientHeight
		},
		methods: {
			formatState: function (row, column, cellValue) {
				if (cellValue == 1) {
					return "新增";
				} else if (cellValue == 2) {
					return "上架";
				} else if (cellValue == 3) {
					return "改价";
				} else if (cellValue == 4) {
					return "改库存";
				}
			},
			checkGood(row) {
				const sku = row.sku;
				const id = row.goods_id;
				this.$router.push({
					path: "/checkGoods/" + id + '/' + row.company_id,
				});
			},
			selsctChange() {
				this.page = 1
				this.search()
			},
			// 取消申请
			cancelApplication(row) {

				this.$posts("/api/service/good/cancelApprove", this.encode({
					id: row.id
				})).then((res) => {
					console.log(res)
					if (res.status_code == 200) {
						this.$notify.success({
							message: res.message
						})
					} else {
						this.$notify.error({
							message: res.message
						})
					}
					this.search()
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
				this.box_flag = false;
				this.dialogFormVisible = false;
				this.loading = true;
				this.$fetchs("/api/service/good/approveList?" + this.encode({
					page: this.page,
					count: 15,
					approve_status: this.approve_status
				})).then((res) => {
					console.log(res)
					if (res.data.data.length != 0) {
						this.commodityList = res.data.data;
						this.total = res.data.total;
						this.loading = false;
					} else {
						this.$notify({
							title: "提示",
							message: res.message,
							type: "warning",
						});
						this.commodityList = [];
						this.loading = false;
					}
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
		height: auto;
		background-color: #fff;
		position: relative;
	}
</style>