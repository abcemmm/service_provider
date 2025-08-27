<template>
  <div class="message">
    <!-- 头部收款单小标题 -->
    <div class="orderTop">
      <span> 消息通知</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <!-- 头部收款单小标题 -->
    <!-- 订单基本信息 -->
    <div class="search-box">
      <div class="basedetails ">
        <!-- <span class="bule-icon"></span> -->
        <span class="bule-font">筛选</span>
      </div>
      <div>
        <!--------------------------------------- 第一排表单框 ------------------------------------------>
        <el-row class="row-bg">
          <el-col :span="8"
            ><div class="grid-content bg-purple-light ">
              <!-- 第二个表单框 -->
              <el-form ref="form" label-width="120px">
                <el-form-item label="日期：">
                  <el-date-picker
                    v-model="start_date"
                    type="date"
                    placeholder="开始日期"
                    class="start_date wid100"
                  ></el-date-picker>
                </el-form-item>
              </el-form>
              <!-- 第二个表单框 -->
            </div></el-col
          >

          <el-col :span="8"
            ><div class="grid-content bg-purple-light ">
              <!-- 第二个表单框 -->
              <el-form ref="form" label-width="120px">
                <el-form-item label="">
                  <el-date-picker
                    v-model="end_date"
                    type="date"
                    placeholder="结束日期"
                    class="start_date wid100"
                  ></el-date-picker>
                </el-form-item>
              </el-form>
              <!-- 第二个表单框 -->
            </div></el-col
          >
          <el-col :span="8"
            ><div class="grid-content bg-purple ">
              <!-- 第一个表单框 -->
              <el-form ref="form" label-width="120px">
                <el-form-item label="关键词：">
                  <el-input v-model="username" class="allinput"></el-input>
                </el-form-item>
              </el-form>
              <!-- 第一个表单框 -->
            </div></el-col
          >
        </el-row>
        <!------------------------------------ 第一排表单框------------------------------------------------ -->
      </div>
      <!-- 查询按钮 -->
      <div class="findbutton">
        <div class="creatbutton" @click="find">
          <span class="font">查询</span>
        </div>
        <div class="creatbutton reset" @click="reset"> 
          <span class="font">重 置</span>
        </div>
        <!-- 查询按钮 -->
      </div>
    </div>
    <!-- 订单基本信息 -->

    <!-- 收款单信息 -->
    <div class="main-liao">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <span class="bule-font">消息信息</span>
        </div>
      </div>
      <div class="buts">
         <el-checkbox v-model="checked" @change="allCheck">全选</el-checkbox>
          <el-dropdown
            size="mini"
            split-button
          >
            标记为
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item
                command="1"
                @click.native="handlerepeal()"
                >未 读</el-dropdown-item
              >
              <el-dropdown-item
                command="2"
                @click.native="handlereceipt()"
                >已 读</el-dropdown-item
              >
            </el-dropdown-menu>
          </el-dropdown>

          <el-button size="mini" style="margin-left:30px" @click="allread">全部标为已读</el-button>
          <el-button size="mini" style="margin-left:30px" @click="allyet">全部标为未读</el-button>
      </div>
      <!-- 分页 -->
      <div class="form">
          <el-table
            ref="multipleTable"
            :data="tableData"
            style="width: 100%"
            height="410"
            :show-header="false"
            @selection-change="handleSelectionChange"
          >
            <el-table-column
              type="selection"
              width="55">
            </el-table-column>
            <el-table-column prop="data.message" label="">
              <template slot-scope="scope">
                <span v-bind:style="{ color: scope.row.read_at == null ? '#000' : '#999',fontWeight: scope.row.read_at == null ? 'bolder' : 'normal' }">{{scope.row.data.message}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="read_at" label="" width="150">
               <template slot-scope="scope">
                <span>{{scope.row.read_at}}</span>
              </template>
            </el-table-column>
          </el-table>
      </div>
      <div>
        <el-pagination
          background
          layout="prev, pager, next"
          :total="total"
          :current-page="page"
          @current-change="triggerpage"
          class="fenye"
        >
        </el-pagination>
      </div>
      <!-- 分页 -->
    </div>
    <!-- 收款单信息-->
  </div>
</template>
<script>
import "../icon/iconfont.js";
export default {
  name: "",
  data() {
    return {
      tableData: [], //列表展示
      limit: 10, //每页条数
      page: 1, //页码
      total: 0, //分页总条数
      multipleSelection:[],
      checked:false
    };
  },
  components: {},
  computed: {},
  beforeMount() {},
  mounted() {},
  methods: {
    allCheck(){
      if(this.checked == true){
        for(var i=0;i<this.tableData.length;i++){
          this.$refs.multipleTable.toggleRowSelection(this.tableData[i],true);
        }
      }else{
        this.$refs.multipleTable.clearSelection()
      }
    },
    handlerepeal(){
      if(this.multipleSelection.length != 0){
        var id = ''
        for(var i=0;i<this.multipleSelection.length;i++){
          id += this.multipleSelection[i].id + ','
        }
        id = id.substring(0,id.length - 1)
        var int = {
          type:3,
          id:id
        };
        this.$patchs(
          "/api/service/notification/notification", this.encode(int)
        ).then((res) => {
          if (res.success == "true") {
            this.page = 1
            this.search()
            this.update()
          } else {
          }
        });
      }else{
        this.$notify.error({
          title:'提示',
          message:'请选择消息'
        })
      }
    },
    handlereceipt(){
      if(this.multipleSelection.length != 0){
        var id = ''
        for(var i=0;i<this.multipleSelection.length;i++){
          id += this.multipleSelection[i].id + ','
        }
        id = id.substring(0,id.length - 1)
        var int = {
          type:1,
          id:id
        };
        this.$patchs(
          "/api/service/notification/notification", this.encode(int)
        ).then((res) => {
          if (res.success == "true") {
            this.page = 1
            this.search()
            this.update()
          } else {
          }
        });
      }else{
        this.$notify.error({
          title:'提示',
          message:'请选择消息'
        })
      }
    },
    update(){
      var int = {
        type: 1,
      };
      this.$fetchs(
        "/api/service/notification/notifications?" + this.encode(int)
      ).then((res) => {
        if (res.success == "true") {
          this.$store.commit('addnews_count',res.result.total == 0 ? '' : res.result.total)
          this.$store.commit('addnews_list',res.result.data)
        } else {
          this.$store.commit('addnews_count','')
          this.$store.commit('addnews_list',[])
        }
      });
    },
    allread(){
      var int = {
        type:2
      };
      this.$patchs(
        "/api/service/notification/notification", this.encode(int)
      ).then((res) => {
        if (res.success == "true") {
           this.page = 1
            this.search()
            this.update()
        } else {
        }
      });
    },
    allyet(){
      var int = {
        type:4
      };
      this.$patchs(
        "/api/service/notification/notification", this.encode(int)
      ).then((res) => {
        if (res.success == "true") {
           this.page = 1
            this.search()
            this.update()
        } else {
        }
      });
    },
    handleSelectionChange(val){
      this.multipleSelection = val
    },
    find(){
      this.page = 1
      this.search()
    },
    reset(){
      this.page = 1
      this.search()
    },
    // 列表展示
    search() {
      var int = {
        type: 2,
        page: this.page,
        limit: this.limit,
      };
      this.$fetchs(
        "/api/service/notification/notifications?" + this.encode(int)
      ).then((res) => {
        if (res.success == "true") {
          this.tableData = res.result.data;
          this.total = res.result.total;
        } else {
          this.tableData = [];
          this.total = 0
        }
        this.loading = false;
      });
    },
    //分页事件,点击分页按钮事件，1,2,3,4那个
    triggerpage(val) {
      this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
      this.search(); //调用订单列表数据方法
    },
    //   付款单号跳转
    gopayDetails() {
      this.$router.push("/payDetails");
    },
    //操作里的查看按钮跳转查看付款单详情页面
    handleinvoice(row) {
      this.$router.push("/payDetails");
    },
    // 点击查看发票就弹出发票图片
    handlemessage(row) {},
  },
  created() {
    this.search();
  },
  watch: {},
};
</script>
<style lang="less" scoped>
.read {
  width: 108px;
  height: 24px;
  line-height: 24px;
  background-color: #fff;
  border: 1px solid #c1b6b6;
  vertical-align: middle;
}
.findbutton {
  display: flex;
}
.start_date {
  width: 100%;
}
.message {
  padding: 20px;
}
// 创建收款单样式
.creatmessage {
  width: 100px;
  height: 30px;
  background-color: #1943a9;
  color: #fff;
  font-size: 12px;
  text-align: center;
  line-height: 30px;
  margin: 20px 0;
  cursor: pointer;
}
// 文字
.orderTop {
  margin-bottom: 20px;
}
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
  margin-left: 40px;
}
// 基本信息部分
.search-box {
  width: 100%;
  height: 150px;
  background-color: #fff;
  //   margin-top: 20px;
  margin-bottom: 30px;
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
  color: #1A43A9;
  font-size: 12px;
}
.basedetails {
  padding: 0 15px;
  line-height: 35px;
}
.buts{
  padding: 5px 15px;
  margin-bottom: 5px;
  background: #eaeaea;
}
// 图标的flex
.icon-buju {
  display: flex;
  justify-content: space-between;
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
  margin: 10px 0 0 10px;
  width: 74px;
  height: 28px;
  background-color: #403cdb;
  color: #fff;
  text-align: center;
  line-height: 28px;
  cursor: pointer;
  border-radius: 4px;
  vertical-align: middle;
}
.font {
  font-size: 14px;
}
.reset {
  color: #1943a9;
  background: white;
  border: 1px solid #1943a9;
}
// 底部订单明细
.foot-box {
  width: 100%;
  height: 440px;
  background-color: #fff;
  position: relative;
}
// 图标样式
.icon-fuzhi {
  width: 22px;
  height: 22px;
  font-size: 12px;
  margin-right: 15px;
}
.icon-bianji {
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
  margin-right: 5px;
}
.icon-xiazai {
  width: 22px;
  height: 22px;
  font-size: 12px;
}
//创建订单 弹窗
.darkBoxs {
  width: 100%;
  height: 100%;
  position: fixed;
  left: 0;
  top: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 100;
  .main {
    width: 1010px;
    height: 550px;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;
    .top {
      margin-bottom: 6px;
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
// 是否开票弹窗
.goinvoice {
  width: 100%;
  height: 100%;
  position: fixed;
  left: 0;
  top: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 100;
  .main {
    width: 470px;
    height: 230px;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 2px;
    .top {
      margin-top: 32px;
      text-align: center;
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
      bottom: 43px;
      left: 10px;
      right: 10px;
      .sure {
        background: #3f51b5;
        color: white;
        width: 72px;
      }
      .no {
        background: #d9d9d9;
        color: rgb(19, 18, 18);
        width: 72px;
      }
    }
  }
}
// 底部订单明细
.main-liao {
  width: 100%;
  height: 560px;
  background-color: #fff;
  position: relative;
}
// 分页旁边订单数量金额
.ordernumber {
  width: 325px;
  display: flex;
  justify-content: space-around;
  font-size: 12px;
  padding: 34px 0;
}
</style>

<style lang="less">
.message .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
  //   width: 220px;
}
.message .row-bg {
  padding: 6px 0;
}
.message .grid-content label {
  text-align-last: right;
}
.message .fenye.el-pagination {
  bottom: 5px;
}
.message .edit {
  color: #2d54b1;
  background-color: rgb(222, 229, 241);
}
.message .del {
  color: red;
  background-color: rgb(238, 214, 211);
  border: #fff;
}
.message .inputwidth .el-input__inner {
  width: 160px;
}
.message .choosedate .el-input__inner {
  width: 125px;
}
.message .tanfenye .el-pagination {
  top: 83%;
}
.message .el-button--primary {
  border-color: #fff;
}
.message .sure.el-button + .el-button {
  margin-left: 103px;
}
.message .no.el-button + .el-button {
  margin-left: 103px;
}
.message .el-button--primary {
  border-color: #ccc;
  background-color: #fff;
  color: #606266;
}
.message .el-pagination{
  top: 95%;
}
</style>
