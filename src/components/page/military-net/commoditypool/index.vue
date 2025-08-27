<template>
  <div class="receipt" style="padding:20px 20px 0">
    <!-- <div class="orderTop">
            <span class="guanli">申合信 / </span>
            <span style="color:rgb(4,48,160)">集采商品池</span>
        </div> -->
    <div class="find-box">
      <!-- 查询按钮 -->
      <div style="display: flex;justify-content: center;">
        <el-input v-model="keyword" placeholder="请输入商品名称或sku" style="width:50%;margin-right:20px"></el-input>
        <el-button size="mini" type="primary" @click="btnsearch">查询</el-button>
        <el-button size="mini" type="primary" @click="resetsearch">重置</el-button>
        <div style="position: absolute;right: 30px;">
          <el-popover placement="left" class="pop" trigger="hover" :popper-append-to-body="false">
            <div style="text-align:right;margin-bottom:5px" v-show="!this.gridData.length == 0">
              <el-button size="mini" type="danger" round style="cursor:pointer" @click="toshopdetail">立即购买
              </el-button>
            </div>
            <el-table :data="gridData" :height="300" show-summary :summary-method="getSummaries" style="width: 100%"
              @selection-change="handleSelectionChange" ref="SelectTable">
              <el-table-column type="selection" width="55"> </el-table-column>
              <el-table-column width="250" property="full_name" label="商品名称" show-overflow-tooltip="true">
              </el-table-column>
              <el-table-column prop="unit" label="单位" width="100">
              </el-table-column>
              <el-table-column prop="quality.price" label="单价" width="100">
              </el-table-column>
              <el-table-column label="数量" width="140">
                <template slot-scope="scope">
                  <el-input-number v-model="scope.row.num" controls-position="right" @change="popChange"
                    style="width:100px" :min="scope.row.moq" size="mini"></el-input-number>
                </template>
              </el-table-column>
              <el-table-column prop="totalprice" label="总价" width="80">
                <template slot-scope="scope">
                  {{ totalprice(scope.row) }}
                </template>
              </el-table-column>
              <el-table-column width="100" label="操作">
                <template slot-scope="scope">
                  <i style="font-size: 13px; cursor: pointer; color: #409eff" @click="delss(scope.row)">删除</i>
                </template>
              </el-table-column>
            </el-table>
            <!-- <el-button slot="reference" size="mini" :icon="
              gridData.length == 0
                ? 'el-icon-shopping-cart-2'
                : 'el-icon-shopping-cart-full'
            " :type="gridData.length == 0 ? 'primary' : 'danger'" plain>已选商品 ({{ gridData.length }})
            </el-button> -->
          </el-popover>
        </div>
      </div>
    </div>
    <div class="find-boxs">
      <div class="Pletf">
        品牌：
      </div>
      <div class="Pright">
        <div class="Pright-bottom" v-if="!more" style="height:75px;overflow: hidden;">
          <ul>
            <li v-for="(item, index) in brandAll" :key="index">
              <el-button type="text" @click="brand(item)">{{
                item.brand_name
              }}</el-button>
            </li>
          </ul>
        </div>
        <div class="Pright-bottom infinite-list-wrapper" v-else style="height:150px">
          <ul class="list" v-infinite-scroll="load">
            <li v-for="(item, index) in brandAll" :key="index" class="list-item">
              <el-button type="text" @click="brand(item)">{{
                item.brand_name
              }}</el-button>
            </li>
          </ul>
          <!-- <p v-if="loadings">加载中...</p>
          <p v-if="noMore">没有更多了</p> -->
        </div>
        <div class="Pright-top">
          <el-button plain v-if="!more" @click="flagmore">更多<i class="el-icon-arrow-down"></i></el-button>
          <el-button plain v-else @click="flagmore">收起<i class="el-icon-arrow-up"></i></el-button>
          <!-- <el-button plain size="mini">所有品牌：</el-button>
          <ul>
            <li>A</li>
            <li>B</li>
            <li>C</li>
            <li>D</li>
            <li>E</li>
            <li>F</li>
            <li>G</li>
            <li>H</li>
            <li>I</li>
            <li>J</li>
            <li>K</li>
            <li>L</li>
            <li>M</li>
            <li>N</li>
            <li>O</li>
            <li>P</li>
            <li>Q</li>
            <li>R</li>
            <li>S</li>
            <li>T</li>
            <li>U</li>
            <li>V</li>
            <li>W</li>
            <li>X</li>
            <li>Y</li>
            <li>Z</li>
          </ul> -->
        </div>
      </div>
    </div>
    <div class="find-box flexs">
      <div>全部结果：</div>
      <div v-if="TagValue.length">
        <el-tag closable @close="TagClose(item, index)" v-for="(item, index) in TagValue" :key="index"
          style="margin-right:5px">{{ item.brand_name }}</el-tag>
      </div>
    </div>
    <div class="main-liao" :style="{
      height:
        more == false ? bodyHeight - 340 + 'px' : bodyHeight - 415 + 'px',
    }">
      <div class="shop-category">
        <el-input size="mini" class="search1" style="width:185px;" placeholder="输入关键字进行过滤" v-model="filterText">
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
        <div class="trees" :style="{
          height:
            more == false ? bodyHeight - 420 + 'px' : bodyHeight - 480 + 'px',
        }">
          <el-tree :data="type" :props="defaultPropss" @node-click="handleNodeClicks" node-key="cate_id"
            :default-expanded-keys="[1]" :accordion="true" :filter-node-method="filterNode" ref="tree2"
            :highlight-current="true">
          </el-tree>
        </div>
      </div>
      <div v-loading="loading" style="width:100%;overflow: auto" :style="{
        height:
          more == false ? bodyHeight - 360 + 'px' : bodyHeight - 420 + 'px',
      }">
        <div style="width:100%;overflow: auto" :style="{
          height:
            more == false ? bodyHeight - 360 + 'px' : bodyHeight - 420 + 'px',
        }">
          <div class="shop-list">
            <div class="shop-list-content" v-if="list.length > 0">
              <el-row :gutter="10">
                <el-col :sm="12" :md="8" :lg="6" :xl="4" v-for="(item, index) in list" :key="index">
                  <div class="shop-list-item" >
                    <div @click="todetail(item)">
                      <div class="list-img" v-if="item.goods_picture.length > 0" style="margin: 0 auto;position: relative;">
                        <img :src="item.goods_picture[0].img_url" alt="" srcset="" />
                        <el-tag type="danger" effect="dark" size="mini" v-if="item.brand_name" style="position: absolute;right: 75%">{{item.brand_name }}</el-tag>
                      </div>
                      <div class="list-img" v-else>
                        <img src="../../../../assets/img/none.png" alt="" srcset="" />
                      </div>
                      <div class="list-desc">
                        <p style="height: 25px;">
                          <span style="color:red;font-size:16px;font-weight:600">{{ item.quality.price == 0 ? "" : '￥' + item.quality.price }}</span>
                        </p>
                        <p class="title" :title="item.full_name" >
                          <!-- <el-tag type="danger" effect="dark" size="mini" v-if="item.brand_name" >{{item.brand_name }}</el-tag> -->
                          {{ item.full_name }}
                        </p>
                        <div class="flexs" style="justify-content:space-between">
                          <p>单位：{{ item.unit }}</p>
                          <p>sku：{{ item.sku }}</p>
                        </div>
                        <p>最小起订量: {{ item.moq }}</p>
                        <p>平台商品编码: {{ item.goods.jw_goods ? item.goods.jw_goods.productcode : '' }}</p>
                        <p>采购联系方式: <span style="margin-right: 5px">{{ item.responsible ? item.responsible.username : '' }}</span><span>{{ item.responsible ? item.responsible.phone : '' }}</span></p>
                      </div>
                    </div>
                    <!-- <el-button plain type="success" size="mini" @click="Join(item)">加入采购</el-button> -->
                    <!-- <el-input-number v-model="item.num" controls-position="right" @change="handleChange" :min="item.moq"
                      size="mini" style="width:95px;margin-left:5px"></el-input-number> -->
                  </div>
                </el-col>
              </el-row>
            </div>
            <el-empty :image-size="200" v-else></el-empty>
          </div>
        </div>
      </div>
    </div>
    <div class="pagination">
      <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
        :page-sizes="[60]" :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper" :total="total">
      </el-pagination>
    </div>
  </div>
</template>
<script>
import { mapState, mapMutations } from "vuex";
import myMixin from "./mixin";
export default {
  name: "commoditypool",
  mixins: [myMixin],
  data() {
    return {
      input: "",
      pagesize: 60,
      currentPage: 1,
      total: 0,
      list: [],
      gridData: [],
      filterText: "",
      type: [],
      defaultPropss: {
        children: "children",
        label: "cate_name",
      },
      cate_id: "",
      keyword: "",
      multipleSelection: [],
      totals: 0,
      loading: false,
      more: false,
      // noarr: [],
      TagValue: [],
      brandAll: [],
      page: 1,
      conut: 100,
      loadings: false,
      brand_id_count: 0, //品牌数量
    };
  },
  components: {},
  computed: {
    ...mapState(["bodyHeight"]),
  },
  filters: {},
  watch: {
    filterText(val) {
      this.$refs.tree2.filter(val);
    },
    gridData: {
      handler(val) {
        // console.log(val)
        let total = 0;
        for (let i = 0; i < val.length; i++) {
          total += Number(val[i].quality.price) * Number(val[i].num);
        }
        this.totals = this.fixeds(total, 2);
      },
      deep: true,
    },
  },
  created() {
    this.getType();
    this.getbrandAll();
    this.$fetchs("/api/service/good/brandGoodsAll").then((res) => {
      if (res.success == true) {
        this.brand_id_count = res.data.brand_id_count;
      }
    });
  },
  activated() {
    if (sessionStorage.getItem("cate_id")) {
      this.cate_id = sessionStorage.getItem("cate_id");
    }
    if (sessionStorage.getItem("gridData")) {
      this.gridData = JSON.parse(sessionStorage.getItem("gridData"));
    }
    this.search();
  },
  methods: {
    load() {
      if (this.brand_id_count > this.brandAll.length) {
        this.page++;
        this.getbrandAll("cb");
      } else {
      }
    },
    TagClose(item, index) {
      this.TagValue.splice(index, 1);
      this.search();
    },
    brand(item) {
      if (this.TagValue.length == 0) {
        this.TagValue.push(JSON.parse(JSON.stringify(item)));
      } else {
        let flags = true;
        for (let i = 0; i < this.TagValue.length; i++) {
          const element = this.TagValue[i];
          if (element.brand_id == item.brand_id) {
            flags = false;
            break;
          }
        }
        if (flags == true) {
          this.TagValue.push(JSON.parse(JSON.stringify(item)));
        }
      }
      this.search();
    },
    flagmore() {
      this.more = !this.more;
    },
    Join(item) {
      if (this.gridData.length == 0) {
        this.gridData.push(JSON.parse(JSON.stringify(item)));
      } else {
        var flag = true;
        for (var i = 0; i < this.gridData.length; i++) {
          if (this.gridData[i].goods_id == item.goods_id) {
            this.gridData[i].num += item.num;
            flag = false;
            break;
          }
        }
        if (flag == true) {
          this.gridData.push(JSON.parse(JSON.stringify(item)));
        } else {
        }
      }
      this.$message({
        message: "加入采购成功",
        type: "success",
      });
      sessionStorage.setItem("gridData", JSON.stringify(this.gridData));
    },
    btnsearch() {
      this.cate_id = "";
      this.filterText = "";
      this.pagesize = 60;
      this.currentPage = 1;
      this.search();
    },
    resetsearch() {
      sessionStorage.setItem("cate_id", "");
      this.cate_id = "";
      this.keyword = "";
      this.filterText = "";
      this.pagesize = 60;
      this.currentPage = 1;
      this.TagValue.length = 0;
      this.search();
    },
    search() {
      // const loading = this.$loading({
      //     lock: true,
      //     text: 'Loading',
      //     spinner: 'el-icon-loading',
      //     background: 'rgba(0, 0, 0, 0.7)'
      // });
      this.loading = true;
      this.list = []
      let data = {
        page: this.currentPage,
        count: this.pagesize,
        cate_id: this.cate_id,
        keyword: this.keyword,
        brand_id: this.TagValue.map((item) => item.brand_id).join(","),
      };
      this.$fetchs("/api/service/good/qualityGoodsLists?" + this.encode(data))
        .then((res) => {
          if (res.status_code == 200) {
            // loading.close();
            this.loading = false;
            let data = res.data.data;
            this.total = res.data.total;
            if (data.length > 0) {
              for (let i = 0; i < data.length; i++) {
                const item = data[i];
                item.goods_picture = [];
                item.goods_picture_detail = [];
                item.num = 1;
                if (item.goods_img.length > 0) {
                  for (let j = 0; j < item.goods_img.length; j++) {
                    const item1 = item.goods_img[j];
                    if (item1.img_url && item1.img_url.substr(0, 4) != "http") {
                      item1.img_url =
                        "https://updown.shenhexin.com/" + item1.img_url;
                    }
                    if (item1.type == 0) {
                      item.goods_picture.push(item1);  // 商品主图
                    }else {
                      item.goods_picture_detail.push(item1); //商品详情图
                    }
                  }
                }
              }
            }
            console.log(this.list);
            this.list = data;
            
          } else {
            this.$notify.error({
              title: "错误",
              message: res.message,
            });
            this.list = [];
          }
        })
        .catch((err) => {
          // loading.close();
          this.loading = false;
        });
    },
    getType() {
      this.$fetchs("/api/service/good/cateAll").then((res) => {
        if (res.success == true) {
          this.type = res.data;
        } else {
          this.type = []
        }
      });
    },
    getbrandAll(cb) {
      this.$fetchs(
        "/api/service/good/brandAll?" +
        this.encode({
          page: this.page,
          conut: this.conut,
        })
      ).then((res) => {
        this.brandAll = cb ? [...this.brandAll, ...res.data] : res.data;
      });
    },
    handleSizeChange(val) {
      this.pagesize = val;
      this.search();
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.search();
    },
    handleNodeClicks(data) {
      this.currentPage = 1;
      this.keyword = "";
      this.cate_id = data.cate_id;
      this.search();
    },
    todetail(item) {
      sessionStorage.setItem("shopdetail", JSON.stringify(item));

      sessionStorage.setItem("cate_id", this.cate_id);
      this.$router.push({
        path: "/shopdetail",
      });
    },
    toshopdetail() {
      if (this.multipleSelection.length == 0) {
        this.$notify.error({
          title: "提示",
          message: "请先进行商品勾选",
        });
        return;
      }
      this.$router.push("/buy");
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.cate_name.indexOf(value) !== -1;
    },
    delss(row) {
      this.delones(row);
    },
    delones(row) {
      for (var i = 0; i < this.gridData.length; i++) {
        if (row.goods_id == this.gridData[i].goods_id) {
          this.gridData.splice(this.gridData.indexOf(this.gridData[i]), 1);
        }
      }
      for (let i = 0; i < this.list.length; i++) {
        if (row.goods_id == this.list[i].goods_id) {
          this.list[i].num = 1;
        }
      }
      sessionStorage.setItem("gridData", JSON.stringify(this.gridData));
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;

      sessionStorage.setItem(
        "multipleSelection",
        JSON.stringify(this.multipleSelection)
      );
    },
    getSummaries(param) {
      // console.log(param);
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计";
          return;
        }
        const values = data.map((item) => Number(item[column.property]));
        if (column.property == "totalprice") {
          if (this.gridData.length) {
            sums[index] = this.totals + " 元";
          } else {
            sums[index] = "--";
          }
        } else {
          sums[index] = "--";
        }
      });

      return sums;
    },
    totalprice(row) {
      return this.fixeds(Number(row.quality.price) * Number(row.num), 2);
    },
    popChange() {
      sessionStorage.setItem("gridData", JSON.stringify(this.gridData));
    },
  },
};
</script>
<style lang="less">
.drawerstyle {
  .el-drawer__header {
    >span {
      font-size: 16px;
      color: #000 !important;
      font-weight: 600;
      text-align: center;
    }

    .el-dialog__close {
      color: #000;
      font-size: 16px;
    }
  }
}

.drawerimg {
  img {
    width: 100%;
  }

  div {
    color: #999;
    line-height: 40px;

    div:nth-child(2) {
      display: flex;
      flex-direction: row;
    }

    div:nth-child(1) {
      display: flex;
      flex-direction: column;

      div {
        display: flex;
        flex-direction: row;
        border-bottom: 1px solid #eee;

        >dl {
          display: flex;
          flex-direction: column;

          >dl {
            display: flex;
            flex-direction: row;

            dt {
              width: 150px;
            }

            dd {
              flex: 1;
            }
          }
        }
      }
    }

    h3 {
      width: 200px;
      text-align: center;
      font-weight: 400;
    }

    dl {
      flex: 1;
      width: 100%;
    }
  }

  ul {
    padding-left: 80px;
    display: flex;
    flex-wrap: wrap;

    li {
      width: 50%;
      list-style: none;
    }
  }
}
</style>
<style lang="less" scoped>
.orderTop {
  margin-bottom: 10px;

  span {
    font-size: 14px;
  }
}

.find-box {
  width: 100%;
  height: 50px;
  padding: 9px;
  background-color: #fff;
  // margin-bottom: 15px;
}

.flexs {
  height: 40px;
  display: flex;
  align-items: center;
}

.find-boxs {
  width: 100%;
  height: auto;
  padding: 9px;
  background-color: #fff;
  // margin-bottom: 15px;
  display: flex;

  .Pletf {
    width: 100px;
    box-sizing: border-box;
    background-color: #f9f9f9;
    height: auto;
    padding: 10px 10px;
    font-size: 15px;
    color: #666666;
  }

  .Pright {
    width: 100%;
    height: auto;

    display: flex;

    // justify-content: space-between;
    .Pright-top {
      // display: flex;
      // align-items: center;
      float: right;

      ul {
        display: flex;

        li {
          list-style: none;
          box-sizing: border-box;
          margin: 0 5px;
          padding: 0 5px;
          height: 20px;
          line-height: 20px;
          text-align: center;
          color: #005aa0;
          border: 1px solid #fff;
        }

        li:hover {
          list-style: none;
          margin: 0 5px;
          border: 1px solid red;
          color: red;
        }
      }
    }

    .Pright-bottom {
      width: 100%;
      height: auto;
      overflow: auto;

      ul {
        display: flex;
        flex-wrap: wrap;
        align-items: center;

        li {
          list-style: none;
          min-width: 120px;
          text-align: center;
          padding: 2px 5px;
        }
      }
    }
  }
}

.main-liao {
  width: 100%;
  background-color: #fff;
  display: flex;

  .shop-category {
    width: 230px;
    box-sizing: border-box;
    padding: 20px;
    margin-right: 20px;

    .trees {
      overflow: auto;
      margin: 5px;
    }
  }

  .shop-list {
    flex: 1;
    overflow: auto;

    .shop-list-content {
      // display: flex;
      // justify-content: flex-start;
      // align-items: center;
      // flex-wrap: wrap;
      padding: 20px;
      overflow: auto;

      .shop-list-item {
        height: 360px;
        @media (min-width: 768px) {
          width: 220px;

          .list-img {
            width: 100px;
            height: 100px;
            margin: 0 auto;
            img {
              width: 100%;
              height: 100%;
            }
          }
        }

        @media (min-width: 992px) {
          width: 220px;

          .list-img {
            width: 110px;
            height: 110px;
            margin: 0 auto;
            img {
              width: 100%;
              height: 100%;
            }
          }
        }

        @media (min-width: 1200px) {
          width: 220px;

          .list-img {
            width: 110px;
            height: 110px;
            margin: 0 auto;
            img {
              width: 100%;
              height: 100%;
            }
          }
        }

        @media (min-width: 1920px) {
          width: 220px;

          .list-img {
            width: 150px;
            height: 150px;
            margin: 0 auto;
            img {
              width: 100%;
              height: 100%;
            }
          }
        }

        margin-bottom: 30px;
        padding: 0 10px;
        cursor: pointer;

        .list-desc {
          .title {
            height: 45px;
            overflow: hidden;
            text-overflow: ellipsis;
            // white-space: nowrap;
          }

          p {
            line-height: 24px;
          }
        }
      }
    }
  }
}

.pagination {
  position: relative;
  width: 100%;
  height: 50px;
  bottom: 5px;
  background-color: #fff;
  margin-top: 15px;

  // float: right;
  .pop {
    position: absolute;
    left: 0;
    bottom: 10px;
  }
}

.red {
  color: #ba2727;
}

.blue {
  color: #1a43a9;
}
</style>
