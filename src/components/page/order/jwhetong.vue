<template>
  <div class="outform pd10">
    <div class="whole_head shadow" v-if="titleflag">
      <!-- <el-input style="width: 200px" placeholder="军网订单号" size="mini" v-model="gp_order_num"></el-input>
      <el-button size="mini" @click="search" type="primary">搜索</el-button> -->
      <el-button size="mini" @click="$router.go(-1)">返回</el-button>
      <el-button size="mini" @click="download" type="primary" :disabled="flag">导出</el-button>
      <!-- <el-button size="mini" @click="FillPartyA" type="primary" :disabled="flag">填写甲方信息</el-button>
      <el-button size="mini" @click="FillPartyB" type="primary" :disabled="flag">修改商品明细</el-button>
      <el-button size="mini" @click="Filldetail" type="primary" :disabled="flag">
        {{detail_flag == false ? '修改合同详情' : '保存合同详情'}}</el-button> -->
    </div>
    <div class="info" id="pdfDom2">
      <div class="head">
        <span :class="hetong_name == '' ? 'empty' : ''" style="width: 400px;font-size: 50px;" v-if="detail_flag == false">{{hetong_name}}</span>
        <el-input class="vm" style="width: 400px" v-model="hetong_name" v-else></el-input> 采购合同
      </div>
      <div class="part wid50">
        合同编号：
        <span>{{ admin_order_num }}</span> 订单日期：
        <span>{{ add_date == '' ? '' : timestampToTime3(add_date) }}</span>
        签订地点：
      </div>
      <div class="top">
        <img src="../../../img/htzhang.png" alt style="width:400px" v-if="!flag" />
        <img src="../../../img/qm.png" alt class="qm" v-if="!flag" />
        <table border class="table">
          <tr>
            <td colspan="2">甲方</td>
            <td colspan="2">乙方</td>
          </tr>
          <tr>
            <td class="wid150">单位名称</td>
            <td class="wid648">{{ textfill.name }}</td>
            <td class="wid150">单位名称</td>
            <td>{{TEXT.company_name_full}}</td>
          </tr>
          <tr>
            <td class="wid150">法定代表人</td>
            <td>{{ textfill.representative }}</td>
            <td class="wid150">法定代表人</td>
            <td></td>
          </tr>
          <tr>
            <td class="wid150">委托代理人</td>
            <td>{{ textfill.agent }}</td>
            <td class="wid150">委托代理人</td>
            <td></td>
          </tr>
          <tr>
            <td class="wid150">联 系 人</td>
            <td>{{ textfill.contacts }}</td>
            <td class="wid150">联 系 人</td>
            <td>赵会好</td>
          </tr>
          <tr>
            <td class="wid150">联系电话</td>
            <td>{{ textfill.phone }}</td>
            <td class="wid150">联系电话</td>
            <td>13718611492</td>
          </tr>
          <tr>
            <td class="wid150">通讯地址</td>
            <td>{{ textfill.address }}</td>
            <td class="wid150">通讯地址</td>
            <td>{{TEXT.address}}</td>
          </tr>
          <tr>
            <td class="wid150">邮政编码</td>
            <td>{{ textfill.PostalCode }}</td>
            <td class="wid150">邮政编码</td>
            <td>100162</td>
          </tr>
          <tr>
            <td class="wid150">付款单位</td>
            <td>{{ textfill.Paymentunit }}</td>
            <td class="wid150">付款单位</td>
            <td>{{TEXT.company_name_full}}</td>
          </tr>
          <tr>
            <td class="wid150">开户银行</td>
            <td>{{ textfill.Bank }}</td>
            <td class="wid150">开户银行</td>
            <td>{{TEXT.bank_name}}</td>
          </tr>
          <tr>
            <td class="wid150">银行账号</td>
            <td>{{ textfill.bankAccount }}</td>
            <td class="wid150">银行账号</td>
            <td>{{TEXT.bank_card_num}}</td>
          </tr>
          <tr>
            <td colspan="4" style="text-align:left;padding-left:40px">一、合同标的</td>
          </tr>
        </table>
        <table border class="table">
          <thead>
            <tr>
              <td>序号</td>
              <td>编码</td>
              <td>物资名称</td>
              <td>品牌商标</td>
              <td>规格型号</td>
              <td>计量单位</td>
              <td>数量</td>
              <td>单价(元)</td>
              <td>合计金额(元)</td>
              <td>交付时间</td>
              <td>备注</td>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in good" :key="index">
              <td style="width: 60px">{{ index + 1 }}</td>
              <td>{{ item.sku }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.brand }}</td>
              <td>{{ item.modle }}</td>
              <td style="width: 70px">{{ item.calculation }}</td>
              <td style="width: 140px">{{ fixeds(item.count) }}</td>
              <td style="width: 140px">{{ fixeds(item.price) }}</td>
              <td style="width: 140px">
                {{ fixeds(item.count * item.price) }}
              </td>
              <td style="width: 120px">{{ item.add_date }}</td>
              <td style="width: 100px">{{ item.remarks }}</td>
            </tr>
          </tbody>
          <tr>
            <td colspan="11" style="text-align: left; padding-left: 40px">
              合计：人民币( )金额(大写) 亿 仟 佰 拾 万 仟 佰 拾 元 角 分
              <span style="margin: 0 100px; font-size: 25px">{{
                digitUppercase(amount)
              }}</span>
              (小写)¥：{{ fixeds(amount) }}
            </td>
          </tr>
        </table>
      </div>
      <div class="middle">
        <img src="../../../img/htzhang.png" alt style="width:400px" v-if="!flag" />
        <p>二、 质量标准</p>
        <p class="text">
          物资质量应符合 
          <span v-if="detail_flag == false" class="fs25">{{text_2_1 == 1 ? '☑国际标准' : '□国际标准'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_2_1 == 2 ? '☑国家标准' : '□国家标准'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_2_1 == 3 ? '☑国军标' : '□国军标'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_2_1 == 4 ? '☑行业标准' : '□行业标准'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_2_1 == 5 ? '☑企业标准' : '□企业标准'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_2_1 == 6 ? '☑设计任务书' : '□设计任务书'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_2_1 == 7 ? '☑投标书或报价文件承诺' : '□投标书或报价文件承诺'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_2_1 == 8 ? '☑其它' : '□其它'}}</span>
          <el-radio-group v-model="text_2_1" v-else>
            <el-radio :label="1">国际标准</el-radio>
            <el-radio :label="2">国家标准</el-radio>
            <el-radio :label="3">国军标</el-radio>
            <el-radio :label="4">行业标准</el-radio>
            <el-radio :label="5">企业标准</el-radio>
            <el-radio :label="6">设计任务书</el-radio>
            <el-radio :label="7">投标书或报价文件承诺</el-radio>
            <el-radio :label="8">其它</el-radio>
          </el-radio-group>
          <!-- □国际标准 □国家标准 □国军标 ☑行业标准 □企业标准
          □设计任务书 □投标书或报价文件承诺 □其它 -->
          <span class="empty wid200" v-if="detail_flag == false">{{ text_2_2 }}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_2_2" v-else></el-input>
          。
        </p>
        <p>三、 包装及资料</p>
        <p class="text">
          物资包装应符合 
          <span v-if="detail_flag == false" class="fs25">{{text_3_1 == 1 ? '☑国际标准' : '□国际标准'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_3_1 == 2 ? '☑国家标准' : '□国家标准'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_3_1 == 3 ? '☑国军标' : '□国军标'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_3_1 == 4 ? '☑行业标准' : '□行业标准'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_3_1 == 5 ? '☑企业标准' : '□企业标准'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_3_1 == 6 ? '☑设计任务书' : '□设计任务书'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_3_1 == 7 ? '☑投标书或报价文件承诺' : '□投标书或报价文件承诺'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_3_1 == 8 ? '☑其它' : '□其它'}}</span>
          <el-radio-group v-model="text_3_1" v-else>
            <el-radio :label="1">国际标准</el-radio>
            <el-radio :label="2">国家标准</el-radio>
            <el-radio :label="3">国军标</el-radio>
            <el-radio :label="4">行业标准</el-radio>
            <el-radio :label="5">企业标准</el-radio>
            <el-radio :label="6">设计任务书</el-radio>
            <el-radio :label="7">投标书或报价文件承诺</el-radio>
            <el-radio :label="8">其它</el-radio>
          </el-radio-group>
          <!-- □国际标准 □国家标准 □国军标 ☑行业标准 □企业标准
          □设计任务书 □投标书或报价文件承诺 □其它 -->
          <span class="empty wid200" v-if="detail_flag == false">{{ text_3_2 }}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_3_2" v-else></el-input>
          。
        </p>
        <p class="text">
          <span v-if="detail_flag == false" class="fs25">{{text_3_3 == false ? '□物资出厂资料' : '☑物资出厂资料'}}</span>
          <el-checkbox v-model="text_3_3" v-else>物资出厂资料</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_4 == false ? '□中文使用操作说明书（2套）' : '☑中文使用操作说明书（2套）'}}</span>
          <el-checkbox v-model="text_3_4" v-else>中文使用操作说明书（2套）</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_5 == false ? '□售后服务手册' : '☑售后服务手册'}}</span>
          <el-checkbox v-model="text_3_5" v-else>售后服务手册</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_6 == false ? '□操作维修光盘（2套）' : '☑操作维修光盘（2套）'}}</span>
          <el-checkbox v-model="text_3_6" v-else>操作维修光盘（2套）</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_7 == false ? '□履历书' : '☑履历书'}}</span>
          <el-checkbox v-model="text_3_7" v-else>履历书</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_8 == false ? '□装箱清单' : '☑装箱清单'}}</span>
          <el-checkbox v-model="text_3_8" v-else>装箱清单</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_9 == false ? '□随装工具' : '☑随装工具'}}</span>
          <el-checkbox v-model="text_3_9" v-else>随装工具</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_10 == false ? '□随装备件' : '☑随装备件'}}</span>
          <el-checkbox v-model="text_3_10" v-else>随装备件</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_11 == false ? '□质量检验证明' : '☑质量检验证明'}}</span>
          <el-checkbox v-model="text_3_11" v-else>质量检验证明</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_12 == false ? '□产品合格证' : '☑产品合格证'}}</span>
          <el-checkbox v-model="text_3_12" v-else>产品合格证</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_13 == false ? '□军检合格证' : '☑军检合格证'}}</span>
          <el-checkbox v-model="text_3_13" v-else>军检合格证</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_14 == false ? '□装备铭牌（块数、式样、材质、安装位置供需双方商定）' : '☑装备铭牌（块数、式样、材质、安装位置供需双方商定）'}}</span>
          <el-checkbox v-model="text_3_14" v-else>装备铭牌（块数、式样、材质、安装位置供需双方商定）</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_3_15 == false ? '□其它' : '☑其它'}}</span>
          <el-checkbox v-model="text_3_15" v-else>其它</el-checkbox>
          <!-- □物资出厂资料 □中文使用操作说明书（2套） ☑售后服务手册
          □操作维修光盘（2套） □履历书 ☑装箱清单 □随装工具 □随装备件
          □质量检验证明 ☑产品合格证 □军检合格证
          □装备铭牌（块数、式样、材质、安装位置供需双方商定）□其它 -->
          <span class="empty wid400" v-if="detail_flag == false">{{ text_3_16 }}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_3_16" v-else></el-input>
          。
        </p>
        <p>四、 检验验收</p>
        <p class="text">
          <span v-if="detail_flag == false" class="fs25">{{text_4_1 == false ? '□出厂验收由甲方' : '☑出厂验收由甲方'}}</span>
          <el-checkbox v-model="text_4_1" v-else>出厂验收由甲方</el-checkbox>
          <!-- □出厂验收由甲方 -->
          <span class="empty wid200" v-if="detail_flag == false">{{ text_4_2 }}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_4_2" v-else></el-input>
          组织，乙方配合，验收时间及方法
          <span class="empty wid600" v-if="detail_flag == false">{{ text_4_3 }}</span>
          <el-input class="wid600 vm" size="mini" v-model="text_4_3" v-else></el-input>
          。
        </p>
        <p class="text">
          <span v-if="detail_flag == false" class="fs25">{{text_4_4 == false ? '□交货验收' : '☑交货验收'}}</span>
          <el-checkbox v-model="text_4_4" v-else>交货验收</el-checkbox>
          <!-- □交货验收 -->
          <span class="empty wid1200" v-if="detail_flag == false">{{ text_4_5 }}</span>
          <el-input class="wid1200 vm" size="mini" v-model="text_4_5" v-else></el-input>
          。
        </p>
        <p class="text">
          <span v-if="detail_flag == false" class="fs25">{{text_4_6 == false ? '□过程检验' : '☑过程检验'}}</span>
          <el-checkbox v-model="text_4_6" v-else>过程检验</el-checkbox>
          <!-- □过程检验 -->
          <span class="empty wid600" v-if="detail_flag == false">{{ text_4_7 }}</span>
          <el-input class="wid600 vm" size="mini" v-model="text_4_7" v-else></el-input>
           <!-- □其它 -->
           <span v-if="detail_flag == false" class="fs25">{{text_4_8 == false ? '□其它' : '☑其它'}}</span>
          <el-checkbox v-model="text_4_8" v-else>其它</el-checkbox>
          <span class="empty wid600" v-if="detail_flag == false">{{ text_4_9 }}</span>
          <el-input class="wid600 vm" size="mini" v-model="text_4_9" v-else></el-input>
          。
        </p>
        <p>五、 交货地点</p>
        <p class="text">
          <span v-if="detail_flag == false" class="fs25">{{text_5_1 == false ? '□乙方' : '☑乙方'}}</span>
          <el-checkbox v-model="text_5_1" v-else>乙方</el-checkbox>
          <!-- □乙方 -->
          <span class="empty wid600" v-if="detail_flag == false">{{text_5_2}}</span> 
          <el-input class="wid600 vm" size="mini" v-model="text_5_2" v-else></el-input>
          <span v-if="detail_flag == false" class="fs25">{{text_5_3 == false ? '□甲方发运接收单指定地点' : '☑甲方发运接收单指定地点'}}</span>
          <el-checkbox v-model="text_5_3" v-else>甲方发运接收单指定地点</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_5_4 == false ? '□其它' : '☑其它'}}</span>
          <el-checkbox v-model="text_5_4" v-else>其它</el-checkbox>
          <!-- □甲方发运接收单指定地点 □其它 -->
          <span class="empty wid600" v-if="detail_flag == false">{{text_5_5}}</span>
          <el-input class="wid600 vm" size="mini" v-model="text_5_5" v-else></el-input>
          。
        </p>
        <p>六、 交货方式</p>
        <p class="text">
          <span v-if="detail_flag == false" class="fs25">{{text_6_1 == false ? '□甲方自提' : '☑甲方自提'}}</span>
          <el-checkbox v-model="text_6_1" v-else>甲方自提</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_6_2 == false ? '□乙方送货' : '☑乙方送货'}}</span>
          <el-checkbox v-model="text_6_2" v-else>乙方送货</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_6_3 == false ? '□甲方负责申请' : '☑甲方负责申请'}}</span>
          <el-checkbox v-model="text_6_3" v-else>甲方负责申请</el-checkbox>
          <span>（</span>
          <span v-if="detail_flag == false" class="fs25">{{text_6_4 == false ? '□公路' : '☑公路'}}</span>
          <el-checkbox v-model="text_6_4" v-else>公路</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_6_5 == false ? '□铁路' : '☑铁路'}}</span>
          <el-checkbox v-model="text_6_5" v-else>铁路</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_6_6 == false ? '□水运' : '☑水运'}}</span>
          <el-checkbox v-model="text_6_6" v-else>水运</el-checkbox>
          
          <span v-if="detail_flag == false" class="fs25">{{text_6_7 == false ? '□航空' : '☑航空'}}</span>
          <el-checkbox v-model="text_6_7" v-else>航空</el-checkbox>

          <span>）</span>
          <span v-if="detail_flag == false" class="fs25">{{text_6_8 == false ? '□其他' : '☑其他'}}</span>
          <el-checkbox v-model="text_6_8" v-else>其他</el-checkbox> 
          <!-- □甲方自提 ☑乙方送货 □甲方负责申请（□公路 □铁路 □水运
          □航空）军事运输计划组织发运，乙方配合 □其他 -->
          <span class="empty wid400" v-if="detail_flag == false">{{ text_6_9 }}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_6_9" v-else></el-input>
          。
        </p>
        <p>七、 运输费用</p>
        <p class="text">
          <!-- □甲方承担，乙方代垫，凭票据报销 ☑乙方承担 □甲方承担费用 -->
          <span v-if="detail_flag == false" class="fs25">{{text_7_1 == false ? '□甲方承担，乙方代垫，凭票据报销' : '☑甲方承担，乙方代垫，凭票据报销'}}</span>
          <el-checkbox v-model="text_7_1" v-else>甲方承担，乙方代垫，凭票据报销</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_7_2 == false ? '□乙方承担' : '☑乙方承担'}}</span>
          <el-checkbox v-model="text_7_2" v-else>乙方承担</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_7_3 == false ? '□甲方承担费用' : '☑甲方承担费用'}}</span>
          <el-checkbox v-model="text_7_3" v-else>甲方承担费用</el-checkbox>
          <span class="empty wid200" v-if="detail_flag == false">{{ text_7_4 }}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_7_4" v-else></el-input>
          元，乙方包干使用 
          <span v-if="detail_flag == false" class="fs25">{{text_7_5 == false ? '□其它' : '☑其它'}}</span>
          <el-checkbox v-model="text_7_5" v-else>其它</el-checkbox>
          <!-- □其它 -->
          <span class="empty wid400" v-if="detail_flag == false">{{ text_7_6 }}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_7_6" v-else></el-input>
          。
        </p>
        <p>八、 售后服务</p>
        <p class="text">
          <!-- ☑售后服务联系方式：固定电话 -->
          <span v-if="detail_flag == false" class="fs25">{{text_8_1 == false ? '□售后服务' : '☑售后服务'}}</span>
          <el-checkbox v-model="text_8_1" v-else>售后服务</el-checkbox>
          联系方式：固定电话
          <span class="empty wid200" v-if="detail_flag == false">{{ text_8_2 }}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_8_2" v-else></el-input>
          ，手机
          <span class="empty wid400" v-if="detail_flag == false">{{ text_8_3 }}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_8_3" v-else></el-input>
          ，电子邮箱
          <span class="empty wid400" v-if="detail_flag == false">{{ text_8_4 }}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_8_4" v-else></el-input>
          。
        </p>
        <p class="text">
          <!-- □质保期 -->
          <span v-if="detail_flag == false" class="fs25">{{text_8_5 == false ? '□质保期' : '☑质保期'}}</span>
          <el-checkbox v-model="text_8_5" v-else>质保期</el-checkbox>
          <span class="empty wid200" v-if="detail_flag == false">{{text_8_6}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_8_6" v-else></el-input>
          。质保期内
          <span class="empty wid400" v-if="detail_flag == false">{{text_8_7}}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_8_7" v-else></el-input>
          ，超出质保期后
          <span class="empty wid400" v-if="detail_flag == false">{{text_8_8}}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_8_8" v-else></el-input>
          。
        </p>
        <p class="text">
          <!-- □保修期 -->
          <span v-if="detail_flag == false" class="fs25">{{text_8_9 == false ? '□保修期' : '☑保修期'}}</span>
          <el-checkbox v-model="text_8_9" v-else>保修期</el-checkbox>
          <span class="empty wid200" v-if="detail_flag == false">{{text_8_10}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_8_10" v-else></el-input>
          。保修期内
          <span class="empty wid400" v-if="detail_flag == false">{{text_8_11}}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_8_11" v-else></el-input>
          ，超出保修期后
          <span class="empty wid400" v-if="detail_flag == false">{{text_8_12}}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_8_12" v-else></el-input>
          。
        </p>
        <p class="text">
          <!-- □培训方式及费用承担 -->
          <span v-if="detail_flag == false" class="fs25">{{text_8_13 == false ? '□培训方式及费用承担' : '☑培训方式及费用承担'}}</span>
          <el-checkbox v-model="text_8_13" v-else>培训方式及费用承担</el-checkbox>
          <span class="empty wid1200" v-if="detail_flag == false">{{text_8_14}}</span>
          <el-input class="wid1200 vm" size="mini" v-model="text_8_14" v-else></el-input>
          。
        </p>
        <p class="text">
          <!-- □乙方承诺在战时和平时特殊情况下的军事行动中优先向甲方提供有关支援服务。□其他 -->
          <span v-if="detail_flag == false" class="fs25">{{text_8_15 == false ? '□乙方承诺在战时和平时特殊情况下的军事行动中优先向甲方提供有关支援服务。' : '☑乙方承诺在战时和平时特殊情况下的军事行动中优先向甲方提供有关支援服务。'}}</span>
          <el-checkbox v-model="text_8_15" v-else>乙方承诺在战时和平时特殊情况下的军事行动中优先向甲方提供有关支援服务。</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_8_16 == false ? '□其他' : '☑其他'}}</span>
          <el-checkbox v-model="text_8_16" v-else>其他</el-checkbox>
          <span class="empty wid400" v-if="detail_flag == false">{{text_8_17}}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_8_17" v-else></el-input>
          。
        </p>
        <p>九、 资金结算</p>
        <p class="text">
          <span v-if="detail_flag == false" class="fs25">{{flag9 == false ? '□自本合同生效之日起' : '☑自本合同生效之日起'}}</span>
          <el-checkbox v-model="flag9" v-else></el-checkbox>
          <span class="empty wid200" v-if="detail_flag == false">{{text_9_1}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_9_1" v-else></el-input>天内，甲方向乙方支付合同总金额的
          <span class="empty wid200" v-if="detail_flag == false">{{text_9_2}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_9_2" v-else></el-input>%的预付款。物资检验验收合格并完成交货后
          <span class="empty wid200" v-if="detail_flag == false">{{text_9_3}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_9_3" v-else></el-input>天内，甲方凭乙方提供的相关票据单证，向乙方支付合同总金额的
          <span class="empty wid200" v-if="detail_flag == false">{{text_9_4}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_9_4" v-else></el-input>%， □余
          <span class="empty wid200" v-if="detail_flag == false">{{text_9_5}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_9_5" v-else></el-input>%作为质量保证金，自交货之日起
          <span v-if="detail_flag == false" class="fs25">{{text_9_6 == 1 ? '☑三个月' : '□三个月'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_9_6 == 2 ? '☑六个月' : '□六个月'}}</span>
          <span v-if="detail_flag == false" class="fs25">{{text_9_6 == 3 ? '☑十二个月' : '□十二个月'}}</span>
          <el-radio-group v-model="text_9_6" v-else>
            <el-radio :label="1">三个月</el-radio>
            <el-radio :label="2">六个月</el-radio>
            <el-radio :label="3">十二个月</el-radio>
          </el-radio-group>
          正常使用且无质量问题时，一次性结清。
          □最终结算按审计价格执行。
        </p>
        <p>十、 知识产权</p>
        <p class="text">
          乙方应保证甲方使用其提供的物资时不受第三方关于侵犯专利权、商标权和工业设计权的指控，甲方不承担任何连带责任和赔偿责任。
        </p>
        <p>十一、保密责任</p>
        <p class="text">
          <!-- □甲方对乙方的商业秘密应当保密
          □乙方对本合同的签订、履行及解除等事项保密，
          □涉及物资的全部技术资料等未经甲方同意乙方不得向社会公开
          □乙方应对甲方委托送货的发运单、接收单位目录和售后服务单位目录等资料，按密级管理，不得泄密。
          □其他 -->
          <span v-if="detail_flag == false" class="fs25">{{text_11_1 == false ? '□甲方对乙方的商业秘密应当保密' : '☑甲方对乙方的商业秘密应当保密'}}</span>
          <el-checkbox v-model="text_11_1" v-else>甲方对乙方的商业秘密应当保密</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_11_2 == false ? '□乙方对本合同的签订、履行及解除等事项保密，' : '☑乙方对本合同的签订、履行及解除等事项保密，'}}</span>
          <el-checkbox v-model="text_11_2" v-else>乙方对本合同的签订、履行及解除等事项保密，</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_11_3 == false ? '□涉及物资的全部技术资料等未经甲方同意乙方不得向社会公开' : '☑涉及物资的全部技术资料等未经甲方同意乙方不得向社会公开'}}</span>
          <el-checkbox v-model="text_11_3" v-else>涉及物资的全部技术资料等未经甲方同意乙方不得向社会公开</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_11_4 == false ? '□乙方应对甲方委托送货的发运单、接收单位目录和售后服务单位目录等资料，按密级管理，不得泄密。' : '☑乙方应对甲方委托送货的发运单、接收单位目录和售后服务单位目录等资料，按密级管理，不得泄密。'}}</span>
          <el-checkbox v-model="text_11_4" v-else>乙方应对甲方委托送货的发运单、接收单位目录和售后服务单位目录等资料，按密级管理，不得泄密。</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_11_5 == false ? '□其他' : '☑其他'}}</span>
          <el-checkbox v-model="text_11_5" v-else>其他</el-checkbox>

          <span class="empty wid400" v-if="detail_flag == false">{{text_11_6}}</span>
          <el-input class="wid400 vm" size="mini" v-model="text_11_6" v-else></el-input>
          。
        </p>
        <p>十二、合同变更与解除</p>
        <p class="text">
          <!-- □甲乙双方任何一方要求变更或解除合同时，应及时通知对方，并采用书面形式由双方达成协议
          □甲方因任务取消等情况，可以变更或解除合同，给乙方造成损失的，甲方应当赔偿
          □乙方不能履行合同时，甲方有权解除合同，给甲方造成损失的，乙方应当赔偿
          □未经甲方允许，乙方不得部分或全部转让其应履行的合同义务 □其他 -->
          <span v-if="detail_flag == false" class="fs25">{{text_12_1 == false ? '□甲乙双方任何一方要求变更或解除合同时，应及时通知对方，并采用书面形式由双方达成协议' : '☑甲乙双方任何一方要求变更或解除合同时，应及时通知对方，并采用书面形式由双方达成协议'}}</span>
          <el-checkbox v-model="text_12_1" v-else>甲乙双方任何一方要求变更或解除合同时，应及时通知对方，并采用书面形式由双方达成协议</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_12_2 == false ? '□甲方因任务取消等情况，可以变更或解除合同，给乙方造成损失的，甲方应当赔偿' : '☑甲方因任务取消等情况，可以变更或解除合同，给乙方造成损失的，甲方应当赔偿'}}</span>
          <el-checkbox v-model="text_12_2" v-else>甲方因任务取消等情况，可以变更或解除合同，给乙方造成损失的，甲方应当赔偿</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_12_3 == false ? '□乙方不能履行合同时，甲方有权解除合同，给甲方造成损失的，乙方应当赔偿' : '☑乙方不能履行合同时，甲方有权解除合同，给甲方造成损失的，乙方应当赔偿'}}</span>
          <el-checkbox v-model="text_12_3" v-else>乙方不能履行合同时，甲方有权解除合同，给甲方造成损失的，乙方应当赔偿</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_12_4 == false ? '□未经甲方允许，乙方不得部分或全部转让其应履行的合同义务' : '☑未经甲方允许，乙方不得部分或全部转让其应履行的合同义务'}}</span>
          <el-checkbox v-model="text_12_4" v-else>未经甲方允许，乙方不得部分或全部转让其应履行的合同义务</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_12_5 == false ? '□其他' : '☑其他'}}</span>
          <el-checkbox v-model="text_12_5" v-else>其他</el-checkbox>
          <span class="empty wid1200" v-if="detail_flag == false">{{text_12_6}}</span>
          <el-input class="wid1200 vm" size="mini" v-model="text_12_6" v-else></el-input>
          。
        </p>
        <p>十三、违约责任</p>
        <p class="text">
          甲乙任何一方未经对方允许而违约时，违约方应向对方支付违约金，按
          <span class="empty wid200" v-if="detail_flag == false">{{text_13_1}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_13_1" v-else></el-input>
          执行，违约金最高限额为合同总金额的
          <span class="empty wid200" v-if="detail_flag == false">{{text_13_2}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_13_2" v-else></el-input>
          %，违约金达到最高限额违约方仍不能完全履行合同时，另一方可以终止合同，造成的实际损失大于最高违约金时，违约方要给予足额赔偿。
        </p>
        <p class="text">
          甲乙双方任何一方由于不可抗力影响合同履行时都要在灾害发生36小时内将情况通知另一方，在灾害发生后14天内向另一方出具权威部门的证明文件。如果不可抗力影响连续120天以上时，双方可以重新商定合同履行问题。
        </p>
        <p>十四、合同争议解决方式</p>
        <p class="text">
          <!-- □甲乙双方协商解决 □提交甲方或乙方主管部门调解 □提交 -->
          <span v-if="detail_flag == false" class="fs25">{{text_14_1 == false ? '□甲乙双方协商解决' : '☑甲乙双方协商解决'}}</span>
          <el-checkbox v-model="text_14_1" v-else>甲乙双方协商解决</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_14_2 == false ? '□提交甲方或乙方主管部门调解' : '☑提交甲方或乙方主管部门调解'}}</span>
          <el-checkbox v-model="text_14_2" v-else>提交甲方或乙方主管部门调解</el-checkbox>
          <span v-if="detail_flag == false" class="fs25">{{text_14_3 == false ? '□提交' : '☑提交'}}</span>
          <el-checkbox v-model="text_14_3" v-else>提交</el-checkbox>
          <span class="empty wid200" v-if="detail_flag == false">{{text_14_4}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_14_4" v-else></el-input>
          仲裁委员会仲裁 
          <!-- □依法向 -->
          <span v-if="detail_flag == false" class="fs25">{{text_14_5 == false ? '□依法向' : '☑依法向'}}</span>
          <el-checkbox v-model="text_14_5" v-else>依法向</el-checkbox>
          <span class="empty wid200" v-if="detail_flag == false">{{text_14_6}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_14_6" v-else></el-input>
          人民法院起诉。
        </p>
        <p>十五、合同生效</p>
        <p class="text">
          <!-- □草本合同由甲乙双方法定代表人或委托代理人签字并经单位盖章，由甲方报上级有关部门审批通过后，签订正式合同。 -->
          <span v-if="detail_flag == false" class="fs25">{{text_15_1 == false ? '□草本合同由甲乙双方法定代表人或委托代理人签字并经单位盖章，由甲方报上级有关部门审批通过后，签订正式合同。' : '☑草本合同由甲乙双方法定代表人或委托代理人签字并经单位盖章，由甲方报上级有关部门审批通过后，签订正式合同。'}}</span>
          <el-checkbox v-model="text_15_1" v-else>草本合同由甲乙双方法定代表人或委托代理人签字并经单位盖章，由甲方报上级有关部门审批通过后，签订正式合同。</el-checkbox>
        </p>
        <p class="text">
          <!-- □正式合同由甲乙双方法定代表人或委托代理人签字并经单位盖章后生效。 -->
          <span v-if="detail_flag == false" class="fs25">{{text_15_2 == false ? '□正式合同由甲乙双方法定代表人或委托代理人签字并经单位盖章后生效。' : '☑正式合同由甲乙双方法定代表人或委托代理人签字并经单位盖章后生效。'}}</span>
          <el-checkbox v-model="text_15_2" v-else>正式合同由甲乙双方法定代表人或委托代理人签字并经单位盖章后生效。</el-checkbox>
        </p>
        <p class="text">
          正式合同一式
          <span class="empty wid200" v-if="detail_flag == false">{{text_15_3}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_15_3" v-else></el-input>
          份，正本两份，甲乙双方各执一份，副本
          <span class="empty wid200" v-if="detail_flag == false">{{text_15_4}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_15_4" v-else></el-input>
          份，正副本合同具有同等法律效力。
          <!-- □合同有效期限 -->
          <span v-if="detail_flag == false" class="fs25">{{text_15_5 == false ? '□合同有效期限' : '☑合同有效期限'}}</span>
          <el-checkbox v-model="text_15_5" v-else>合同有效期限</el-checkbox>
          <span class="empty wid200" v-if="detail_flag == false">{{text_15_6}}</span>
          <el-input class="wid200 vm" size="mini" v-model="text_15_6" v-else></el-input>
          。
        </p>
        <p>十六、合同附件</p>
        <p class="text">
          <span class="empty wid1200" v-if="detail_flag == false">{{text_16_1}}</span>
          <el-input class="wid1200 vm" size="mini" v-model="text_16_1" v-else></el-input>
          。</p>
        <p>十七、其他</p>
        <p class="text">
          <span class="empty wid1200" v-if="detail_flag == false">{{text_17_1}}</span>
          <el-input class="wid1200 vm" size="mini" v-model="text_17_1" v-else></el-input>
          。</p>
      </div>
      <div class="bottom"></div>

      <!-- 填写甲方信息弹窗 -->
      <el-drawer :visible.sync="FillPartyStatus" size="500px">
        <template slot="title">
          <div style="
              font-size: 18px;
              color: #000;
              font-weight: 600;
              text-align: center;
            ">
            填写甲方信息
          </div>
        </template>
        <div v-bind:style="'height:'+(bodyHeight-160)+'px'" style="overflow:auto">
          <el-form :model="Form" ref="form" size="mini" style="padding: 0 30px 60px" :label-position="labelPosition">
            <el-form-item>
              <span style="font-size: 16px; font-weight: 400; color: rgb(245 153 153)">请进行甲方信息填写:</span>
            </el-form-item>
            <el-form-item label="下单时间:">
              <el-date-picker v-model="time" type="date" clearable style="width:100%" placeholder="选择日期">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="单位名称:">
              <el-input v-model="Form.name"></el-input>
            </el-form-item>
            <el-form-item label="法定代表人:">
              <el-input v-model="Form.representative"></el-input>
            </el-form-item>
            <el-form-item label="委托代理人:">
              <el-input v-model="Form.agent"></el-input>
            </el-form-item>
            <el-form-item label="联 系 人:">
              <el-input v-model="Form.contacts"></el-input>
            </el-form-item>
            <el-form-item label="联系电话:">
              <el-input v-model="Form.phone"></el-input>
            </el-form-item>
            <el-form-item label="通讯地址:">
              <el-input v-model="Form.address"></el-input>
            </el-form-item>
            <el-form-item label="邮政编码:">
              <el-input v-model="Form.PostalCode"></el-input>
            </el-form-item>
            <el-form-item label="开户银行:">
              <el-input v-model="Form.Bank"></el-input>
            </el-form-item>
            <el-form-item label="付款单位:">
              <el-input v-model="Form.Paymentunit"></el-input>
            </el-form-item>

            <el-form-item label="银行账号:">
              <el-input v-model="Form.bankAccount"></el-input>
            </el-form-item>
            <div class="drawerbottom">
              <el-button size="medium" @click="Formsure" type="primary">确认</el-button>

              <el-button size="medium" @click="Formclose" type="info">取消</el-button>
            </div>
          </el-form>
        </div>
      </el-drawer>
      <!-- 修改商品明细 -->
      <el-drawer :visible.sync="tableFillParty" v-bind:style="'height:'+(bodyHeight-10)+'px'" direction="rtl"
        size="1100px">
        <template slot="title">
          <div style="
              font-size: 18px;
              color: #000;
              font-weight: 600;
              text-align: center;
            ">
            修改商品明细
          </div>
        </template>
        <el-table :data="good1" :max-height="bodyHeight - 160">
          <el-table-column label="编码" property="sku" width="150">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.sku"></el-input>
            </template>
          </el-table-column>
          <el-table-column property="name" label="物资名称" width="200">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.name"></el-input>
            </template>
          </el-table-column>

          <el-table-column property="brand" label="品牌商标">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.brand"></el-input>
            </template>
          </el-table-column>
          <el-table-column property="modle" label="规格型号">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.modle"></el-input>
            </template>
          </el-table-column>
          <el-table-column property="calculation" label="计量单位">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.calculation"></el-input>
            </template>
          </el-table-column>
          <el-table-column property="count" label="数量" width="100">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.count"></el-input>
            </template>
          </el-table-column>
          <el-table-column property="price" label="单价" width="100">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.price"></el-input>
            </template>
          </el-table-column>
          <el-table-column property="add_date" label="交付时间">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.add_date"></el-input>
            </template>
          </el-table-column>
          <el-table-column property="remarks" label="备注">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.remarks"></el-input>
            </template>
          </el-table-column>
          <el-table-column property="address" label="操作">
            <template slot-scope="scope">
              <el-button type="danger" @click="btn(scope.$index, scope.row)" size="mini" icon="el-icon-delete" circle>
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-button type="primary" @click="addListItem" class="el-icon-circle-plus" size="mini"></el-button>
        <div class="drawerbottom">
          <el-button size="medium" @click="Formsures" type="primary">确认</el-button>
          <el-button size="medium" @click="cancel" type="info">取消</el-button>
        </div>
      </el-drawer>
    </div>
  </div>
</template>

<script>
  // import "../../iconfont.js";
  export default {
    data() {
      return {
        tableData: [],
        htmlTitle: "采购单",
        full_name: "",
        admin_order_num: "",
        gp_order_num: "",
        pick_date: null,
        admin: "",
        sellers: "",
        // 合计
        amount: 0,
        price: "",
        count: "",
        name: "",
        titleflag: true,
        tableFillParty: false,
        add_date: '',
        full_name: "",
        username: "",
        phone: "",
        address: "",
        remark: "",
        // sku: '',
        gp_order_num: "",
        good: [],
        good1: [],
        add_date: "",
        flag: true,
        FillPartyStatus: false,
        labelPosition: "top",
        Form: {
          name: "",
          representative: "",
          agent: "",
          contacts: "",
          phone: "",
          address: "",
          PostalCode: "",
          Paymentunit: "",
          Bank: "",
          bankAccount: "",
        },
        textfill: {},
        time: null,
        detail_flag: false,
        hetong_name:'',
        text_2_1: 4,
        text_2_2: '',
        text_3_1: 4,
        text_3_2: '',
        text_3_3:false,
        text_3_4:false,
        text_3_5:true,
        text_3_6:false,
        text_3_7:false,
        text_3_8:true,
        text_3_9:false,
        text_3_10:false,
        text_3_11:false,
        text_3_12:false,
        text_3_13:false,
        text_3_14:false,
        text_3_15:false,
        text_3_16:'',
        text_4_1:false,
        text_4_2: '',
        text_4_3: '',
        text_4_4: false,
        text_4_5: '',
        text_4_6:false,
        text_4_7:'',
        text_4_8:false,
        text_4_9: '',
        text_5_1:false,
        text_5_2:'',
        text_5_3:false,
        text_5_4:false,
        text_5_5:'',
        text_6_1:false,
        text_6_2:true,
        text_6_3:false,
        text_6_4:false,
        text_6_5:false,
        text_6_6:false,
        text_6_7:false,
        text_6_8:false,
        text_6_9:'',
        text_7_1:false,
        text_7_2:true,
        text_7_3:false,
        text_7_4:'',
        text_7_5:false,
        text_7_6:'',
        text_8_1:true,
        text_8_2:'010-87868079',
        text_8_3:'13718611492',
        text_8_4:'gexiaohui@shenhexin.com',
        text_8_5:false,
        text_8_6:'',
        text_8_7:'',
        text_8_8:'',
        text_8_9:false,
        text_8_10:'',
        text_8_11:'',
        text_8_12:'',
        text_8_13:false,
        text_8_14:'',
        text_8_15:false,
        text_8_16:false,
        text_8_17:'',
        flag9: false,
        text_9_1: '',
        text_9_2: '',
        text_9_3: '',
        text_9_4: '',
        text_9_5: '',
        text_9_6: '',
        text_11_1:false,
        text_11_2:false,
        text_11_3:false,
        text_11_4:false,
        text_11_5:false,
        text_11_6:'',
        text_12_1:false,
        text_12_2:false,
        text_12_3:false,
        text_12_4:false,
        text_12_5:false,
        text_12_6:'',
        text_13_1:'',
        text_13_2:'',
        text_14_1:false,
        text_14_2:false,
        text_14_3:false,
        text_14_4:'',
        text_14_5:false,
        text_14_6:'',
        text_15_1:false,
        text_15_2:false,
        text_15_3:'',
        text_15_4:'',
        text_15_5:false,
        text_15_6:'',
        text_16_1:'',
        text_17_1:''
      };
    },
    methods: {
      // 修改明细
      Filldetail() {
        this.detail_flag = !this.detail_flag
      },
      // 点击取消关闭弹出框
      cancel() {
        this.tableFillParty = false
      },
      //  点击删除当前行
      btn(index, row) {
        // row = {}
        this.good1.splice(index, 1);
      },
      download() {
        this.titleflag = false;
        var that = this;
        setTimeout(function () {
          that.getPdf("#pdfDom2",1);
          that.titleflag = true;
        }, 500);
      },
      digitUppercase(n) {
        var fraction = ["角", "分"];
        var digit = ["零", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"];
        var unit = [
          ["元", "万", "亿"],
          ["", "拾", "佰", "仟"],
        ];
        var head = n < 0 ? "欠" : "";
        n = Math.abs(n);
        var s = "";
        for (var i = 0; i < fraction.length; i++) {
          s += (
            digit[Math.floor(n * 10 * Math.pow(10, i)) % 10] + fraction[i]
          ).replace(/零./, "");
        }
        s = s || "整";
        n = Math.floor(n);
        for (var i = 0; i < unit[0].length && n > 0; i++) {
          var p = "";
          for (var j = 0; j < unit[1].length && n > 0; j++) {
            p = digit[n % 10] + unit[1][j] + p;
            n = Math.floor(n / 10);
          }
          s = p.replace(/(零.)*零$/, "").replace(/^$/, "零") + unit[0][i] + s;
        }
        return (
          head +
          s
          .replace(/(零.)*零元/, "元")
          .replace(/(零.)+/g, "零")
          .replace(/^整$/, "零元整")
        );
      },
      search() {
        this.textfill = {}
        var query = {
          gp_order_num: this.gp_order_num,
        };
        this.$fetchss("api/jw/orderItems?" + this.encode(query)).then((res) => {
          if (res.status_code == 200) {
            this.good = res.data.items;
            var arr = [];
            for (let index = 0; index < res.data.items.length; index++) {
              const element = res.data.items[index];
              arr.push({
                sku: element.goods.sku,
                name: element.goods.name,
                brand: "",
                modle: "",
                count: element.count,
                price: element.price,
                add_date: "",
                calculation: "",
                remarks: "",
              });
            }
            this.good = arr;
            this.good1 = JSON.parse(JSON.stringify(arr));
            this.add_date = res.data.order.add_date;
            this.amount = res.data.order.amount;
            this.admin_order_num = this.gp_order_num;
            this.flag = false;
          } else {
            this.good = [];
            this.good1 = [];
            this.add_date = "";
            this.amount = 0;
            this.admin_order_num = this.gp_order_num;
            this.flag = true;
            this.$notify({
              title: "提示",
              message: res.message,
              type: "warning",
            });
            this.flag = false;
          }
        });
      },
      // 点击添加表格行数
      addListItem() {
        this.good1.push({
          sku: "",
          name: "",
          brand: "",
          modle: "",
          count: "",
          price: "",
          add_date: "",
          calculation: "",
          remarks: "",
        });
        console.log(this.good);
      },
      // 点击确认
      Formsures() {
        console.log(this.good);
        for (var i = 0; i < this.good1.length; i++) {
          if (this.good1[i].sku == "") {
            this.$notify.error({
              title: "提示",
              message: "商品编码不能为空",
            });
            return;
          }

          if (this.good1[i].name == "") {
            this.$notify.error({
              title: "提示",
              message: "商品名称不能为空",
            });
            return;
          }
          if (this.good1[i].price == "") {
            this.$notify.error({
              title: "提示",
              message: "商品单价不能为空",
            });
            return;
          }
          if (this.good1[i].count == "") {
            this.$notify.error({
              title: "提示",
              message: "商品数量不能为空",
            });
            return;
          }
        }
        this.amount = 0;
        console.log(this.good);
        this.good1.forEach((ele) => {
          this.amount += ele.price * ele.count;
          //  console.log(parseInt(ele.price)+parseInt(ele.count));
          //  console.log(parseInt(ele.count));
          console.log(this.amount);
          // 这里使用了深拷贝 因为不用深拷贝的话两边的值一样都绑定双向绑定了,用了深拷贝相当于自己操作自己的互不干涉
        });
        this.good = JSON.parse(JSON.stringify(this.good1))
        this.amount = this.fixeds(this.amount)
        //  console.log(this.amount);

        //   for(let i =0; i < this.good.length; i++) {
        //     this.amount += this.good[i].price*this.good[i].count;
        //     console.log(this.amount);
        // }
        // for(var i = 0 ; i<this.good.length;i++){
        //     var a = this.good[i].price * this.good[i].count
        //     var arr =[]
        //     arr.push(a)
        //     console.log(arr);
        //     this.amount = arr[0]
        // }
        // for (const key of this.good) {
        //   console.log(this.good);
        //   console.log(key);
        //   console.log(key.price);
        //   console.log(key.count);
        //   this.amount = key.price * key.count

        // }
        // for (const key in this.inputs) {
        //   this.inputs[key] = "";
        // }
        this.tableFillParty = false;
      },
      // 填写甲方信息
      FillPartyA() {
        this.FillPartyStatus = true;
      },
      // 修改商品明细
      FillPartyB() {
        // this.good1 = ''
        this.tableFillParty = true;

      },
      Formsure() {
        for (const key in this.Form) {
          this.textfill[key] = this.Form[key];
        }

        for (const key in this.Form) {
          this.Form[key] = "";
        }
        if (this.time != null) {
          this.add_date = parseInt(new Date(this.time) / 1000)
        }
        this.FillPartyStatus = false;
      },
      Formclose() {
        this.FillPartyStatus = false;
        for (const key in this.Form) {
          this.Form[key] = "";
        }
      },
    },
    computed: {
      vuexPages() {
        return this.$store.state.pages;
      },
      bodyHeight() {
        return this.$store.state.bodyHeight
      }
    },
    created() {
      // 订单信息
      this.gp_order_num = this.$route.params.id
      this.search()
    },
    watch: {
      $route(newVal, oldVal) {
        // 订单信息
        // this.search()
      },
    },
  };

</script>

<style lang="less">
</style>
<style lang="less" scoped>
  .pd10 {
    padding: 20px;
  }

  .outform {
    .info {
      width: 1759px;
      border: 1px solid #eaeaea;
      margin-top: 5px;
      padding: 30px;

      .empty {
        border-bottom: 2px solid #000;
        display: inline-block;
        vertical-align: bottom;
        font-size: 25px;
        text-align: center;
      }

      .fs25 {
        font-size: 25px;
      }

      .vm {
        vertical-align: middle;
      }

      .head {
        font-size: 50px;
        text-align: center;
        // text-decoration: underline;
      }

      .part {
        font-size: 30px;
        line-height: 60px;
        padding-left: 10px;

        span {
          font-size: 25px;
          font-weight: 100;
          margin-right: 200px;
        }
      }

      .top {
        margin-top: 10px;
        margin-bottom: 10px;
        overflow: hidden;
        position: relative;

        >img {
          position: absolute;
          top: 0px;
          right: 0px;
        }
        .qm{
          width: 150px;
          top: 50px;
          right: 240px;
        }

        .table {
          width: 100%;
          border-collapse: collapse;

          th,
          td {
            font-size: 25px;
            text-align: center;
            line-height: 30px;
          }

          .wid150 {
            width: 200px;
          }

          .wid648 {
            width: 648px;
          }
        }

        .part {
          float: left;
          font-size: 16px;
          line-height: 50px;
          margin-left: 10px;

          span {
            font-size: 16px;
          }
        }

        .wid25 {
          width: 25%;
        }

        .wid50 {
          width: 50%;
        }

        .six {
          span {
            width: 16%;
            float: left;
          }
        }
      }

      .el-icon-circle-plus {
        margin: 20px;
      }

      .middle {
        margin-top: 30px;
        border: 1px solid #000;
        padding: 10px;
        position: relative;

        >img {
          position: absolute;
          bottom: 0px;
          right: 0px;
        }

        p {
          font-size: 25px;
          line-height: 30px;
        }

        .text {
          font-weight: 100;
        }

        .wid200 {
          width: 200px;
        }

        .wid400 {
          width: 400px;
        }

        .wid600 {
          width: 600px;
        }

        .wid1200 {
          width: 1200px;
        }
      }

      .bottom {
        margin-top: 30px;
        overflow: hidden;

        .part {
          float: left;
          font-size: 30px;
        }

        .wid50 {
          width: 100%;
        }
      }

      .drawerbottom {
        overflow: hidden;
        padding: 10px 0;
        display: flex;
        justify-content: space-around;
        position: absolute;
        left: 100px;
        right: 100px;
        bottom: 0;
        background-color: #fff;

        button {
          width: 100px;
        }
      }
    }
  }

</style>
