<template>
  <div class="formExample pd10 main-back" id="pdfDom">
    <div class="whole_head shadow">
      <!-- <div class="whole_head_button" @click="popupflag1=true">
        <i class="el-icon-finished"></i>
        批量导入客户组
      </div> -->
      <div class="whole_head_button" @click="reset">
        <svg class="icon" aria-hidden="true">
          <use xlink:href="#icon-shuaxin" />
        </svg>
       <el-button type="primary">刷新</el-button>
      </div>
      <!-- <i class="el-icon-refresh reset"></i> -->
      <div class="filtration" @click="handleClose">
        <i></i>
        <a href="javascript:">{{ filtration }}</a>
      <!-- <i class="el-icon-question reset"></i> -->

      </div>

    </div>

    <!-- 弹窗 -->
    <div class="popup" v-if="popupflag1">
      <div class="popup_inside">
        <div class="inside_top">
          <span>批量导入客户组</span>
          <i class="el-icon-close close" @click="popupflag1 = false"></i>
          <i class="el-icon-refresh close" @click="reset2"></i>
        </div>
        <!-- 中间内容 -->
        <div class="inside_middle head shadow_down white">
          <span>加入客户组：</span>
          <el-select v-model="customer_ids" placeholder="请选择" size="mini" class="width500" style="width:120px"
            clearable>
            <el-option v-for="item in customerList" :key="item.customer_id" :label="item.full_name"
              :value="item.customer_id"></el-option>
          </el-select>
          <br />
          <span style="width:72px">关键字：</span>
          <el-input v-model="keywordss" size="mini" class="width500" clearable style="width:120px;text-align: right;">
          </el-input>
          <span>客户类型：</span>
          <el-select v-model="type1" placeholder="请选择" size="mini" class="width500" @change="change" clearable>
            <el-option label="客户类型不限" value=" "></el-option>
            <el-option v-for="item in typeList" :key="item.value" :label="item.label" :value="item.value"></el-option>
          </el-select>
          <span>客户状态：</span>
          <el-select v-model="statuss" placeholder="请选择" size="mini" class="width500" @change="change1" clearable>
            <el-option label="客户状态不限" value=" "></el-option>
            <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <span>销售员：</span>
          <el-select v-model="salemans" placeholder="请选择" class="width400" size="mini" clearable>
            <el-option v-for="item in salemanList" :key="item.admin_id" :label="item.username" :value="item.admin_id">
            </el-option>
          </el-select>
          <el-button type="primary" size="mini" class="pass" @click="find2" icon="el-icon-search">查询</el-button>
          <div class="form shadow">
            <el-table :data="tableData1" highlight-current-row ref="multipleTables" @select="handleSelectChange"
              @current-change="handleCurrentChange" @selection-change="handleSelectionChange"
              @select-all="handleSelectAllChange" size="mini" height="385px" style="width:100%">
              <el-table-column type="selection" width="55"></el-table-column>
              <el-table-column prop="customer_num" label="客户编号" align="center"></el-table-column>
              <el-table-column prop="full_name" label="客户名称" show-overflow-tooltip min-width="150px"></el-table-column>
              <el-table-column prop="group.full_name" label="客户组" :show-overflow-tooltip="true" min-width="150">
              </el-table-column>
              <el-table-column prop="phone" label="联系方式" width="120"></el-table-column>
              <el-table-column prop="customer_type" label="客户类型" width="80" :formatter="formatType" align="center">
              </el-table-column>
              <el-table-column prop="customer_state" label="客户状态" width="80" :formatter="formatState">
              </el-table-column>
              <el-table-column prop="employee_num" label="公司人数" width="80" align="center"></el-table-column>
              <el-table-column prop="detail.saleman_admin.username" label="销售员" width="150" show-overflow-tooltip>
                <template slot-scope="scope">
                  <span>{{sale(scope.row)}}</span>
                </template>
              </el-table-column>
              <el-table-column prop="area_name" label="省/市/区" width="150"></el-table-column>
              <el-table-column prop="address" label="地址" :show-overflow-tooltip="true" min-width="150">
              </el-table-column>
              <el-table-column prop="zipcode" label="邮政编码" width="80" align="center"></el-table-column>
              <el-table-column prop="company.company_name" label="公司名称" show-overflow-tooltip min-width="150px">
              </el-table-column>
              <el-table-column label="建档时间" width="150" sortable="custom" prop="add_date">
                <template slot-scope="scope">
                  <span>{{timestampToTime2(scope.row.add_date)}}</span>
                </template>
              </el-table-column>
            </el-table>
            <div class="pagings tanpagings">
              <el-popover placement="top-start" style="margin:2px 5px;position:absolute" trigger="hover">
                <h3 style="text-align:center">
                  已选中明细
                  <i class="el-icon-refresh" style="float:right;font-size:16px;cursor: pointer;" @click="resets"></i>
                </h3>
                <el-table :data="gridData" :height="300">
                  <el-table-column width="100" prop="full_name" label="客户名称" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <span>{{scope.row.full_name}}</span>
                    </template>
                  </el-table-column>
                  <el-table-column prop="group_name" label="客户组" width="150" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <span>{{scope.row.group_name}}</span>
                    </template>
                  </el-table-column>
                  <el-table-column width="100" property="address" label="操作">
                    <template slot-scope="scope">
                      <i class="el-icon-remove-outline" style="font-size:16px;cursor: pointer;color:#409eff;"
                        @click="dels(scope.row)"></i>
                      <i style="font-size:13px;cursor: pointer;color:#409eff;" @click="dels(scope.row)">取消选中</i>
                    </template>
                  </el-table-column>
                </el-table>
                <el-button slot="reference" size="mini" icon="el-icon-s-cooperation"
                  :type="counts == 0 ? 'primary':'success'" plain>已选中明细 ({{counts}})</el-button>
              </el-popover>
              <el-pagination @size-change="handleSizeChanges" @current-change="handleCurrentChange1s"
                :current-page="currentPages" :page-sizes="[20,50,100]" :page-size="pagesizes" class="newtop"
                layout="total, sizes, prev, pager, next, jumper" :total="totals"></el-pagination>
            </div>
          </div>
        </div>
        <div class="inside_bottom">
          <el-button size="mini" type="warning" @click="quxiao" class="quxiao">取 消</el-button>
          <el-button size="mini" type="primary" @click="sureadd" class="tijiao">提 交</el-button>
        </div>
      </div>
    </div>
    <div class="form shadow" v-bind:style="'height:'+(bodyHeight-147)+'px'">
      <el-table :data="tableData" v-loading="loading" size="mini" :max-height="bodyHeight - 190" ref="singleTable" @sort-change="sortChange"
        highlight-current-row @current-change="danxuanChange">
        <!-- <el-table-column type="selection" width="50"></el-table-column> -->
        <el-table-column sortable="custom" prop="customer_num" label="客户编号" align="center">
          <template slot-scope="scope">
            <el-button type="text" size="mini" @click="handleClick(scope.row)">{{ scope.row.customer_num }}
            </el-button>
          </template>
        </el-table-column>
        <el-table-column prop="full_name" label="客户名称" show-overflow-tooltip min-width="150px"></el-table-column>
        <el-table-column prop="detail.saleman_admin.username" label="销售员" width="150" show-overflow-tooltip>
          <template slot-scope="scope">
            <span>{{sale(scope.row)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="group.full_name" label="客户组" min-width="150px" show-overflow-tooltip>
          <template slot-scope="scope">
            <span>{{scope.row.group == null ? '--' : scope.row.group.full_name}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="phone" label="联系方式"></el-table-column>
        <el-table-column prop="customer_type" label="客户类型" width="80" :formatter="formatType" align="center">
        </el-table-column>
        <el-table-column prop="customer_state" label="客户状态" width="80" :formatter="formatState">
        </el-table-column>
        <el-table-column prop="employee_num" label="公司人数" width="80" align="center"></el-table-column>
        <el-table-column prop="area_name" label="省/市/区" width="150"></el-table-column>
        <el-table-column prop="address" label="地址" :show-overflow-tooltip="true" min-width="150">
        </el-table-column>
        <el-table-column prop="zipcode" label="邮政编码" width="80" align="center"></el-table-column>
        <el-table-column prop="company.company_name" label="公司名称" show-overflow-tooltip min-width="150px">
        </el-table-column>
        <el-table-column label="建档时间" width="150" sortable="custom" prop="add_date">
          <template slot-scope="scope">
            <span>{{timestampToTime2(scope.row.add_date)}}</span>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagings">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[20,50,100]" :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper"
          :total="total"></el-pagination>
      </div>
    </div>
    <div class="whole_box" v-bind:style="'height:' + (bodyHeight - 147) + 'px'" v-if="box_flag">
      <div class="box_title">
        <span>过滤</span>
        <i class="el-icon-close box_bj" @click="box_flag = false"></i>
      </div>
      <div style="clear: both"></div>
      <div class="box_conter" v-bind:style="'height:' + (bodyHeight - 290) + 'px'">
        <div>
          <p>关键字</p>
          <el-input v-model="keywords" size="mini" style="width: 100%;" clearable></el-input>
        </div>
        <div>
          <p>客户类型</p>
          <el-select v-model="customertype" placeholder="请选择" size="mini" style="width: 100%;">
            <el-option v-for="item in typeList" :key="item.value" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </div>
        <div>
          <p>客户状态</p>
          <el-select v-model="status" placeholder="请选择" size="mini" style="width: 100%;" clearable @change="change1">
            <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </div>
        <div>
          <p>销售员</p>
          <el-select v-model="saleman" placeholder="请选择" style="width: 100%;" size="mini" clearable filterable>
            <el-option v-for="item in salemanList" :key="item.admin_id" :label="item.username" :value="item.admin_id">
            </el-option>
          </el-select>
        </div>
        <div>
          <p>创建人</p>
          <el-select v-model="admin_id" placeholder="操作员" size="mini" style="width: 100%;" clearable filterable>
            <el-option v-for="item in person0" :key="item.admin_id" :label="item.username" :value="item.admin_id">
            </el-option>
          </el-select>
        </div>
        <div>
          <p>客户来源</p>
          <el-select v-model="gover_id" placeholder="请选择平台" style="width: 100%;" size="mini" filterable clearable>
            <el-option v-for="item in platform" :label="item.name" :key="item.id" :value="item.id"></el-option>
          </el-select>
        </div>
      </div>
      <div class="box_button">
        <button @click="reset">重置</button>
        <button @click="find">过滤</button>
      </div>
    </div>
    <!-- 弹窗 -->
    <!-- <div class="popup" v-if="popupflag">
      <div class="popup_inside" style="width:650px;height:500px">
        <div class="inside_top">
          <span>上级用户设置</span>
          <i class="el-icon-close close" @click="popupflag = false"></i>
        </div>
        <div class="inside_middle">
          <el-form ref="form" label-width="80px">
            <el-form-item label="上级用户" style="padding:70px 100px">
              <el-autocomplete size="mini" v-model="name" :fetch-suggestions="querySearchAsync" @select="handleSelect"
                placeholder="请输入上级用户" style="width:100%">
              </el-autocomplete>
            </el-form-item>
          </el-form>
        </div>
        <div class="inside_bottom" style="text-align:center">
          <el-button size="mini" type="primary" @click="queding">确 定</el-button>
          <el-button size="mini" type="info" plain @click="chongzhi">重 置</el-button>
        </div>
      </div>
    </div> -->
  </div>
</template>

<script>
//   import "../../iconfont.js";
  export default {
    name: "/formExample",
    data() {
      return {
        customer_name: '',
        customerList: [], //客户组
        customer_ids: '',
        keywordss: '',
        type1: '',
        statuss: '',
        salemans: '',
        keywords: "", //关键字
        status: '', //客户状态
        saleman: '', //销售员
        admin_id: '', //创建人
        gover_id: '', //客户来源
        salemanList: [],
        person0: [],
        platform: [],
        currentRow: null,
        id: '', //上级用户
        name: '', //上级用户
        popupflag: false,
        popupflag1: false,
        htmlTitle: '列表组件',
        tableData: [],
        tableData1: [],
        gridData: [],
        currentPage: 1,
        pagesize: 20,
        pagesizes: 20,
        currentPages: 1,
        total: 0,
        totals: 0,
        loading:true,
        filtration: "过滤",
        box_flag: false,
        multipleSelection: [],
        count: 0,
        counts: 0,
        customertype: '',
        orderBy: '',
        key: '',
        typeList: [{
            value: 1,
            label: "国企"
          },
          {
            value: 2,
            label: "民企"
          },
          {
            value: 3,
            label: "外企"
          },
          {
            value: 4,
            label: "政府"
          },
          {
            value: 5,
            label: "军队"
          },
          {
            value: 6,
            label: "院校"
          },
          {
            value: 7,
            label: "医疗"
          },
          {
            value: 8,
            label: "金融"
          },
          {
            value: 9,
            label: "政府采购"
          },
          {
            value: 10,
            label: "批发"
          },
          {
            value: 11,
            label: "图文"
          },
          {
            value: 12,
            label: "租赁"
          },
          {
            value: 13,
            label: "其他"
          },
          {
            value: 14,
            label: "央企"
          },
          {
            value: 15,
            label: "央采"
          }
        ],
        statusList: [{
            value: 1,
            label: "潜在用户",
          },
          {
            value: 2,
            label: "正式用户",
          },
          {
            value: 3,
            label: "掉落用户",
          },
          {
            value: 4,
            label: "舍弃用户",
          },
        ],
      };
    },
    methods: {
      sale(row){
        if(this.$store.state.is_isolation == 0){
          if(row.main.length == 0){
            return '--'
          }else{
            var name = ''
            for (let i = 0; i < row.main.length; i++) {
              const element = row.main[i];
              if(element.admin != null){
                name += element.admin.username + ',' 
              }
            }
            name = name.substring(0,name.length - 1)
            if(name == ''){
              return '--'
            }else{
              return name
            }
          }
        }else{
          if(row.detail == null){
            return '--'
          }else{
            if(row.detail.saleman_admin == null){
              return '--'
            }else{
              return row.detail.saleman_admin.username
            }
          }
        }
      },
      xbbcustomer() {
        var query = {
          customer_name: this.customer_name
        }
        this.$posts(
          "/api/xbb/pullXbbCustomer",
          this.encode(query)
        ).then((res) => {
          if (res.success == "true") {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success",
              duration: 5000,
            });
            this.search()
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message,
            });
          }
        });
      },
      tongbu(row) {
        var query = {
          customer_id: row.customer_id
        }
        this.$posts(
          "/api/xbb/pullXbbCustomer",
          this.encode(query)
        ).then((res) => {
          if (res.success == "true") {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success",
              duration: 5000,
            });
            this.search()
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message,
            });
          }
        });
      },
      handleClick(row) {
        this.$store.commit("addCustomerId", row.customer_id);
        this.$store.commit("addCustomerName", row.full_name);
        this.$store.commit("addCustomerNum", row.customer_num);
        if (row.c_detail_id == null) {
          this.$store.commit("addCDetailId", null);
        } else {
          this.$store.commit("addCDetailId", row.c_detail_id);
        }
        this.openNew('客户信息', '/browseCustomer/browseInfor', '', '')
      },
      reset2() {
        this.keywordss = "";
        this.type1 = "";
        this.statuss = "";
        this.salemans = "";
        this.customer_ids = "";
        this.currentPages = 1
        this.search2()
      },
      // 取消按钮
      quxiao() {
        this.popupflag1 = false;
        this.gridData = [];
        this.counts = 0;
      },
      // 提交按钮
      sureadd() {
        if (this.customer_ids == "") {
          this.$notify({
            title: "提示",
            message: "请选择客户组",
            type: "warning",
          });
        } else if (this.gridData.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择客户明细",
            type: "warning",
          });
        } else {
          var id = [];
          for (var i = 0; i < this.gridData.length; i++) {
            id.push(this.gridData[i].customer_id);
          }
          var cus = {
            group_customer_id: this.customer_ids,
            customer: JSON.stringify(id),
          };
          this.$posts(
            "/api/pcadmin/customer/customer/group/list",
            this.encode(cus)
          ).then((res) => {
            if (res.success == true) {
              this.search2();
              this.search();
              this.popupflag1 = false;
              this.customer_ids = ''
              this.gridData = [];
              this.counts = 0;
              this.$notify({
                title: "成功",
                message: res.data,
                type: "success",
                duration: 5000,
              });
            } else {
              this.popupflag1 = false;
              this.gridData = [];
              this.counts = 0;
              this.$notify.error({
                title: "提示",
                message: res.data,
              });
            }
          });
        }
      },
      danxuanChange(val) {
        this.currentRow = val;
        if (this.currentRow != null) {
          if (this.currentRow.group == null) {
            this.name = ''
          } else {
            this.name = this.currentRow.group.full_name;
            this.id = this.currentRow.pid
          }
        }
      },
      infoset() {
        if (this.currentRow == null) {
          this.popupflag = false;
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.popupflag = true;

        }
      },
      queding() {
        if (this.currentRow.group == null || this.currentRow.group == '') {
          // 如果是空的就调设置接口
          var query = {
            customer_id: this.currentRow.customer_id,
            pid: this.id
          };
          if (query.customer_id === query.pid) {
            this.$notify({
              title: "提示",
              message: "上级用户不能设置成自己",
              type: "warning",
            });
            return
          } else if (this.name == '') {
            this.$notify({
              title: "提示",
              message: "请输入上级用户",
              type: "warning",
            });
            return
          }
          this.$posts("api/pcadmin/customer/level", this.encode(query)).then((res) => {
            if (res.success == true) {
              this.popupflag = false;
              this.search();
              this.$notify({
                title: "成功",
                message: res.data,
                type: "success"
              });
            } else {
              this.$notify.error({
                title: "提示",
                message: res.data
              });
            }
          });
          // 在判断两个id不能相同
        } else {
          // 如果有,就掉修改接口
          var query = {
            customer_id: this.currentRow.customer_id,
            pid: this.id
          };
          if (query.customer_id === query.pid) {
            this.$notify({
              title: "提示",
              message: "上级用户不能设置成自己",
              type: "warning",
            });
            return
          }
          this.$posts("api/pcadmin/customer/level/update", this.encode(query)).then((res) => {
            if (res.success == true) {
              this.popupflag = false;
              this.search();
              this.$notify({
                title: "成功",
                message: res.data,
                type: "success"
              });
            } else {
              this.$notify.error({
                title: "提示",
                message: res.data
              });
            }
          });
        }
      },
      //重置
      chongzhi() {
        var query = {
          customer_id: this.currentRow.customer_id
        };
        this.$posts("api/pcadmin/customer/level/delete", this.encode(query)).then((res) => {
          if (res.success == true) {
            this.popupflag = false;
            this.search();
            this.$notify({
              title: "成功",
              message: res.data,
              type: "success"
            });
          } else {
            this.$notify.error({
              title: "提示",
              message: res.data
            });
          }
        });
      },
      querySearchAsync(queryString, cb) {
        clearTimeout(this.timeout);
        var results = []
        if (queryString == '') {
          cb(results);
        } else {
          //掉接口需要的参数
          var find = {
            keyword: queryString, //上面输入框绑定的数据
            page: this.currentPage,
            count: this.pagesize,
            type: "all",
            customer_attr: this.customertype,
            order_by: this.key,
            sort: this.orderBy,
            quarantine: this.$store.state.is_isolation
          };
          //这里去掉后端的接口.根据自己接口的情况进行赋值
          this.$fetchs("/api/service/customer/customer/list?" + this.encode(find)).then(
            res => {
              if (res.success == true) {
                var result = res.data.data
                //循环放到一个远程搜索需要的数组
                for (let i = 0; i < result.length; i++) {
                  const element = result[i];
                  results.push({
                    value: element.full_name,
                    id: element.customer_id
                  })
                }
                cb(results);
              } else {
                results = []
                cb(results);
              }
            }
          );
        }
      },
      //点击出现搜索后点击的每一项
      handleSelect(item) {
        this.id = item.id
        this.name = item.value
      },
      resets() {
        this.$confirm("此操作将清空已选中明细, 是否继续?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          })
          .then(() => {
            this.gridData = [];
            this.counts = 0;
            this.search2();
          })
          .catch(() => {
            this.$message({
              type: "info",
              message: "已取消清空",
            });
          });
      },
      dels(row) {
        this.delones(row);
        var count = 0;
        for (var i = 0; i < this.gridData.length; i++) {
          count += 1;
        }
        this.counts = count;
        this.search2();
      },
      handleSelectChange(val, obj) {
        let selected = val.length && val.indexOf(obj) !== -1;
        if (selected == true) {
          if (this.gridData.length == 0) {
            this.gridData.push(obj);
          } else {
            var flag = true;
            for (var i = 0; i < this.gridData.length; i++) {
              if (this.gridData[i].customer_id == obj.customer_id) {
                flag = false;
                break;
              }
            }
            if (flag == true) {
              this.gridData.push(obj);
            } else {}
          }
        } else {
          this.delones(obj);
        }
        var count = 0;
        for (var i = 0; i < this.gridData.length; i++) {
          count += 1;
        }
        this.counts = count;
      },
      handleSelectionChange(val) {
        this.multipleSelection = val;
      },
      handleSelectAllChange() {
        if (this.multipleSelection.length == 0) {
          for (var i = 0; i < this.tableData1.length; i++) {
            this.delones(this.tableData1[i]);
          }
        } else {
          for (var i = 0; i < this.multipleSelection.length; i++) {
            this.addones(this.multipleSelection[i]);
          }
        }
        var count = 0;
        for (var i = 0; i < this.gridData.length; i++) {
          count += 1;
        }
        this.counts = count;
      },
      delones(row) {
        for (var i = 0; i < this.gridData.length; i++) {
          if (row.customer_id == this.gridData[i].customer_id) {
            this.gridData.splice(this.gridData.indexOf(this.gridData[i]), 1);
          }
        }
      },
      addones(row) {
        var flag = true;
        for (var i = 0; i < this.gridData.length; i++) {
          if (this.gridData[i].customer_id == row.customer_id) {
            flag = false;
            break;
          }
        }
        if (flag == true) {
          this.gridData.push(row);
        } else {}
      },
      show() {
        if (this.gridData.length == 0) {} else {
          for (var i = 0; i < this.gridData.length; i++) {
            for (var j = 0; j < this.tableData1.length; j++) {
              if (
                this.gridData[i].customer_id == this.tableData1[j].customer_id
              ) {
                this.$refs.multipleTables.toggleRowSelection(
                  this.tableData1[j],
                  true
                );
              }
            }
          }
        }
      },
      handleCurrentChange(val) {
        this.currentRow = val;
      },
      formatType: function (row, column, cellValue) {
        if (cellValue === "1") {
          return "国企";
        } else if (cellValue === "2") {
          return "民企";
        } else if (cellValue === "3") {
          return "外企";
        } else if (cellValue === "4") {
          return "政府";
        } else if (cellValue === "5") {
          return "军队";
        } else if (cellValue === "6") {
          return "院校";
        } else if (cellValue === "7") {
          return "医疗";
        } else if (cellValue === "8") {
          return "金融";
        } else if (cellValue === "9") {
          return "政府采购";
        } else if (cellValue === "10") {
          return "批发";
        } else if (cellValue === "11") {
          return "图文";
        } else if (cellValue === "12") {
          return "租赁";
        } else if (cellValue === "14") {
          return "央企";
        } else if (cellValue === "13") {
          return "其他";
        }
      },
      formatState: function (row, column, cellValue) {
        if (cellValue === 1) {
          return "潜在客户";
        } else if (cellValue === 2) {
          return "正式客户";
        } else if (cellValue === 3) {
          return "掉落客户";
        } else if (cellValue === 4) {
          return "丢弃客户";
        }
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
      handleClose(done) {
        if (this.box_flag) {
          this.box_flag = false;
        } else {
          this.box_flag = true;
        }
      },
      //弹窗的分页
      handleSizeChanges(val) {
        this.pagesizes = val;
        this.currentPages = 1
        this.search2();
      },
      //弹窗的分页
      handleCurrentChange1s(val) {
        this.currentPages = val;
        this.search2();
      },
      sortChange(column) {
        console.log(column);
        if (column.order == "ascending") {
          this.orderBy = "asc";
        } else if (column.order == "descending") {
          this.orderBy = "desc";
        } else {
          this.orderBy = "";
        }
        if (column.prop == "customer_num") {
          this.key = "customer_num ";
        } else if (column.prop == "add_date") {
          this.key = "add_date";
        } else {
          this.key = "";
        }
        this.currentPage = 1;
        this.search();
      },
      reset() {
        this.box_flag = false;
        this.currentPage = 1;
        this.customertype = '';
        this.search();
      },
      search() {
        var query = {
          page: this.currentPage,
          count: this.pagesize,
          type: "all",
          customer_attr: this.customertype,
          order_by: this.key,
          sort: this.orderBy,
          keyword: this.keywords,
          customer_state: this.status,
          saleman: this.saleman,
          admin_id: this.admin_id,
          gover_id: this.gover_id,
          quarantine: this.$store.state.is_isolation,
          query_type: 'list'
        };

        this.$fetchs("api/service/customer/customer/list?" + this.encode(query)).then((res) => {
          if (res.success == true) {
            this.tableData = res.data.data;
            this.total = res.data.total;
          } else {
            this.tableData = [];
            this.total = 0
          }
        });
      },
      search2() {
        var query = {
          page: this.currentPages,
          count: this.pagesizes,
          type: "all",
          // customer_attr: this.customertype,
          // order_by: this.key,
          // sort: this.orderBy,
          customer_attr: this.type1,
          keyword: this.keywordss,
          customer_state: this.statuss,
          saleman: this.salemans,
          // admin_id: this.admin_id,
          // gover_id: this.gover_id,
          quarantine: this.$store.state.is_isolation,
          query_type: 'list'
        };

        this.$fetchs("api/service/customer/customer/list?" + this.encode(query)).then((res) => {
          if (res.success == true) {
            this.tableData1 = res.data.data;
            this.totals = res.data.total;
            this.$nextTick(function () {
              this.show();
            });
          } else {
            this.tableData1 = [];
            this.totals = 0
          }
        });
      },
      find() {
        this.box_flag = false;
        this.currentPage = 1;
        this.search();
      },
      find2() {
        this.currentPages = 1;
        this.search2();
      },
    },
    computed: {
      bodyHeight() {
        return this.$store.state.bodyHeight;
      },
      baseUrl() {
        return this.$store.state.baseUrl;
      }
    },
    created() {
      this.loading = true
      this.search();
      this.search2();
      this.$fetch("/company-crew-query/sales").then((res) => {
        if (res.success == "true") {
          this.salemanList = res.result;
        } else {
          this.salemanList = [];
        }
        this.loading = false
      });
      var admin = {
        type: 'auth'
      }
      this.$post('/admin-list', this.encode(admin)).then(res => {
        if (res.success == 'true') {
          this.person0 = res.result
        } else {
          this.person0 = []
        }
      });
      var customer = {
        // is_pid: 1,
        type: "part",
        quarantine: this.$store.state.is_isolation
        // customer_attr: 1,
      };
      this.$fetchs("/api/service/customer/customer/list?" + this.encode(customer)).then((res) => {
        console.log(res);
        if (res.success == true) {
          this.customerList = res.data;
        } else {
          this.customerList = [];
        }
      });
      this.$fetch(
        "/government-platform-list/list/" + localStorage.getItem("company_id")
      ).then((res) => {
        console.log(res);
        if (res.success == "true") {
          this.platform = res.result;
        } else {
          this.platform = [];
        }
      });
    }
  };

</script>

<style scoped lang="less">
  .formExample {
    padding: 10px 10px 10px 10px ;
    .tanpagings {
      bottom: -66px;

      .newtop {
        margin-top: 8px;
      }
    }

    .head {
      width: 100%;
      line-height: 50px;

      .listType {
        position: relative;

        .listTh {
          width: 120px;
          position: absolute;
          left: -1px;
          top: 27px;
          border: 1px solid #eaeaea;
          background-color: white;
          z-index: 5;
          text-align: left;
          padding-left: 10px;
          display: none;

          label {
            margin: 3px 0;
          }
        }
      }

      .listType:hover .listTh {
        display: block;
      }

      .width400 {
        width: 100px;
      }

      .width500 {
        width: 120px;
      }

      >span {
        height: 28px;
        line-height: 28px;
        display: inline-block;
        margin-left: 15px;
      }

      .pass {
        margin-left: 15px;
      }
    }
    .synchronization {
      margin-left: 5px;
    }
    .form {
      position: relative;
      margin-top: 5px;
    }
     .filtration {
        margin-right: 50px;
     }
    .flip {
      position: fixed;
      left: 115px;
      bottom: 0;
      width: 100%;
      background-color: #eaeaea;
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

    .width500 {
      width: 120px;
    }
    .searchBar {
      position: relative;
      padding-left: 10px;
      line-height: 40px;

      .hundred {
        width: 100px;
      }

      .hundreds {
        width: 130px;
      }

      .reset {
        margin: 5px;
      }

      .hundredss {
        width: 250px;
      }

      .width350 {
        width: 350px;
      }

      .listType {
        position: relative;

        .listTh {
          width: 150px;
          height: 300px;
          overflow: auto;
          position: absolute;
          left: -1px;
          top: 27px;
          border: 1px solid #eaeaea;
          background-color: white;
          z-index: 5;
          text-align: left;
          padding-left: 10px;
          display: none;

          label {
            margin: 3px 0;
          }
        }
      }

      .listType:hover .listTh {
        display: block;
      }

      .width130 {
        width: 130px;
      }
    }
    .form {
      margin-top: 5px;
      position: relative;
    }

    .flip {
      position: fixed;
      width: 100%;
      left: 115px;
      bottom: 0;
      background-color: #eaeaea;
    }

    .paging {
      padding-left: 20px;
      width: 100%;
      background-color: #eeeeee;
      position: absolute;
      bottom: 0;
      left: 140px;
      right: 0;
    }

    #goodList {
      position: absolute;
      top: 51px;
      left: 0px;
      z-index: 99;
    }

    #goodList ul {
      list-style: none;
      border: 1px solid #eaeaea;
      max-height: 502px;
      overflow: hidden;
    }

    #goodList ul .active {
      background-color: #1053be;
      color: white;
    }

    #goodList ul li {
      width: 296px;
      height: 25px;
      line-height: 25px;
      text-indent: 10px;
      background-color: white;
      overflow: hidden;
    }
    #goodList ul li:hover {
      background-color: #1053be;
      color: white;
    }
  }

</style>
