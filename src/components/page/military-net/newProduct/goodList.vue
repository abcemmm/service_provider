<template>
	<div class="advancedSearch main-back">

		<div class="whole_head shadow">
			
			
			<div style="display: flex;">
				<div>审批状态:</div>
				<el-select v-model="approve_status" placeholder="请选择" size="mini" class="input2 margin">
				    <el-option label="全部" value=""></el-option>
					<el-option label="待审核" value="0"></el-option>
					<el-option label="审核通过" value="1"></el-option>
					<el-option label="审批驳回" value="2"></el-option>
					<el-option label="审批取消" value="3"></el-option>
				</el-select>
			</div>
			
			<div class="whole_head_button" @click="reset">
				<svg class="icon" aria-hidden="true">
					<use xlink:href="#icon-shuaxin" />
				</svg>
				刷新
			</div>
		</div>
		<a v-show="false" v-bind:href="url" id="download"></a>
		<div class="left shadow" v-if="cateflag">
			<el-input size="mini" class="search1" style="width: 150px;" placeholder="输入关键字进行过滤" v-model="filterText">
			</el-input>
			<el-tree :data="type" :props="defaultProps" @node-click="handleNodeClick" node-key="id" :default-expanded-keys="[1]"
			 :accordion="true" :filter-node-method="filterNode" ref="tree2" class="tree"></el-tree>
		</div>
		<div class="right shadow" v-bind:style="{ height: bodyHeight - 143 + 'px' }" @click="
        treesFlag = false;
        cateflag = false;">
			<div class="form">
				<el-table :data="tableData" v-loading="loading" :max-height="bodyHeight - 175" style="width: 100%;" ref="multipleTable"
				  @selection-change="handleSelectionChange" size="mini">
					<el-table-column label="商品编号" align="center" >
						<template slot-scope="scope">
							<el-button size="mini" type="text" @click="checkGood(scope.row)">{{ scope.row.sku }}</el-button>
						</template>
					</el-table-column>
					<el-table-column prop="goods_name" label="商品名称" :show-overflow-tooltip="true" align="center" width="260"></el-table-column>
					<el-table-column prop="username" label="姓名" :show-overflow-tooltip="true" align="center"></el-table-column>
					<el-table-column prop="company_name" label="公司名称" :show-overflow-tooltip="true" align="center" width="260"></el-table-column>
					<el-table-column prop="add_time" label="创建时间" :show-overflow-tooltip="true" align="center">
						<template slot-scope='scope'>
							{{scope.row.add_time | formatDate}}
						</template>
					</el-table-column>
					<el-table-column prop="approve_time" label="审批时间" :show-overflow-tooltip="true" align="center">
						<template slot-scope='scope'>
							{{scope.row.approve_time | formatDate}}
						</template>
					</el-table-column>
					<el-table-column prop="approve_status" label="审批状态" :show-overflow-tooltip="true" align="center" >
						<template slot-scope='scope'>
							<span v-if=' scope.row.approve_status == 0' style="color: #303133;">待审核</span>
							<span v-if=' scope.row.approve_status == 1' style="color: #67C23A;">审核通过</span>
							<span v-if=' scope.row.approve_status == 2' style="color: red;">审批驳回</span>
							<span v-if=' scope.row.approve_status == 3' style="color: red;">审批取消</span>
							<span v-if=' scope.row.approve_status == 4' style="color: #E6A23C;">审批失败</span>
						</template>
					</el-table-column>
					<el-table-column prop="reason" label="驳回原因" :show-overflow-tooltip="true" align="center" >
						<template slot-scope='scope'>
							<span style="color: red;">{{scope.row.reason}}</span>
						</template>
					</el-table-column>
					<el-table-column label="操作" align="center" width="90" fixed="right">
						<template slot-scope="scope">
							<el-button size="mini" v-if="scope.row.approve_status == 0" type="text" @click="cancelApprove(scope.row)">取消审批</el-button>
						</template>
					</el-table-column>
					</el-table>
					<div class="pagings">
						<el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
						 :page-sizes="[20, 50, 100]" :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper" :total="total"></el-pagination>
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
	} from '../date.js'
	export default {
		name: "goodlist",
		data() {
			return {
				approve_status:'',
				cateflag: false, //品类的显示隐藏
				filtration: "过滤",
				box_flag: false,
				company_list: [],
				type: [],
				defaultProps: {
					children: "children",
					label: "cate_name",
				},
				goodType: "",
				goodBrand: "",
				goodWord: "",
				goodSku: "",
				noMainPic: false,
				noPic: false,
				price0: false,
				operator: "",
				warn: "",
				isHead: false,
				tableData: [],
				companyId: 0,
				pagesize: 20,
				currentPage: 1,
				level: 0,
				cateId: 0,
				total: 0,
				isAdmin: 1,
				returnBrand: [],
				listFlag: false,
				brandId: "",
				person0: [],
				loading: true,
				now: -1,
				enterFlag: true,
				url: "",
				filterText: "",
				filterTexts: "",
				multipleSelection: [],
				batchType: "",
				treesFlag: false,
				mod_cate_id: "",
				mod_cate_name: "",
				dialogFormVisible: false,
				dialogFormVisibles: false,
				cateflag: false,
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
			// 取消审批
			cancelApprove(row){
				this.$posts("/api/service/good/cancelApprove", this.encode({
					id:row.id
				})).then((res) => {
					console.log(res)
					if (res.status_code == 200) {
						this.$notify.success({
							message:res.message
						})
					} else {
						this.$notify.error({
							message:res.message
						})
					}
					this.search()
				});
			},
			handleClose(done) {
				if (this.box_flag) {
					this.box_flag = false;
				} else {
					this.box_flag = true;
				}
			},
			find1() {
				this.currentPage = 1;
				this.search();
			},
			// 点击分类 加载该分类下的商品信息
			handleNodeClick(data) {
				this.cateflag = false;
				this.vuex.goodType = data.cate_name;
				this.currentPage = 1;
				this.level = data.level;
				this.vuex.cateId = data.cate_id;

				this.search();
			},
			// 点击商品编号 跳转详情页
			checkGood(row) {
				const sku = row.sku;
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
				this.box_flag = false;
				this.dialogFormVisible = false;
				this.loading = true;
				this.$fetchs("/api/service/good/approveList?" + this.encode({
					page:this.currentPage,
					count:this.pagesize,
					approve_status:this.approve_status
				})).then((res) => {
					console.log(res)
					if (res.data.data.length != 0) {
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
			filterNode(value, data) {
				if (!value) return true;
				return data.cate_name.indexOf(value) !== -1;
			},
			filterNodes(value, data) {
				if (!value) return true;
				return data.cate_name.indexOf(value) !== -1;
			},
			handleSelectionChange(val) {
				this.multipleSelection = val;
			},
		},
		watch: {
		},
		computed: {
			bodyHeight() {
				return this.$store.state.bodyHeight;
			},
			// vuex() {
			//     return this.$store.state.advancedSearch;
			// },
		},
		created() {
			console.log(52623)
			// this.search();
			// this.companyId = window.localStorage.getItem("company_id");
			
		},
	};
</script>

<style scoped lang="less">
	.advancedSearch {
		padding: 20px;
		position: relative;

		.head {
			position: relative;

			.search {
				line-height: 40px;
				position: relative;
				padding-left: 10px;

				.reset {
					margin: 5px;
				}

				.width120 {
					width: 120px;
				}

				.width200 {
					width: 200px;
				}

				.width100 {
					width: 100px;
				}

				.width80 {
					width: 80px;
				}

				.brandlist {
					position: absolute;
					left: 213px;
					top: 35px;
					z-index: 2;

					ul {
						list-style: none;
						border: 1px solid #eaeaea;
						max-height: 502px;
						overflow: hidden;

						li {
							width: 205px;
							height: 25px;
							line-height: 25px;
							text-indent: 10px;
							background-color: white;
							overflow: hidden;
						}

						li:hover {
							background-color: #1053be;
							color: white;
						}

						.active {
							background-color: #1053be;
							color: white;
						}
					}
				}

				.trees {
					position: absolute;
					left: 469px;
					top: 67px;
					z-index: 2;
				}
			}
		}

		.left {
			min-width: 170px;
			// border: 1px solid #e1e1e1;
			background: white;
			position: absolute;
			// top: 5px;
			// left: -210px;
			overflow: auto;
			width: 600px;
			height: 500px;
			top: 5px;
			left: 0;
			right: 0;
			bottom: 0;
			margin: auto;
			z-index: 9;

			.img {
				position: absolute;
				top: 50%;
				width: 20px;
				height: 20px;
				border-radius: 50%;
				transform: translateY(-50%);
				right: -21px;
				z-index: 10;
				background: white;
				cursor: pointer;

				img {
					width: 20px;
					height: 20px;
				}
			}

			h3 {
				height: 32px;
				line-height: 32px;
				border-bottom: 1px solid #e1e1e1;
				background-color: #eeeeee;
				text-align: left;
				padding-left: 20px;
			}

			.search1 {
				margin: 5px 0 0px 10px;
			}

			.tree {
				overflow: auto;
				margin: 5px;
			}

			.tree::-webkit-scrollbar {
				display: none;
			}
		}

		.right {
			margin-top: 5px;
			position: relative;

			h3 {
				height: 32px;
				line-height: 32px;
				border-bottom: 1px solid #e1e1e1;
				background-color: #eeeeee;
				text-align: left;
				padding-left: 20px;
			}

		}

		.clear {
			clear: both;
			content: "";
			overflow: hidden;
		}
	}

	.paging {
		padding-left: 20px;
		width: 100%;
		background-color: #eeeeee;
		position: fixed;
		bottom: 0;
		left: 140px;
		right: 0;
	}

	.dialog {
		.search {
			line-height: 45px;
			position: relative;
			width: 650px;
			margin: 0 auto;

			>span {
				width: 80px;
				display: inline-block;
			}

			.reset {
				margin-bottom: 10px;
				margin-top: 0;
			}

			.width120 {
				width: 120px;
			}

			.width200 {
				width: 200px;
			}

			.width300 {
				width: 300px;
			}

			.width100 {
				width: 100px;
			}

			.width80 {
				width: 80px;
			}

			.brandlist {
				position: absolute;
				left: 212px;
				top: 32px;
				z-index: 2;

				ul {
					list-style: none;
					border: 1px solid #eaeaea;
					max-height: 502px;
					overflow: hidden;

					li {
						width: 205px;
						height: 25px;
						line-height: 25px;
						text-indent: 10px;
						background-color: white;
						overflow: hidden;
					}

					li:hover {
						background-color: #1053be;
						color: white;
					}

					.active {
						background-color: #1053be;
						color: white;
					}
				}
			}

			.trees {
				position: absolute;
				left: 469px;
				top: 67px;
				z-index: 2;
			}
		}
	}

	.supplierList {
		position: absolute;
		left: 0px;
		top: 55px;
		z-index: 2;

		ul {
			list-style: none;
			border: 1px solid #eaeaea;
			max-height: 502px;
			overflow: hidden;

			.active {
				background-color: #1053be;
				color: white;
			}

			li {
				width: 336px;
				height: 25px;
				line-height: 25px;
				text-indent: 10px;
				background-color: white;
				overflow: hidden;
			}

			li:hover {
				background-color: #1053be;
				color: white;
			}
		}
	}

	.dialogs {
		.search {
			line-height: 45px;
			position: relative;
			margin: 0 auto;
			width: 400px;

			>span {
				width: 80px;
				display: inline-block;
			}

			.reset {
				margin-bottom: 10px;
				margin-top: 0;
			}

			.width120 {
				width: 120px;
			}

			.width200 {
				width: 200px;
			}

			.width100 {
				width: 100px;
			}

			.width80 {
				width: 80px;
			}

			.brandlist {
				position: absolute;
				left: 212px;
				top: 32px;
				z-index: 2;

				ul {
					list-style: none;
					border: 1px solid #eaeaea;
					max-height: 502px;
					overflow: hidden;

					li {
						width: 205px;
						height: 25px;
						line-height: 25px;
						text-indent: 10px;
						background-color: white;
						overflow: hidden;
					}

					li:hover {
						background-color: #1053be;
						color: white;
					}

					.active {
						background-color: #1053be;
						color: white;
					}
				}
			}

			.trees {
				position: absolute;
				left: 0;
				top: 45px;
				z-index: 2;
			}
		}
	}

	.addTag_box {
		position: fixed;
		width: 100%;
		height: 100%;
		top: 0;
		left: 0;
		background-color: rgba(0, 0, 0, 0.5);
		z-index: 99;

		.addTag {
			width: 800px;
			height: 550px;
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translateX(-50%) translateY(-50%);
			background-color: white;

			h3 {
				width: 100%;
				height: 40px;
				background-color: #eeeeee;
				line-height: 40px;
				text-align: center;
				font-size: 16px;
				font-weight: bold;
			}

			h6 {
				text-align: center;
				margin: 5px 0;
			}
			.input9 {
				width: 56px;
				height: 28px;
				background-color: #1053be;
				padding: 0;
				border-color: #1053be;
				border-radius: 0;
			}

			.first {
				margin-left: 340px;
			}

			.inputPart {
				padding-left: 170px;
				margin-top: 30px;
			}

			.transfer {
				margin-left: 150px;
				margin-bottom: 20px;
			}
		}
	}

	.brandlist {
		position: absolute;
		left: 0;
		top: 55px;
		z-index: 2;

		ul {
			list-style: none;
			border: 1px solid #eaeaea;
			max-height: 502px;
			overflow: hidden;

			li {
				width: 205px;
				height: 25px;
				line-height: 25px;
				text-indent: 10px;
				background-color: white;
				overflow: hidden;
			}

			li:hover {
				background-color: #1053be;
				color: white;
			}

			.active {
				background-color: #1053be;
				color: white;
			}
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
