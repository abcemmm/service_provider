<template>
	<div class="addCustomer main-back">
		<div class="head shadow">
			<span>客户编号：</span><b>{{customerNum}}</b>
			<span>客户全称：</span><b>{{customerName}}</b>
		</div>
		<div class="router_link shadow_up">
			<router-link to='/browseCustomer/browseInfor' v-bind:class="$route.path == '/browseCustomer' ? 'active' : ''" active-class="active">基本信息</router-link>
			<router-link to='/browseCustomer/browseContact' active-class="active">部门客户</router-link>
			<!-- <router-link to='/browseCustomer/browseDetails' active-class="active">详细信息</router-link> -->
			<!-- <router-link to='/browseCustomer/browseRules' active-class="active">审批规则设置</router-link> -->
			<!-- <router-link to='/browseCustomer/browseLink' active-class="active" v-if="companyId == 1">联系人角色信息</router-link> -->
		</div>
		<router-view></router-view>		
	</div>
</template>

<script>
export default {
	data(){
		return{
			
		}	
	},
	computed:{
		customerId(){
        	return this.$store.state.salesReconciliation.customerId
      	},
		customerName(){
			return this.$store.state.customerName
		},
		customerNum(){
			return this.$store.state.customerNum
		},
		companyId(){
			return localStorage.getItem('company_id')
		}
	},
}
</script>

<style scoped lang='less'>
	.addCustomer{
		padding: 10px;
	}
	.head{
		height: 35px;
		line-height: 35px;
		span{
			margin-left: 20px;
		}
	}
	.router_link{
		margin-top: 5px;
	}
</style>