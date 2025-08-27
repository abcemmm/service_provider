<template>
  <div class="approval_box">
    <div class="orderTop">
      <span class="guanli">军网 /</span>
      <span> 商品审批</span>
    </div>
    <div class="find-box">
      <div style="padding: 10px;display: flex; line-height: 28px;">
        <!-- <div style="width: 80px;height:28px;overflow:hidden">平台商品sku：</div>
        <el-input style="width: 200px;" size="mini" placeholder="请输入内容" v-model="gover_sku" clearable></el-input> -->
        <div style="width: 100px;height:28px;padding-left: 10px;overflow:hidden">平台商品编号：</div>
        <el-input style="width: 200px;" size="mini" placeholder="请输入编号" v-model="productcode" clearable></el-input>
        <div style="width: 100px;height:28px;padding-left: 10px;overflow:hidden">平台商品名称：</div>
        <el-input style="width: 200px;" size="mini" placeholder="请输入内容" v-model="goods_name" clearable></el-input>
        <el-button style="margin-left: 10px;" size="mini" type="primary" @click='find'>查 询</el-button>
      </div>
    </div>
    <div class="main-liao">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <!-- <span class="bule-font">xxxxxx</span> -->
        </div>
      </div>
      <div>
        <el-table ref="commodityList" :data="commodityList" style="width: 100%" v-loading="loading">
          <el-table-column type="index" label="序号" width="55">
          </el-table-column>
          <!-- <el-table-column prop="gover_sku" label="平台商品sku" width="260" align="center">
          </el-table-column> -->
          <el-table-column prop="goods.productcode" label="平台商品编号" width="200" align="center">
          </el-table-column>
          <el-table-column prop="goods.name" label="商品名称" width="260" align="center">
          </el-table-column>
          <el-table-column prop="offer" label="报价" width="100" align="center">
          </el-table-column>
          <el-table-column prop="cost_price" label="进价" width="100" align="center">
          </el-table-column>
          <el-table-column label="报价有效期限" prop="offer_effective_date" width="160">
            <template slot-scope='scope'>
              <!-- offer_effective_date -->
              <!-- 24小时  == 1  48小时 == 2 -->
              <!-- 其他 == 时间戳  需要转换 -->
              <!-- 报价时间: scope.row.created_at     86400   -->

              <div v-if="scope.row.approval_status == 1">
                <span
                  v-if='scope.row.offer_effective_date == 1 || scope.row.offer_effective_date == 2'>{{scope.row.offer_effective_date}}天</span>
                  <span v-if='scope.row.offer_effective_date == 4'>2小时</span>
                  <span v-if='scope.row.offer_effective_date == 5'>24小时</span>
                  <span v-if='scope.row.offer_effective_date == 6'>半小时</span>
                  <span v-if='scope.row.offer_effective_date == 7'>6小时</span>
              </div>
              <div v-else>
                <!-- 一天与两天   审批时间 + 秒数 = 有效期 -->
                <!-- 长期有效 == '' 或 自定义时间转日期格式 -->
                <span
                  v-if='scope.row.offer_effective_date == 1'>{{scope.row.approval_time + 86400  | formatDate }}</span>
                <span
                  v-else-if='scope.row.offer_effective_date == 2'>{{scope.row.approval_time + 172800  | formatDate }}</span>
                  <span v-else-if='scope.row.offer_effective_date == 4'>{{scope.row.approval_time + 7200  | formatDate }}</span>
                  <span v-else-if='scope.row.offer_effective_date == 5'>{{scope.row.approval_time + 86400  | formatDate }}</span>
                  <span v-else-if='scope.row.offer_effective_date == 6'>{{scope.row.approval_time + 1800  | formatDate }}</span>
                  <span v-else-if='scope.row.offer_effective_date == 7'>{{scope.row.approval_time + 21600  | formatDate }}</span>
                <span v-else> {{scope.row.offer_effective_date | formatDate}}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="是否长期有效" prop="" width="120">
            <template slot-scope='scope'>
              <!--  0 == 长期有效  -->
              <!-- 审批中 ==  只有1 或者 2  -->
              <span v-if='scope.row.offer_effective_date == 0' style="color:green ;">是</span>
              <span v-else style="color: #000000;">否</span>
              <!-- {{scope.row.offer_effective_date == 0? '是':'否'}} -->
            </template>
          </el-table-column>
          <el-table-column prop="stock" label="库存" width="" align="center">
          </el-table-column>
          <el-table-column prop="admin_name" label="报价人姓名" width="100" align="center">
          </el-table-column>
          <el-table-column prop="company_name" label="报价公司名称" width="200" align="center">
          </el-table-column>
          <el-table-column prop="" label="审批状态" width="140" align="center">
            <template slot-scope='scope'>
              <span v-if=' scope.row.approval_status == 0' style="color: #303133;">未发起审批</span>
              <span v-if=' scope.row.approval_status == 1' style="color: #67C23A;">审批中</span>
              <span v-if=' scope.row.approval_status == 2' style="color: #409EFF;">已通过</span>
              <span v-if=' scope.row.approval_status == 3' style="color: red;">已驳回</span>
              <span v-if=' scope.row.approval_status == 4' style="color: #E6A23C;">已取消</span>
            </template>
          </el-table-column>
          <el-table-column prop="approval_time" label="审批时间" width="160" align="center">
            <template slot-scope='scope'>
              <span>{{scope.row.approval_time | formatDate}}</span>
            </template>
          </el-table-column>
          <el-table-column prop="reason" label="驳回原因" width="100" align="center">
            <template slot-scope='scope'>
              <span style="color: red;">{{scope.row.reason}}</span>
            </template>
          </el-table-column>
          <el-table-column prop="created_at" label="报价时间" width="140" align="center">

          </el-table-column>
          <el-table-column prop="date" label="操作" width="100" align="center" fixed="right">
            <template slot-scope="scope">
              <el-button v-if="scope.row.approval_status == 1" type='text' @click="cancelApplication(scope.row)">取消审批申请
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <!-- 分页 -->
      <div style="position: relative; width: 100%;height: 50px;">
        <el-pagination background layout="prev, pager, next" :total="total" :page-size="15" :current-page="page"
          @current-change="triggerpage">
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import { formatDate } from '../date.js'
export default {
  data() {
    return {
      gover_sku: '',
      goods_name: '',
      loading: false,
      page: 1,
      total: 0,
      commodityList: [],
      Height: '',
      productcode:''
    }
  },
  filters: {
    formatDate(time) {
      // console.log(time)
      if (time == 0) {
        return ''
      } else {
        time = time * 1000
        let date = new Date(time)
        return formatDate(date, 'yyyy-MM-dd hh:mm')
      }

    }
  },
  created() {
    this.search()
    this.Height = document.body.clientHeight
  },
  methods: {
    // 取消申请
    cancelApplication(row) {

      this.$confirm('确认取消, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$posts("/api/service/offer/cancelApproval?" + this.encode({
          id: row.id
        })).then((res) => {
          console.log(res)
          if (res.status_code == 200) {
            this.$notify.success({
              message: res.message
            })
            this.find()
          } else {
            this.$notify.error({
              message: res.message
            })
          }
        }, err => { });
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });
      });



    },
    find() {
      this.page = 1;
      this.search();
    },
    triggerpage(val) {
      this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
      this.search(); //调用收款单列表数据方法
    },
    search() {
      this.loading = true
      this.$posts("/api/service/offer/approvalList", this.encode({
        // gover_sku: this.gover_sku,
        productcode: this.productcode,
        goods_name: this.goods_name,
        page: this.page,
        count: 15
      })).then((res) => {
        // console.log(res)
        this.loading = false;
        if (res.status_code == 200) {
          this.commodityList = res.data.data;
          this.total = res.data.total;
        } else {
          this.commodityList = [];
          this.total = 0
        }
      }, err => {
        this.loading = false;
      });
    }
  }
}
</script>

<style lang="less" scoped>
.approval_box {
  padding: 20px;
  height: 100%;
}

// 文字
.orderTop span {
  color: #0430a0;
  font-size: 14px;
}

.orderTop .guanli {
  color: #333435;
}

.find-box {
  width: 100%;
  background-color: #fff;
  margin-top: 20px;
  margin-bottom: 35px;
}

.font {
  font-size: 14px;
}

//文字
.bule-font {
  color: #1a43a9;
  font-size: 12px;
}

.ml140 {
  margin-left: 120px;
}

.creatbutton {
  margin: 10px 0 0 10px;
  width: 74px;
  height: 28px;
  background-color: #1943a9;
  color: #fff;
  text-align: center;
  line-height: 28px;
  cursor: pointer;
  display: inline-block;
  border-radius: 4px;
  vertical-align: middle;
}

.basedetails {
  padding: 0 15px;
  line-height: 35px;

  i {
    font-size: 25px;
    float: right;
    margin-top: 5px;
    cursor: pointer;
  }
}

.main-liao {
  width: 100%;
  background-color: #fff;
  position: relative;
}
</style>
