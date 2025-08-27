<template>
	<div class="addGoods main-back">
		<div class="goodid shadow">
			<span>商品编号：{{goodSKU}}</span>
			<span>名称：{{goodName}}</span>
		</div>
		<!-- 二级路由 -->
		<div class="router_link shadow_up">
			<router-link :to="'/checkInfor/'+goodId + '/'+ type" v-bind:class="$route.path == '/checkGoods/'+goodId+ '/'+ type ? 'active' : ''" active-class="active">基本信息</router-link>
			<router-link :to="'/checkSKU/'+goodId + '/'+ type" active-class="active" v-if="goodType == 'mother' ? true : false">SKU管理</router-link>			
			<router-link :to="'/checkPic/'+goodId + '/'+ type" active-class="active">商品图片</router-link>
			<router-link :to="'/checkAttribute/'+goodId + '/'+ type" active-class="active">参数属性</router-link>
			<router-link :to="'/checkGover/'+goodId + '/'+ type" active-class="active" v-if="goodType == 'mother' ? false : true">平台属性</router-link>
		</div>
		<router-view></router-view>
	</div>
</template>

<script>
export default {
	data(){
		return{
			type:''
		}
	},
	computed:{
		aptFlag(){
			return this.$store.state.aptFlag
		},
		asbFlag(){
			return this.$store.state.asbFlag
		},
		goodId(){
			return this.$store.state.goodId
		},
		goodName(){
			return this.$store.state.goodName
		},
		goodSKU(){
			return this.$store.state.goodSKU
		},
		goodType(){
			return this.$store.state.goodType
		},
		vuexPages() {
			return this.$store.state.pages;
		},
	},
	watch:{
		$route(newVal,oldVal){
			if(newVal.name == undefined){
				this.$store.commit('addGoodId',newVal.params.id)
			}else{
				for(var i=0;i<this.vuexPages.length;i++){
					if(this.vuexPages[i].n == '商品信息'+this.goodSKU){
						this.vuexPages[i].u = newVal.path
					}
				}
			}
		}
	},
	created(){
		this.$store.commit('addGoodId',this.$route.params.id)
		this.type = this.$route.params.type
	}
}
</script>


<style scoped lang='less'>
	.addGoods{
		padding: 20px;
		.router_link{
			width: 100%;
			height: 40px;
			// border: 1px solid #ccc;
			border-left: none;
			background: #f5f7fa;
			margin-bottom: 1px;
			padding-left: 0;
			a{
				width: 120px;
				height: 40px;
				display: inline-block;
				text-align: center;
				line-height: 40px;
				color: #909399;
				font-size: 12px;
				margin-right: 0;
			}

			.active{
				color: #6fabfd;
				border-left: 1px solid #e7e7e7;
				border-right: 1px solid #e7e7e7;
				border-bottom: 1px solid white;
				background: white;
				height: 41px;
				position: relative;
				z-index: 1;
			}
		}
	}
	.goodid{
		width: 100%;
		height: 35px;
		span{
			height: 35px;
			line-height: 35px;
			display: inline-block;
			margin-right: 30px;
			padding-left: 30px;
		}
	}
	.router_link{
		margin-top: 5px;
	}
	
</style>
