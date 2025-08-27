<template>
  <div class="collectionRecord">
    <!-- 头部小标题 -->
    <div class="orderTop">
      <span class="guanli">财务管理 /</span>
      <span class="shoukuan"> {{TEXT.company_name_short}}采购对账单 /</span>
      <span class="detail"> 收款记录</span>
    </div>
    <!-- 头部小标题 -->
    <!-- 头部文字 -->
    <!-- 头部文字 -->
    <!-- 主体一个大盒子 -->
    <div class="bigbox">
        <el-table
          ref="multipleTable"
          tooltip-effect="dark"
          :data="tableData"
          style="width: 100%"
          height="680"
        >
          <el-table-column type="index" label="序号" width="55"></el-table-column>
          <el-table-column width="150" property="deal_date" label="收款时间">
              <template slot-scope="scope">
                <span>{{ timestampToTime2(scope.row.deal_date) }}</span>
              </template>
            </el-table-column>
            <el-table-column width="100" property="admin.username" label="收款人"></el-table-column>
            <el-table-column width="150" property="charge_offs_amount" label="收款金额"></el-table-column>
            <el-table-column min-width="150" property="other_bank_id" label="银行卡号"></el-table-column>
            <el-table-column width="100" property="pay_method" label="支付方式"></el-table-column>
            <el-table-column width="150" property="pay_money" label="支付金额"></el-table-column>
            <el-table-column min-width="150" property="remark" label="备注"></el-table-column>
        </el-table>
        <!-- 中间表格展示数据-------右边-------->
    </div>

    <!-- 主体一个大盒子 -->
  </div>
</template>
<script>
export default {
  name: "",
  data() {
    return {
      //表单数据
      tableData: [],
    };
  },
  components: {},
  computed: {},
  beforeMount() {},
  mounted() {},
  methods: {},
  watch: {},
  created(){
    var id = this.$route.params.order_checking_id
    var query = {
      order_checking_id:id
    }
    this.$fetchs(
      "/api/service/checkingOrder/pay/log?order_checking_id=" + id
    ).then(res => {
      if(res.success == false){
        this.tableData = []
      }else{
        this.tableData = res.data
      }
    });
  }
};
</script>
<style scoped lang="less">
.collectionRecord {
  padding: 30px;
  // 头部文字
  .orderTop {
    font-size: 14px;
    margin-bottom: 20px;
    .guanli {
      color: #333435;
    }
    .shoukuan {
      color: #333435;
    }
    .detail {
      color: #0430a0;
    }
  }
  .top {
    display: flex;
    justify-content: space-around;
    margin-bottom: 20px;
  }
  .bigbox {
    width: 100%;
    height: 680px;
    border: 1px solid #ccc;

    .flexuse {
      display: flex;
      .boxleft {
        flex: 50%;
        height: 250px;
        border-right: 1px solid #ccc;
        border-bottom: 1px solid #ccc;
      }
      .boxright {
        flex: 50%;
        height: 250px;
        border-bottom: 1px solid #ccc;
      }
    }
    .mainleft {
      flex: 50%;
      height: 280px;
      border-right: 1px solid #ccc;
      border-bottom: 1px solid #ccc;
    }
    .mainright {
      flex: 50%;
      height: 280px;
      border-bottom: 1px solid #ccc;
    }
    // .widthuse{
    //   width: 848px;
    // }
  }
}
</style>
<style lang="less">
.collectionRecord .el-table th {
  background-color: #eaedf4;
}
</style>
