<template>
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
			<el-form-item prop="contact_phone"  label="客户联系人电话" :rules="[
			  { required: false, message: '必填', trigger: 'blur' }
			]">
				<el-input v-model.number="reportData.contact_phone"  maxlength="11"></el-input>
			</el-form-item>
			<el-form-item prop="province_id" label="省" :rules="[
			  { required: true, message: '必填', trigger: 'blur' }
			]">
				<el-select v-model.number="reportData.province_id" placeholder="请选择">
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
				<el-date-picker v-model="reportData_date" @change="yujidatechange" type="date" placeholder="选择日期">
				</el-date-picker>
			</el-form-item>
			<el-form-item prop="skus" v-for="(item, index) in skus" :label="'sku' + index" :key="item.key">
				<el-input  style="width: 80%;"  v-model="item.value"></el-input>
				<el-button style="margin-left: 10px;" icon="el-icon-plus" v-if="index == 0" @click.prevent="addDomain()"></el-button>
			</el-form-item>
			
			<el-form-item prop="remark" label="备注">
				<el-input type="textarea" :rows="2" placeholder="请输入内容" v-model="reportData.remark">
				</el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="submitForm('reportData')">确认修改</el-button>
				<el-button @click='Cancel'>取消</el-button>
			</el-form-item>
		</el-form>
	</div>
</template>

<script>
	import {formatDate} from '../date.js'
	export default{
		props:[],
		data(){
			var phone = (rule, value, callback) => {
				setTimeout(() => {
					console.log(value)
					value  =  Number(value)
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
					if(value == ''){
						callback()
						return
					}
					if (value > 0) {
						if (reg.test(value)) {
							callback()
						} else {
							callback(new Error('金额不正确（保留两位小数）'))
						}
					}else{
						callback(new Error('金额不正确'))
					}
				}, 100);
			}
			return{
				reportData: {},
				address:[],
				address2:[],
				address3:[],
				cityFlag:false,
				districtFlag:false,
				skus:[],
				reportData_date:'',
				rules: {
					amount: [{
						required: false,
						validator: amount,
						trigger: 'blur'
					}],
					contact_phone: [{
						required: false,
						validator: phone,
						trigger: 'blur'
					}]
				},
			}
		},
		created() {
		},
		mounted() {
			
		},
		methods:{
			Cancel(){
				this.$emit('childCancel', 200);
			},
			formatDate(time) {
				if(time == 0){
					return ''
				}else{
					time = time * 1000
					let date = new Date(time)
					// return formatDate(date, 'yyyy-MM-dd hh:mm')
					return formatDate(date, 'yyyy-MM-dd')
				}
				
			},
			uinxTime(dateStr){
				var newStr = dateStr.replace(/-/g,'/');
				let date = new Date(newStr)
				let time_str = date.getTime().toString()
				return time_str.substr(0,10)
				
			},
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						// 循环每一项
						let whether = this.skus.every(function(item, index, array) {
							return item.value == '';
						})
						console.log(whether)
						if (this.reportData.order_num == '' && whether) {
							console.log('kong')
						} else {
							// 执行接口
							console.log('非kong')
							this.reportData.sku = []
							for (let i in this.skus) {
								this.reportData.sku.push(this.skus[i].value)
							}
							console.log(this.reportData.sku.toString())
							this.reportData.sku = JSON.stringify(this.reportData.sku)
							
							console.log(this.reportData.reject_reason == null)
							if(this.reportData.reject_reason == null){
								this.reportData.reject_reason = ''
							}
							if(this.reportData.amount == null){
								this.reportData.amount = ''
							}
							// 日期格式转秒
							// console.log(this.uinxTime(this.reportData_date))
							this.reportData.create_order_date = new Date(this.reportData_date).getTime() / 1000	 
							console.log(this.reportData)
							this.$posts(
								"/api/service/reporting/updateReport", this.encode(this.reportData)
							).then((res) => {
								console.log(res)
								if (res.success == true && res.code == 200) {
									this.$notify.success({
										message: res.data
									});
									this.$emit('childFn', 200);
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
			yujidatechange() {
				this.reportData.create_order_date = new Date(this.reportData.estimatedOrderT).getTime() / 1000
			},
			addDomain() {
				this.skus.push({
					value:''
				});
			},
			sonFun(param,address){
				// console.log(param,address)
				this.address = address
				this.reportData = param
				// reportData.skus
				let skus = this.reportData.sku.split('，')
				if(skus.length){
					for(let i = 0; i < skus.length; i++){
						this.skus.push({
							value: skus[i]
						});
					}
				}else{
					this.skus.push({
						value:''
					});
				}
				//显示默认时间
				this.reportData_date = this.formatDate(this.reportData.create_order_date)
				
				
				console.log(this.reportData)
				//create_order_date 预计下单时间
			},
		},
		watch:{
		  'reportData.province_id'(newVal, oldVal) {
		    this.districtFlag = false
			console.log(newVal, oldVal)
			// 第一次进入 会有市id, 如果odlVal不是undefined 则等于改过省 编辑过则置空市id
			if(oldVal != undefined){
				this.reportData.city_id = ''
			}
			// 区县级别置空
			this.address3 = []
		    for (var i = 0; i < this.address.length; i++) {
		      if (this.address[i].address_id == newVal) {
		        if (this.address[i].children == null) {
		          this.cityFlag = false
		          this.districtFlag = false
		          this.reportData.city_id = ''
		          // console.log(this.address[i].name)
		        } else {
		          this.address2 = this.address[i].children
		          this.cityFlag = true
		        }
		      }
		    }
		  },
		  'reportData.city_id'(newVal, oldVal) {
			  if(oldVal != undefined){
				this.reportData.area_id = ''
			  }
		    for (var i = 0; i < this.address2.length; i++) {
		      if (this.address2[i].address_id == newVal) {
		        if (this.address2[i].children == null) {
		          this.districtFlag = false
		        } else {
		          this.address3 = this.address2[i].children
		          this.districtFlag = true
		        }
		      }
		    }
		  }
		}
	}
</script>

<style lang="less" scoped>
	
</style>
