<template>
  <div class="receipt">
    <!-- 头部收款单小标题 -->
    <div class="orderTop">
      <span class="guanli">军网 /</span>
      <span> 商品报价</span>
      <!-- <div class="top-icon"></div> -->
    </div>
    <!-- 订单基本信息 -->
    <div class="find-box">
      <!-- 查询按钮 -->
      <div
        style="height:48px; padding:5px;display: flex;flex-direction: column; line-height: 28px;"
      >
        <div style="padding:5px;display: flex;">
          <div style="width: 40px;">类目：</div>
          <el-cascader
            style="width: 120px;"
            v-model="cate_numArr"
            size="mini"
            clearable
            :props="{ value: 'cate_num', label: 'cate_name' }"
            :options="cateData"
            :show-all-levels="false"
            @change="handleChange"
            filterable
          >
          </el-cascader>
          <div style="width: 60px;">商品编码：</div>
          <el-input
            style="width: 120px;"
            size="mini"
            placeholder=""
            v-model="jw_sku"
            clearable
          ></el-input>
          <div>sku：</div>
          <el-input
            style="width: 80px;"
            size="mini"
            placeholder=""
            v-model="jw_names"
            clearable
          >
          </el-input>
          <div style="width: 85px;">平台商品名称：</div>
          <el-input
            style="width: 120px;"
            size="mini"
            placeholder="请输入关键字"
            v-model="jw_name"
            clearable
          ></el-input>
          <div style="width: 60px;">报价类型：</div>
          <el-select
            style="width: 100px;"
            size="mini"
            v-model="commodityOptionsValue"
            placeholder="请选择"
          >
            <el-option
              v-for="item in commodityOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
          <div style="width: 50px;">上下架：</div>
          <el-select
            style="width: 100px;"
            size="mini"
            v-model="state"
            placeholder="请选择"
          >
            <el-option key="" label="全部" value=""></el-option>
            <el-option key="1" label="上架" value="1"></el-option>
            <el-option key="0" label="下架" value="0"></el-option>
          </el-select>
          <div style="width: 5px;"></div>
          <el-input
            style="width: 100px;"
            size="mini"
            placeholder="最低价"
            v-model="sprice"
            clearable
          ></el-input>
          <div style="width: 5px;"></div>
          --
          <div style="width: 5px;"></div>
          <el-input
            style="width: 100px;"
            size="mini"
            placeholder="最高价"
            v-model="eprice"
            clearable
          ></el-input>
          <el-button
            style="margin-left: 10px; width: 59.34px; height:28px"
            size="mini"
            type="primary"
            @click="find"
            >查 询
          </el-button>
          <el-button
            style="margin-left: 10px; width: 59.34px; height:28px"
            size="mini"
            type="primary"
            @click="exportFile"
            >导 出</el-button
          >
        </div>
      </div>
    </div>
    <div class="main-liao">
      <div class="basedetails icon-buju">
        <div>
          <!-- <span class="bule-icon"></span> -->
          <!-- <span class="bule-font">xxxxxx</span> -->
        </div>
      </div>
      <!-- <div>
        <el-table
          ref="commodityList"
          :data="commodityList"
          style="width: 100%"
          v-loading="loading"
        >
          <el-table-column type="index" label="序号" width="55">
          </el-table-column>
          <el-table-column
            prop="productcode"
            label="商品编码"
            width="130"
            align="center"
          >
          </el-table-column>
          <el-table-column
            prop="name"
            label="商品名称"
            width="340"
            align="center"
          >
          </el-table-column>
          <el-table-column
            prop="sku"
            label="系统sku"
            width="100"
            align="center"
          >
            <template slot-scope="scope">
              <el-button type="text" @click="showpic(scope.row)">{{
                scope.row.sku
              }}</el-button>
            </template>
          </el-table-column>
          <el-table-column
            prop="cate_name"
            label="类目名称"
            width="100"
            align="center"
          >
          </el-table-column>
          <el-table-column prop="model" label="型号" width="100" align="center">
          </el-table-column>
          <el-table-column prop="brand" label="品牌" width="180" align="center">
          </el-table-column>
          <el-table-column
            prop=""
            label="上下架状态"
            width="140"
            align="center"
          >
            <template slot-scope="scope">
              <span v-if="scope.row.state == 1" style="color:green">上架</span>
              <span v-else style="color:red">下架</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="price"
            label="参考价"
            width="100"
            align="center"
          >
            <template slot-scope="scope">
              <span style="color: #409EFF;">{{ scope.row.price }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="shop_price"
            label="报价"
            width="120"
            align="center"
          >
          </el-table-column>
          <el-table-column
            prop=""
            label="是否报价成功"
            width="100"
            align="center"
          >
            <template slot-scope="scope">
              <span v-if="scope.row.is_success == 1" style="color:green"
                >是</span
              >
              <span v-else style="color:red">否</span>
            </template>
          </el-table-column>
          <el-table-column
            prop=""
            label="是否有效"
            width="100"
            align="center"
            v-if="my_offer_flag"
          >
            <template slot-scope="scope">
              <span v-if="scope.row.is_my_offer == 1" style="color:green"
                >有效</span
              >
              <span v-else style="color:red">过期</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="add_date"
            label="添加时间"
            width="140"
            align="center"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.add_date | formatDate }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="edit_date"
            label="修改时间"
            width="140"
            align="center"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.edit_date | formatDate }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="date"
            label="操作"
            width="200"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <el-button type="text" @click="quotation(scope.row)"
                >报价</el-button
              >
              <el-button type="text" @click="quotationhistoryQuery(scope.row)"
                >历史</el-button
              >
              <el-button type="text" @click="historyQuerys(scope.row)"
                >同步</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </div> -->
      <div
        class="form shadow"
        v-bind:style="'height:' + (bodyHeight - 240) + 'px'"
        v-loading="loading"
      >
        <!-- 商品图片列表 -->
        <div
          class="shop-list"
          v-bind:style="'height:' + (bodyHeight - 240) + 'px'"
        >
          <div class="shop-list-content" v-if="commodityList.length > 0">
            <el-row :gutter="20">
              <el-col
                :sm="12"
                :md="12"
                :lg="8"
                :xl="6"
                v-for="(item, index) in commodityList"
                :key="index"
              >
                <div class="shop-list-item">
                  <div class="img-box" @click="showpic(item)">
                    <div v-if="item.images">
                      <img :src="getImage(item)" alt="" srcset="" />
                    </div>
                    <el-empty
                      :image-size="100"
                      description="暂无图片"
                      v-else
                    ></el-empty>
                  </div>
                  <div class="test-box">
                    <div
                      class="test-head"
                      :title="item.name"
                      @click="showpic(item)"
                    >
                      <el-tag
                        style="margin-right:5px"
                        type="danger"
                        size="mini"
                        v-if="item.brand"
                        >{{ item.brand }}</el-tag
                      >{{ item.name }}
                    </div>
                    <div class="test-body">
                      <div
                        style="display:flex;align-items: center;justify-content: space-between;margin-bottom:7px"
                      >
                        <div>
                          商品编码：
                          <el-button
                            type="text"
                            size="mini"
                            @click="showpic(item)"
                            >{{ item.productcode }}</el-button
                          >
                          <i
                            style="cursor: pointer;"
                            v-if="item.productcode != ''"
                            class="el-icon-document-copy icon-hover-zpf"
                            @click="documentCopy(item.productcode)"
                          ></i>
                          <el-tag
                            style="margin-left:10px"
                            type="primary"
                            size="mini"
                            v-if="item.type == 0"
                          >自选商品</el-tag>
                          <el-tag
                            style="margin-left:10px"
                            type="warning"
                            size="mini"
                            v-if="item.type == 1"
                          >重点商品</el-tag>
                        </div>
                      </div>
                      <div
                        style="display:flex;align-items: center;justify-content: space-between;flex-wrap: wrap;margin-bottom:7px"
                      >
                        <div>型号：{{ item.model }}</div>
                      </div>
                      <div
                        style="display:flex;align-items: center;justify-content: space-between;margin-bottom:7px"
                      >
                        <div>
                          类名：{{
                            item.cate_name
                          }}
                        </div>
                        <div>
                          类目编号：{{
                            item.cid
                          }}
                        </div>
                      </div>
                      <div
                        style="display:flex;align-items: center;justify-content: space-between;margin-bottom:7px"
                      >
                        <div>
                          系统sku：<span>{{
                            item.sku == "" ? "--" : item.sku
                          }}</span>
                        </div>
                        <div>
                          上下架：
                          <span v-if="item.state == 1" style="color:green"
                            >上架</span
                          >
                          <span v-else style="color:red">下架</span>
                        </div>
                        <div style="color:red">参考价：{{ item.price }}</div>
                      </div>
                      <div
                        style="display:flex;align-items: center;justify-content: space-between;margin-bottom:7px"
                      >
                        <div>最低价：{{ item.min_price }}</div>
                        <div>报价：{{ item.shop_price }}</div>
                        <div>
                          审核状态：
                          <span v-if="item.auditstatus == 0" style="color:red"
                            >未通过</span
                          >
                          <span
                            v-else-if="item.auditstatus == 1"
                            style="color:green"
                            >通过</span
                          >
                          <span v-else></span>
                        </div>
                      </div>
                      
                      <div
                        style="display:flex;align-items: center;justify-content: space-between;margin-bottom:7px"
                      >
                        <div>
                          是否报价成功：
                          <span style="color:red" v-if="item.is_success == 0">{{
                            "否" +
                              (item.reason == "" ? "" : "(" + item.reason + ")")
                          }}</span>
                          <span v-else style="color:green">是</span>
                        </div>
                        <div>
                          品牌授权：
                          <span
                            v-if="item.is_brand_auth == 1"
                            style="color:green"
                            >有</span
                          >
                          <span v-else style="color:red">无</span>
                        </div>
                        <div></div>
                      </div>
                      <div>
                        <div>锁价状态：
                          <el-button style="padding:0;" type="text" v-if="item.is_lock == 1">锁定中</el-button>
                          <el-button style="padding:0;color:#67C23A" type="text" v-else>未锁价</el-button>
                          <p v-if="item.is_lock == 1" style="padding-left:65px">{{ item.lock_time == 0 ? '(长期)' : '('+timestampToTime2(item.start_time) + ' 至 ' + timestampToTime2(item.lock_time)+')' }}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="box-foot">
                    <el-button
                      type="primary"
                      size="mini"
                      @click="quotation(item)"
                      :disabled="item.is_brand_auth == 0 || item.is_lock == 1"
                      >报价</el-button
                    >
                    <el-button
                      type="primary"
                      size="mini"
                      @click="quotationhistoryQuery(item)"
                      >历史</el-button
                    >
                    <el-button
                      type="primary"
                      size="mini"
                      @click="historyQuerys(item)"
                      >同步</el-button
                    >
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
          <el-empty :image-size="200" v-else></el-empty>
        </div>

        <div class="pagination">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="triggerpage"
            :current-page="page"
            :page-sizes="[15]"
            :page-size="15"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total"
          ></el-pagination>
        </div>
      </div>
      <!-- <div style="position: relative; width: 100%;height: 50px;">

        <el-pagination
          @size-change="handleSizeChange"
          @current-change="triggerpage"
          :current-page="page"
          :page-sizes="[15]"
          :page-size="15"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
        >
        </el-pagination>
      </div> -->
    </div>
    <!-- -->
    <div class="goinvoice" v-if="dialogquotationVisible">
      <div class="main">
        <div class="top">
          <span>报价</span>
        </div>
        <div>
          <el-form
            :model="approveFrom"
            status-icon
            :rules="rules"
            ref="approveFrom"
            label-width="130px"
          >
            <el-form-item label="商品编码">
              <el-input disabled v-model="approveFrom.productcode"></el-input>
            </el-form-item>
            <!-- approveFrom.row_offer -->
            <el-form-item label="参考价">
              <el-input disabled v-model="approveFrom.row_offer"></el-input>
            </el-form-item>
            <el-form-item label="报价范围">
              <el-input disabled v-model="approveFrom.price"></el-input>
            </el-form-item>
            <el-form-item prop="offer" label="报价">
              <el-input
                v-model="approveFrom.offer"
                placeholder="报价应在参考价的60% - 98%之间"
              ></el-input>
            </el-form-item>
            <el-form-item prop="cost_price" label="拿货价">
              <el-input v-model="approveFrom.cost_price"></el-input>
            </el-form-item>
            <el-form-item
              prop="offer_effective_date"
              label="报价有效期"
              :rules="[{ required: true, message: '必填', trigger: 'change' }]"
            >
              <el-select v-model="approveFrom.offer_effective_date">
                <!-- <el-option label="半小时" value="6"></el-option>
                <el-option label="2小时" value="4"></el-option>
                <el-option label="6小时" value="7"></el-option> -->
                <!-- <el-option label="24小时" value="5"></el-option> -->
                <!-- <el-option label="3天" value="8"></el-option> -->
                <el-option label="一周" value="9"></el-option>
                <!-- <el-option label="当日有效" value="11"></el-option> -->
                <el-option label="一月(30天)" value="12"></el-option>
                <el-option label="长久有效" value="10"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item prop="stock" label="库存">
              <el-input
                v-model="approveFrom.stock"
                placeholder="库存必须大于0"
              ></el-input>
            </el-form-item>
            <el-form-item label="自营链接对应价格">
              <el-input v-model="approveFrom.self_price" disabled></el-input>
            </el-form-item>
            <el-form-item label="报价到期回滚规则">
              <el-select v-model="approveFrom.offer_rule" placeholder="请选择回滚规则">
                <el-option label="上次长期有效的报价" value="1"></el-option>
                <el-option label="下架" value="2"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              prop="checked"
              label=""
              :rules="[
                {
                  type: 'array',
                  required: true,
                  message: '必须勾选',
                  trigger: 'chenge',
                },
              ]"
            >
              <el-checkbox-group v-model="approveFrom.checked">
                <el-checkbox label="是否全国供货" name="type"></el-checkbox>
              </el-checkbox-group>
            </el-form-item>
            <el-form-item
              prop="checked1"
              label=""
              :rules="[
                {
                  type: 'array',
                  required: true,
                  message: '必须勾选',
                  trigger: 'chenge',
                },
              ]"
            >
              <el-checkbox-group v-model="approveFrom.checked1">
                <el-checkbox
                  label="在报价期间自然流量自己承担供货"
                  name="type"
                ></el-checkbox>
              </el-checkbox-group>
            </el-form-item>
            <el-form-item>
              <el-button
                type="primary"
                @click="submitForm('approveFrom')"
                :loading="btndisabled"
                >{{ btntext }}</el-button
              >
              <el-button
                size="small"
                class="no"
                @click="
                  dialogquotationVisible = false;
                  $refs['approveFrom'].resetFields();
                "
                >取消</el-button
              >
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>

    <div class="goinvoice" v-if="dialogFormVisible">
      <div class="main main1">
        <div class="top">
          <span>报价历史</span>
        </div>
        <div>
          <div style="height: 450px;">
            <el-table
              ref="historyData"
              :data="historyData"
              style="width: 100%"
              max-height="450"
              v-loading="historyDataLoading"
            >
              <el-table-column
                label="商品编码"
                align="center"
              >
              <template slot-scope="scope">
                  {{ scope.row.goods.productcode }}
                </template>
              </el-table-column>
              <el-table-column prop="offer" label="报价" align="center">
              </el-table-column>
              <el-table-column label="价格有效截止时间" align="center" width="150">
               <template slot-scope="scope">
                  {{ scope.row.etime == 0 ? '长久有效' : timestampToTime2(scope.row.etime) }}
                </template>
              </el-table-column>
              <el-table-column prop="cost_price" label="进价" align="center">
              </el-table-column>
              <el-table-column prop="stock" label="库存" align="center">
              </el-table-column>
              <el-table-column
                prop="admin_name"
                label="报价人姓名"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="company_name"
                label="报价公司名称"
                width="240"
                align="center"
              >
              </el-table-column>
              <el-table-column prop="offer_rule"  label="报价到期回滚规则" width="130">
                <template slot-scope="scope">
                  <span>{{ scope.row.offer_rule == 1 ? '上次长期有效的报价' : '下架' }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="created_at"
                label="报价时间"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="updated_at"
                label="更新时间"
                align="center"
              >
              </el-table-column>
            </el-table>
          </div>
          <div style="position: relative; width: 100%;height: 40px;">
            <el-pagination
              style="left: 0 !important;"
              background
              layout="prev, pager, next"
              :total="historyTotal"
              :page-size="15"
              :current-page="historypage"
              @current-change="historytriggerpage"
            >
            </el-pagination>
          </div>
        </div>
        <div class="buttom">
          <el-button
            style="margin-right: 20px"
            @click="dialogFormVisible = false"
            >关闭</el-button
          >
        </div>
      </div>
    </div>

    <el-drawer
      size="60%"
      custom-class="drawerstyle"
      :title="drawerrow.name"
      :visible.sync="drawerisshow"
      direction="rtl"
    >
      <div style="padding: 0 20px;">
        <h3
          style="line-height: 80px;font-size: 16px;color: #606266; font-weight: 400;"
        >
          基本信息：
        </h3>
        <div style="display: flex;">
          <div style="display: flex;flex-wrap: wrap;color: #999;width: 60%;">
            <div style="width: 100%; line-height: 30px;display: flex;">
              <span style="display: block;width: 200px;text-align: center;"
                >军网sku：</span
              >
              <span style="flex: 1;">{{ drawerrow.jw_sku }}</span>
            </div>
            <div style="width: 100%; line-height: 30px;display: flex;">
              <span style="display: block;width: 200px;text-align: center;"
                >系统sku：</span
              >
              <span style="flex: 1;">{{ drawerrow.sku }}</span>
            </div>
            <div style="width: 100%; line-height: 30px;display: flex;">
              <span style="display: block;width: 200px;text-align: center;"
                >上下架状态：</span
              >
              <span style="flex: 1;">{{
                drawerrow.state == 1 ? "上架" : "下架"
              }}</span>
            </div>
            <div style="width: 100%; line-height: 30px;display: flex;">
              <span style="display: block;width: 200px;text-align: center;"
                >参考价：</span
              >
              <span style="flex: 1;">{{ drawerrow.price }}</span>
            </div>
            <div style="width: 100%; line-height: 30px;display: flex;">
              <span style="display: block;width: 200px;text-align: center;"
                >报价：</span
              >
              <span style="flex: 1;">{{ drawerrow.shop_price }}</span>
            </div>
          </div>
          <div class="block" arrow="always">
            <el-carousel>
              <el-carousel-item v-for="item in Mainimg" :key="item">
                <img :src="item" alt="" srcset="" v-if="item" />
                <el-empty
                  :image-size="100"
                  description="暂无图片"
                  v-else
                ></el-empty>
              </el-carousel-item>
            </el-carousel>
          </div>
        </div>
        <h3
          style="line-height: 80px;font-size: 16px;color: #606266; font-weight: 400;"
        >
          商品属性：
        </h3>
        <div style="display: flex;flex-wrap: wrap;color: #999;">
          <div
            v-for="(item, index) in productParam"
            :key="index"
            style="width: 50%; line-height: 30px;display: flex;"
          >
            <span style="display: block;width: 200px;text-align: center;"
              >{{ item.paramname }}:</span
            >
            <span style="flex: 1;">{{ item.paramvalue }}</span>
          </div>
        </div>
        <h3
          style="line-height: 80px;font-size: 16px;color: #606266; font-weight: 400;"
        >
          商品详情：
        </h3>
        <div class="drawerimg">
          <div v-html="introduction"></div>
        </div>
      </div>
    </el-drawer>
  </div>
</template>
<script>
import "../../icon/iconfont.js";
import { formatDate } from "../date.js";
export default {
  name: "report",
  data() {
    var checkAge = (rule, value, callback) => {
      setTimeout(() => {
        var reg = /^-?\d{1,10}(?:\.\d{1,2})?$/;
        if (value >= 1) {
          if (reg.test(value)) {
            callback();
          } else {
            callback(new Error("库存数量不正确并且只能保留两位小数"));
          }
        } else {
          callback(new Error("库存数量不正确"));
        }
      }, 100);
    };
    var cost_price = (rule, value, callback) => {
      setTimeout(() => {
        var reg = /^-?\d{1,10}(?:\.\d{1,2})?$/;
        if (value > 0) {
          if (reg.test(value)) {
            callback();
          } else {
            callback(new Error("金额不正确（保留两位小数）"));
          }
        } else {
          callback(new Error("金额不正确"));
        }
      }, 100);
    };
    var offer = (rule, value, callback) => {
      setTimeout(() => {
        var reg = /^-?\d{1,10}(?:\.\d{1,2})?$/;
        if (value > 0) {
          if (reg.test(value)) {
            callback();
          } else {
            callback(new Error("金额不正确（保留两位小数）"));
          }
        } else {
          callback(new Error("金额不正确"));
        }
      }, 100);
    };

    return {
      loading: false, //loading效果
      reportList: [], //储存收款单列表返回的数据
      limit: 10, //每页条数
      page: 1, //页码
      historypage: 1,
      historyTotal: 0,
      amounttan: 0, //弹窗算总金额的
      admin_order_num: "", //订单号
      full_name: "", //客户名称
      pattern: "", //	订单模式
      pay_status: "", //收款状态
      invoice_status: "", // 开票状态
      username: "", //创建人
      add_date: "", //创建日期
      total: 0, //分页总条数
      // 以下是弹窗需要的数据、、、、、、、、、、、、、、、、、、
      start_time: "", //开始日期
      end_time: "", //结束日期
      start_date: "", //用户选择的开始日期
      end_date: "", //用户选择的结束日期
      customer_id: "", //弹窗客户名称id
      receiptTanList: [], //收款单弹窗返回的数据
      patterntan: "gp", //	弹窗订单模式
      limittan: 10, //每页条数
      pagetan: 1, //页码
      totaltan: 0, //分页总条数
      loadingtan: false, //弹窗loading效果
      count: 0, //弹窗默认选中的数据
      order_id: "", //点击创建收款单弹窗客户的id
      disabled: true, //按钮禁用
      gridData: [], //存选中的订单的数组
      result: "", //开票要用到的对账单id
      customerFlag: false, //客户搜索联想默认是关闭
      returnCustomer: [], //储存掉接口返回的客户联想的数据
      pauseflag: false,
      order_checking_id: "",
      dialogFormVisible: false,
      dialogquotationVisible: false,
      commodityList: [],
      approveFrom: {
        price: "",
        gover_sku: "",
        row_offer: "",
        offer: "", //报价
        cost_price: "", //拿货价
        offer_effective_date: "9", //有效期
        stock: "", //库存
        checked: [],
        checked1: [],
        self_price: "", //自营链接对应价格
        producttype:'',
        productcode: '', //商品编码
        offer_rule:'1'
      },
      historyDataLoading: false,
      historyData: [], //历史数据
      jw_sku: "", //搜索条件
      jw_name: "",
      jw_names: "",
      rules: {
        stock: [
          {
            required: true,
            validator: checkAge,
            trigger: "blur",
          },
        ],
        offer: [
          {
            required: true,
            validator: offer,
            trigger: "blur",
          },
        ],
        cost_price: [
          {
            required: true,
            validator: cost_price,
            trigger: "blur",
          },
        ],
      },
      Height: "",
      cateData: [],
      catechildrenData: [],
      pRadio: "",
      cate_numArr: [],
      cate_num: "",
      commodityOptions: [
        {
          value: "",
          label: "全部",
        },
        {
          value: "1",
          label: "我的报价",
        },
        {
          value: "2",
          label: "申和信报价",
        },
        {
          value: "3",
          label: "未报价",
        },
      ],
      commodityOptionsValue: "",
      historyRow: {},
      introduction: "",
      drawerisshow: false,
      drawerrow: {},
      productParam: [],
      state: "1", // 同步状态
      my_offer_flag: false,
      Mainimg: [],
      btndisabled: false,
      btntext: "提交调价申请",
      sprice:'',
      eprice:''
    };
  },
  components: {},
  computed: {
    is_isolation() {
      return this.$store.state.is_isolation;
    },
    bodyHeight() {
      return this.$store.state.bodyHeight;
    },
  },
  filters: {
    formatDate(time) {
      time = time * 1000;
      let date = new Date(time);
      // console.log(new Date(time))
      return formatDate(date, "yyyy-MM-dd hh:mm");
    },
  },
  created() {
    this.getCategroy();
    this.search();
    this.Height = document.body.clientHeight;
  },
  methods: {
    getimgs(item) {
      console.log(item);
      this.Mainimg = item.split(",");
    },
    getImage(item) {
      return item.images.split(",")[0];
    },
    historyQuerys(row) {
      var query = {
        jw_sku: row.jw_sku,
      };
      this.$postss("/api/jw/selectGoodsInfo", this.encode(query)).then(
        (res) => {
          console.log(res);
          if (res.status_code == 200) {
            this.$notify.success({
              title: "提示",
              message: res.message,
            });
          } else {
            this.$notify.error({
              message: res.message,
            });
          }
          this.search();
        }
      );
    },
    showpic(row) {
      if (row.introduction == "") {
        this.$notify({
          title: "提示",
          message: "商品暂无详情图片",
          type: "warning",
        });
      } else {
        this.drawerrow = row;
        this.getimgs(row.images);
        this.introduction = row.introduction;
        let param = JSON.parse(row.param);
        this.productParam = param;
        this.drawerisshow = true;
      }
    },
    handleChange(value) {
      // console.log(value,this.cate_num);
      if (value.length) {
        this.cate_num = value[value.length - 1];
      } else {
        this.cate_num = "";
      }
    },

    radioChange() {
      console.log(this.pRadio);
      for (let i in this.cateData) {
        if (this.cateData[i].cate_num == this.pRadio) {
          this.catechildrenData = this.cateData[i].children;
        }
      }
    },
    getCategroy() {
      this.$fetchs("/api/service/offer/categroy?" + this.encode()).then(
        (res) => {
          console.log(res);
          if (res.status_code == 200) {
            this.cateData = res.data;
          } else {
            this.cateData = [];
          }
        }
      );
    },
    // 报价历史查询
    quotationhistoryQuery(row) {
      this.historyData = [];
      this.dialogFormVisible = true;
      this.historyDataLoading = true;
      console.log(row.jw_sku);
      this.historyRow = row;
      this.$fetchs(
        "/api/service/offer/offerLogs?" +
          this.encode({
            page: this.historypage,
            count: 15,
            gover_sku: row.jw_sku,
          })
      ).then(
        (res) => {
          console.log(res);
          if (res.status_code == 200) {
            this.historyData = res.data.data;
            this.historyDataLoading = false;
            this.historyTotal = res.data.total;
          } else {
            this.historyDataLoading = false;
            this.historyData = [];
            this.historyTotal = 0;
          }
        },
        (err) => {
          this.historyDataLoading = false;
        }
      );
    },
    //重新抓取
    // reCrawl(row){

    // 	this.$postss("/api/jw/reset" , this.encode({
    // 			id:row.id
    // 		}))
    // 		.then((res) => {
    // 			console.log(res)
    // 			if (res.status_code == 200) {
    // 				this.$notify.success({
    // 					message:res.message
    // 				})
    // 			} else {
    // 				this.$notify.error({
    // 					message:res.message
    // 				})
    // 			}
    // 			this.search();
    // 		});
    // },
    quotation(row) {
      this.btndisabled = false;
      this.btntext = "提交调价申请";
      this.approveFrom.offer_rule = '1'
      this.approveFrom.offer_effective_date = '9'
      if (row.productcode == "") {
        var query = {
          jw_sku: row.jw_sku,
        };
      } else {
        var query = {
          jw_sku: row.jw_sku,
          type: 1,
        };
      }
      if (row.sku) {
        this.$postss("/api/jw/selectGoodsInfo", this.encode(query)).then(
          (res) => {
            if (res.status_code !== 200) {
              this.$notify.error({
                title:"提示",
                message: res.message,
              });
              return
            }
            this.approveFrom.producttype = res.data.type
            this.approveFrom.gover_sku = row.jw_sku;
            this.approveFrom.productcode = res.data.productcode;
            this.approveFrom.row_offer = res.data.price;

            let minPrice = Number(res.data.price) * 0.6;
            let maxPrice = Number(res.data.price) * 0.98;
            

            this.approveFrom.price =
              minPrice.toFixed(2) +
              " --- " +
              maxPrice.toFixed(2);
              // Number(this.approveFrom.row_offer).toFixed(2);
            this.approveFrom.self_price = (
              Number(res.data.price) * 1.2
            ).toFixed(2);
            this.dialogquotationVisible = true;
          }
        );
      } else {
        this.btndisabled = true;
        this.btntext = "加载中";
        this.$postss("/api/jw/selectGoodsInfo", this.encode(query)).then(
          (res) => {
            if (res.status_code == 200) {
              this.approveFrom.producttype = res.data.type
              this.approveFrom.gover_sku = row.jw_sku;
              this.approveFrom.row_offer = res.data.price;

              let minPrice = Number(res.data.price) * 0.6;
              let maxPrice = Number(res.data.price) * 0.98;

              this.approveFrom.price =
                minPrice.toFixed(2) +
                " --- " +
                maxPrice.toFixed(2);
                // Number(this.approveFrom.row_offer).toFixed(2);
              this.approveFrom.self_price = (
                Number(res.data.price) * 1.2
              ).toFixed(2);
              this.dialogquotationVisible = true;

              let msg = {
                sku: res.data.productcode,
              };
              this.$posts("/api/service/offer/skuhand", this.encode(msg)).then(
                (res) => {
                  if (res.status_code == 200) {
                    this.btndisabled = false;
                    this.btntext = "提交调价申请";
                  }
                }
              );
            } else {
              this.$notify.error({
                title:"提示",
                message: res.message,
              });
              return
            }
          }
        );
      }
    },
    submitAnOffer() {
      this.$posts(
        "/api/service/offer/offer",
        this.encode({
          page: this.page,
          count: 15,
        })
      ).then(
        (res) => {
          console.log(res);
          this.loading = false;
          if (res.status_code == 200) {
            this.commodityList = res.data.data;
            this.total = res.data.total;
          } else {
            this.commodityList = [];
            this.total = 0;
          }
        },
        (err) => {
          this.loading = false;
        }
      );
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log(this.approveFrom.row_offer);
          let minPrice = this.approveFrom.row_offer * 0.6;
          let maxPrice = this.approveFrom.row_offer * 0.98;
          console.log(
            Number(this.approveFrom.offer) < Number(minPrice.toFixed(2))
          );
          if (Number(this.approveFrom.offer) < Number(minPrice.toFixed(2))) {
            this.$notify.error({
              message: "报价小于参考价的60%",
            });
            return;
          }
          if (
            Number(this.approveFrom.offer) > Number(maxPrice.toFixed(2))
          ) {
            this.$notify.error({
              message: "报价大于参考价的98%",
            });
            return;
          }
          delete this.approveFrom.productcode;
          // console.log(this.approveFrom);
          this.$posts(
            "/api/service/offer/offer",
            this.encode({
              ...this.approveFrom,
            })
          ).then((res) => {
            console.log(res);
            if (res.status_code === 200) {
              this.$notify.success({
                message: res.message,
              });
            } else {
              this.$notify.error({
                message: res.message,
              });
            }
            this.dialogquotationVisible = false;
            this.$refs[formName].resetFields();
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    //分页事件,点击分页按钮事件，1,2,3,4那个
    triggerpage(val) {
      this.page = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page
      this.search(); //调用收款单列表数据方法
    },
    historytriggerpage(val) {
      this.historypage = val; //当前页，用户点击的是第几页，通过val能拿到，赋值给分页的页码page

      this.$fetchs(
        "/api/service/offer/offerLogs?" +
          this.encode({
            page: this.historypage,
            count: 15,
            gover_sku: this.historyRow.jw_sku,
          })
      ).then(
        (res) => {
          console.log(res);
          if (res.status_code == 200) {
            this.historyData = res.data.data;
            this.historyDataLoading = false;
            this.historyTotal = res.data.total;
          } else {
            this.historyDataLoading = false;
            this.historyData = [];
            this.historyTotal = 0;
          }
        },
        (err) => {
          this.historyDataLoading = false;
        }
      );
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      this.reportData.customerOrderN = ""; //客户单号
      this.reportData.orderAmount = ""; //订单金额
      this.reportData.estimatedOrderT = ""; //预计下单时间
      this.reportData.sku = [
        {
          value: "",
        },
      ];
      this.reportData.remark = ""; //预计下单时间
    },
    // 点击查询按钮
    find() {
      this.page = 1;
      this.search();
    },
    exportFile() {
      this.axios({
        method: "get",
        url:
          "/api/service/offer/lists?" +
          this.encode({
            type: "excel", //导出 1
            cate_num: this.cate_num,
            productcode: this.jw_sku,
            name: this.jw_name,
            page: this.page,
            sku: this.jw_names,
            cont: 15,
            my_offer: this.commodityOptionsValue,
            state: this.state,
            sprice:this.sprice,
            eprice:this.eprice
          }),
        responseType: "blob",
      }).then((response) => {
        const content = response.data;
        const blob = new Blob([content]);
        const time = this.timestampToTime(new Date().getTime() / 1000);
        const fileName = time + "商品报价" + ".xlsx";
        if ("download" in document.createElement("a")) {
          // 非IE下载
          const elink = document.createElement("a");
          elink.download = fileName;
          elink.style.display = "none";
          elink.href = URL.createObjectURL(blob);
          document.body.appendChild(elink);
          elink.click();
          URL.revokeObjectURL(elink.href); // 释放URL 对象
          document.body.removeChild(elink);
        } else {
          // IE10+下载
          navigator.msSaveBlob(blob, fileName);
        }
        // eslint-disable-next-line handle-callback-err
      });
    },
    search() {
      this.loading = true;
      if (this.commodityOptionsValue == 1) {
        this.my_offer_flag = true;
      } else {
        this.my_offer_flag = false;
      }
      this.$fetchs(
        "/api/service/offer/lists?" +
          this.encode({
            type: "0", //查询 0
            cate_num: this.cate_num,
            productcode: this.jw_sku,
            name: this.jw_name,
            page: this.page,
            sku: this.jw_names,
            cont: 15,
            my_offer: this.commodityOptionsValue,
            state: this.state,
            sprice:this.sprice,
            eprice:this.eprice
          })
      ).then(
        (res) => {
          console.log(res);
          this.loading = false;
          if (res.status_code == 200) {
            this.commodityList = res.data.data;
            this.total = res.data.total;
            for (let i in this.commodityList) {
              this.commodityList[i].error_content_text = eval(
                "(" + this.commodityList[i].error_content + ")"
              )[0].returnMsg;
            }
          } else {
            this.commodityList = [];
            this.total = 0;
          }
        },
        (err) => {
          this.loading = false;
        }
      );
    },
    // 取消报备弹窗
    gostartinvoice() {
      this.dialogFormVisible = false;
    },
  },
  beforeRouteEnter(to, from, next) {
    next((vm) => {
      vm.search();
    });
  },
  watch: {},
};
</script>
<style lang="less">
.block {
  width: 280px;
  margin: 0 0 0 10px;
  img {
    width: 100%;
    height: 100%;
  }
}
.drawerstyle {
  .el-drawer__header {
    > span {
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
        > dl {
          display: flex;
          flex-direction: column;
          > dl {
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
.colstyle {
  display: flex;
  line-height: 32px;

  .span1 {
    width: 60px;
    display: block;
  }

  .span3 {
    width: 120px;
    display: block;
  }

  .span2 {
    width: 80px;
    display: block;
  }

  .rolinput {
    flex: 1;
  }
}

.invoicered {
  display: inline-block;
  width: 60px;
  height: 22px;
  color: #ba2727;
  border: 1px solid #ba2727;
  text-align: center;
}

.invoiceblue {
  display: inline-block;
  width: 60px;
  height: 22px;
  color: #1a43a9;
  border: 1px solid #1a43a9;
  text-align: center;
}

.invoiceccc {
  display: inline-block;
  width: 60px;
  height: 22px;
  border: 1px solid #ccc;
  text-align: center;
}

.red {
  color: #ba2727;
}

.blue {
  color: #1a43a9;
}

.inputwidth {
  width: 140px;
}

.choose1 {
  margin-right: 30px;
}

.choose {
  width: 130px;
}

.receipt {
  padding: 20px;
  height: 100%;
}

.wid100 {
  width: 100%;
}

.wid50 {
  width: 50%;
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
  margin-left: 40px;
}

// 基本信息部分
.find-box {
  width: 100%;
  background-color: #fff;
  margin-top: 10px;
  margin-bottom: 15px;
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

  i {
    font-size: 25px;
    float: right;
    margin-top: 5px;
    cursor: pointer;
  }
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
  padding: 0 20px;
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
  background-color: #1943a9;
  color: #fff;
  text-align: center;
  line-height: 28px;
  cursor: pointer;
  display: inline-block;
  border-radius: 4px;
  vertical-align: middle;
}

.ml140 {
  margin-left: 120px;
}

.reset {
  color: #1943a9;
  background: white;
  border: 1px solid #1943a9;
}

.font {
  font-size: 14px;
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
    height: 560px;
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
    width: 570px;
    height: 700px;
    overflow: scroll;
    background: white;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 101;
    padding: 10px;
    border-radius: 8px;

    .top {
      text-align: center;
      line-height: 40px;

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

  .main1 {
    width: 80%;
    height: 600px !important;
    position: relative;

    .buttom {
      position: absolute;
      bottom: 20px;
      right: 20px;
    }
  }
}

// 底部订单明细
.main-liao {
  width: 100%;
  background-color: #fff;
  position: relative;
}

// 分页旁边订单数量金额
.ordernumber {
  width: 400px;
  // display: flex;
  // justify-content: space-around;
  font-size: 12px;
  padding: 34px 0;

  div {
    float: left;
    margin-right: 10px;
  }

  > i {
    font-size: 20px;
    vertical-align: middle;
  }
}

//弹窗里的查询
.chaxun {
  width: 74px;
  height: 25px;
  background-color: #3f51b5;
  color: #fff;
  text-align: center;
  line-height: 25px;
  font-size: 13px;
  border-radius: 5px;
  margin-bottom: 5px;
  cursor: pointer;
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
.shop-list {
  flex: 1;
  overflow: auto;

  .shop-list-content {
    padding: 20px;
    overflow: auto;

    .shop-list-item {
      width: 100%;
      margin-top: 15px;
      .img-box {
        text-align: center;
        margin: 0 auto;
        width: 230px;
        height: 230px;
        cursor: pointer;
        img {
          width: 180px;
          height: 180px;
          margin: 0 auto;
        }
      }
      .test-box {
        .test-head {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          margin: 0 auto;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }
        .test-body {
          div {
            height: 25px;
            // line-height: 25px;
            div {
              flex: 1;
            }
          }
        }
      }
      .box-foot {
        text-align: center;
        margin: 10px auto;
      }
      @media (min-width: 768px) {
        width: 100%;
        .list-img {
          width: 100px;
          height: 100px;

          img {
            width: 100%;
            height: 100%;
          }
        }
      }
      @media (min-width: 992px) {
        width: 100%;
        .list-img {
          width: 110px;
          height: 110px;

          img {
            width: 100%;
            height: 100%;
          }
        }
      }
      @media (min-width: 1200px) {
        width: 100%;
        .list-img {
          width: 110px;
          height: 110px;

          img {
            width: 100%;
            height: 100%;
          }
        }
      }
      @media (min-width: 1920px) {
        width: 100%;
        .list-img {
          width: 150px;
          height: 150px;

          img {
            width: 100%;
            height: 100%;
          }
        }
      }
      margin-bottom: 30px;
      // padding: 0 10px;
      // cursor: pointer;

      .list-desc {
        .title {
          height: 20px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        p {
          line-height: 24px;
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
</style>
