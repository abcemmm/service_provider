<template>
  <div class="orderdetailss" @click="close">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">订单管理 /</span>
      <span> 批量修改开票信息</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <div class="foot-box">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <span class="bule-font">订单明细</span>
        </div>
        <p style="height: 36px; padding-top: 6px;"></p>
      </div>
      <!-- 新增订单----copy的 -->
      <el-table
        ref="singleTable"
        :data="tableData"
        style="width: 100%"
        v-loading="loadings"
        :max-height="bodyHeight - 221"
      >
        <el-table-column type="index" label=" " width="50"></el-table-column>
        <el-table-column
          property="admin_order_num"
          width="100"
          label="订单号"
        ></el-table-column>
        <el-table-column
          property="gp_order_num"
          width="150"
          label="平台订单号"
        ></el-table-column>
        <el-table-column
          property="name"
          width="200"
          label="商品名称"
          show-overflow-tooltip
        >
          <template slot-scope="scope">
            <span>{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          property="sku"
          width="100"
          label="商品编号"
        ></el-table-column>
        <el-table-column
          property="unit"
          width="100"
          label="单位"
        ></el-table-column>
        <el-table-column property="price" width="100" label="单价">
        </el-table-column>
        <el-table-column property="count" width="100" label="数量">
        </el-table-column>
        <el-table-column property="count" width="100" label="商品总价">
          <template slot-scope="scope">
            <span v-if="scope.row.goods_id == '' ? false : true">{{
              scope.row.amount
            }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="invoice_name"
          min-width="200"
          label="开票名称"
          show-overflow-tooltip
          fixed="right"
        >
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.invoice_name"></el-input>
          </template>
        </el-table-column>
        <el-table-column prop="invoice_unit" width="100" label="开票单位" fixed="right">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.invoice_unit"></el-input>
          </template>
        </el-table-column>
        <el-table-column prop="invoice_model" width="150" label="开票型号" fixed="right">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.invoice_model"></el-input>
          </template>
        </el-table-column>
        <el-table-column width="150" prop="invoice_cate_name" label="开票分类" fixed="right">
          <template slot-scope="scope">
            <el-button
              size="mini"
              :type="scope.row.invoice_cate_name == '' ? 'danger' : ''"
              @click="showClass(scope.row)"
            >
              {{
                scope.row.invoice_cate_name == ""
                  ? "未配置"
                  : scope.row.invoice_cate_name
              }}</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      <!--新增订单--- copy的 -->
      <!-- 提交订单 -->
      <div style="width:100%;text-align:center">
        <el-button
          class="submitorder"
          size="large"
          type="primary"
          @click="submitForm"
          :loading="loadingss"
          >{{ loadingss == false ? "确认保存" : "请稍后" }}</el-button
        >
      </div>
      <!-- 提交订单 -->
    </div>
    <!-- 弹窗 -->
    <div class="darkBoxs" v-if="cateflag">
      <div class="mains">
        <div class="top">
          <span>选择开票分类</span>
          <i class="el-icon-close right" @click="cateflag = false"></i>
        </div>
        <div class="bidding">
          <el-select
            v-model="cate_id"
            filterable
            remote
            style="width:100%"
            reserve-keyword
            placeholder="请输入关键词"
            :remote-method="remoteMethod"
            :loading="loading"
          >
            <el-option
              v-for="item in options"
              :key="item.cate_id"
              :label="item.cate_name"
              :value="item.cate_id"
            >
            </el-option>
          </el-select>
        </div>
        <div class="bottom">
          <el-button size="mini" type="primary" @click="sureCate"
            >确定</el-button
          >
          <el-button size="mini" @click="cateflag = false">取消</el-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import "../icon/iconfont.js";
export default {
  name: "",
  components: {},
  data() {
    return {
      platform: [],
      gover_id: "", //订单来源
      gp_order_num: "", //来源订单号
      fullflag: false, //控制全屏显示的开关
      defaultProps: {
        children: "children",
        label: "name",
      },
      receiver: "",
      expressComps: [],
      returnCustomer: [], //储存掉接口返回的客户联想的数据
      returnSection: [], //存储部门的数据
      returnEmployee: [], //储存联系人的数据
      customerId: "", //存客户的id，之后调接口的时候需要传进去
      now: -1, //不知道是啥，删了还报错
      filterText: "", //部门关键词过滤
      departFlag: false, //控制部门的下拉选项
      customerFlag: false, //客户搜索联想默认是关闭
      salemanList: [], //调销售员的接口的数据
      ruleForm: {
        order: "gp", //订单模式
        name: "", //客户
        bumenname: "", //部门名称
        bumenid: "", //部门id
        user: "", //联系人
        phone: "", //电话
        jiesuan: "1", //结算方式
        invoice: "0", //发票类型
        saleman_id: "", //销售员
        saleman_name: "", //销售员
        address: "", //收货地址
        payment_type: "1", //账期类型
        remark: "",
        payment_label: null,
        customer_designation: "",
      },
      tableData: [],
      //表单验证规则
      rules: {
        order: [
          {
            required: true,
            message: "请选择订单模式",
            trigger: "change",
          },
        ],
        name: [
          {
            required: true,
            message: "请输入客户名称",
            trigger: "blur",
          },
        ],
        bumenname: [
          {
            required: true,
            message: "请输入部门名称",
            trigger: "change",
          },
        ],
        user: [
          {
            required: true,
            message: "请输入联系人",
            trigger: "change",
          },
        ],
        phone: [
          {
            required: true,
            message: "请输入电话",
            trigger: "blur",
          },
          {
            pattern: /^1[3456789]\d{9}$/,
            message: "请输入正确的手机号码",
          },
        ],
        jiesuan: [
          {
            required: true,
            message: "请选择结算方式",
            trigger: "change",
          },
        ],
        invoice: [
          {
            required: true,
            message: "请选择发票类型",
            trigger: "change",
          },
        ],
        saleman_name: [
          {
            required: true,
            message: "请选择销售员",
            trigger: "blur",
          },
        ],
        address: [
          {
            required: true,
            message: "请输入收货地址",
            trigger: "blur",
          },
        ],
      },
      copyflag: false, //控制弹窗显示隐藏
      del_goods: [],
      create_goods: [],
      update_goods: [],
      totalAmount: 0,
      totalCount: 0,
      cateflag: false,
      cate_id: "",
      loading: false,
      loadings: false,
      loadingss: false,
      options: [],
      chooseGoods: null,
      is_open_group: 0,
      is_customer_group: false,
      customer_group_id: "",
      customer_group: [],
      admin_order_num: "",
      salesmanflag: false,
      timeout: null,
      payment: [],
    };
  },
  computed: {
    bodyHeight() {
      return this.$store.state.bodyHeight;
    },
    is_isolation() {
      return this.$store.state.is_isolation;
    },
    is_distribute() {
      return sessionStorage.getItem("is_distribute");
    },
  },
  beforeMount() {},
  mounted() {},
  methods: {
    querySearchAsync(queryString, cb) {
      console.log(queryString);
      clearTimeout(this.timeout);
      var results = [];
      if (queryString == "") {
        cb(results);
      } else {
        var find = {
          username: queryString,
          page: 1,
        };
        this.$fetchs(
          "/api/service/admin/sellers/list?" + this.encode(find)
        ).then((res) => {
          if (res.data.data.length != 0) {
            var result = res.data.data;
            for (let i = 0; i < result.length; i++) {
              const element = result[i];
              results.push({
                value: element.username,
                id: element.admin_id,
              });
            }
            console.log(results);
            cb(results);
          } else {
            results = [];
            cb(results);
          }
        });
      }
    },
    handleSelect(item) {
      console.log(item);
      this.ruleForm.saleman_id = item.id;
      this.ruleForm.saleman_name = item.value;
    },
    getSalesmanClose(val) {
      this.salesmanflag = val;
    },
    getSalesman(val) {
      console.log(val);
      this.ruleForm.saleman_id = val.admin_id;
      this.ruleForm.saleman_name = val.username;
      this.salesmanflag = false;
    },
    sureCate() {
      if (this.cate_id == "") {
        this.$notify.error({
          title: "提示",
          message: "请选择开票分类",
        });
      } else {
        let obj = {};
        obj = this.options.find((item) => {
          return item.cate_id === this.cate_id;
        });
        this.chooseGoods.invoice_cate = this.cate_id;
        this.chooseGoods.invoice_cate_name = obj.cate_name;
        this.chooseGoods.tax_rate = obj.tax_rate;
        this.chooseGoods.duty = obj.duty;
        // this.chooseGoods.invoice_name = obj.cate_name
        this.chooseGoods.is_mod = true;
        this.cateflag = false;
      }
    },
    remoteMethod(query) {
      if (query !== "") {
        this.loading = true;
        this.$fetchs(
          "api/service/good/category?name=" + query + "&type=1"
        ).then((res) => {
          if (res.length == 0) {
            this.options = [];
          } else {
            this.options = res;
          }
          this.loading = false;
        });
      } else {
        this.options = [];
      }
    },
    showClass(row) {
      this.cateflag = true;
      this.chooseGoods = row;
      this.cate_id = "";
    },
    // 关闭弹窗联想冒泡
    close() {
      for (let i = 0; i < this.tableData.length; i++) {
        this.tableData[i].flag = false;
      }
    },
    add() {
      this.tableData.push({
        goods_id: "",
        name: "",
        price: "",
        count: "",
        // total_pri_mode: 0,
        amount: "",
        // in_remark: "",
        // goods_remark: "",
        // is_gift: false,
        unit: "",
        // inventory: "",
        invoice_name: "",
        invoice_unit: "",
        invoice_model: "",
        invoice_cate: "",
        invoice_cate_name: "",
        flag: false,
        sku: "",
      });
    },
    // 点击提交订单调接口
    submitForm() {
      let list = [];
      let count = 0;
      for (let index = 0; index < this.tableData.length; index++) {
        const element = this.tableData[index];
        if (
          // element.invoice_name != "" &&
          element.invoice_cate != ""
          // element.invoice_model != "" &&
          // element.invoice_unit != ""
        ) {
          list.push({
            item_id: element.item_id,
            invoice_name: element.invoice_name,
            invoice_cate: element.invoice_cate,
            invoice_model: element.invoice_model,
            invoice_unit: element.invoice_unit,
            goods_id: element.goods_id,
            tax_rate: element.tax_rate,
            duty: element.duty,
          });
        } else {
          count += 1;
        }
      }
      if (list.length != 0) {
        let html = "";
        if (count == 0) {
          html = "是否保存开票信息?";
        } else {
          html =
            "当前有" +
            count +
            "条明细开票信息不完整, 是否继续保存其余明细信息?";
        }
        this.$confirm(html, "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(() => {
            this.loadingss = true;
            var query = {
              data: JSON.stringify(list),
            };
            this.$posts(
              "api/service/order/batch/update/invoice/cate",
              this.encode(query)
            ).then((res) => {
              if (res.status_code == 200) {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success",
                });
                this.update();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message,
                });
                this.update();
              }
              this.loadingss = false;
            });
          })
          .catch(() => {
            this.$message({
              type: "info",
              message: "已取消",
            });
          });
      }else{
        this.$notify.error({
          title: "提示",
          message: '当前明细都没有配置开票分类',
        });
      }
    },
    //客户模糊查询联想的接口
    find(e) {
      if (this.ruleForm.name == "") {
        this.returnCustomer = [];
        this.departFlag = false;
        this.ruleForm.customers = "";
      } else {
        var keywords = {
          keyword: this.ruleForm.name,
          type: "all",
          page: 1,
          count: 20,
          quarantine: this.$store.state.is_isolation,
        };
        this.$fetchs(
          "/api/service/customer/customer/list?" + this.encode(keywords)
        ).then((res) => {
          if (res.data.data.length !== 0) {
            this.returnCustomer = res.data.data;
            this.customerFlag = true;
            this.departFlag = false;
          } else {
            this.returnCustomer = [];
          }
        });
      }
    },
    changeGroup() {
      if (this.is_customer_group == true) {
        this.customer_group_id = "";
      } else {
        this.ruleForm.name = "";
        this.customerId = "";
        this.ruleForm.jiesuan = "";
        this.ruleForm.invoice = "";
        this.ruleForm.payment_type = "";
        this.ruleForm.saleman_id = "";
        this.ruleForm.saleman_name = "";
        this.ruleForm.address = "";
      }
    },
    pointCustomers() {
      let obj = {};
      obj = this.customer_group.find((item) => {
        return item.customer_id === this.customer_group_id;
      });
      if (obj.detail != null) {
        this.ruleForm.jiesuan = obj.detail.pay_type == "月结" ? "2" : "1";
        this.ruleForm.invoice = obj.detail.invoice_type;
        this.ruleForm.payment_type =
          obj.detail.payment_type == null
            ? ""
            : obj.detail.payment_type.toString();
        this.ruleForm.saleman_id = obj.detail.saleman;
        var query = {
          admin_id: this.ruleForm.saleman_id,
        };
        this.$fetchs("api/pcadmin/admin/detail?" + this.encode(query)).then(
          (res) => {
            if (res.data == null) {
              this.ruleForm.saleman_name = "";
            } else {
              this.ruleForm.saleman_name = res.data.username;
            }
          }
        );
      } else {
        this.ruleForm.jiesuan = "1";
        this.ruleForm.invoice = "0";
        this.ruleForm.saleman_id = "";
        this.ruleForm.saleman_name = "";
        this.ruleForm.payment_type = "1";
      }
      this.$fetchs(
        "/api/service/customer/deparments/" + this.customer_group_id
      ).then((res) => {
        if (res.success == true) {
          // 部门的数据
          this.returnSection = res.data;
          this.ruleForm.bumenname = res.data[0].name;
          this.ruleForm.bumenid = res.data[0].c_department_id;
          var user = {
            limit: 50,
            page: 1,
            department_id: this.ruleForm.bumenid,
            customer_id: this.customer_group_id,
          };
          this.$fetchs(
            "/api/service/customer/employees?" + this.encode(user)
          ).then((res) => {
            if (res.length !== 0) {
              // 联系人的数据
              this.returnEmployee = res.data;
              this.ruleForm.user = res.data[0].c_employee_id;
              this.ruleForm.phone = res.data[0].mobile_phone;
              this.ruleForm.address = res.data[0].employee_address;
            } else {
              this.returnEmployee = [];
            }
          });
        } else {
          this.returnSection = [];
        }
      });
    },
    // 点击模糊查询结果
    pointCustomer(item) {
      this.disFlag = false;
      this.customerId = item.customer_id;
      this.ruleForm.name = item.full_name;
      this.customerFlag = false;
      this.is_open_group = item.is_open_group;
      this.is_customer_group = false;
      this.customer_group_id = "";
      this.customer_group = [];
      if (this.is_open_group == 2) {
        this.$fetchs(
          "/api/service/customer/groupCustomerIndex/" + item.customer_id
        ).then((res) => {
          this.customer_group = res;
        });
      }
      if (item.detail != null) {
        this.ruleForm.jiesuan = item.detail.pay_type == "月结" ? "2" : "1";
        this.ruleForm.invoice = item.detail.invoice_type;
        this.ruleForm.payment_type =
          item.detail.payment_type == null
            ? ""
            : item.detail.payment_type.toString();
        this.ruleForm.saleman_id = item.detail.saleman;
        var query = {
          admin_id: this.ruleForm.saleman_id,
        };
        this.$fetchs("api/pcadmin/admin/detail?" + this.encode(query)).then(
          (res) => {
            if (res.data == null) {
              this.ruleForm.saleman_name = "";
            } else {
              this.ruleForm.saleman_name = res.data.username;
            }
          }
        );
      } else {
        this.ruleForm.jiesuan = "1";
        this.ruleForm.invoice = "0";
        this.ruleForm.saleman_id = "";
        this.ruleForm.saleman_name = "";
        this.ruleForm.payment_type = "1";
      }

      this.$fetchs("/api/service/customer/deparments/" + item.customer_id).then(
        (res) => {
          if (res.success == true) {
            // 部门的数据
            this.returnSection = res.data;
            this.ruleForm.bumenname = res.data[0].name;
            this.ruleForm.bumenid = res.data[0].c_department_id;
            var user = {
              limit: 50,
              page: 1,
              department_id: this.ruleForm.bumenid,
              customer_id: this.customerId,
            };
            this.$fetchs(
              "/api/service/customer/employees?" + this.encode(user)
            ).then((res) => {
              if (res.length !== 0) {
                // 联系人的数据
                this.returnEmployee = res.data;
                this.ruleForm.user = res.data[0].c_employee_id;
              } else {
                this.returnEmployee = [];
              }
            });
          } else {
            this.returnSection = [];
          }
        }
      );
    },
    //点击部门的时候那个联想框的关闭与否
    showTree() {
      this.departFlag = true;
    },
    showTrees() {
      this.departFlag = true;
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },
    //点击部门出现联想，然后渲染到输入框里
    handleNodeClick(data) {
      this.ruleForm.bumenname = data.name;
      this.ruleForm.bumenid = data.c_department_id;
      this.filterText = data.name;
      this.departFlag = false;
      var user = {
        limit: 50,
        page: 1,
        department_id: this.ruleForm.bumenid,
        customer_id:
          this.is_customer_group == true
            ? this.customer_group_id
            : this.customerId,
      };
      this.$fetchs("/api/service/customer/employees?" + this.encode(user)).then(
        (res) => {
          if (res.length !== 0) {
            // 联系人的数据
            this.returnEmployee = res.data;
          } else {
            this.returnEmployee = [];
          }
        }
      );
    },
    //  改变联系人,电话和地址
    chooseLink() {
      for (var i = 0; i < this.returnEmployee.length; i++) {
        if (this.ruleForm.user == this.returnEmployee[i].c_employee_id) {
          this.ruleForm.phone = this.returnEmployee[i].mobile_phone;
          if (this.returnEmployee[i].default_address) {
            this.ruleForm.address = this.returnEmployee[i].default_address;
            this.receiver = this.returnEmployee[i].user_name;
          } else {
            if (this.returnEmployee[i].employee_address) {
              if (this.returnEmployee[i].employee_address == " ") {
                this.ruleForm.address = this.returnEmployee[i].company_address;
                this.receiver = this.returnEmployee[i].username;
              } else {
                this.ruleForm.address = this.returnEmployee[i].employee_address;
                this.receiver = this.returnEmployee[i].username;
              }
            } else {
              this.ruleForm.address = this.returnEmployee[i].company_address;
              this.receiver = this.returnEmployee[i].username;
            }
          }
        }
      }
    },
    //提示用户要先选择客户才能查询商品
    finds(row) {
      row.flag = false;
      this.chooseGood = row;
      var good = {
        name: row.name,
        // customer_id: this.customerId,
        // type: "all",
        // pattren: this.ruleForm.mode,
        // source: "self",
      };
      this.$fetchs("/api/service/good/goods?name=" + row.name).then((res) => {
        if (res.length !== 0) {
          this.returnGood = res;
          row.flag = true;
        } else {
          this.returnGood = [];
          row.flag = false;
        }
      });
    },
    //出现商品点击的每一项
    pointGood(item) {
      for (var i = 0; i < this.tableData.length; i++) {
        if (this.tableData[i].goods_id == item.goods_id) {
          this.$notify.error({
            title: "提示",
            message: "有重复商品",
          });
          return;
        }
      }
      if (item.duty == "" || item.duty == null || item.duty == "0") {
        this.$notify.error({
          title: "提示",
          message: "商品未配置税收编码，不能添加",
        });
      } else if (item.tax_rate == null || item.tax_rate == "") {
        this.$notify.error({
          title: "提示",
          message: "商品未配置税率，不能添加",
        });
      } else {
        this.chooseGood.name = item.full_name;
        this.chooseGood.goods_id = item.goods_id;
        this.chooseGood.flag = false;
        this.chooseGood.sku = item.sku;
        this.chooseGood.count = 1;
        this.chooseGood.price = 0;
        this.chooseGood.unit = item.unit;
        this.chooseGood.amount = 0;
        this.chooseGood.invoice_name = item.full_name;
        this.chooseGood.invoice_cate = item.cate_id;
        this.chooseGood.invoice_cate_name = item.category_one.cate_name;
        this.chooseGood.invoice_unit = item.unit;
        this.chooseGood.invoice_model = item.model;
        this.totals();
      }
    },
    // 表格添加/删除操作
    handleEdit(index, row) {},
    handleDelete(index, row) {},
    del(row, index) {
      if (row.item_id != undefined) {
        this.del_goods.push({
          item_id: row.item_id,
        });
        this.tableData.splice(index, 1);
      } else {
        this.tableData.splice(index, 1);
      }
      this.totals();
      if (this.tableData.length == 0) {
        this.tableData.push({
          goods_id: "",
          name: "",
          unit: "",
          price: "",
          // inventory: "",
          count: "",
          // total_pri_mode: 0,
          amount: "",
          // in_remark: "",
          // goods_remark: "",
          // is_gift: false,
          invoice_name: "",
          invoice_unit: "",
          invoice_model: "",
          invoice_cate: "",
          invoice_cate_name: "",
          flag: false,
          sku: "",
        });
      }
    },
    mod1(row) {
      var reg = /^(\+|-)?([1-9][0-9]*(\.\d+)?|(0\.(?!0+$)\d+))$/;
      if (reg.test(row.price)) {
        row.amount = this.fixed(row.price * row.count);
        row.is_mod = true;
      } else {
        row.price = 1;
        row.amount = this.fixed(row.price * row.count);
        row.is_mod = true;
      }
      this.totals();
    },
    mod2(row) {
      var reg = /^([1-9][0-9]*(\.\d+)?|(0\.(?!0+$)\d+))$/;
      if (reg.test(row.count)) {
        row.amount = this.fixed(row.price * row.count);
        row.is_mod = true;
      } else {
        row.count = 1;
        row.amount = this.fixed(row.price * row.count);
        row.is_mod = true;
      }
      this.totals();
    },
    isMod(row) {
      if (row.invoice_name == "") {
        row.invoice_name = row.name;
      }
      row.is_mod = true;
    },
    update() {
      var id = this.$route.params.id;
      this.loadings = true;
      let query = {
        order_ids: id,
      };
      this.$fetchs(
        "/api/service/order/get/orders/items?" + this.encode(query)
      ).then((res) => {
        if (res.status_code == 200) {
          let result = res.data;
          let list = [];
          for (let i = 0; i < result.length; i++) {
            const element = result[i];
            let part = {
              goods_id: element.goods_id,
              name: element.name,
              unit: element.unit,
              price: element.price,
              count: element.count,
              amount: element.amount,
              item_id: element.item_id,
              invoice_name: "",
              invoice_unit: "",
              invoice_model: "",
              invoice_cate: "",
              invoice_cate_name: "",
              sku: element.goods ? element.goods.sku : '',
              admin_order_num: element.order.admin_order_num,
              gp_order_num: element.order.gp_order_num,
              tax_rate:'',
              duty:''
            };
            if (
              element.invoices_names != null &&
              element.invoices_names.invoice_name != ""
            ) {
              part.invoice_name = element.invoices_names.invoice_name;
            } else {
              part.invoice_name = element.name;
            }
            if (
              element.invoices_names != null &&
              element.invoices_names.invoice_unit != ""
            ) {
              part.invoice_unit = element.invoices_names.invoice_unit;
            } else {
              part.invoice_unit = element.unit;
            }
            if (
              element.invoices_names != null &&
              element.invoices_names.invoice_model != ""
            ) {
              part.invoice_model = element.invoices_names.invoice_model;
            } else {
              part.invoice_model = element.goods ? element.goods.model : '';
            }
            if (
              element.invoices_names != null &&
              element.invoices_names.cate != null &&
              element.invoices_names.cate.duty != "" &&
              element.invoices_names.cate.tax_rate != "" &&
              element.invoices_names.cate.duty != null &&
              element.invoices_names.cate.tax_rate != null
            ) {
              part.invoice_cate = element.invoices_names.cate.cate_id;
              part.invoice_cate_name = element.invoices_names.cate.cate_name;
              part.tax_rate = element.invoices_names.cate.tax_rate;
              part.duty = element.invoices_names.cate.duty;
            } else if (
              element.goods.category_one != null &&
              element.goods.category_one.duty != "" &&
              element.goods.category_one.tax_rate != "" &&
              element.goods.category_one.duty != null &&
              element.goods.category_one.tax_rate != null
            ) {
              part.invoice_cate = element.goods.category_one.cate_id;
              part.invoice_cate_name = element.goods.category_one.cate_name;
              part.tax_rate = element.goods.category_one.tax_rate;
              part.duty = element.goods.category_one.duty;
            }
            list.push(part);
          }
          this.tableData = list;
          this.loadings = false;
        } else {
          this.tableData = [];
          this.loadings = false;
        }
      });
    },
    noMod(row) {
      row.is_mod = false;
    },
    sureMod(row) {
      if (row.invoice_unit == "") {
        this.$notify.error({
          title: "提示",
          message: "开票单位不能为空",
        });
        return;
      }
      if (row.invoice_name == "") {
        this.$notify.error({
          title: "提示",
          message: "开票名称不能为空",
        });
        return;
      }
      if (row.invoice_cate == "") {
        this.$notify.error({
          title: "提示",
          message: "开票分类不能为空",
        });
        return;
      }
      row.is_mod = false;
      var query = {
        item_id: row.item_id,
        invoice_name: row.invoice_name,
        invoice_cate: row.invoice_cate,
        invoice_model: row.invoice_model,
        invoice_unit: row.invoice_unit,
      };
      this.$posts(
        "api/service/checkingOrder/item/names",
        this.encode(query)
      ).then((res) => {
        if (res.success == true) {
          this.$notify({
            title: "成功",
            message: res.data,
            type: "success",
          });
          this.update();
        } else {
          this.$notify.error({
            title: "提示",
            message: res.data,
          });
          this.update();
        }
      });
    },
    totals() {
      this.totalAmount = 0;
      this.totalCount = 0;
      for (var i = 0; i < this.tableData.length; i++) {
        if (this.tableData[i].goods_id == "") {
        } else {
          this.totalAmount += this.tableData[i].amount * 1;
          this.totalCount += 1;
        }
      }
      this.totalAmount = this.fixed(this.totalAmount * 1);
    },
  },

  created() {
    this.update();
  },
  watch: {
    //监听部门那个树
    filterText(val) {
      this.$refs.tree2.filter(val);
    },
  },
};
</script>
<style lang="less" scoped>
//表单浮动样式
.floatLeft {
  width: 33.333%;
  padding: 0 20px;
  float: left;
}

.wid100 {
  width: 100%;
}

.orderdetailss {
  padding: 20px;
}

// 文字
.orderTop span {
  color: #0430a0;
  font-size: 14px;
}

.orderTop .guanli {
  color: #333435;
}

.top-icon {
  border-bottom: 2px solid #0430a0;
  height: 5px;
  width: 15px;
  margin-left: 20px;
}

// 基本信息部分
.search-box {
  width: 100%;
  background-color: #fff;
  margin-top: 20px;
  margin-bottom: 30px;
  // overflow: hidden;
  position: relative;

  .empty {
    width: 100%;
    height: 100%;
    position: absolute;
    z-index: 2;
  }
}

//竖杠
.bule-icon {
  border-right: 2px solid #0430a0;
  margin-right: 7px;
  // padding-left: 10px;
  height: 9px;
  display: inline-block;
}

//文字
.bule-font {
  color: #1a43a9;
  font-size: 12px;
}

.basedetails {
  padding: 0 15px;
  line-height: 35px;

  > label {
    margin-left: 15px;
    font-size: 14px;
  }
}

// 图标的flex
.icon-buju {
  display: flex;
  justify-content: space-between;
  cursor: pointer;
}

// lyout布局
.el-row {
  // margin-bottom: 20px;
  &:last-child {
    margin-bottom: 0;
  }
}

.el-col {
  border-radius: 4px;
}

.grid-content {
  border-radius: 4px;
  min-height: 36px;
}

.row-bg {
  padding: 10px 0;
  // background-color: #f9fafc;
}

.address {
  margin-left: 71px;
}

// 创建订单按钮
.creatbutton {
  margin: 30px 0 20px 0;
  width: 100px;
  height: 30px;
  background-color: #1943a9;
  color: #fff;
  text-align: center;
  line-height: 30px;
  cursor: pointer;
}

.font {
  font-size: 14px;
}

// 底部订单明细
.foot-box {
  width: 100%;
  // height: 452px;
  background-color: #fff;
  margin-top: 10px;
}

.foot-boxs {
  width: 100%;
  height: 100%;
  background: white;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 101;
  padding: 10px;
  border-radius: 2px;
}

.quanpingicon {
  width: 22px;
  height: 22px;
  font-size: 26px;
  color: #646565;
}

// 提交订单
.submitorder {
  text-align: center;
  float: center;
  margin: 10px;
  display: inline-block;
}

.total {
  height: 32px;
  line-height: 30px;
  font-size: 14px;
  float: left;
  margin: 10px;
  display: inline-block;

  label {
    color: #1a43a9;
    font-size: 16px;
    margin-right: 15px;
  }
}

// 图标样式
.icon-daoru {
  width: 22px;
  height: 22px;
  font-size: 12px;
  margin-right: 15px;
}

.icon-quanping1 {
  width: 22px;
  height: 22px;
  font-size: 12px;
}

// 弹窗
.darkBoxs {
  width: 100%;
  height: 100%;
  position: fixed;
  left: 0;
  top: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 100;

  .main {
    width: 890px;
    height: 430px;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;

    .top {
      margin-bottom: 10px;

      span {
        font-size: 14px;
        font-weight: bolder;
      }

      i {
        font-size: 18px;
        cursor: pointer;
        color: #bfbfbf;
      }

      .right {
        float: right;
        margin-left: 10px;
      }
    }

    .bidding {
      padding: 10px 0;
      text-align: center;

      span {
        font-size: 16px;
        margin: 0 10px;
      }

      .blue {
        color: #409eff;
      }

      .grey {
        color: #888;
      }

      i {
        font-size: 16px;
      }
    }

    .bottom {
      overflow: hidden;
      text-align: center;
      position: absolute;
      bottom: 10px;
      left: 10px;
      right: 10px;

      .sure {
        background: #3f51b5;
        color: white;
      }
    }
  }

  .mains {
    width: 400px;
    height: 200px;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;

    .top {
      margin-bottom: 10px;

      span {
        font-size: 14px;
        font-weight: bolder;
      }

      i {
        font-size: 18px;
        cursor: pointer;
        color: #bfbfbf;
      }

      .right {
        float: right;
        margin-left: 10px;
      }
    }

    .bidding {
      padding: 10px 0;
      text-align: center;

      span {
        font-size: 16px;
        margin: 0 10px;
      }

      .blue {
        color: #409eff;
      }

      .grey {
        color: #888;
      }

      i {
        font-size: 16px;
      }
    }

    .bottom {
      overflow: hidden;
      text-align: center;
      position: absolute;
      bottom: 10px;
      left: 10px;
      right: 10px;

      .sure {
        background: #3f51b5;
        color: white;
      }
    }
  }
}

.lianjie {
  font-size: 12px;
  text-align: center;
}

.xuxian {
  width: 792px;
  height: 300px;
  border: 1px dashed #ccc;
  margin: 15px auto;
  // display: flex;
  // justify-content: space-around;
  // align-items: center;
}

.customer {
  position: relative;

  .customerList {
    position: absolute;
    left: 0;
    top: 40px;
    z-index: 2;

    ul {
      list-style: none;
      border: 1px solid #eaeaea;
      max-height: 502px;
      overflow: hidden;

      li {
        width: 500px;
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

      .active {
        background-color: #409eff;
        color: white;
      }
    }
  }
}

// 部门树样式
.tree {
  position: absolute;
  left: 0;
  top: 30px;
  z-index: 99;
  // width: 100%;
  // border: 1px solid #eaeaea;
}

.tree2 {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 99;
  width: 200px;
  // border: 1px solid #eaeaea;
}

.demo-ruleForm {
  position: relative;
  // margin-top: 20px;
}

// 商品点击的每一项的样式
.goodList {
  background: white;
  z-index: 999;

  ul {
    list-style: none;
    max-height: 502px;
    overflow: hidden;

    li {
      width: 500px;
      height: 25px;
      line-height: 25px;
      text-indent: 10px;
      font-size: 12px;
      background-color: white;
      overflow: hidden;
    }

    li:hover {
      background-color: #eaf4fe;
      color: #2585eb;
      cursor: pointer;
    }
  }
}
</style>

<style lang="less">
.orderdetailss .shou-input .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
}

.orderdetailss .all-input .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
  // width: 220px;
}

.orderdetailss .row-bg {
  padding: 6px 0;
}

.orderdetailss .grid-content label {
  text-align-last: right;
}

.orderdetailss .el-button--primary {
  border-color: #fff;
}

.orderdetailss .el-upload--text {
  margin: 50px 0 0 225px;
}

.orderdetailss .el-upload__tip {
  margin-left: 222px;
}
</style>
<style lang="less">
.el-tree-node__expand-icon + span::before {
  display: inline-block;
  height: 18px;
  width: 18px;
  vertical-align: text-bottom;
}

.el-tree-node__content {
  .el-tree-node__expand-icon + span::before {
    content: url(../../../img/folder.png);
  }
}

.el-tree-node__children {
  .is-leaf + span::before {
    content: url(../../../img/Paper.png);
  }
}

.el-tree-node__label {
  line-height: 20px;
}
</style>
