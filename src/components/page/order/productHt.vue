<template>
  <div class="productHt">
    <!-- 头部创建订单小标题 -->
    <div class="orderTop">
      <span class="guanli">订单管理 / </span>
      <span> {{ TEXT.company_name_short }} 产品购销合同</span>
    </div>
    <div class="head">
      <el-button type="text" size="mini" @click="goback">返回上一级</el-button>
      <el-button type="primary" size="mini" @click="editHt" v-if="editFlase">编辑</el-button>
      <el-button type="primary" size="mini" @click="sureHt" v-else>确认</el-button>
      <el-button type="primary" size="mini" @click="exportData">导出</el-button>
    </div>
    <div class="wrap" id="content" v-loading.fullscreen.lock="exportloading"> 
      <div class="number" v-if="rowData.number != null">合同编号：{{ rowData.number }}</div>
      <div class="title">产品购销合同</div>
      <p>甲方（需方）：申合信科技集团有限公司</p>
      <p>乙方（供方）：{{ rowData.company_name }}</p>
      <div class="flx">
        <p>签订地点：申合信二层会议室</p>
        <p v-if="editFlase">签订时间： {{ nowYear }}年 {{ nowMonth }}月 {{ nowDay }}日</p>
        <p v-else>签订时间： 
          <el-input size="mini" v-model="nowYear" style="width: 80px;"></el-input>年 
          <el-input size="mini" v-model="nowMonth" style="width: 80px;"></el-input>月
          <el-input size="mini" v-model="nowDay" style="width: 80px;"></el-input>日
        </p>
      </div>
      <p class="txt-ind">
        根据《中华人民共和国民法典》及其他相关法律法规的规定，遵循平等、自愿、公平和诚实信用的原则，经甲乙双方协商一致，签订本合同并严格遵照履行
      </p>
      <p>一、产品名称、型号、数量、金额</p>
      <table border class="table">
        <thead>
          <tr class="item">
            <td>产品名称</td>
            <td>规格型号</td>
            <td style="width: 80px;">单位</td>
            <td>数量</td>
            <td>单价</td>
            <td>总金额</td>
            <td>备注</td>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item,index) in tableData" :key="index" class="item">
            <td>{{ item.name }}</td>
            <td>{{ item.model }}</td>
            <td>{{ item.unit }}</td>
            <td>
              <span v-if="editFlase" style="font-size: 24px;text-align: center;line-height: 34px;">{{ item.count }}</span>
              <el-input v-else size="mini" v-model="item.count" @change="changeCount" style="width: 80px;"></el-input>
            </td>
            <td>
              <span v-if="editFlase" style="font-size: 24px;text-align: center;line-height: 34px;">{{ item.price }}</span>
              <el-input v-else size="mini" v-model="item.price" @change="changeCount" style="width: 80px;"></el-input>
            </td>
            <td>
              {{ item.amount  }}
            </td>
            <!-- 商品备注--goods_remark -->
            <td>{{ item.goods_remark }}</td>
          </tr>
        </tbody>
        <tr class="item" style="height: 50px;line-height: 50px;">
          <td colspan="7" style="text-align: left; padding-left: 40px">
            总计：￥<span style="font-size: 24px;text-align: center;line-height: 34px;">{{ amount }}</span>
            <!-- <el-input v-else v-model="amount" style="display: inline-block;width: 200px;"></el-input> -->
            <span style="margin: 0 100px; font-size: 24px">大写: {{ convertCurrency(amount) }}</span>
          </td>
        </tr>
        <tr class="item" style="height: 50px;line-height: 50px;">
          <td colspan="7" style="text-align: left; padding-left: 40px">
            不含税价格总计：￥{{ excluding_tax_amount }}
            <span style="margin: 0 100px; font-size: 24px">大写: {{ convertCurrency(excluding_tax_amount) }}</span>
          </td>
        </tr>
      </table>

      <p class="item">二、 质量要求</p>
      <p class="item">
        1.乙方必须保证产品为正品
        ，如出现假货，乙方需退还所有货款，并按照国家要求赔偿甲方货款三倍的违约金。
      </p>
      <p class="item">
        2.乙方必须按甲方指定的商品品名、规格、数量等要求及时供货，乙方供货不符合要求的，甲方有权立即退货。
      </p>
      <p class="item">三、 交货地点</p>
      <p class="item">交货地点： <span class="txt-dec">甲方指定</span></p>
      <p class="item">发票地点：北京市大兴区西红门镇京良路北侧 4 幢 2 层 206-208</p>
      <p class="item">四、关于发票</p>
      <p class="txt-ind item">
        乙方不得虚开发票。乙方已开具的增值税发票有误，作废、红冲前需通知甲方，如甲方未抵扣上述发票，退回发票给乙方作废再重开；如甲方已抵扣发票，次月甲方开具红字信息表，乙方依据红字信息表红冲发票再重开正确发票，并提供正确发票和红冲发票；如未经甲方允许，乙方私自作废、红冲发票等，造成甲方税务异常，需向甲方支付合同总金额的10%作为违约金;乙方虚开发票,造成甲方税务异常，需向甲方支付合同总金额的20%作为违约金.甲方未确认收到发票造成的丢失责任由乙方承担。
      </p>
      <p class="item">五、 包装要求及安装</p>
      <p class="item">1、包装物的提供与回收：按出厂标准包装，包装物不回收。</p>
      <p class="item">
        2、对初次使用前需安装调试的产品，乙方应为甲方或甲方客户提供免费安装调试服务及技术咨询。
      </p>
      <p class="item">六：结算方式：</p>
      <p class="item">甲方收到乙方开具的增值税专用发票后，在付款账期内付清款项。</p>
      <p class="item">七、 交货时间 ：</p>
      <p class="item">
        乙方在合同签订3天内发货并提供物流信息；货物配送至客户的，还需提供客户签收信息或物流信息。
      </p>
      <p class="item">八、 不可抗力</p>
      <p class="item">
        合同执行期间，如发生自然灾害或其他不可抗力的原因。致使当事人一方不能履行，不能完全履行或不能适当履行合同的，应向当事人通报理由，经有关部门证实后，允许延期履行、部分履行或不履行合同，并根据情况可部分或全部免予承担违约责任。
      </p>
      <p class="item">九、 违约责任</p>
      <p class="item">
        1.乙方逾期交货的，每逾期一天按照合同总金额5%累计计算，向甲方支付逾期交货的违约金，逾期交货超过7天的，甲方有权单方面解除本合同且不承担任何责任，乙方应在甲方解除合同之日起5日内退还所有货款，并向甲方支付合同总金额的20%作为违约金。
      </p>
      <p class="item">
        2.乙方不能交货的，按不能交货部分货款的20%向甲方支付违约金，造成损失的，还应赔偿甲方由此而产生的相关损失。
      </p>
      <p class="item">十、关于保修</p>
      <p class="item">
        1．本合同交易货物保修期为 <span class="txt-dec1">1</span> 年，交货后 <span class="txt-dec1">1</span> 个月内有质量问题乙方包退换。过保修期后终身免费维修不包括配件费。
      </p>
      <p class="item">
        2．保修期内，对非使用不当发生的故障给予免费维修，正常保养项目除外。因使用不当或私自拆卸、维修导致的故障或损坏均不保修。
      </p>
      <p class="item">十一、 附则</p>
      <p class="item">
        1.因货物的质量问题发生争议，由法律及有关规章规定的技术单位进行质量鉴定，双方无条件服从该鉴定的结论。
      </p>
      <p class="item">
        2.本合同自签订之日起生效。<span class="txt-dec2">本合同一式贰份，甲方持壹份，乙方持壹份</span>。传真件及扫描件具有同等法律效应。
      </p>
      <p class="item">
        3.本合同在履行过程中发生的争议，由双方协商解决，也可由有关部门调解；协商或调解不成的，依法向合同签订地的人民法院起诉。
      </p>
      <div class="bottom item">
        <el-descriptions column="2" labelStyle="font-size: 24px;color:#000" contentStyle="font-size: 24px;color:#000">
          <el-descriptions-item label="甲方">申合信科技集团有限公司</el-descriptions-item>
          <el-descriptions-item label="乙方">{{ rowData.company_name }}</el-descriptions-item>
          <el-descriptions-item label="联系人">岳旭</el-descriptions-item>
          <el-descriptions-item label="联系人">{{ rowData.contact_person }}</el-descriptions-item>
          <el-descriptions-item label="电话号码"
            >010-87868079</el-descriptions-item
          >
          <el-descriptions-item label="电话号码">{{ rowData.phone_number }}</el-descriptions-item>
          <el-descriptions-item label="手机">18210133015</el-descriptions-item>
          <el-descriptions-item label="手机">{{ rowData.mobile_phone }}</el-descriptions-item>
          <el-descriptions-item label="开户银行"
            >兴业银行北京永定门支行</el-descriptions-item
          >
          <el-descriptions-item label="开户银行">{{ rowData.opening_Bank }}</el-descriptions-item>
          <el-descriptions-item label="账号"
            >3212 50100 1000 55780</el-descriptions-item
          >
          <el-descriptions-item label="账号">{{ rowData.account }}</el-descriptions-item>
          <el-descriptions-item label="税号"
            >91110102472808141C</el-descriptions-item
          >
          <el-descriptions-item label="税号">{{ rowData.tax_id }}</el-descriptions-item>
          <el-descriptions-item label="地址"
            >北京市大兴区西红门镇京良路北侧4幢2层206-208</el-descriptions-item
          >
          <el-descriptions-item label="地址">{{ rowData.address }}</el-descriptions-item>
          <el-descriptions-item label="签字（章）"></el-descriptions-item>
          <el-descriptions-item label="签字（章）"></el-descriptions-item>
          <el-descriptions-item label="签订时间" v-if="editFlase">
            {{ nowYear }}年{{ nowMonth }}月{{ nowDay }}日
          </el-descriptions-item>
          <el-descriptions-item label="签订时间" v-else>
            <el-input size="mini" v-model="nowYear" style="width: 80px;"></el-input>年 
            <el-input size="mini" v-model="nowMonth" style="width: 80px;"></el-input>月
            <el-input size="mini" v-model="nowDay" style="width: 80px;"></el-input>日
          </el-descriptions-item>
          <el-descriptions-item label="签订时间" v-if="editFlase">{{ nowYear }}年{{ nowMonth }}月{{ nowDay }}日</el-descriptions-item>
          <el-descriptions-item label="签订时间" v-else>
            <el-input size="mini" v-model="nowYear" style="width: 80px;"></el-input>年 
            <el-input size="mini" v-model="nowMonth" style="width: 80px;"></el-input>月
            <el-input size="mini" v-model="nowDay" style="width: 80px;"></el-input>日
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </div>
  </div>
</template>
<script>
import PdfLoader from '../../../config/htmlToPdf'
export default {
  data() {
    return {
      htmlTitle: "产品购销合同",
      order_id: "",
      tableData: [],
      rowData: {},
      nowYear: '',
      nowMonth: '',
      nowDay: '',
      nowYear1: '',
      nowMonth1: '',
      nowDay1: '',
      nowYear2: '',
      nowMonth2: '',
      nowDay2: '',
      amount: "",
      excluding_tax_amount: "",
      exportloading: false,
      editFlase: true,
      text1: ""
    };
  },
  computed: {
  },
  methods: {
    changeCount() {
      let total = 0;
      let no_tax_total = 0;
      for (let i = 0; i < this.tableData.length; i++) {
        const element = this.tableData[i];
        element.amount = this.FomatFloat((element.count * element.price), 4);
        total += Number(element.amount);
        element.no_tax_amount = (Number(element.amount)) / (1 + Number(element.tax_rate));
        no_tax_total += element.no_tax_amount;
      }
        
      // 含税金额
      this.amount = this.fixeds(total);
      // 不含税金额
      this.excluding_tax_amount = this.fixeds(no_tax_total);
    },
    editHt() {
      this.editFlase = false;
    },
    sureHt() {
      this.editFlase = true;
    },
    goback() {
      this.$router.go(-1)
    },
    exportData() {
      this.exportloading = true;
      this.pdfDownLoader.outPutPdfFn();
      setTimeout(() => {
        this.exportloading = false;
      }, 2000);
    },
  },
  mounted() {
    const xxx = document.getElementById('content')  // 需要导出部分页面的id名
    this.pdfDownLoader = new PdfLoader(xxx, '产品购销合同', 'item')  // fileName -->导出文件名,  question-table -->防止被截断的class名
    this.order_id = this.$route.query.order_id;
    this.rowData = JSON.parse(this.$route.query.rowData);
    let newDate = new Date();
    this.nowYear = newDate.getFullYear();
    this.nowMonth = newDate.getMonth() + 1 < 10 ? '0' + (newDate.getMonth() + 1) : newDate.getMonth() + 1;
    this.nowDay = newDate.getDate() < 10 ? '0' + newDate.getDate() : newDate.getDate();
    this.nowYear1 = newDate.getFullYear();
    this.nowMonth1 = newDate.getMonth() + 1 < 10 ? '0' + (newDate.getMonth() + 1) : newDate.getMonth() + 1;
    this.nowDay1 = newDate.getDate() < 10 ? '0' + newDate.getDate() : newDate.getDate();
    this.nowYear2 = newDate.getFullYear();
    this.nowMonth2 = newDate.getMonth() + 1 < 10 ? '0' + (newDate.getMonth() + 1) : newDate.getMonth() + 1;
    this.nowDay2 = newDate.getDate() < 10 ? '0' + newDate.getDate() : newDate.getDate();
    let query = {
      order_id: this.order_id
    }
    this.$posts("api/service/order/contract/company/ordersItems", this.encode(query)).then(res => {
      if(res.success == true) {
        let total = 0;
        let no_tax_total = 0;
        for (let i = 0; i < res.res_data.length; i++) {
          const element = res.res_data[i];
          element.name = element.name.replace(/-/g, '- ');
          element.amount = this.FomatFloat((element.count * element.price), 4);
          total += Number(element.amount);
          element.no_tax_amount = (Number(element.amount)) / (1 + Number(element.tax_rate));
          no_tax_total += element.no_tax_amount;
        }
        // 含税金额
        this.amount = this.fixeds(total);
        // 不含税金额
        this.excluding_tax_amount = this.fixeds(no_tax_total);
        this.tableData = res.res_data;
      }else {
        this.$message.error(res.msg)
      }
    })  
  },
};
</script>
<style lang="less" scoped>
.productHt {
  padding: 20px;
}

// 文字
.orderTop span {
  color: #0430a0;
  font-size: 15px;
}

.orderTop .guanli {
  color: #333435;
}
.head {
  height: 40px;
  line-height: 40px;
  border: 1px solid #dcdfe6;
  border-radius: 2px;
  background: #fff;
  text-align: right;
  button {
    margin-right: 10px;
  }
}
.wrap {
  width: 1790px;
  border: 1px solid #eee;
  margin-top: 10px;
  padding: 20px;
  background-color: #fff;
  .txt-dec {
    display: inline-block;
    width: 142px;
    height: 36px;
    border-bottom: 1px solid;
    padding-left: 24px;
    font-size: 24px;
  }
  .txt-dec1 {
    display: inline-block;
    width: 28px;
    height: 32px;
    border-bottom: 1px solid;
    padding-left: 8px;
    font-size: 24px;
  }
  .txt-dec2 {
    display: inline-block;
    width: 510px;
    height: 34px;
    border-bottom: 1px solid;
    padding-left: 8px;
    font-size: 24px;
    font-weight: 600;
  }
  .flx {
    display: flex;
    margin-top: 30px;
    p:nth-child(2) {
      margin-left: 100px;
    }
  }
  .txt-ind {
    text-indent: 30px;
  }
  .title {
    font-size: 40px;
    text-align: center;
    font-weight: bolder;
  }
  .number{
    font-size: 24px;
  }
  p {
    font-size: 24px;
    line-height: 42px;
  }
  .table {
    width: 100%;
    border-collapse: collapse;

    th,
    td {
      font-size: 24px;
      text-align: center;
      line-height: 42px;
    }

    .wid150 {
      width: 200px;
    }

    .wid648 {
      width: 648px;
    }
  }
  .bottom {
    width: 1240px;
    margin-top: 100px;
  }
}
</style>
<style lang="less">
.productHt .el-input__inner {
  background-color: #eaedf4;
  border: 1px solid #fff;
}

.productHt .row-bg {
  padding: 6px 0;
}

.productHt .grid-content label {
  text-align-last: right;
}

.productHt .el-pagination {
  top: 95%;
}

.productHt .choosedate .el-input__inner {
  height: 32px;
}

.productHt .el-table th {
  background-color: #eaedf4;
}

.productHt .el-table {
  .active {
    background-color: #86c1ff !important;
    color: white;
  }
}

.productHt .myCell .el-checkbox__input {
  display: none;
}

.productHt .el-table tbody tr:hover > td {
  background: white !important;
  color: #606266;
}
.productHt .el-table__body tr.current-row > td.el-table__cell {
  background: white !important;
  color: #606266;
}
.productHt .el-table__body .el-table__row.hover-row td {
  background-color: white;
  color: #606266;
}
.productHt .el-table__body .warning-row {
  background: oldlace;
}
.productHt .el-table tbody .warning-row:hover > td {
  background: oldlace !important;
}
.productHt .el-table__body .warning-row.hover-row td {
  background: oldlace !important;
}
</style>
