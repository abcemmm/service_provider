<template>
  <div class="goodPic shadow_down white" v-bind:style="'height:'+(bodyHeight-183)+'px'">
      <el-alert
        title="为了更好的展示产品，主图和详情图至少各三张"
        show-icon
        center
        effect="dark"
        type="warning"
        :closable="false">
      </el-alert>
      <div class="picList">
        <ul>
          <li v-for="(item,index) in tableData" :key="index">
            <img :src="change(item.img_url)" @click="handleClick(item)">
            <p>{{item.type == 0 ? '主图' : '详情图'}}</p>
            <span @click="del(item)"  v-if='service_id == company_id || company_id == 8080' >×</span>
            <button :class="item.is_default == 1 ? 'isDefault' : 'noDefault'" @click="put(item)" :disabled="item.is_default == 1 ? true : false" v-if="(item.type == 0 &&  service_id == company_id ) || (company_id == 8080) ? true : false ">{{item.is_default == 1 ? '默认✔' : '设为默认'}}</button>
          </li>
          <li class="add" @click="addNew" v-if='service_id == company_id  || company_id == 8080'>
            新增图片+
          </li>
          <div class="clear"></div>
        </ul>
      </div>
      <div class="darkBox" v-if="showFlag">
          <div v-drag class="loadPic" v-if="loadFlag">
            <form id="form" name="form">
                <input type="hidden" v-bind:value='goodId' name="goods_id">
                <input type="hidden" v-bind:value='radio' name="type">
                <input type="hidden" value="0" name="belong">             
                <input type="file" multiple  id="input" name="img_url[]">
                <input type="button" name="b1" value="提交" @click="fsubmit">
            </form>
            <p>图片类型：
                <el-radio v-model="radio" label="0">主图(800*800)</el-radio>
                <el-radio v-model="radio" label="1">详情图(宽度：800)</el-radio>
            </p>
            <span @click="hide">×</span>
            <input type="button" value="取消" @click="hide" class="inputHide">
          </div>
          <div class="showPic" v-if="picFlag" @click="hide2">
            <img :src="src">
          </div>
      </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {
		service_id:sessionStorage.getItem('service_id'),
		company_id:'',
        file:'',
        radio: '0',
        src:'',
        tableData:[],
        showFlag:false,
        loadFlag:false,
        picFlag:false,
      };
    },
    methods: {
        // 上传图片
        fsubmit() {
			
			var file = document.getElementById("input").value;
			if(file == ""){ 
				this.$notify.error({
					message:'请选择图片'
				})
				return false; 
			} 
			
            var form = document.getElementById("form");
            var fd = new FormData(form);
            const loading = this.$loading({
            	lock:true,
            	text:'loading',
            	spinner:"el-icon-loading",
            	background:"rgba(0,0,0,0.7)"
            })
			
            // var files = document.getElementById("input").files;
            // for(var i=0; i< files.length; i++){
            //     fd.append('img_url['+(i)+']', files[i]);
            // }
			
            // axios.defaults.baseURL = this.$store.state.baseUrls;
            this.$posts('/api/pcadmin/img/goods/create',fd)
                .then((res) => {
                    if(res.success == 'true'){
                        this.$notify({
                            title:'成功',
                            message:res.message,
                            type:'success',
                            duration:1000
                        })

//                      this.update()
                        this.$fetch('/goods-img-list/'+this.goodId)
					              .then((res) => {
					                  if(res.success == 'true'){
					                    this.tableData = res.result
					                    loading.close()
					                  }else{
					                    this.tableData = []
					                    loading.close()
					                  }
					              })
                        
                        this.showFlag = false
                        this.loadFlag = false
                    }else{
                       this.$notify.error({
                            title:'提示',
                            message:res.message,
                            duration:1000
                        }) 
                        loading.close()
                    }
                })
                .catch(error => {
                	this.$notify.error({
	                    title:'提示',
	                    message:"图片不符合大小 或服务器出现异常",
	                    duration:1000
	                }) 
                	 loading.close()
                })
        },
        // 查看图片
        handleClick(row) {
            this.showFlag = true
            this.picFlag = true
            // 判断是否为url
            var patt = /^(http:\/\/)+([A-Za-z0-9-~\/\.])+$/;
            if(!patt.test(row.img_url)){
                this.src = row.img_url;
            }else{
                this.src = row.img_url;
            }
        },
        update(){
            this.$fetch('/goods-img-list/'+this.goodId)
              .then((res) => {
                  if(res.success == 'true'){
                    this.tableData = res.result
                  }else{
                    this.tableData = []
                  }
              })
        },
        change(row){
             var patt = /^(http:\/\/)+([A-Za-z0-9-~\/\.])+$/;
            if(!patt.test(row)){
                return row;
            }else{
                return row;
            }
        },
        del(row){
          this.$confirm('是否删除?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            var del = {
              goods_id:this.goodId,
              gimg_id:row.gimg_id
            }
            this.$posts('api/pcadmin/img/goods/del',this.encode(del))
              .then((res) => {
                  if(res.success == 'true'){
                    this.$notify({
                      title:'成功',
                      message:res.message,
                      type:'success',
                      duration:400
                    })
                    this.update()
                  }else{
                    this.$notify.error({
                      title:'提示',
                      message:res.message,
                      duration:400
                    })
                  }
              })
          }).catch(() => {
            this.$message({
              type: 'info',
              message: '已取消删除'
            });          
          });
        },
        put(row){
          this.$confirm('是否设为默认图?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            var del = {
              goods_id:this.goodId,
              gimg_id:row.gimg_id
            }
            this.$post('/goods-img-is-default',this.encode(del))
              .then((res) => {
                  if(res.success == 'true'){
                    this.$notify({
                      title:'成功',
                      message:res.message,
                      type:'success',
                      duration:400
                    })
                    this.update()
                  }else{
                    this.$notify.error({
                      title:'提示',
                      message:res.message,
                      duration:400
                    })
                  }
              })
          }).catch(() => {
            this.$message({
              type: 'info',
              message: '已取消设置'
            });          
          });
        },
        addNew(){
          this.showFlag = true
          this.loadFlag = true
          
        },
        hide(){
          this.showFlag = false
          this.loadFlag = false
        },
        hide2(){
          this.showFlag = false
          this.picFlag = false
        }
    },
    	
    created(){
        this.$fetch('/goods-img-list/'+this.goodId)
            .then((res) => {
                if(res.success == 'true'){
                   this.tableData = res.result
                }else{
                   this.tableData = []
                }
            })
		this.company_id = this.$route.params.type
    },
    computed:{
        goodId(){
            return this.$store.state.goodId
        },
        baseUrls(){
            return this.$store.state.baseUrls
        },
        bodyHeight(){
            return this.$store.state.bodyHeight
        }
    },
  }
</script>

<style scoped lang='less'>
    .goodPic{
      overflow: auto;
        .rules{
          text-indent: 20px;
        }
        .bold{
          font-weight: bold;
        }
        padding: 15px 15px;
    }
    .darkBox{
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        position: fixed;
        left: 0;
        top: 0;
        z-index: 2;
        .loadPic{
          width: 600px;
          height: 300px;
          border: 1px solid #e6e6e6;
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translateX(-50%) translateY(-50%);
          background: white;
          z-index: 3;
          #form{
            input[type='file']{
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translateX(-50%) translateY(-50%);
              width:200px;
              height: 30px;
              text-align: center;
            }
            input[type='button']{
              position: absolute;
              top: 75%;
              left: 31.5%;
              transform: translateX(-50%) translateY(-50%);
              width:100px;
              height: 30px;
              background-color: #409eff;
              color: white;
              border: 1px solid #409eff;
              border-radius: 5px;
            }
          }
          p{
            width:400px;
            position: absolute;
            left: 50%;
            top: 25%;
            transform: translateX(-50%) translateY(-50%);
          }
          span{
            position: absolute;
            top: 5px;
            right: 5px;
            width: 20px;
            height: 20px;
            display: inline-block;
            font-size: 20px;
          }
          .inputHide{
                position: absolute;
                top: 75%;
                left: 61.5%;
                transform: translateX(-50%) translateY(-50%);
                width: 100px;
                height: 30px;
                background-color: #409eff;
                color: white;
                border: 1px solid #409eff;
                border-radius: 5px;
            }
          span:hover{
            cursor: pointer;
          }
        }
        .showPic{
          border: 1px solid #e6e6e6;
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translateX(-50%) translateY(-50%);
          background: white;
          z-index: 3;
          img{
            height: 100%;
            max-height: 600px;
          }
        }
    }
    
    .picList{
      margin-top: 30px;
       ul{
         list-style: none;
         li{
           width: 200px;
           height: 200px;
           float: left;
           margin: 0 20px 20px 0; 
           position: relative;
           img{
             width: 100%;
             height: 90%;
           }
           p{
             text-align: center;
             font-size: 16px;
             font-weight: bold;
           }
           span{
             display: inline-block;
             width: 20px;
             height:20px;
             background: white;
             position: absolute;
             top: 0px;
             right:0px;
             text-align: center;
             line-height: 20px;
             border: 1px solid black;
           }
           button{
             display: inline-block;
             width: 60px;
             height:20px;
             background: white;
             position: absolute;
             bottom: 20px;
             left:0px;
             text-align: center;
             line-height: 20px;
             border: 1px solid black;
           }
           .isDefault{
              background: #409eff ;
              color: white;
              border: #409eff;
            }
            .noDefault{
              background: white;
              color: black;
            }
           span:hover{
             cursor: pointer;
           }
           button:hover{
             cursor: pointer;
           }
         }
         .add{
           color: #409eff;
           font-size: 20px;
           border: 2px solid #409eff;
           text-align: center;
           border-radius: 5px;
           line-height: 200px;
           font-weight: bolder;
         }
         .add:hover{
           cursor: pointer;
         }
       }
       .clear{
         clear: both;
         overflow: hidden;
       }
    }
</style>
