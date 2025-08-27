<template>
  <div class="goodSKU">
      <div class="goodinfor shadow_down white"  v-if="$route.params.type == service_id" >
        <el-select v-model="value" size="mini" class="typeInput">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
          <el-input size="mini" class="textInput" v-model="text"></el-input>
          <el-select v-model="value2" size="mini" class="typeInput">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
          <el-input size="mini" class="textInput" v-model="text2"></el-input>
                售价：
          <el-input size="mini" class="priceInput" v-model="price"></el-input>
               进价：
          <el-input size="mini" class="priceInput" v-model="cost"></el-input>
          <el-button type="success" icon="el-icon-plus" size="mini" class="addBut" @click="addOne">新增</el-button>
      </div>
      <div class="childList shadow" v-bind:style="'height:'+(bodyHeight-228)+'px'">
          <el-table
            :data="tableData"
            stripe
            :max-height="bodyHeight - 228"
            size='mini'
            style="width: 100%">
            <el-table-column
              prop="sku"
              label="编号"
              align="center"
              min-width="100">
              <template slot-scope="scope">
                  <el-button type="text" size="mini" @click="checkGood(scope.row)">{{ scope.row.sku }}</el-button>
              </template>
            </el-table-column>
            <el-table-column
              prop="goods_name"
              align="center"
              label="名称"
              min-width="300">
            </el-table-column>
            <el-table-column 
              align="center"
              min-width="200"
              v-for="(item,index) in specList[0]" 
              :key="index"
              :label="item.name">
              <template slot-scope="scope">
                <span>{{scope.row.spec[index].value}}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="cost_price"
              align="center"
              min-width="150"
              label="进价">
            </el-table-column>
            <el-table-column
              prop="shop_price"
              min-width="150"
              align="center"
              label="售价">
            </el-table-column>
            <el-table-column
              align="center"
              min-width="100"
              label="上架">
              <template slot-scope="scope">
                  <el-button v-if="$route.params.type == service_id || $route.params.type == 8080" size="mini" @click="changePut(scope.row)" :type="scope.row.is_put == 1 ? 'success' : 'primary'" >{{ scope.row.is_put == 1 ? '上架' : '下架'}}</el-button>
              </template>
            </el-table-column>
          </el-table>          
      </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {
		service_id:sessionStorage.getItem('service_id'),
        cost:'',
        price:'',
        text:'',
        text2:'',
        options: [{
          value: '颜色',
          label: '颜色'
        }, {
          value: '尺寸',
          label: '尺寸'
        }, {
          value: '停售',
          label: '停售'
        }, {
          value: '版本',
          label: '版本'
        }, {
          value: '配置',
          label: '配置'
        }, {
          value: '系列',
          label: '系列'
        }, {
          value: '规格',
          label: '规格'
        }, {
          value: '---',
          label: '---'
        }],
        value: '',
        value2:'',
        tableData: [],
        specList:[],
      }
    },
    methods:{
      // 添加母商品信息
      addOne(){
        if(this.value == ''){
            this.$notify.error({
                title: '提示',
                message: '请选择参数类型'
            });
        }else{
            var spec = ''
            if(this.value != '' && this.value2 == ''){
                spec = '{'+'"'+this.value+'"'+':'+'"'+encodeURIComponent(this.text)+'"'+'}'
            }else if(this.value != '' && this.value2 != ''){
                spec = '{'+'"'+this.value+'"'+':'+'"'+encodeURIComponent(this.text)+'"'+','+'"'+this.value2+'"'+':'+'"'+encodeURIComponent(this.text2)+'"'+'}'
            }
            var add = {
                pid:this.goodId,
                spec:spec,
                shop_price:this.trim(this.price),
                cost_price:this.trim(this.cost)
            }
            this.$post('/goods-create-mother',this.encode(add))
                .then((res) => {
                    if(res.success == 'true'){
                        this.$notify({
                            title:'成功',
                            message:res.message,
                            type:'success'
                        })
                        this.update()
                        this.value = ''
                        this.value = ''
                        this.text = ''
                        this.text2 = ''
                        this.coest = ''
                        this.price = ''
                    }
                })
            }
      },
      update(){
            this.specList = []
            this.$fetch('/goods-sku-query/'+this.goodType+'/'+this.goodId)
                .then((res) => {
                    if(res.success == 'true'){
                    this.tableData = res.result
                    for(var i=0;i<this.tableData.length;i++){
                        this.specList.push(this.tableData[i].spec)
                    }
                    }else{
                    this.tableData = []
                    }
                })
            this.$fetch('/goods-basic-query/'+this.goodId)
                .then((res) => {
                    if(res.success == 'true'){
                    this.cost = res.result.cost_price
                    this.price = res.result.shop_price
                    }else{
                    this.cost = ''
                    this.price = ''
                    }
                })
      },
      changePut(row){
        var put = {
          goods_id:row.goods_id,
          is_put:row.is_put == 1 ? 0 : 1
        }
        this.$patch('/goods-is-put',this.encode(put))
            .then((res) => {
                if(res.success == 'true'){
                    this.$notify({
                      title: '成功',
                      message: res.message,
                      type: 'success'
                    });
                    this.update()
                }else{
                    this.$notify.error({
                      title:'提示',
                      message:res.message
                    })
                }
                
            })
      },
      checkGood(row){
          const sku = row.sku
            const id = row.goods_id
            var flag = false;
             var route = []
            route = JSON.parse(JSON.stringify(this.vuexRoute))
            if(this.vuexPages.length == 0){
                this.$store.commit('addPage',{n:'商品信息'+sku,u:'/checkGoods/'+id,r:route})
                this.$router.push({path:'/checkGoods/'+id})                              
            }else{
                for(var i=0;i<this.vuexPages.length;i++){
                    if('商品信息'+sku == this.vuexPages[i].n){
                        flag = true;
                        this.$router.push({path:'/checkGoods/'+id})               
                    }
                }
                if(flag == false){
                    if(this.vuexPages.length == 10){
                        this.$notify({
                            title: '提示',
                            message: '当前已打开10个窗口',
                            type: 'warning'
                        });
                        this.$router.push(this.vuexPages[this.vuexPages.length-1].u)
                        this.$store.commit('clearRoute',this.vuexPages[this.vuexPages.length-1].r)

                    }else{
                        this.$store.commit('addPage',{n:'商品信息'+sku,u:'/checkGoods/'+id,r:route})
                        this.$router.push({path:'/checkGoods/'+id})          
                    }
                }
            }
      }
    },
    created(){
        this.specList = []
        this.$fetch('/goods-sku-query/'+this.goodType+'/'+this.goodId)
            .then((res) => {
                if(res.success == 'true'){
                   this.tableData = res.result
                   for(var i=0;i<this.tableData.length;i++){
                      this.specList.push(this.tableData[i].spec)
                   }
                }else{
                   this.tableData = []
                }
            })
        this.$fetch('/goods-basic-query/'+this.goodId)
            .then((res) => {
                if(res.success == 'true'){
                   this.cost = res.result.cost_price
                   this.price = res.result.shop_price
                }else{
                   this.cost = ''
                   this.price = ''
                }
            })
    },
    computed:{
        goodId(){
            return this.$store.state.goodId
        },
        bodyHeight(){
            return this.$store.state.bodyHeight
        },
        goodType(){
            return this.$store.state.goodType
        },
        vuexPages:function(){
            return this.$store.state.pages
        },
        vuexRoute(){
            return this.$store.state.route
        },
    },
  }
</script>

<style scoped lang='less'>
    .goodinfor{
      width: 100%;
      height: 40px;
      line-height: 40px;
      padding-left: 20px;
      .typeInput{
        width: 100px;
      }
      .textInput{
        width: 100px;
        margin-right: 30px;
      }
      .priceInput{
        width: 100px;
      }
      .addBut{
        margin-left: 10px;
      }
    }
    .childList{
        margin-top: 5px;
        .el-table_1_column_1{
          padding: 0;
        }
    }
</style>

