<template>
  <div class="goodsearch" @click="supplierFlag = false">
    <div class="main">
      <div class="top">
        <span>商品检索</span>
        <i class="el-icon-circle-close close" @click="close"></i>
        <i class="el-icon-refresh close" @click="reset"></i>
        <el-button style="float: right;margin: 5px;" type="primary" size="mini" @click="search">搜索</el-button>
        <el-input size="mini" placeholder="关键字" class="width150" @keyup.enter.native="find" v-model="keyword" clearable>
        </el-input>
        <el-input size="mini" placeholder="sku" class="width150" v-model="sku" @keyup.enter.native="find" clearable>
        </el-input>
        <div style="position:relative;float:right;margin-left:5px;">
          <el-input size="mini" style="width: 100%;" v-model="supplier_name" placeholder="检索供应商" @input="finds($event)">
          </el-input>

          <div class="supplierList" v-if="supplierFlag">
            <ul>
              <li v-for="(item, index) in returnSupplier" :key="index" @click="pointSupplier(item)">{{ item.full_name }}
              </li>
            </ul>
          </div>
        </div>
        <el-select size="mini" style="float:right;margin-left:5px;line-height:40px" v-model="tag" placeholder="选择标签" clearable>
          <el-option v-for="item in tag_list" :key="item.tag_id" :label="item.tag_name" :value="item.tag_id">
          </el-option>
        </el-select>
      </div>
      <div class="middle">
        <div class="left">
          <el-input size="mini" class="search1" style="width:185px;" placeholder="输入关键  字进行过滤" v-model="filterText">
            <i slot="prefix" class="el-input__icon el-icon-search"></i>
          </el-input>
          <el-tree :data="type" :props="defaultPropss" @node-click="handleNodeClicks" node-key="cate_id"
            :default-expanded-keys="[1]" :accordion="true" :filter-node-method="filterNode" ref="tree2"
            :expand-on-click-node="false" :highlight-current="true" v-bind:style="{ height: 470 + 'px' }" class="trees">
          </el-tree>
        </div>
        <div class="right">
          <el-table :data="tableDatas" v-loading="loading" :max-height="485" style="width: 100%" ref="multipleTable"
            highlight-current-row @current-change="handleChange" size="mini">
            <el-table-column label="商品编号" align="center" width="90">
              <template slot-scope="scope">
                <span>{{scope.row.sku}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="cate_name" label="分类" :show-overflow-tooltip="true" width="100">
            </el-table-column>
            <el-table-column prop="goods_name" label="名称" :show-overflow-tooltip="true" min-width="250">
            </el-table-column>
            <el-table-column prop="unit" label="单位" align="center" width="50"></el-table-column>
            <el-table-column prop="shop_price" label="售价" align="center" width="100">
              <template slot-scope="scope">
                <span style="color:#FF9900;">{{fixed(scope.row.shop_price)}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="cost_price" label="进价" align="center" width="100">
              <template slot-scope="scope">
                <span style="color:#FF9900;">{{fixed(scope.row.cost_price)}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="stock" label="库存" align="center" width="100">
              <template slot-scope="scope">
                <span>{{fixed(scope.row.stock)}}</span>
              </template>
            </el-table-column>
            <el-table-column label="采销记录" align="center" width="80">
              <template slot-scope="scoped">
                <el-popover placement="left" width="800" trigger="click">
                  <div class="market goodform ">
                    <h3 style="margin-bottom:5px">
                      销售记录
                    </h3>
                    <el-table class="sales_table" :data="tableData1" style="width: 100%" size="mini" height="180">
                      <el-table-column prop="admin_order_num" width="90" label="订单号"></el-table-column>
                      <el-table-column prop="count" label="数量" width="50">
                        <template slot-scope="scope">
                          <span>{{parseInt(scope.row.count)}}</span>
                        </template>
                      </el-table-column>
                      <el-table-column prop="unit" label="单位" width="50"></el-table-column>
                      <el-table-column prop="price" width="150" label="单价"></el-table-column>
                      <el-table-column prop="amount" width="150" label="小计"></el-table-column>
                      <el-table-column prop="full_name" label="客户名称" :show-overflow-tooltip="true"></el-table-column>
                      <el-table-column prop="add_date" width="100" label="下单日期">
                        <template slot-scope="scope">
                          <span>{{timestampToTime(scope.row.add_date)}}</span>
                        </template>
                      </el-table-column>
                    </el-table>
                    <div style="height:10px"></div>
                    <h3 style="margin-bottom:5px">
                      采购记录
                    </h3>
                    <el-table class="sales_table" :data="tableData3" style="width: 100%" height="180" size="mini">
                      <el-table-column prop="purchase_num" width="90" label="采购单号"></el-table-column>
                      <el-table-column prop="count" width="100" label="数量"></el-table-column>
                      <el-table-column prop="unit" width="50" label="单位"></el-table-column>
                      <el-table-column prop="purchase_price" width="150" label="进价"></el-table-column>
                      <el-table-column prop="subtotal" width="150" label="小计"></el-table-column>
                      <el-table-column prop="full_name" label="供应商" :show-overflow-tooltip="true"></el-table-column>
                      <el-table-column prop="add_date" width="100" label="下单日期">
                        <template slot-scope="scope">
                          <span>{{timestampToTime(scope.row.add_date)}}</span>
                        </template>
                      </el-table-column>
                    </el-table>
                  </div>
                  <i class="el-icon-view" style="color:#66b1ff;font-size:16px;cursor:pointer" slot="reference" @click="yanjing(scoped.row)"></i>
                </el-popover>
              </template>
            </el-table-column>
          </el-table>
          <div class="pagings">
            <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
              :current-page="currentPage" :page-sizes="[20,50,100]" :page-size="pagesize"
              layout="total, sizes, prev, pager, next, jumper" :total="total"></el-pagination>
          </div>
        </div>
      </div>
      <div class="bottom">
        <el-button size="mini" type="primary" @click="sureadd" class="sure" v-if="showsure == 1">确认选择</el-button>
        <el-button size="mini" type="info" @click="close" class="sure" v-else>关闭</el-button>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props:['showsure'],
    data() {
      return {
        tableData1: [],
        tableData3: [],
        tag_list: [],
        tag: '',
        returnSupplier: [],
        supplierFlag: false,
        supplier_id: "",
        supplier_name: "",
        keyword: "",
        sku: "",
        filterText: "",
        type: [],
        tableDatas: [],
        loading: false,
        defaultPropss: {
          children: "children",
          label: "cate_name"
        },
        total: 0,
        currentPage: 1,
        pagesize: 20,
        currentRow: null
      };
    },
    watch: {
      filterText(val) {
        this.$refs.tree2.filter(val);
      }
    },
    created() {
      this.$post("/tag-query").then(res => {
        if (res.success == "true") {
          this.tag_list = res.result;
        } else {
          this.tag_list = [];
        }
      });
      this.reset()
    },
    methods: {
      yanjing(row) {
        console.log(row);
        this.$fetch('/goods-log-info/' + row.goods_id).then(res => {
          if (res.success == 'true') {
            this.tableData1 = res.result.sales
            this.tableData3 = res.result.procurement
          } else {
            this.tableData1 = []
            this.tableData3 = []
          }
        })
      },
      finds(e) {
        e = e || event;
        if (e.keyCode == 38 || e.keyCode === 40) return;
        if (this.supplier_name != "") {
          var supplier = {
            name: this.supplier_name,
            type: "supplies"
          };
          this.$post("/supplies-dim-query", this.encode(supplier)).then(res => {
            if (res.success == "true") {
              this.supplierFlag = true;
              this.returnSupplier = res.result;
            } else {
              this.returnSupplier = [];
            }
          });
        } else {
          this.supplierFlag = false;
          this.returnSupplier = [];
          this.supplier_id = "";
        }
      },
      pointSupplier(item) {
        this.supplier_name = item.full_name;
        this.supplier_id = item.supplier_id;
        this.supplierFlag = false;
      },
      close() {
        this.$emit("getGoodCloses", false);
      },
      handleSizeChange(val) {
        this.pagesize = val;
        this.currentPage = 1;
        this.search()
      },
      handleCurrentChange(val) {
        this.currentPage = val;
        this.search()
      },
      sureadd() {
        if (this.currentRow == null) {

        } else {
          this.$emit("getGoods", this.currentRow);
        }
      },
      handleChange(val) {
        this.currentRow = val;
      },
      filterNode(value, data, node) {
        // 如果什么都没填就直接返回
        if (!value) return true;
        // 如果传入的value和data中的label相同说明是匹配到了
        if (data.cate_name.indexOf(value) !== -1) {
          return true;
        }
        // 否则要去判断它是不是选中节点的子节点
        return this.checkBelongToChooseNode(value, data, node);
      },
      // 判断传入的节点是不是选中节点的子节点
      checkBelongToChooseNode(value, data, node) {
        const level = node.level;
        // 如果传入的节点本身就是一级节点就不用校验了
        if (level === 1) {
          return false;
        }
        // 先取当前节点的父节点
        let parentData = node.parent;
        // 遍历当前节点的父节点
        let index = 0;
        while (index < level - 1) {
          // 如果匹配到直接返回
          if (parentData.data.cate_name.indexOf(value) !== -1) {
            return true;
          }
          // 否则的话再往上一层做匹配
          parentData = parentData.parent;
          index++;
        }
        // 没匹配到返回false
        return false;
      },
      handleNodeClicks(data) {
        this.currentPage = 1;
        this.sku = "";
        this.keyword = "";
        this.cate_id = data.cate_id;
        this.search()
      },
      find() {
        this.currentPage = 1
        this.search()
      },
      search() {
        this.loading = true
        var query = {
          num: this.currentPage,
          count: this.pagesize,
          name: this.keyword,
          sku: this.sku,
          cate_id: this.cate_id,
          supplier_id: this.supplier_id,
          tag: this.tag,
          type: 'NoMother',
          sales_status: 1
        };
        this.$post("/goods-list", this.encode(query)).then(res => {
          if (res.success == "true") {
            this.tableDatas = res.result.info;
            this.total = res.result.count;
          } else {
            this.tableDatas = [];
            this.total = 0;
          }
          this.loading = false
        });
      },
      reset() {
        this.tag = '';
        this.supplier_id = '';
        this.supplier_name = '';
        this.currentPage = 1;
        this.cate_id = "";
        this.sku = "";
        this.keyword = "";
        // this.search()
        this.$fetch("/cate-list/all").then(res => {
          this.type = res.result;
        });
      }
    }
  };

</script>

<style lang="less" scoped>
  .supplierList {
    position: absolute;
    left: 0px;
    top: 35px;
    z-index: 2;

    ul {
      list-style: none;
      border: 1px solid #eaeaea;
      max-height: 502px;
      overflow: hidden;

      .active {
        background-color: #1053be;
        color: white;
      }

      li {
        width: 336px;
        height: 25px;
        line-height: 25px;
        text-indent: 10px;
        background-color: white;
        overflow: hidden;
      }

      li:hover {
        background-color: #1053be;
        color: white;
      }
    }
  }

  .goodsearch {
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    left: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 99;

    .main {
      width: 1200px;
      height: 600px;
      background: white;
      position: absolute;
      border-radius: 2px;
      top: 50%;
      left: 50%;
      transform: translateX(-50%) translateY(-50%);
      z-index: 100;

      .top {
        height: 40px;
        line-height: 40px;
        padding-left: 10px;

        >span {
          font-size: 16px;
          font-weight: bold;
        }

        .close {
          font-size: 22px;
          float: right;
          margin: 9px;
          cursor: pointer;
        }

        .width150 {
          width: 150px;
          float: right;
          margin: 0 5px;
        }
      }

      .middle {
        height: 520px;

        .left {
          width: 200px;
          height: 100%;
          float: left;
          border: 1px solid #eaeaea;
          padding: 5px;

          .trees {
            overflow: auto;
            margin: 5px;
          }

          .trees::-webkit-scrollbar {
            display: none;
          }
        }

        .right {
          border: 1px solid #eaeaea;
          width: 990px;
          height: 100%;
          float: right;
          position: relative;
        }
      }

      .bottom {
        height: 40px;
        line-height: 40px;

        .sure {
          float: right;
          margin: 6px;
        }
      }
    }
  }

</style>

<style lang='less'>
  .el-tree-node__content:hover {
    background-color: #c4d8f5;
  }

</style>
