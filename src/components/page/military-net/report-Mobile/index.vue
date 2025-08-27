<template>
	<div class="receipt">
		<div class="">
			<div class="top">
				<span style="text-align: center;display: block;font-size: 16px;">填写报备信息</span>
			</div>
			<div>
				<el-form :model="reportData" label-position="top" ref="reportData" :rules="rules" label-width="120px" class="demo-dynamic">
					<el-form-item prop="order_num" label="客户单号">
						<el-input v-model="reportData.order_num"></el-input>
					</el-form-item>
					<el-form-item prop="customer_name" label="客户" :rules="[
						  { required: true, message: '必填', trigger: 'blur' }
						]">
						<el-input v-model="reportData.customer_name"></el-input>
					</el-form-item>
					<el-form-item prop="customer_contact" label="客户联系人" :rules="[
						  { required: true, message: '必填', trigger: 'blur' }
						]">
						<el-input v-model="reportData.customer_contact"></el-input>
					</el-form-item>
					<el-form-item prop="contact_phone" label="客户联系人电话">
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
						<el-input style="width: 70%;" v-model="item.value"></el-input>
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
						<!-- <el-button size="small" class="no" @click="gostartinvoice">取消</el-button> -->
					</el-form-item>
				</el-form>
			</div>
		</div>
	</div>
</template>
<script>
	export default {
		name: "report",
		components: {},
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
				rules: {
					contact_phone: [{
						required: true,
						validator: phone,
						trigger: 'blur'
					}],
					amount: [{
						required: false,
						validator: amount,
						trigger: 'blur'
					}]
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
				Height: ''

			};
		},
		methods: {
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
									this.$notify.success({
										message: res.data
									});
									this.$refs[formName].resetFields();
									this.reportData.skus = [{
										value: ''
									}]
								} else {
									this.$notify.error({
										message: res.data
									});
								}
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

			// 取消报备弹窗
			gostartinvoice() {},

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
			}
		},
	};
</script>
<style>
	.receipt .el-form-item--small .el-form-item__content, .el-form-item--small .el-form-item__label{
		line-height: 22px;
	}
	.receipt .el-form--label-top .el-form-item__label{
		padding: 0 !important;
	}
	.receipt .el-form-item--mini.el-form-item, .el-form-item--small.el-form-item{
		margin: 10px;
	}
</style>
<style lang="less" scoped>
	.receipt {
		padding: 20px;
	}
</style>
