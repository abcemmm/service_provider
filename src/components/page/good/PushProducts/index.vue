<template>
	<div class="advancedSearch main-back">
		<div class="whole_head shadow">
			<div class="whole_head_button" @click="reset">
				<svg class="icon" aria-hidden="true">
					<use xlink:href="#icon-shuaxin" />
				</svg>
				刷新
			</div>
		</div>
		<div class="right shadow" v-bind:style="{ height: bodyHeight - 143 + 'px' }">
			<div class="form">
				<el-table :data="tableData" v-loading="loading" :max-height="bodyHeight - 175" style="width: 100%;"
					ref="multipleTable" size="mini">
					<el-table-column prop="type" label="类型" width="80" :formatter="formatState"></el-table-column>
					<el-table-column label="商品编号" width="90">
						<template slot-scope="scope">
							<el-button size="mini" type="text" @click="checkGood(scope.row)">{{ scope.row.sku
							}}</el-button>
						</template>
					</el-table-column>
					<el-table-column prop="sn" label="供应商商品编号" width="140"></el-table-column>
					<el-table-column prop="cate.cate_name" label="分类" :show-overflow-tooltip="true"
						width="140"></el-table-column>
					<el-table-column prop="goods_name" label="名称" :show-overflow-tooltip="true" width="300">
						<template slot-scope="scope">
							<span><label style="color: red">{{
								scope.row.is_stop_produce == 1 ? "(停产) " : ""
							}}</label>{{ scope.row.goods_name }}</span>
						</template>
					</el-table-column>
					<el-table-column prop="brand_name" label="品牌" width="150">
						<template slot-scope="scope">
							<span>{{ scope.row.brand.brand_name }}</span>
						</template>
					</el-table-column>
					<el-table-column prop="model" label="型号" width="150" show-overflow-tooltip></el-table-column>
					<el-table-column prop="upc" label="商品条形码" width="150"></el-table-column>
					<el-table-column prop="unit" label="单位" width="50"></el-table-column>
					<el-table-column prop="shop_price" label="售价" width="100">
						<template slot-scope="scope">
							<span style="color: #ff9900">
								{{ (scope.row.shop_price) }}
							</span>
						</template>
					</el-table-column>
					<el-table-column prop="cost_price" label="进价" width="100">
						<template slot-scope="scope">
							<span style="color: #ff9900">
								{{ (scope.row.cost_price) }}
							</span>
						</template>
					</el-table-column>
					<el-table-column prop="tax_rate" label="税率" width="120"></el-table-column>
					<el-table-column prop="duty" label="税号" width="120"></el-table-column>
					<el-table-column prop="stock" label="库存" width="70"></el-table-column>
					<el-table-column prop="moq" label="最低起订量" width="90"></el-table-column>
					<el-table-column prop="ecurl" label="第三方商品连接" width="180" show-overflow-tooltip></el-table-column>
					<el-table-column prop="full_name" label="供应商" :show-overflow-tooltip="true"
						min-width="200"></el-table-column>
					<el-table-column prop="edit_date" label="操作时间" width="100">
						<template slot-scope="scope">
							<span>{{ timestampToTime(scope.row.add_date) }}</span>
						</template>
					</el-table-column>
				</el-table>
				<div class="pagings">
					<el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
						:current-page="currentPage" :page-sizes="[20, 50, 100]" :page-size="pagesize"
						layout="total, sizes, prev, pager, next, jumper" :total="total"></el-pagination>
				</div>
			</div>
		</div>
		<div class="clear"></div>
	</div>
</template>

<script>
// import "./iconfont.js";
import {
	formatDate
} from './date.js'
export default {
	name: "goodlist",
	data() {
		return {
			cateflag: false,
			tableData: [],
			pagesize: 20,
			currentPage: 1,
			total: 0,
			loading: true,
			treesFlag: false,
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
	methods: {
		// 点击商品编号 跳转详情页
		checkGood(row) {
			const id = row.goods_id;
			this.$router.push({
				path: "/checkGoods/" + id,
			});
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
		// 搜索
		search() {
			this.loading = true;
			this.$postss("/api/externalInterface/goods/list?" + this.encode({
				num: this.currentPage,
				count: this.pagesize,
			})).then((res) => {
				console.log(res)
				if (res.success) {
					this.tableData = res.data.data;
					this.total = res.data.total;
					this.loading = false;
				} else {
					this.$notify({
						title: "提示",
						message: res.message,
						type: "warning",
					});
					this.tableData = [];
					this.loading = false;
				}
			});
		},
		// 重置
		reset() {
			this.currentPage = 1;
			this.search();
		},
		formatState: function (row, column, cellValue) {
			if (cellValue === "mother") {
				return "母商品";
			} else if (cellValue === "child") {
				return "子商品";
			} else if (cellValue === "single") {
				return "单一商品";
			}
		},
		// 时间戳转换 (模板中使用)
		timestampToTime(timestamp) {
			if (!timestamp) return '';
			const date = new Date(timestamp * 1000);
			return formatDate(date, 'yyyy-MM-dd');
		},
	},
	watch: {
	},
	computed: {
		bodyHeight() {
			return this.$store.state.bodyHeight;
		},
	},
	created() {
		this.search();
	},
};
</script>

<style scoped lang="less">
.advancedSearch {
	padding: 20px;
	position: relative;

	.right {
		margin-top: 5px;
		position: relative;
	}

	.clear {
		clear: both;
		content: "";
		overflow: hidden;
	}
}

.form {
	.pagings {
		margin-top: 20px;
		text-align: center;
	}
}

.shadow {
	border: 1px solid #DCDFE6;
	border-radius: 2px;
	background: white;
}

.shadow .el-table th {
	background: white !important;
	color: black;
	font-size: large;
	border-bottom: 1px solid #ccc !important;
}
</style>
