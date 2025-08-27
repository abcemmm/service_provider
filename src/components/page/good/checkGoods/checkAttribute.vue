<template>
  <div class="goodAttribute">
    <!-- 搜索栏 -->
     <div class="dataSources shadow_down white">
        数据来源：
        <el-select v-model="vuex.value" size="mini" class="dataFrom">
          <el-option
            v-for="item in sources"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
        <el-input  placeholder="暂时只支持京东的商品的URL" class="inputURL" size="mini" v-model="vuex.url"></el-input>
        <!-- <el-button type="primary" icon="el-icon-tickets" size="mini" class="dataBut">解析属性</el-button> -->
     </div>

     <div class="feature shadow" v-for="item in paramList" :key="item.id">
				<h3>{{item.param_name}}
				</h3>
				<div class="featureArea">
					<p v-for="item2 in item.param" :key='item2.index' v-if="item2.param_name == undefined ? false : true">{{item2.param_name}}
          <!-- <el-button size="mini" @click="modParam(item,item2)" type="success" v-if="item2.gparam_id == undefined ? false : true">编辑</el-button>
          <el-button size="mini" @click="addParam(item,item2)" type="primary" v-if="item2.gparam_id == undefined ? true : false">新增</el-button> -->
          <el-input size="mini" v-model="item2.value" class="width150" @blur="save(item,item2)" :disabled="$route.params.type != service_id && $route.params.type != 8080 "  ></el-input>
					</p>
				</div>
			</div>
     <!-- 保存成功提示框 -->
     <div class="successBox" v-if="saveFlag">
        <div class="successSave">
            <h3>{{title}}</h3>
            <p><span>属性：</span>{{paramName}}</p>
            <p><span>值：</span><el-input size="mini" style="width:150px;" v-model="paramValue"></el-input></p>
            <el-button type="primary" class="confirm" size="mini" @click="saveDate">确认</el-button>
            <el-button type="primary" class="confirm" size="mini" @click="delSave">取消</el-button>            
        </div>
     </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {
		service_id:sessionStorage.getItem('service_id'),
        sources: [{
          value: '选项1',
          label: '京东'
        }],
        value: '',
        // 显示保存成功标识
        saveFlag:false,
        paramList:[],
        paramId1:'',
        paramId2:'',
        paramName:'',
        paramValue:'',
        title:'新建参数'
      }
    },
    methods:{
      // 关闭保存成功框
      delSave(){
        this.saveFlag = false
        this.paramValue = ''
      },
      // 点击保存
      saveDate(){
        if(this.title == '新建参数'){
            var param = {
              goods_id:this.goodId,
              p_param_id:this.paramId1,
              param_id:this.paramId2,
              value:encodeURIComponent(this.paramValue)
            }
            this.$post('/goods-create-param',this.encode(param))
              .then((res) => {
                if(res.success == 'true'){
                  this.$notify({
                    title:"成功",
                    message:res.message,
                    type:'success'
                  })
                  this.paramValue = ''
                  this.saveFlag = false
                  this.update()
                }else{
                  this.$notify.error({
                    title: '提示',
                    message:res.message
                  })
                }
              })    
        }else{
            var param = {
              gparam_id:this.paramId2,
              value:encodeURIComponent(this.paramValue)
            }
            this.$patch('/goods-update-param',this.encode(param))
              .then((res) => {
                if(res.success == 'true'){
                  this.$notify({
                    title:"成功",
                    message:res.message,
                    type:'success'
                  })
                  this.paramValue = ''
                  this.saveFlag = false
                  this.update()
                }else{
                  this.$notify.error({
                    title: '提示',
                    message:res.message
                  })
                }
              })  
        }
      },
      // 点击编辑
      modParam(item1,item2){
        var param = {
          gparam_id:item2.gparam_id,
          value:encodeURIComponent(item2.value)
        }
        this.$patch('/goods-update-param',this.encode(param))
          .then((res) => {
            if(res.success == 'true'){
              this.$notify({
                title:"成功",
                message:res.message,
                type:'success'
              })
              this.paramValue = ''
              this.saveFlag = false
              this.update()
            }else{
              this.$notify.error({
                title: '提示',
                message:res.message
              })
            }
          })  
      },
      // 点击新建
      addParam(item1,item2){
        var param = {
          goods_id:this.goodId,
          p_param_id:item1.cp_id,
          param_id:item2.cp_id,
          value:encodeURIComponent(item2.value)
        }
        this.$post('/goods-create-param',this.encode(param))
          .then((res) => {
            if(res.success == 'true'){
              this.$notify({
                title:"成功",
                message:res.message,
                type:'success'
              })
              this.paramValue = ''
              this.saveFlag = false
              this.update()
            }else{
              this.$notify.error({
                title: '提示',
                message:res.message
              })
            }
          })    
      },
      // 重置
      update(){
        this.$fetch('/goods-param-query/'+this.goodId)
          .then((res) => {
            if(res.success == 'true'){
              this.paramList = res.result
            }else{
              this.paramList = []
            }
          })
      },
      save(item1,item2){
        if(item2.value == undefined || item2.value == ''){
          this.$notify.error({
            title:'提示',
            message:'属性不能为空'
          })
        }else{
          if(item2.gparam_id == undefined){
          var param = {
            goods_id:this.goodId,
            p_param_id:item1.cp_id,
            param_id:item2.cp_id,
            value:encodeURIComponent(item2.value)
          }
          this.$post('/goods-create-param',this.encode(param))
            .then((res) => {
              if(res.success == 'true'){
                this.$notify({
                  title:"成功",
                  message:res.message,
                  type:'success'
                })
                this.paramValue = ''
                this.saveFlag = false
                this.update()
              }else{
                this.$notify.error({
                  title: '提示',
                  message:res.message
                })
              }
            })
        }else{
          var param = {
            gparam_id:item2.gparam_id,
            value:encodeURIComponent(item2.value)
          }
          this.$patch('/goods-update-param',this.encode(param))
            .then((res) => {
              if(res.success == 'true'){
                this.$notify({
                  title:"成功",
                  message:res.message,
                  type:'success'
                })
                this.paramValue = ''
                this.saveFlag = false
                this.update()
              }else{
                this.$notify.error({
                  title: '提示',
                  message:res.message
                })
              }
            }) 
        }
        }
        
      }
    },
    computed:{
      vuex(){
        return this.$store.state.goodAttribute
      },
      goodId(){
        return this.$store.state.goodId
      },
      bodyHeight(){
        return this.$store.state.bodyHeight
      },
      goodCate(){
        return this.$store.state.goodCate
      }
    },
    created(){
      this.$fetch('/goods-param-query/'+this.goodId)
        .then((res) => {
          if(res.success == 'true'){
            this.paramList = res.result
          }else{
            this.paramList = []
          }
        })
    }
  }
</script>

<style scoped lang='less'>
      .goodAttribute{
          .dataSources{
                width: 100%;
                height: 40px;
                line-height: 40px;
                vertical-align: middle;
                padding-left: 20px;
                .inputURL{
                  width: 300px;
                  height: 28px;
                  margin: 0 10px 0 10px;
                  input{
                      height: 28px;
                  }
                }
                .dataBut{
                  color: white;
                  border:1px solid transparent;
                  height: 30px;
                }
                .dataFrom{
                  width: 120px;
                }
          }
          .feature{
              margin-top: 5px;
              overflow: auto;
              >h3{
                
                height: 32px;
                line-height: 32px;
                border-bottom: 1px solid #e1e1e1;
                background-color: #eeeeee;
                text-align: left;
                padding: 0 20px;
              }
              .featureArea{
                width: 600px;
                .width150{
                  width: 300px;
                  float: right;
                }
                p{
                  line-height: 28px;
                  margin: 5px 0;
                  padding: 0 20px;
                  span{
                    margin-left: 10px;
                  }
                  button{
                    float: right;
                    margin-left: 10px;
                  }
                  el-inout{
                    float: right;
                  }
                }
            p:hover{
              background-color: #62a4da;
              color: white;
            }
            .inputBox1{
              height: 60px;
              line-height: 60px;
              background-color: #d4d4d4;
              display: none;
              .width100{
                width: 100px;
              }
              >span{
                margin-left: 20px;
              }
              .save{
                margin-left: 20px;
              }
              label{
                margin-left: 20px;
              }
            }
            .inputBox{
              height: 60px;
              line-height: 60px;
              background-color: #d4d4d4;
              .width100{
                width: 100px;
              }
              >span{
                margin-left: 20px;
              }
              .save{
                margin-left: 20px;
              }
            }
	        }
            }
          
      }
      .successBox{
          position: fixed;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: 2;
          .successSave{
            width: 400px;
            height: 160px;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translateX(-50%) translateY(-50%);
            background-color: white;
            h3{
              width: 100%;
              height: 40px;
              background-color: #eeeeee;
              text-align: center;
              line-height: 40px;
              font-size: 16px;
            }
            p{
              width: 100%;
              padding-left: 100px;
              font-size: 14px;
              line-height: 30px;
              span{
                display: inline-block;
                width: 60px;
              }
            }
            button{
              margin-left: 90px;
              margin-top: 10px;
            }
          }
      }
</style>

