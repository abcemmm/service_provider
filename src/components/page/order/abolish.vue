<template>
  <div class="formExample pd10 main-back" id="pdfDom">
    <div class="whole_head shadow">
      <div class="orderTop">
        <span class="guanli">订单管理 /</span>
        <span> {{TEXT.company_name_short}}销售单</span>
        <!-- <div class="top-icon"></div> -->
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
      </div>
    </div>
    <div class="form shadow" v-bind:style="'height:'+(bodyHeight-120)+'px'">
      <el-table :data="tableData" v-loading="loading" size="mini" :max-height="bodyHeight - 190" ref="singleTable">
        <el-table-column prop="admin_order_num" label="订单号" align="center" min-width='100px'>

        </el-table-column>
        <el-table-column prop="gp_order_num" label="平台订单号" show-overflow-tooltip min-width="200px"></el-table-column>
        <el-table-column prop="customer_name" label="客户名称" min-width="200px" show-overflow-tooltip>

        </el-table-column>
        <el-table-column prop="address" label="收货地址" min-width="250px" show-overflow-tooltip>

        </el-table-column>
        <el-table-column prop="receiver" label="联系人" min-width="150px" show-overflow-tooltip></el-table-column>
        <el-table-column prop="phone" label="电话" min-width="150px" align="center">
        </el-table-column>
        <el-table-column prop="customer_state" label="审核状态" min-width="150px" align="center">
          <template slot-scope="scope">
            <span>{{audit(scope.row.approve_status)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="customer_state" label="是否确认废止" width="150">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" v-if="scope.row.abolish_status == 0" @click="confirmed(scope.row)">待确定</el-button>
            <span>{{sure(scope.row.abolish_status)}}</span>
          </template>
        </el-table-column>

      </el-table>
      <div class="pagings">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage" :page-sizes="[20,50,100]" :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper" :total="total"></el-pagination>
      </div>
      <el-dialog title="提示" :visible.sync="dialogVisible" width="30%">
        <span>与客户确认是否废止？</span>
        <span slot="footer" class="dialog-footer">
          <el-button type="success" @click="confirmeds(listRow)" plain>确认</el-button>
          <el-button type="danger" @click="dialogVisible2 =  true" plain>拒绝</el-button>
          <el-button type="primary" @click="dialogVisible = false" plain>取消</el-button>
        </span>
      </el-dialog>
      <el-dialog title="拒绝理由" :visible.sync="dialogVisible2" width="30%">
        <span>请输入拒绝理由</span>
        <el-input style="margin-top:10px" type="textarea" :rows="2" placeholder="请输入拒绝理由" v-model="textarea">
        </el-input>
        <span slot="footer" class="dialog-footer">
          <el-button type="success" @click="noconfirmeds(listRow)" plain>确认</el-button>
          <el-button type="primary" @click="dialogVisible2 = false" plain>取消</el-button>
        </span>
      </el-dialog>
    </div>

  </div>
</template>

<script>
//   import "../../iconfont.js";
export default {
  name: "/formExample",
  data() {
    return {
      textarea: "", //拒绝理由
      listRow: "",
      dialogVisible: false,
      dialogVisible2: false,
      customer_name: "",
      customerList: [], //客户组
      customer_ids: "",
      keywordss: "",
      type1: "",
      statuss: "",
      salemans: "",
      keywords: "", //关键字
      status: "", //客户状态
      saleman: "", //销售员
      admin_id: "", //创建人
      gover_id: "", //客户来源
      salemanList: [],
      person0: [],
      platform: [],
      currentRow: null,
      id: "", //上级用户
      name: "", //上级用户
      popupflag: false,
      popupflag1: false,
      htmlTitle: "列表组件",
      tableData: [],
      tableData1: [],
      gridData: [],
      currentPage: 1,
      pagesize: 20,
      pagesizes: 20,
      currentPages: 1,
      total: 0,
      totals: 0,
      loading: true,
      filtration: "过滤",
      box_flag: false,
      multipleSelection: [],
      count: 0,
      counts: 0,
      customertype: "",
      orderBy: "",
      key: "",
      typeList: [
        {
          value: 1,
          label: "国企",
        },
        {
          value: 2,
          label: "民企",
        },
        {
          value: 3,
          label: "外企",
        },
        {
          value: 4,
          label: "政府",
        },
        {
          value: 5,
          label: "军队",
        },
        {
          value: 6,
          label: "院校",
        },
        {
          value: 7,
          label: "医疗",
        },
        {
          value: 8,
          label: "金融",
        },
        {
          value: 9,
          label: "政府采购",
        },
        {
          value: 10,
          label: "批发",
        },
        {
          value: 11,
          label: "图文",
        },
        {
          value: 12,
          label: "租赁",
        },
        {
          value: 13,
          label: "其他",
        },
        {
          value: 14,
          label: "央企",
        },
        {
          value: 15,
          label: "央采",
        },
      ],
      statusList: [
        {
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
    audit(row) {
      if (row == 0) {
        return "待审核";
      } else if (row == 1) {
        return "同意";
      } else if (row == 2) {
        return "不同意";
      }
    },
    noconfirmeds(row) {
      if (this.textarea == "") {
        this.$message({
          type: "warning",
          message: "请输入拒绝理由",
        });
        return;
      }
      var query = {
        id: row.id,
        abolish_status: 2,
        abolish_reason: this.textarea,
      };
      this.$posts("/api/service/abolish/confirm", this.encode(query)).then(
        (res) => {
          if (res.status_code == 200) {
            this.dialogVisible2 = false;
            this.dialogVisible = false;
            this.search();
          } else {
          }
        }
      );
    },
    confirmeds(row) {
      var query = {
        id: row.id,
        abolish_status: 1,
      };
      this.$posts("/api/service/abolish/confirm", this.encode(query)).then(
        (res) => {
          if (res.status_code == 200) {
            this.dialogVisible = false;
            this.search();
          } else {
          }
        }
      );
    },
    confirmed(row) {
      this.listRow = row;
      this.textarea = "";
      this.dialogVisible = true;
      // console.log(row);
      // this.$confirm("与客户确认是否废止？", "提示", {
      //   cancelButtonText: "否",
      //   confirmButtonText: "是",
      //   type: "warning",
      // })
      //   .then(() => {
      //     var query = {
      //       id: row.id,
      //       abolish_status: 1,
      //     };
      //     this.$posts("/api/service/abolish/confirm", this.encode(query)).then(
      //       (res) => {
      //         if (res.status_code == 200) {
      //           this.search();
      //         } else {
      //         }
      //       }
      //     );
      //   })
      //   .catch(() => {
      //     var query = {
      //       id: row.id,
      //       abolish_status: 2,
      //     };
      //     this.$posts("/api/service/abolish/confirm", this.encode(query)).then(
      //       (res) => {
      //         if (res.status_code == 200) {
      //           this.search();
      //         } else {
      //         }
      //       }
      //     );
      //   });
    },
    sure(row) {
      if (row == 1) {
        return "废止通过";
      } else if (row == 2) {
        return "废止驳回";
      }
    },
    //点击出现搜索后点击的每一项
    handleSelect(item) {
      this.id = item.id;
      this.name = item.value;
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
          this.search();
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消清空",
          });
        });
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
          } else {
          }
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
      } else {
      }
    },
    show() {
      if (this.gridData.length == 0) {
      } else {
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
      this.customertype = "";
      this.search();
    },
    search() {
      this.loading = true;
      var query = {
        page: this.currentPage,
        count: this.pagesize,
      };
      this.$fetchs("/api/service/abolish/lists?" + this.encode(query)).then(
        (res) => {
          if (res.status_code == 200) {
            this.tableData = res.data.data;
            this.total = res.data.total;
            this.loading = false;
          } else {
            this.tableData = [];
            this.total = 0;
          }
        }
      );
    },

    find() {
      this.box_flag = false;
      this.currentPage = 1;
      this.search();
    },
  },
  computed: {
    bodyHeight() {
      return this.$store.state.bodyHeight;
    },
    baseUrl() {
      return this.$store.state.baseUrl;
    },
  },
  created() {
    this.loading = true;
    this.search();
  },
};
</script>

<style scoped lang="less">
.orderTop span {
  color: #0430a0;
  font-size: 14px;
}

.orderTop .guanli {
  color: #333435;
}
.formExample {
  padding: 10px 10px 10px 10px;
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

    > span {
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
