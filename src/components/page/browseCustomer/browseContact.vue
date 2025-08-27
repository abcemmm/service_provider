<template>
    <div class="customerContact white">
        <div class="left shadow" v-bind:style="'height:'+(bodyHeight-187)+'px'">
            <h3>部门管理</h3>
            <div class="departmentInfor">
                <span>当前部门：</span><b>{{department}}</b><br>
                <span>部门更名：</span><el-input v-model="changeName" size="mini" class="width100"></el-input><el-button size="mini" icon="el-icon-edit-outline" @click="modSection">修改</el-button><br>
                <span>添加子部门：</span><el-input v-model="addChild" size="mini" class="width100"></el-input><el-button size="mini" icon="el-icon-tickets" @click="createSection">保存</el-button><br>
                <span>查找部门：</span><el-input v-model="search" size="mini" class="width100"></el-input>
            </div>
            <p><el-button size="mini" type="info" icon="el-icon-tickets" @click="delSection">删除</el-button></p>
            <div class="departmentList">
                <el-input
                placeholder="输入关键字进行过滤"
                v-model="filterText"
                size="mini">
                </el-input>
                <p @click="clickName"><i></i>{{customerName}}</p>
                <el-tree :data="type" :props="defaultProps" @node-click="handleNodeClick" :accordion="true" :filter-node-method="filterNode" ref="tree2"></el-tree>
            </div>
        </div>
        <div class="right shadow" v-bind:style="{ width: rightWidth + 144 + 'px',height:(bodyHeight-187)+'px' }">
            <div class="contact">
                <span>联系人：</span>
                <el-button size="mini" icon="el-icon-plus" @click="showAdd" type="success">新建</el-button>
                <el-button size="mini" icon="el-icon-edit" @click="showMod" type="warning">编辑</el-button>
                <el-button size="mini" icon="el-icon-delete" @click="showDel" type="danger">删除</el-button>
                <el-button size="mini" icon="el-icon-edit" @click="manageAddress" type="info">管理地址</el-button>                
                <el-input v-model="name" size="mini" class="width110" placeholder="联系人姓名"></el-input>
                <el-button size="mini" icon="el-icon-search" @click="find" type="primary">查询</el-button>
            </div>
            <div class="form">
                <el-table
                    ref="singleTable"
                    :data="tableData"
                    :max-height="bodyHeight - 265"
                    highlight-current-row
                    @current-change="handleCurrentChange"
                    border
                    style="width: 100%"
                    size='mini'>
                    <el-table-column
                    property="employee_num"
                    label="序号"
                    width="80">
                    </el-table-column>
                    <el-table-column
                    property="username"
                    label="真实姓名"
                    width="90">
                    </el-table-column>
                    <el-table-column
                    property="account"
                    label="工号"
                    width="100">
                    <template slot-scope="scope">
                        <span>{{ scope.row.account == 'null' ? '' : scope.row.account == null ? '' : scope.row.account }}</span>
                    </template>
                    </el-table-column>
                    <el-table-column
                    property="mobile_phone"
                    label="手机号"
                    width="130">
                    </el-table-column>
                    <el-table-column
                    property="tel_phone"
                    label="电话"
                    width="130">
                    </el-table-column><el-table-column
                    property="area[0]"
                    label="省"
                    width="60">
                    </el-table-column><el-table-column
                    property="area[1]"
                    label="市"
                    width="60">
                    </el-table-column><el-table-column
                    property="area[2]"
                    label="区县"
                    width="60">
                    </el-table-column>
                    <el-table-column
                    property="address"
                    label="地址"
                    width="350">
                    </el-table-column>
                    <el-table-column
                    property="linkman"
                    label="主联系人"
                    width="90">
                    <template slot-scope="scope">
                        <span>{{ scope.row.main_contact == 0 ? '否' : '是' }}</span>
                    </template>
                    </el-table-column>
                    <el-table-column
                    property="no_check"
                    label="下单特权（无需审核）"
                    width="170">
                    <template slot-scope="scope">
                        <span>{{ scope.row.no_check == 1 ? '是' : '否' }}</span>
                    </template>
                    </el-table-column>
                    <el-table-column
                    property="disabled"
                    label="是否禁用"
                    width="80">
                    <template slot-scope="scope">
                        <span>{{ scope.row.disabled == 'false' ? '否' : '是' }}</span>
                    </template>
                    </el-table-column>
                    <el-table-column
                    property="outline_order"
                    label="是否启用网络订单"
                    width="130">
                    <template slot-scope="scope">
                        <span>{{ scope.row.outline_order == 1 ? '是' : '否' }}</span>
                    </template>
                    </el-table-column>
                    <el-table-column
                    property="role"
                    label="用户角色"
                    width="120"
                    :formatter="formatType">
                    </el-table-column>
                    <el-table-column label="支付方式" prop="is_company_purchase" width="120" fixed="right">
                      <template slot-scope="scope">
                        <el-button 
                          size="mini"
                          v-bind:type="scope.row.is_company_purchase == 0 ? 'primary' : 'success'"
                          @click="payment(scope.row)"
                          >{{scope.row.is_company_purchase == 0 ? '个人支付':'企业支付'}}</el-button>
                      </template>
                    </el-table-column>
                    <el-table-column
                    property="no_check"
                    label="添加时间"
                    width="130">
                    <template slot-scope="scope">
                        <span>{{ timestampToTime(scope.row.add_date) }}</span>
                    </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="pagings">
                <el-pagination
                    @size-change="handleSizeChange"
                    @current-change="handleCurrentChange1"
                    :current-page="currentPage"
                    :page-sizes="[20,50,100]"
                    :page-size="pagesize"
                    layout="total, sizes, prev, pager, next, jumper"
                    :total="total">
                </el-pagination>
            </div>
        </div>
        <div style="clear:both"></div>
        <div class="addContact" v-if="addFlag" @click="hideTree2">
            <div v-drag class="add" v-if="newFlag">
                <h3>{{title}}<span @click="hideAdd">×</span></h3>
                <div class="password">
                        <span>重置密码：</span>
                        <el-input size="mini" v-model="ruleForm.password" class="input-with-select width330" :disabled="title == '新建'? true: false" type="password">
                            <el-button slot="append" @click="resetPass">修改</el-button>
                        </el-input>
                </div>
                <div class="addText">
                    <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="95px" class="demo-ruleForm" size='mini' :inline="true">
                        <el-form-item label="部门名称：">
                            <el-input v-model="departments" class="width80" disabled="true"></el-input>
                            <el-button type="primary" icon="el-icon-setting" v-if="title == '编辑' ? true : false" @click.stop="showTree2"></el-button>
                            <el-tree :data="type" :props="defaultProps" @node-click="handleNodeClick2" :accordion="true" class="tree2" v-if="tree2Flag"></el-tree>
                        </el-form-item>
                        <br>
                        <el-form-item label="真实姓名：" prop="username">
                            <el-input v-model="ruleForm.username" class="width110"></el-input>
                        </el-form-item>
                        <el-form-item label="用户角色：" prop="role">
                            <el-select v-model="ruleForm.role" placeholder="请选择" class="width110">
                            <el-option label="超级管理员" value="5" v-if="is_open_group == 2 ? true : false"></el-option>
                            <el-option label="系统管理员" value="1"></el-option>
                            <el-option label="部门管理员" value="2"></el-option>
                            <el-option label="财务管理员" value="3"></el-option>
                            <el-option label="普通用户" value="4"></el-option>                        
                            </el-select>
                        </el-form-item>
                        <el-form-item label="手机：" prop="mobile_phone">
                            <el-input v-model="ruleForm.mobile_phone" class="width110"></el-input>
                        </el-form-item>
                        <el-form-item label="电话：">
                            <el-input v-model="ruleForm.tel_phone" class="width110"></el-input>
                        </el-form-item>
                        <br>
                        <el-form-item label="职位：">
                            <el-input v-model="ruleForm.job" class="width110"></el-input>
                        </el-form-item>
                        <el-form-item label="工号：">
                            <el-input v-model="ruleForm.account" class="width110"></el-input>
                        </el-form-item>
                        <br>
                        <el-form-item label="公司地址：">
                            <el-select v-model="province" placeholder="请选择" class="width50">
                                <el-option
                                v-for="(item,index) in options"
                                :key="index"
                                :label="item.name"
                                :value="item.address_id"
                                >
                                </el-option>
                            </el-select>
                            <el-select v-model="city" placeholder="请选择" v-show="cityFlag" class="width50">
                                <el-option
                                v-for="(item,index) in options2"
                                :key="index"
                                :label="item.name"
                                :value="item.address_id"
                                >
                                </el-option>
                            </el-select>
                            <el-select v-model="district" placeholder="请选择" v-show="districtFlag" class="width50">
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
                        <el-form-item label="详细地址：" prop="address">
                            <el-input v-model="ruleForm.address" placeholder="必填项，街道、门牌号、房间号" class="width400">
                                <el-button slot="append" @click="useComAdd">使用公司地址</el-button>
                            </el-input>
                        </el-form-item>
                        <br>
                        <el-form-item>
                            <el-checkbox label="禁用" v-model="ruleForm.disabled"></el-checkbox>
                        </el-form-item>
                        <el-form-item>
                            <el-checkbox label="启用网络下单" v-model="ruleForm.outline_order"></el-checkbox>
                        </el-form-item>
                        <el-form-item>
                            <el-checkbox label="主联系人" v-model="ruleForm.main_contact"></el-checkbox>
                        </el-form-item>
                        <el-form-item>
                            <el-checkbox label="下单特权（无需审核）" v-model="ruleForm.no_check"></el-checkbox>
                        </el-form-item>
                        <br>
                        <el-form-item>
                            <el-button type="primary" @click="submitForm('ruleForm')" class="save">确定</el-button>
                            <el-button @click="hideAdd">取消</el-button>
                        </el-form-item>
                    </el-form>
                </div>
            </div>
            <div v-drag class="address" v-if="addressFlag">
                <h3>管理地址<span @click="hideAddress">×</span></h3>
                <div class="addressList">
                    <el-button size="mini" type="primary" icon="el-icon-plus" class="addAddress" @click="addNewAddress">新增地址</el-button>
                    <el-table
                        :data="tableData2"
                        size='mini'
                        border
                        style="width: 100%">
                        <el-table-column
                        prop="address_id"
                        label="序号">
                        </el-table-column>
                        <el-table-column
                        prop="user_name"
                        label="收货人">
                        </el-table-column>
                        <el-table-column
                        prop="phone"
                        label="手机号">
                        </el-table-column>
                        <el-table-column
                        prop="tel"
                        label="固话">
                        </el-table-column>
                        <el-table-column
                        prop="area_name"
                        label="所在地区">
                        </el-table-column>
                        <el-table-column
                        prop="street"
                        label="详细地址">
                        </el-table-column>
                        <el-table-column
                        prop="default"
                        label="是否默认">
                        <template slot-scope="scope">
                            <span>{{ scope.row.default == 1 ? '是' : '否' }}</span>
                        </template>
                        </el-table-column>
                        <el-table-column
                        label="操作">
                        <template slot-scope="scope">
                            <el-button type="text" size="small" @click="modAddress(scope.row)">编辑</el-button>
                            <el-button type="text" size="small" @click="delAddress(scope.row)">删除</el-button>
                        </template>
                        </el-table-column>
                    </el-table>
                </div>
            </div>
            <div  v-drag class="addressForm" v-if="formFlag">
                <h3>{{addressTitle}}<span @click="hideAddressForm">×</span></h3>
                <div class="formList">
                    <el-form :model="ruleForm2" :rules="rules2" ref="ruleForm2" label-width="95px" class="demo-ruleForm" size='mini' :inline="true">
                        <el-form-item label="收货人" prop="username">
                            <el-input v-model="ruleForm2.username" class="width100"></el-input>
                        </el-form-item>
                        <el-form-item label="手机：" prop="mobile_phone">
                            <el-input v-model="ruleForm2.mobile_phone" class="width100"></el-input>
                        </el-form-item>
                        <el-form-item label="固话：">
                            <el-input v-model="ruleForm2.tel_phone" class="width100"></el-input>
                        </el-form-item>
                        <br>
                        <el-form-item label="所在城市：">
                            <el-select v-model="province" placeholder="请选择" class="width50">
                                <el-option
                                v-for="(item,index) in options"
                                :key="index"
                                :label="item.name"
                                :value="item.address_id"
                                >
                                </el-option>
                            </el-select>
                            <el-select v-model="city" placeholder="请选择" v-show="cityFlag" class="width50">
                                <el-option
                                v-for="(item,index) in options2"
                                :key="index"
                                :label="item.name"
                                :value="item.address_id"
                                >
                                </el-option>
                            </el-select>
                            <el-select v-model="district" placeholder="请选择" v-show="districtFlag" class="width50">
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
                        <el-form-item label="详细地址：" prop="address">
                            <el-input v-model="ruleForm2.address" placeholder="必填项，街道、门牌号、房间号" class="width100">
                            </el-input>
                        </el-form-item>
                        <el-form-item>
                            <el-checkbox label="是否默认" v-model="ruleForm2.disabled"></el-checkbox>
                        </el-form-item>
                        <br>
                        <el-form-item>
                            <el-button type="primary" class="save" @click="saveAddress('ruleForm2')">确定</el-button>
                            <el-button @click="hideAddressForm">取消</el-button>
                        </el-form-item>
                    </el-form>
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
            filterText: '',
            changeName:'',
            addChild:'',
            search:'',
            type: [],
            areaList:'',
            title:'',
            department:'',
            departments:'',
            // publicKey:'',
            departmentId:'',
            pid:'',
			defaultProps: {
				children: 'children',
				label: 'name'
            },
            // options: regionData,
            options2:[],
            options3:[],
            tableData: [],
            tableData2:[],
            currentRow: null,
            selectedOptions:[],
            selected:"",
            ruleForm: {
                customer_id:'',
                department_id:'',
                username:'',
                role:'',
                area_id:"",
                area_name:'',
                mobile_phone:'',
                tel_phone:'',
                address:'',
                disabled:false,
                outline_order:false,
                main_contact:false,
                no_check:false,
                password:11111111,
                street:'',
                job:'',
                account:''
            },
            ruleForm2:{
                username:'',
                mobile_phone:'',
                tel_phone:'',
                address:'',
                disabled:false
            },
            rules:{
                username: [
                    { required: true, message: '请输入全称', trigger: 'blur' }
                ],
                mobile_phone: [
                    { required: true, message: '请输入手机号', trigger: 'blur' },
                    { pattern: /^[0-9-]+$/, message: '手机格式不正确' }
                ],
                role: [
                    { required: true, message: '请选择角色', trigger: 'change' }
                ],
                address: [
                    { required: true, message: '请输入地址', trigger: 'blur' }
                ],
            },
            rules2:{
                username: [
                    { required: true, message: '请输入全称', trigger: 'blur' }
                ],
                mobile_phone: [
                    { required: true, message: '请输入手机号', trigger: 'blur' },
                    { pattern: /^1\d{10}$/, message: '手机格式不正确' }
                ],
                role: [
                    { required: true, message: '请选择角色', trigger: 'change' }
                ],
                address: [
                    { required: true, message: '请输入地址', trigger: 'blur' }
                ],
            },
            addFlag:false,
            newFlag:false,
            addressFlag:false,
            formFlag:false,
            province:'',
            city:0,
            district:0,
            cityFlag:false,
            districtFlag:false,
            provinceName:'',
            cityName:'',
            districtName:'',
            addressTitle:'',
            addressId:'',
            tree2Flag:false,
            pagesize:20,
            currentPage:1,
            total:0,
      }
  },
  methods:{
        // 点击部门
        handleNodeClick(data) {
            this.department = data.name;
            this.pid = data.c_department_id;
            var list = {
                type:'department_id',
                val:this.pid,
                num:1,
                count:20
            }
            this.$post('/customer-staff-list',this.encode(list))
                .then((res) => {
                    if(res.success == 'true'){
                        this.tableData = res.result.info
                        this.total = res.result.sum
                    }else{
                        this.tableData = []
                        this.total = 0
                    }
            })
        },
        handleNodeClick2(data) {
            this.departments = data.name
            this.pid = data.c_department_id
            this.tree2Flag = false
        },
        // 点击联系人
        handleCurrentChange(val) {
            this.currentRow = val;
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
            this.areaList = area2
            this.selected = area
        },
        // 新建/编辑部门员工
        submitForm(formName) {
            this.$refs[formName].validate((valid) => {
                if (valid) {
                    this.ruleForm.customer_id = this.customerId
                    this.ruleForm.department_id = this.pid
                    this.ruleForm.area_id=this.province+'/'+this.city+'/'+this.district,
                    this.ruleForm.area_name=this.provinceName+'/'+this.cityName+'/'+this.districtName,
                    this.ruleForm.disabled = this.ruleForm.disabled == false ? false : true
                    this.ruleForm.outline_order = this.ruleForm.outline_order == false ? 0 : 1
                    this.ruleForm.main_contact = this.ruleForm.main_contact == false ? 0 : 1
                    this.ruleForm.no_check =  this.ruleForm.no_check == false ? 0 : 1
                    if(this.title == '新建'){
                        // 新建员工
                        this.$post('/customer-staff-create',this.encode(this.ruleForm))
                            .then((res) => {
                                if(res.success == 'true'){
                                    this.$notify({
                                        title: '成功',
                                        message: res.message,
                                        type: 'success'
                                    });
                                    this.addFlag = false;
                                    this.newFlag = false;
                                    var list = {
                                        type:'department_id',
                                        val:this.pid,
                                        num:this.currentPage,
                                        count:this.pagesize
                                    }
                                    this.$post('/customer-staff-list',this.encode(list))
                                        .then((res) => {
                                            if(res.success == 'true'){
                                                this.tableData = res.result.info
                                                this.total = res.result.sum
                                            }else{
                                                this.tableData = []
                                                this.total = 0
                                            }
                                    })
                                }else{
                                    this.$notify.error({
                                        title: '提示',
                                        message: res.message
                                    });
                                }
                            })
                    }else{
                        // 编辑员工
                        var ruleForm2 = this.ruleForm
                        ruleForm2.c_employee_id = this.currentRow.c_employee_id;
                        delete ruleForm2.password
                        this.$patch('/customer-staff-update',this.encode(ruleForm2))
                            .then((res) => {
                                if(res.success == 'true'){
                                    this.$notify({
                                        title:"成功",
                                        message:res.message,
                                        type:'success'
                                    })
                                    this.addFlag = false;
                                    this.newFlag = false;
                                    var list = {
                                        type:'department_id',
                                        val:this.pid,
                                        num:this.currentPage,
                                        count:this.pagesize
                                    }
                                    this.$post('/customer-staff-list',this.encode(list))
                                        .then((res) => {
                                            if(res.success == 'true'){
                                                this.tableData = res.result.info
                                                this.total = res.result.sum
                                            }else{
                                                this.tableData = []
                                                this.total = 0
                                            }
                                    })
                                }else{
                                    this.$notify.error({
                                        title:'提示',
                                        message:res.message
                                    })
                                }
                            })
                    } 
                } else {
                    return false;
                }
            });
        },
        // 保存地址
        saveAddress(formName){
            this.$refs[formName].validate((valid) => {
                if (valid) {
                    if(this.addressTitle == '添加地址'){
                        var address = {
                            customer_id:this.customerId,
                            contact_id:this.currentRow.c_employee_id,
                            phone:this.trim(this.ruleForm2.mobile_phone),
                            area_id:this.province+'/'+this.city+'/'+this.district,
                            area_name:this.provinceName+'/'+this.cityName+'/'+this.districtName,
                            street:this.trim(this.ruleForm2.address),
                            default:this.ruleForm2.disabled == true ? 1 : 0,
                            tel:this.trim(this.ruleForm2.tel_phone),
                            user_name:this.trim(this.ruleForm2.username),
                        }
                        this.$post('/customer-staff-address-create',this.encode(address))
                            .then((res) => {
                                if(res.success == 'true'){
                                    this.$notify({
                                        title:"成功",
                                        message:res.message,
                                        type:'success'
                                    })
                                    this.formFlag = false
                                    this.addressFlag = true
                                    this.updateAddress()
                                }else{
                                    this.$notify.error({
                                        title:'提示',
                                        message:res.message
                                    })
                                }
                        })
                    }else if(this.addressTitle == '编辑地址'){
                        var update = {
                            address_id:this.addressId,
                            customer_id:this.customerId,
                            contact_id:this.currentRow.c_employee_id,
                            phone:this.ruleForm2.mobile_phone,
                            area_id:this.province+'/'+this.city+'/'+this.district,
                            area_name:this.provinceName+'/'+this.cityName+'/'+this.districtName,
                            street:this.ruleForm2.address,
                            default:this.ruleForm2.disabled == true ? 1 : 0,
                            tel:this.ruleForm2.tel_phone,
                            user_name:this.ruleForm2.username
                        }
                        this.$patch('/customer-staff-address-update',this.encode(update))
                            .then((res) => {
                                if(res.success == 'true'){
                                    this.$notify({
                                        title:"成功",
                                        message:res.message,
                                        type:'success'
                                    })
                                    this.formFlag = false
                                    this.addressFlag = true
                                    this.updateAddress()
                                }else{
                                    this.$notify.error({
                                        title:'提示',
                                        message:res.message
                                    })
                                }
                        })
                    }
                    

                } else {
                    return false;
                }
            });
        },
        // 点击新增
        showAdd(){
            this.tree2Flag = false
            if(this.department == ''){
                this.$notify.error({
                    title: '提示',
                    message: '请选择客户旗下部门'
                });
            }else if(this.department == this.customerName){
                this.$notify.error({
                    title: '提示',
                    message: '请选择客户旗下部门'
                });
            }else{
                this.province = ''
                this.cityFlag = false
                this.addFlag = true;
                this.newFlag = true;
                this.title = '新建'
                var reset = {
                    customer_id:'',
                    department_id:'',
                    username:'',
                    role:'',
                    area_id:'',
                    area_name:'',
                    mobile_phone:'',
                    tel_phone:'',
                    address:'',
                    disabled:false,
                    outline_order:false,
                    main_contact:false,
                    no_check:false,
                    password:11111111,
                    street:''
                }
                this.ruleForm = reset
            }
        },
        // 点击编辑
        showMod(){
            this.tree2Flag = false
            if(this.currentRow == null){
                this.$notify.error({
                    title: '提示',
                    message: '请选择联系人'
                });
            }else{
                this.addFlag = true;
                this.newFlag = true;
                this.title = '编辑'
                this.ruleForm.username = this.currentRow.username
                this.ruleForm.role = this.currentRow.role.toString()
                this.ruleForm.mobile_phone = this.currentRow.mobile_phone
                this.ruleForm.tel_phone = this.currentRow.tel_phone
                this.ruleForm.address = this.currentRow.address
                this.ruleForm.no_check = this.currentRow.no_check == 1?true:false
                this.ruleForm.main_contact = this.currentRow.main_contact == 1?true:false
                this.ruleForm.outline_order = this.currentRow.outline_order == 1?true:false
                this.ruleForm.disabled = this.currentRow.disabled == 'true'?true:false
                this.ruleForm.account = this.currentRow.account == null ? '' : this.currentRow.account == 'null' ? '' : this.currentRow.account
                this.ruleForm.job = this.currentRow.job
                this.departments = this.currentRow.name
                this.province = parseInt(this.currentRow.area_id.split("/")[0])
                var that = this;
                setTimeout(function(){
                    if(parseInt(that.currentRow.area_id.split("/")[1]) == 0){
                        that.cityFlag = false
                    }else{
                        that.city = parseInt(that.currentRow.area_id.split("/")[1])
                    }
                },100)
                setTimeout(function(){
                    if(parseInt(that.currentRow.area_id.split("/")[2]) == 0){
                        that.districtFlag = false
                    }else{
                        that.district = parseInt(that.currentRow.area_id.split("/")[2])
                    }
                },200)
            }
        },
        //点击删除
        showDel(){
//      	this.tree2Flag = false
        	if(this.currentRow == null){
                this.$notify.error({
                    title: '提示',
                    message: '请选择联系人'
                });
            }else{
            	this.$confirm('是否删除该员工?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
            	var order = {
            		c_employee_id : this.currentRow.c_employee_id
            	}
                this.$post('/customer-staff-delete/',this.encode(order))
                .then((res) => {
                    if(res.success == 'true'){
                        this.$notify({
                            title:'成功',
                            message:res.message,
                            type:'success'
                        })
                        var list = {
                                type:'department_id',
                                val:this.pid,
                                num:this.currentPage,
                                count:this.pagesize
                            }
                            this.$post('/customer-staff-list',this.encode(list))
                                .then((res) => {
                                    if(res.success == 'true'){
                                        this.tableData = res.result.info
                                        this.total = res.result.sum
                                    }else{
                                        this.tableData = []
                                        this.total = 0
                                    }
                            })
                    }else{
                        this.$notify.error({
                            title: '提示',
                            message: res.message
                        });
                    }
                })
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消删除'
                });          
            });
            }
        },
        // 点击管理地址
        manageAddress(){
            if(this.currentRow == null){
                this.$notify.error({
                    title: '提示',
                    message: '请选择联系人'
                });
            }else{
                this.addFlag = true;
                this.addressFlag = true;
                this.$fetch('/customer-staff-address-list/'+this.currentRow.c_employee_id)
                    .then((res) => {
                        if(res.success == 'true'){
                            this.tableData2 = res.result
                        }else{
                            this.tableData2 = []
                        }
                })
            }
        },
        // 点击取消和×
        hideAdd(){
            this.addFlag = false;
            this.newFlag = false;
        },
        // 关闭管理地址
        hideAddress(){
            this.addFlag = false;
            this.addressFlag = false;
        },
        // 新增地址
        addNewAddress(){
            this.formFlag = true;
            this.addressFlag = false;
            this.addressTitle = '添加地址'
            var reset = {
                username:'',
                mobile_phone:'',
                tel_phone:'',
                address:'',
                disabled:false
            }
            this.ruleForm2 = reset
            this.province = ''
            this.city = ''
            this.district = ''
            this.cityFlag = false
            this.districtFlag = false
        },
        // 关闭添加地址
        hideAddressForm(){
            this.formFlag = false;
            this.addressFlag = true;
        },
        // 点击客户总分类
        clickName(){
            this.department = this.customerName;
            this.departmentId = this.customerId;
            this.pid = 0;
        },
        // 添加客户部门
        createSection(){
            if(this.department == ''){
                this.$notify.error({
                    title:'提示',
                    message:'请选择部门'
                })
            }else if(this.addChild == ''){
                this.$notify.error({
                    title:'提示',
                    message:'名称不能为空'
                })
            }else{
                var section = {
                    customer_id:this.customerId,
                    pid:this.pid,
                    name:this.trim(this.addChild),
                }
                this.$post('/customer-section-create',this.encode(section))
                    .then((res) => {
                        if(res.success == 'true'){
                            this.$notify({
                                title:'成功',
                                message:res.message,
                                type:'success'
                            })
                            this.$fetch('/customer-section-list/'+this.customerId)
                                .then((res) => {
                                    if(res.success == 'true'){
                                        this.type = res.result.department_list;
                                    }else{
                                        this.type = []
                                    }
                                    this.addChild = ''
                            })
                        }else{
                            this.$notify.error({
                                title: '提示',
                                message: res.message
                            });
                        }
                        
                })
            }
        },
        // 修改客户部门
        modSection(){
            if(this.pid == ''){
                this.$notify.error({
                    title:'提示',
                    message:'请选择部门'
                })
            }else if(this.changeName == ''){
                this.$notify.error({
                    title:'提示',
                    message:'名称不能为空'
                })
            }else{
                var section2 = {
                    c_department_id:this.pid,
                    customer_id:this.customerId,
                    name:this.trim(this.changeName),
                }
                this.$patch('/customer-section-update',this.encode(section2))
                    .then((res) => {
                        if(res.success == 'true'){
                            this.$notify({
                                title:'成功',
                                message:res.message,
                                type:'success'
                            })
                            this.$fetch('/customer-section-list/'+this.customerId)
                                .then((res) => {
                                    if(res.success == 'true'){
                                        this.type = res.result.department_list;
                                    }else{
                                        this.type = []
                                    }
                                    this.addChild = ''
                            })
                        }else{
                            this.$notify.error({
                                title: '提示',
                                message: res.message
                            });
                        }
                })
            }
        },
        // 删除客户部门
        delSection(){

            this.$confirm('是否删除该客户部门?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.$del('/customer-section-delete/'+this.pid)
                .then((res) => {
                    if(res.success == 'true'){
                        this.$notify({
                            title:'成功',
                            message:res.message,
                            type:'success'
                        })
                        this.$fetch('/customer-section-list/'+this.customerId)
                            .then((res) => {
                                if(res.success == 'true'){
                                    this.type = res.result.department_list;
                                }else{
                                    
                                    this.type = [];
                                }
                                this.changeName = ''
                        })
                    }else{
                        this.$notify.error({
                            title: '提示',
                            message: res.message
                        });
                    }
                })
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消删除'
                });          
            });

            
        },
        // 查询
        find(){
            if(this.vuex.name == '' || this.vuex.name == ' '){
                
            }else{
                var staff = {
                    customer_id:this.customerId,
                    username:this.vuex.name
                }
                this.$post('/customer-staff-name-list',this.encode(staff))
                    .then((res) => {
                        if(res.success == 'true'){
                            this.tableData = res.result
                        }else{
                            this.tableData = []
                        }
                })
            }
        },
        // 修改密码
        resetPass(){
            let encryptor = new JSEncrypt() // 新建JSEncrypt对象
            let publicKey = this.publicKey
            encryptor.setPublicKey(publicKey) // 设置公钥
            var up = {}
            up.id = this.currentRow.c_employee_id;
            up.password = encodeURIComponent(encryptor.encrypt(this.ruleForm.password));
            this.$post('/customer-employee-update',this.encode(up))
                    .then((res) => {
                        if(res.success == 'true'){
                            this.$notify({
                                title:'成功',
                                message:res.message,
                                type:'success'
                            })
                        }else{
                            this.$notify.error({
                                title:'提示',
                                message:res.message
                            })
                        }
                })
        },
        formatType: function (row, column, cellValue) {
            if (cellValue === 1){
                return '系统管理员';
            }else if (cellValue === 2){
                return '部门管理员';
            }else if (cellValue === 3){
                return '财务管理员';
            }else if (cellValue === 4){
                return '普通用户';
            }
       },
        // 编辑地址    
       modAddress(row){
           this.formFlag = true
           this.addressFlag = false
           this.addressTitle = '编辑地址'
           this.addressId = row.address_id
           this.$fetch('/customer-staff-address-query/'+row.address_id)
                .then((res) => {
                    if(res.success == 'true'){
                        this.ruleForm2.username = res.result.user_name
                        this.ruleForm2.mobile_phone = res.result.phone
                        this.ruleForm2.address = res.result.street
                        this.ruleForm2.tel_phone = res.result.tel
                        this.ruleForm2.username = res.result.user_name
                        this.province = parseInt(res.result.area_id[0])                       
                        var that = this;
                        setTimeout(function(){
                            if(parseInt(res.result.area_id[1]) == 0){
                                that.cityFlag = false
                            }else{
                                that.city = parseInt(res.result.area_id[1])
                            }
                        },100)
                        setTimeout(function(){
                            if(parseInt(res.result.area_id[2]) == 0){
                                that.districtFlag = false
                            }else{
                                that.district = parseInt(res.result.area_id[2])
                            }
                        },200)
                    }else{
                        
                    }
            })
       },
        // 删除地址    
       delAddress(row){
           this.$confirm('是否删除?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.$del('/customer-staff-address-delete/'+row.address_id)
                    .then((res) => {
                        if(res.success == 'true'){
                            this.$notify({
                                title:"成功",
                                message:res.message,
                                type:'success'
                            })
                            this.updateAddress()
                        }else{
                            this.$notify.error({
                                title:'提示',
                                message:res.message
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
       updateAddress(){
            this.$fetch('/customer-staff-address-list/'+this.currentRow.c_employee_id)
                .then((res) => {
                    if(res.success == 'true'){
                        this.tableData2 = res.result
                    }else{
                        this.tableData2 = []
                    }
            })
       },
       useComAdd(){
           this.$fetch('/customer-staff-company-query/'+this.customerId)
                .then((res) => {
                    if(res.success == 'true'){
                        this.province = parseInt(res.result.area_id[0])
                        var that = this;
                        setTimeout(function(){
                            if(parseInt(res.result.area_id[1]) == 0){
                                that.cityFlag = false
                            }else{
                                that.city = parseInt(res.result.area_id[1])
                            }
                        },100)
                        setTimeout(function(){
                            if(parseInt(res.result.area_id[2]) == 0){
                                that.districtFlag = false
                            }else{
                                that.district = parseInt(res.result.area_id[2])
                            }
                        },200)
                        this.ruleForm.address = res.result.street
                    }else{
                        
                    }
            })
       },
       //支付方式状态
        payment(row){
            var put = {
                employee_id: row.c_employee_id,
                is_company_purchase: row.is_company_purchase == 1 ? 0 : 1,
            }
            this.$post('/customer-basic-purchase-update',this.encode(put))
            .then((res) => {
                if(res.success == 'true'){
                    this.$notify({
                        title:'成功',
                        message:res.message,
                        type:'success'
                    })
                    this.refresh()
                   }else{
                      this.$notify.error({
                        title:'提示',
                        message:res.message,
                    })
                }
            })
            
        },
        refresh(){
            this.$fetch('/customer-section-list/'+this.customerId)
            .then((res) => {
                if(res.success == 'true'){
                    this.type = res.result.department_list;
                }else{
                    this.type = [];
                }
            })
            var list = {
                type:'department_id',
                val:this.pid,
                num:1,
                count:20
            }
            this.$post('/customer-staff-list',this.encode(list))
                .then((res) => {
                    if(res.success == 'true'){
                        this.tableData = res.result.info
                        this.total = res.result.sum
                    }else{
                        this.tableData = []
                        this.total = 0
                    }
            })
                
        },
        showTree2(){
            this.tree2Flag = true
        },
        handleSizeChange(val) {
           this.pagesize = val
           var list = {
                type:'department_id',
                val:this.pid,
                num:1,
                count:this.pagesize
            }
            this.$post('/customer-staff-list',this.encode(list))
                .then((res) => {
                    if(res.success == 'true'){
                        this.tableData = res.result.info
                        this.total = res.result.sum
                    }else{
                        this.tableData = []
                        this.total = 0
                    }
            })
        },
        handleCurrentChange1(val) {
            this.currentPage = val;
            var list = {
                type:'department_id',
                val:this.pid,
                num:this.currentPage,
                count:this.pagesize
            }
            this.$post('/customer-staff-list',this.encode(list))
                .then((res) => {
                    if(res.success == 'true'){
                        this.tableData = res.result.info
                        this.total = res.result.sum
                    }else{
                        this.tableData = []
                        this.total = 0
                    }
            })
          },
        filterNode(value, data) {
            if (!value) return true;
            return data.name.indexOf(value) !== -1;
        },
        hideTree2(){
            if(this.tree2Flag == true){
                this.tree2Flag = false
            }else{
               
            }
        }
    },
    computed:{
        rightWidth(){
            return this.$store.getters.stockNew;
        },
        vuex(){
            return this.$store.state.browseContact
        },
        customerName(){
            return this.$store.state.customerName;
        },
        customerId(){
            return this.$store.state.customerId;
        },
        bodyHeight(){
            return this.$store.state.bodyHeight
        },
        publicKey(){
             return this.$store.state.publickey
        },
        is_open_group(){
            return this.$store.state.browseInfor.ruleForm.is_open_group
        },
    },
    // 分类列表
    created(){
        this.$fetch('/customer-section-list/'+this.customerId)
            .then((res) => {
                if(res.success == 'true'){
                    this.type = res.result.department_list;
                }else{
                    this.type = [];
                }
        })
        this.$fetch('/address')
            .then((res) => {
                this.options = res.result
        })
        // this.$post('/distribution-public-key')
        //     .then((res) => {
        //         if(res.success == 'true'){
                    // this.publicKey = res.result.key
        //         }else{
        //             this.$notify.error({
        //                 title:'提示',
        //                 message:'安全验证失败，请刷新重试'
        //             })
        //         }
        //     }) 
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
        filterText(val) {
            this.$refs.tree2.filter(val);
        }
    }
}
</script>

<style scoped lang='less'>
    .customerContact{
        position: relative;
        margin-top: 5px;
        .left{
            width: 300px;
            float: left;
            border: 1px solid #eeeeee;
            overflow: auto;
            h3{
            height: 30px;
            line-height: 30px;
            background-color: #eeeeee;
            padding-left: 15px;
            }
            .departmentInfor{
                padding: 30px 0 10px 0;
                padding-left: 10%;
                span{
                    width:80px;
                    text-align: right;
                    display: inline-block;
                }
                .width100{
                    width: 100px;
                    margin: 10px 0;
                }
                button{
                    padding:4px 2px;
                    margin-left: 5px;
                }
            }
            .departmentList{
                min-height: 300px;
                i{
                    // content: url(../../../../static/img/folder.png);  
                    display: inline-block;
                    vertical-align: top;
                    margin: 0 5px 0 5px;
                }
                p{
                    font-size: 14px;
                }
                p:hover{
                    cursor: pointer;
                }
            }
            >p{
                padding-left:100px;
                margin-bottom: 10px;
            }
        }
        .right{
            position: absolute;
            left: 310px;
            top: 0px;
            .contact{
                height: 40px;
                line-height: 40px;
                padding-left: 30px;
                background-color: #eeeeee;
                .width110{
                    width: 110px;
                }
            }
        }
    }
    .addContact{
        width: 100%;
        height: 100%;
        position: fixed;
        left: 0;
        top: 0;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: 9;
        .add{
            width: 600px;
            height: 500px;
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translateX(-50%) translateY(-50%);
            background-color: white;
            h3{
                height: 40px;
                line-height: 40px;
                text-align: center;
                background-color: #eeeeee;
                font-size: 16px;
                span{
                    width: 16px;
                    height: 16px;
                    border-radius: 50%;
                    background-color: #b2b2b2;
                    color: #eeeeee;
                    line-height: 16px;
                    display: inline-block;
                    float: right;
                    margin-top:12px;
                    margin-right: 12px;
                }
                span:hover{
                    cursor: pointer;
                }
            }
            .password{
                height: 61px;
                line-height: 60px;
                padding-left: 100px;
                border: 1px solid #cfcece;
                .width330{
                    width: 330px;
                }
            }
            .addText{
                padding:10px 0 0 20px;
                position: relative;
                .width80{
                    width:80px;
                }
                .width110{
                    width: 110px;
                }
                .width400{
                    width: 400px;
                }
                .width50{
                    width: 120px;
                }
                .save{
                    margin-left: 200px;
                }
                .tree2{
                    max-height: 400px;
                    overflow: auto;
                    position: absolute;
                    z-index: 5;
                    padding: 10px 30px 10px 10px;
                    border:1px solid #666666;
                }
            }
        }
        .address{
            width: 900px;
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translateX(-50%) translateY(-50%);
            background-color: white;
            h3{
                height: 40px;
                line-height: 40px;
                text-align: center;
                background-color: #eeeeee;
                font-size: 16px;
                span{
                    width: 16px;
                    height: 16px;
                    border-radius: 50%;
                    background-color: #b2b2b2;
                    color: #eeeeee;
                    line-height: 16px;
                    display: inline-block;
                    float: right;
                    margin-top:12px;
                    margin-right: 12px;
                }
                span:hover{
                    cursor: pointer;
                }
            }
            .addressList{
                padding: 10px;
                .addAddress{
                    margin-bottom: 10px;
                }
            }
        }
        .addressForm{
            width: 500px;
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translateX(-50%) translateY(-50%);
            background-color: white;
            h3{
                height: 40px;
                line-height: 40px;
                text-align: center;
                background-color: #eeeeee;
                font-size: 16px;
                span{
                    width: 16px;
                    height: 16px;
                    border-radius: 50%;
                    background-color: #b2b2b2;
                    color: #eeeeee;
                    line-height: 16px;
                    display: inline-block;
                    float: right;
                    margin-top:12px;
                    margin-right: 12px;
                }
                span:hover{
                    cursor: pointer;
                }
            }
            .formList{
                padding: 10px;
                .width50{
                    width: 100px;
                }
                .width100{
                    width: 310px;
                }
                .save{
                    margin-left: 100px;
                }
            }
        }
    }
    .paging{
		padding-left: 20px;
		width: 100%;
		background-color: #eeeeee;
		position: fixed;
		bottom: 0;
		left: 455px;
		right: 0;
	}
</style>
<style lang='less'>
.el-tree-node__expand-icon+span::before {
  display: inline-block;
  vertical-align: bottom ;
  height:18px;
  width:18px;
}
.el-tree-node__content{
    
  }
.el-tree-node__children{
    .is-leaf+span::before {
        // content: url(../../../../static/img/Paper.png)
    }
}
.el-tree-node__label{
    line-height:20px;
}
</style>


