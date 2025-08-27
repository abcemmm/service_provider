<template>
	<div class="customer main-back" v-bind:style="'height:'+(bodyHeight-82)+'px'">
		<div class="customerInfor shadow" v-bind:style="'height:'+(bodyHeight-102)+'px'">
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm" :inline="true" size='mini' style="width:800px;position:relative">
            <el-form-item label="客户编号：" v-if="false">
                <el-input v-model="ruleForm.num" class="width250" disabled="disabled"></el-input>
            </el-form-item>
            <el-form-item label="建档日期：" v-if="false">
                <el-date-picker
                v-model="ruleForm.buildDate"
                type="date"
                placeholder="选择日期："
                class="width250">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="客户全称：" prop='allName'>
                <el-input v-model="ruleForm.allName" class="width250"></el-input>
            </el-form-item>
            <el-form-item label="客户简称：" prop='shortName'>
                <el-input v-model="ruleForm.shortName" class="width250"></el-input>
            </el-form-item>
            <el-form-item label="公司人数：" prop='perNum'>
                <el-input v-model="ruleForm.perNum" class="width250"></el-input>
            </el-form-item>
            <el-form-item label="客户类型：" prop='type'>
                <el-select v-model="ruleForm.type" placeholder="请选择" class="width250">
                    <el-option label="国企" value="1"></el-option>
                    <el-option label="民企" value="2"></el-option>
                    <el-option label="外企" value="3"></el-option>
                    <el-option label="政府" value="4"></el-option>
                    <el-option label="军队" value="5"></el-option>
                    <el-option label="院校" value="6"></el-option>
                    <el-option label="医疗" value="7"></el-option>
                    <el-option label="金融" value="8"></el-option>
                    <el-option label="政府采购" value="9"></el-option>
                    <el-option label="批发" value="10"></el-option>
                    <el-option label="图文" value="11"></el-option>
                    <el-option label="租赁" value="12"></el-option>
                    <el-option label="其他" value="13"></el-option>
                    <el-option label="央企" value="14"></el-option>
                    <el-option label="央采" value="15"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="客户状态：" prop="status">
                <el-select v-model="ruleForm.status" placeholder="请选择"  class="width250">
                    <el-option label="潜在客户" value="1"></el-option>
                    <el-option label="正式客户" value="2"></el-option>
                    <el-option label="掉落客户" value="3"></el-option>
                    <el-option label="丢弃客户" value="4"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="客户属性：" prop="attribute">
                <el-select v-model="ruleForm.attribute" placeholder="请选择"  class="width250">
                    <el-option label="标准客户" value="标准客户"></el-option>
                    <el-option label="分子公司" value="分子公司"></el-option>
                    <el-option label="服务商" value="服务商"></el-option>
                    <el-option label="供应商" value="供应商"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="客户组类型：" prop="is_open_group">
                <el-select placeholder="请选择" v-model="ruleForm.is_open_group" class="width250" @change="changeGroup">
                    <el-option label="不开启" value="0"></el-option>
                    <el-option label="加入客户组" value="1"></el-option>
                    <el-option label="成为客户组" value="2"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="客户组：" v-if="ruleForm.is_open_group == 1 ? true : false">
                <el-select placeholder="请选择要加入的客户组" v-model="ruleForm.pid" class="width250" filterable>
                    <el-option
                    v-for="item in returnCustomer"
                    :key="item.customer_id"
                    :label="item.full_name"
                    :value="item.customer_id">
                    </el-option>
                </el-select>
            </el-form-item>
            <br>
            <el-form-item label="公司地址：">
                <el-select v-model="province" placeholder="请选择">
                    <el-option
                    v-for="(item,index) in options"
                    :key="index"
                    :label="item.name"
                    :value="item.address_id"
                    >
                    </el-option>
                </el-select>
                <el-select v-model="city" placeholder="请选择" v-show="cityFlag">
                    <el-option
                    v-for="(item,index) in options2"
                    :key="index"
                    :label="item.name"
                    :value="item.address_id"
                    >
                    </el-option>
                </el-select>
                <el-select v-model="district" placeholder="请选择" v-show="districtFlag">
                    <el-option
                    v-for="(item,index) in options3"
                    :key="index"
                    :label="item.name"
                    :value="item.address_id"
                    >
                    </el-option>
                </el-select>
            </el-form-item>
            <br>
            <el-form-item prop="address" label=" ">
                <el-input v-model="ruleForm.address" placeholder="街道、门牌号、房间号" class="width355"></el-input>
            </el-form-item>
            <el-form-item label="邮政编码：">
                <el-input v-model="ruleForm.zip" class="width250"></el-input>
            </el-form-item>
            <el-form-item  label="手机固话：" prop="tel">
                <el-input v-model="ruleForm.tel" class="width250"></el-input>
            </el-form-item>
            <el-form-item  label="传真：">
                <el-input v-model="ruleForm.fax" class="width250"></el-input>
            </el-form-item>
            <el-form-item  label="网址：">
                <el-input v-model="ruleForm.web" class="width250"></el-input>
            </el-form-item>
            <el-form-item style="margin-left:150px">
                <el-button type="primary" @click="submitForm('ruleForm')">保存</el-button>
                <el-button @click="clear" type="primary">重置</el-button>
            </el-form-item>
        </el-form>
        <div class="promptBox" v-if="promptFlag">
            <div class="prompt">
                <h3>提示</h3>
                <p>确定要保存客户基本信息么？</p>
                <div class="buts">
                <el-button type="primary" size="mini" @click="surePrompt">确定</el-button>
                <el-button type="primary" size="mini" @click="cancelPrompt">取消</el-button>
                </div>
            </div>
        </div>
    </div>
	</div>
    
</template>

<script>
// import { provinceAndCityData, regionData, provinceAndCityDataPlus, regionDataPlus, CodeToText, TextToCode } from 'element-china-area-data'
export default {
  data(){
    return{
    //   options: regionData,
      options2:[],
      options3:[],
      rules:{
        allName: [
          { required: true, message: '请输入客户全称', trigger: 'blur' }
        ],
        shortName: [
          { required: true, message: '请输入客户简称', trigger: 'blur' }
        ],
        perNum: [
          { required: true, message: '请输入公司人数', trigger: 'blur' }
        ],
        address: [
          { required: true, message: '请输入详细地址', trigger: 'blur' }
        ],
        tel: [
          { required: true, message: '请输入手机固话', trigger: 'blur' },
          { pattern: /^[\d-\(\)\（\）\s]*$/, message: '目前只支持中国大陆的手机号码' }
        ],
        type: [
          { required: true, message: '请选择客户类别', trigger: 'change' }
        ],
        status: [
          { required: true, message: '请选择客户状态', trigger: 'change' }
        ],
        attribute: [
          { required: true, message: '请选择客户属性', trigger: 'change' }
        ],
        is_open_group: [
          { required: true, message: '请选择客户组类型', trigger: 'change' }
        ],
        selected: [
          { required: true, message: '请输入省、市、区', trigger: 'blur' }
        ],
      },
      promptFlag:false,
      province:'',
      city:0,
      district:0,
      cityFlag:false,
      districtFlag:false,
      provinceName:'',
      cityName:'',
      districtName:'',
      admin:''
    }
  },
  methods: {
      changeGroup(){
          if(this.ruleForm.is_open_group == 1){
              this.ruleForm.pid = ''
          }else{
              this.ruleForm.pid = ''
          }
      },
    // 选择省市区
      handleChange (value) {
        var area = '',
            area2 = ''
        for(var i=0;i<value.length;i++){
          area += CodeToText[value[i]];
          area2 += CodeToText[value[i]]+'/'
        }
        area2 = area2.substring(0,area2.length-1)
        this.ruleForm.selected = area
        this.ruleForm.areaList = area2
      },
      // 点击保存
      submitForm(formName) {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            this.promptFlag = true
          } else {
            return false;
          }
        });
      },
      // 取消保存
      cancelPrompt(){
        this.promptFlag = false
        // this.reset()
      },
      // 确认保存
      surePrompt(){
        var customer = {
            register_type:1,
            customer_attr:1,
            full_name:this.trim(this.ruleForm.allName),
            short_name:this.trim(this.ruleForm.shortName),
            employee_num:this.trim(this.ruleForm.perNum),
            customer_type:this.ruleForm.type,
            customer_state:this.ruleForm.status,
            area_id:this.province+'/'+this.city+'/'+this.district,
            area_name:this.provinceName+'/'+this.cityName+'/'+this.districtName,
            address:this.ruleForm.selected + this.trim(this.ruleForm.address),
            phone:this.trim(this.ruleForm.tel),
            disabled:false,
            street:this.trim(this.ruleForm.address),
            fax:this.trim(this.ruleForm.fax),
            website:this.trim(this.ruleForm.web),
            zipcode:this.trim(this.ruleForm.zip),
            customer_attribute:this.ruleForm.attribute,
            is_open_group:this.ruleForm.is_open_group,
            pid:this.ruleForm.pid
        }
//     
            //新建基本信息
            console.log(customer);
            this.$post('/customer-basic-create',this.encode(customer))
                .then((res) => {
                    console.log(res);
                    if(res.success == 'true'){
                        this.$notify({
                            title: '成功',
                            message: res.message,
                            type: 'success',
                        });
                        this.promptFlag = false
                        this.reset()
                        this.$router.push({path:'/browseCustomer/browseInfor'})
                        this.$store.commit('addCustomerId',res.result.customer_id)
                        this.$store.commit('addCustomerName',res.result.full_name)
                        this.$store.commit('addCustomerNum',res.result.customer_num) 
                    }else if(res.success == 'false') {
                        this.$notify.error({
                                title: '新建客户已存在',
                                message: res.message    
                            });
                    }
  
                })
      },
      reset(){
        var reset = {
            num:'',
            buildDate:'',
            allName:'',
            shortName:'',
            perNum:'',
            type:'',
            status:'',
            selectedOptions:[],
            selected:'',
            address:'',
            zip:'',
            tel:'',
            fax:'',
            web:'',
            areaList:'',
            is_open_group:'0',
            pid:'',
          }
        this.$store.commit("clearCusInfor",reset)

        
      },
      clear(){
        this.reset()
      },
    },
    computed:{
      ruleForm(){
        return this.$store.state.customerInfor.ruleForm
      },
      customerId(){
        return this.$store.state.customerId
      },
      customerNum(){
        return this.$store.state.customerNum
      },
      vuexPages:function(){
        return this.$store.state.pages
      },
      vuexRoute(){
		return this.$store.state.route
	  },
	  bodyHeight(){
		return this.$store.state.bodyHeight
	  }
    },
    created(){
        this.$fetch('/address')
            .then((res) => {
                this.options = res.result
        })
        var keywords = {
            is_pid: 1,
            type: "all",
            customer_attr: 1,
        };
        this.$post("/customer-list",this.encode(keywords)).then(res => {
            if (res.success == 'true') {
                this.returnCustomer = res.result.info;
            } else {
                this.returnCustomer = [];
            }
        });
        this.admin = window.localStorage.getItem("is_admin");
    },
    watch:{
        province(newVal,oldVal){
            this.districtFlag = false
            this.city = ''
            for(var i=0;i<this.options.length;i++){
                if(this.options[i].address_id == newVal){
                    if(this.options[i].children == null){
                        this.cityFlag = false
                        this.districtFlag = false
                        this.cityName = ' '
                        this.districtName = ' '
                        this.city = 0
                        this.district = 0
                        this.provinceName = this.options[i].name
                    }else{
                        this.options2 = this.options[i].children
                        this.provinceName = this.options[i].name
                        this.cityFlag = true
                    }
                }
            }
        },
        city(newVal,oldVal){
            this.district = ''
            for(var i=0;i<this.options2.length;i++){
                if(this.options2[i].address_id == newVal){
                    if(this.options2[i].children == null){
                        this.districtFlag = false
                        this.districtName = ' '
                        this.district = 0
                        this.cityName = this.options2[i].name
                    }else{
                        this.options3 = this.options2[i].children
                        this.cityName = this.options2[i].name
                        this.districtFlag = true
                    }
                }
            }
        },
        district(newVal,oldVal){
            for(var i=0;i<this.options3.length;i++){
                if(this.options3[i].address_id == newVal){
                    this.districtName = this.options3[i].name
                }
            }
        },
        '$route'(from,to){
            var reset = {
                num:'',
                buildDate:'',
                allName:'',
                shortName:'',
                perNum:'',
                type:'',
                status:'',
                selectedOptions:[],
                selected:'',
                address:'',
                zip:'',
                tel:'',
                fax:'',
                web:'',
                areaList:'',
                is_open_group:'0',
                pid:''
            }
            this.$store.commit("clearCusInfor",reset)
            }
    }
  }
</script>

<style scoped lang='less'>
	.customer{
        padding: 10px;
	}
    .customerInfor{
        padding: 10px;
        overflow: auto;        
        .width250{
            width: 250px;
        }
        .width195{
            width: 195px;
        }
        .width355{
            width: 355px;
        }
    }
    .promptBox{
        width: 100%;
        height: 100%;
        position: fixed;
        left: 0;
        top: 0;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: 2;
        .prompt{
            width: 404px;
            height: 156px;
            position: absolute;
            left:50%;
            top: 50%;
            transform: translateX(-50%) translateY(-50%);
            background-color: white;
            h3{
                height: 40px;
                line-height:40px;
                background-color: #eeeeee;
                text-align: center;
                font-size: 16px;
            }
            p{
                height: 70px;
                line-height: 70px;
                text-align: center;
                font-size: 14px;
                border-bottom: 3px solid #d9d9d9;
            }
            .buts{
                padding: 0 135px;
                margin-top: 10px;
            }
        }
    }
    .customerList {
        position: absolute;
        left: 463px;
        top: 226px;
        z-index: 2;
        ul {
            list-style: none;
            border: 1px solid #eaeaea;
            max-height: 502px;
            overflow: hidden;
            li {
                width: 350px;
                height: 25px;
                line-height: 25px;
                text-indent: 10px;
                background-color: white;
                overflow: hidden;
                font-size: 14px;
            }
            li:hover {
                background-color: #409eff;
                color: white;
            }
        }
    }
</style>


