<template>
  <div class="offerDetail">
    <div class="head">
      <i class="el-icon-back" @click="back"></i>
      <b>{{type}}</b>
      <span v-if="bidding_num == '' || bidding_num == null ? false : true">竞价编号：</span>
      <label
        @click="showBidding"
        v-if="bidding_num == '' || bidding_num == null ? false : true"
      >{{bidding_num}}</label>
      <span>报价进度:</span>
      <el-progress style="width: 170px;display:inline-block" :percentage="schedule"></el-progress>
      <i class="el-icon-error" @click="back"></i>
    </div>
    <div class="info">
      <div class="left">
        <p class="lh25">
          <span>询价单名称</span>
          <!-- <span class="red">✳</span> -->
          <label class="grey">不超过10个字符</label>
        </p>
        <p class="lh30">
          <span
            class="long bbb"
            v-if="flag1 == false"
            :title="enquiry_name"
            style="cursor: pointer;"
          >{{enquiry_name == '' ? '— —' : enquiry_name}}</span>
          <el-input
            size="mini"
            style="width:300px"
            v-model="enquiry_name"
            v-else
            @blur="blur1"
            ref="enquiry_name"
          ></el-input>
        </p>
        <P class="lh25">
          <span class="ib">需送货时间</span>
          <span class="ib">备注</span>
        </P>
        <p class="lh30">
          <span
            v-if="flag4 == false"
            style="cursor: pointer;width:150px;display:inline-block"
          >{{timestampToTime(delivery_date)}}</span>
          <el-date-picker
            v-model="delivery_date"
            type="date"
            v-else
            style="width:150px"
            size="mini"
            ref="delivery_date"
            @change="blur4"
            placeholder="选择日期"
          ></el-date-picker>
          <span
            class="short bbb"
            v-if="flag5 == false"
            :title="remark"
            style="cursor: pointer;"
          >{{remark == '' ? '— —' : remark}}</span>
          <el-input
            size="mini"
            style="width:150px"
            v-model="remark"
            v-else
            @blur="blur5"
            ref="remark"
          ></el-input>
        </p>
      </div>
      <div class="center">
        <p class="lh25">
          <span class="ob">紧急程度</span>
          <span class="ob">地区</span>
          <!-- <span class="ib">询价人员</span>
          <span class="ob">销售员</span> -->
        </p>
        <p class="lh30">
          <span class="ob">
            <span
              v-bind:class="priority == 3 ? 'danger' : priority == 2 ? 'warning' : 'success'"
            >{{priority == 3 ? 'High' : priority == 2 ? 'Middle' : 'Low'}}</span>
          </span>
          <span
            class="min bbb"
            v-if="flag9 == false"
            style="cursor: pointer;"
          >{{showArea(area)}}</span>
          <el-select
            size="mini"
            style="width:100px;"
            v-model="area"
            v-else
            @change="blur9"
            ref="area"
          >
            <el-option label="东部" value="1"></el-option>
            <el-option label="西部" value="2"></el-option>
            <el-option label="南部" value="3"></el-option>
            <el-option label="北部" value="4"></el-option>
            <el-option label="中部" value="5"></el-option>
            <el-option label="北京" value="6"></el-option>
          </el-select>
          <!-- <span
            class="short bbb"
            v-if="flag2 == false"
            style="cursor: pointer;"
            :title="showUser(enquiry_user)"
          >{{showUser(enquiry_user)}}</span>
          <el-select
            size="mini"
            style="width:150px"
            v-model="enquiry_user"
            v-else
            ref="enquiry_user"
            multiple
            filterable
            @change="blur2"
          >
            <el-option
              v-for="item in options"
              :key="item.admin_id"
              :label="item.username"
              :value="item.username"
            ></el-option>
          </el-select>
          <span
            class="min bbb"
            v-if="flag10 == false"
            style="cursor: pointer;"
            :title="enquiry_sale"
          >{{enquiry_sale == '' ? '— —' : enquiry_sale}}</span>
          <el-select size="mini" style="width:100px" v-model="sale_id" v-else ref="sale_id" filterable @change="blur10">
            <el-option v-for="item in options" :key="item.admin_id" :label="item.username" :value="item.admin_id"></el-option>
          </el-select> -->
        </p>
        <P class="lh25">
          <el-checkbox v-model="is_supplies_see" disabled>供应商可查看客户信息</el-checkbox>
        </P>
        <p class="lh30">
          <span>客户名称：</span>
          <label
            class="short bbb"
            v-if="flag6 == false"
            :title="customer_name"
            style="cursor: pointer;"
          >{{customer_name == '' ? '— —' : customer_name}}</label>
          <el-input
            size="mini"
            style="width:150px"
            v-model="customer_name"
            v-else
            @blur="blur6"
            ref="customer_name"
          ></el-input>
          <span>送货地址：</span>
          <label
            class="short bbb"
            v-if="flag7 == false"
            :title="delivery_address"
            style="cursor: pointer;"
          >{{delivery_address == '' ? '— —' : delivery_address}}</label>
          <el-input
            size="mini"
            style="width:150px"
            v-model="delivery_address"
            v-else
            @blur="blur7"
            ref="delivery_address"
          ></el-input>
        </p>
      </div>
      <div class="right">
        <p class="lh25">
          <span style="margin-right:20px;">报价期限</span>
          <el-checkbox disabled>询价期限内，供应商可更新报价内容</el-checkbox>
        </p>
        <p class="lh30">
          <span class="blue">推送时间 ~</span>
          <span
            class="blue"
            v-if="flag3 == false"
            style="cursor: pointer;margin-left:20px;"
          >{{timestampToTime2(deadline)}}</span>
          <el-date-picker
            v-model="deadline"
            type="datetime"
            v-else
            ref="deadline"
            style="width:200px"
            size="mini"
            @change="blur3"
            placeholder="选择日期"
          ></el-date-picker>
        </p>
        <P class="lh25">
          <span class="ib">联系电话</span>
          <span class="ib">
            附件
            <el-popover placement="left" v-if="filesflag" trigger="click">
              <div
                v-for="(item,index) in files"
                :key="index"
                @click="open(item)"
                style="color:#007aff;cursor: pointer;font-size:12px;line-height:30px;"
              >
                <i class="el-icon-paperclip" style="font-size:16px;vertical-align:middle;"></i>
                {{last(item)}}
              </div>
              <i
                slot="reference"
                class="el-icon-folder"
                style="font-size:20px;vertical-align:middle;margin-left:10px;color:#007aff;cursor: pointer"
              ></i>
            </el-popover>
            <span v-if="!filesflag">：无</span>
          </span>
        </P>
        <p class="lh30">
          <span
            v-if="flag8 == false"
            class="bbb"
            style="cursor: pointer;width:150px;display:inline-block"
          >{{phone == '' ? '— —' : phone}}</span>
          <el-input
            size="mini"
            style="width:150px"
            v-model="phone"
            v-else
            @blur="blur8"
            ref="phone"
          ></el-input>
          <!-- <input type="file" ref="fileId" @change="getFile" multiple /> -->
        </p>
      </div>
    </div>
    <div class="form">
      <h3>供应商报价情况
        <el-checkbox size="mini" v-model='all_check' @change="checkAll" v-if="type == '询价结束'">全选</el-checkbox>
        <el-select size="mini" v-model="price_mode" style="width:150px" v-if="type == '询价结束'">
          <el-option value="1" label="客户预算单价"></el-option>
          <el-option value="2" label="供应商采纳报价"></el-option>
        </el-select>
        <el-input size="mini" style="width:100px;" placeholder="百分比" v-model="discount" v-if="type == '询价结束'" :disabled="user_id != sale_id"></el-input>
        <span v-if="type == '询价结束'">%（例如填写10，就是期望单价乘以10%）</span>
        <el-button size="mini" type="primary" v-if="type == '询价结束'" @click="yusuan" :disabled="user_id != sale_id">批量修改期望单价</el-button>
      </h3>
      <div class="part" v-for="(item,index) in tableData" :key="index">
        <div class="left">
          <div class="top">
            <p>
              <el-checkbox v-model="item.chooseflag" :disabled="price_mode == '1' ? false : distype(item)"></el-checkbox>商品名称：
              <span>{{item.goods_name}}</span>
              <i
                class="el-icon-tickets"
                style="float:right;font-size:20px;color:#5AC8FA;cursor: pointer;"
                @click="log(item)"
              ></i>
            </p>
            <p>
              品牌：
              <span>{{item.brand}}</span>
              型号：
              <span>{{item.model}}</span>
              数量：
              <span>{{item.num}}</span>
              单位：
              <span>{{item.unit}}</span>
              客户预算单价：
              <span v-if="type != '询价结束'">{{item.price}}</span>
              <el-input size="mini" style="width:100px" v-model="item.price" v-if="type == '询价结束'" @blur="changeprice1(item)" :disabled="user_id != sale_id"></el-input>
              客户预算小计：
              <span v-if="type != '询价结束'">{{item.count}}</span>
              <el-input size="mini" style="width:100px" v-model="item.count" v-if="type == '询价结束'" @blur="changeprice2(item)" :disabled="user_id != sale_id"></el-input>
            </p>
          </div>
          <div class="bottom">
            <div class="add">
              <!-- <div style="cursor: pointer;" v-if="item.addflag != true" @click="addSupplier(item)">
                <i class="el-icon-plus"></i> 推送新供应商
              </div> -->
              <div v-if="item.addflag == true">
                <el-select
                  v-model="keyword"
                  filterable
                  remote
                  @change="chooseSupplier"
                  size="mini"
                  style="width:300px"
                  reserve-keyword
                  placeholder="请输入供应商"
                  :remote-method="remoteMethod"
                  :loading="loading"
                >
                  <el-option
                    v-for="item in option"
                    :key="item.supplier_id"
                    :label="item.full_name"
                    :value="item.supplier_id"
                  ></el-option>
                </el-select>
                <span
                  class="iconfont icon-RectangleCopy1"
                  style="color:#FF9502;font-size:24px;cursor: pointer;vertical-align:middle"
                  @click="showSupplier(item)"
                ></span>
                <el-button size="mini" type="primary" round @click="addGood(item)">确定</el-button>
                <el-button size="mini" round @click="pauseGood(item)">取消</el-button>
              </div>
            </div>
            <div class="table">
              <el-table :data="item.quote" style="width: 100%" stripe>
                <el-table-column prop="supplier_name" label="供应商" min-width="200">
                  <template slot-scope="scope">
                    <span class="buts">{{scope.row.supplier_name}}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="price" label="报价(单)" width="150">
                  <template slot-scope="scope">
                    <span
                      v-if="!scope.row.flag"
                    >{{scope.row.is_adoption == 0 ? '暂未报价' : scope.row.price}}</span>
                    <el-input size="mini" style="width:150px;" v-model="scope.row.price" v-else></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="count" label="报价(总)" width="150">
                  <template slot-scope="scope">
                    <span
                      v-if="!scope.row.flag"
                    >{{scope.row.is_adoption == 0 ? '暂未报价' : scope.row.count}}</span>
                    <el-input size="mini" style="width:150px;" v-model="scope.row.count" v-else></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="count" label="建议零售价" width="150">
                  <template slot-scope="scope">
                    <span>{{scope.row.market_price}}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" width="200" show-overflow-tooltip>
                  <template slot-scope="scope">
                    <span v-if="!scope.row.flag">{{scope.row.remark}}</span>
                    <el-input size="mini" style="width:150px;" v-model="scope.row.remark" v-else></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="remark" label="开票类型" width="200" show-overflow-tooltip>
                  <template slot-scope="scope">
                    <span>{{showInvoice(scope.row.invoice_type)}}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="remark" label="预计发货天数" width="200" show-overflow-tooltip>
                  <template slot-scope="scope">
                    <span>{{scope.row.delivery_date}}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="remark" label="报价有效期" width="200" show-overflow-tooltip>
                  <template slot-scope="scope">
                    <span>{{timestampToTime(scope.row.quote_expire_date)}}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="address" label="操作" width="150">
                  <template slot-scope="scope">
                    <label
                      type="text"
                      class="but1"
                      v-if="!scope.row.flag && scope.row.is_adoption == 1"
                    >{{type == '询价中' ? '未采纳' : '未采纳'}}</label>
                    <label
                      type="text"
                      class="but2"
                      v-if="!scope.row.flag && scope.row.is_adoption == 2"
                    >已采纳</label>
                    <label
                      type="text"
                      class="but2"
                      v-if="!scope.row.flag && scope.row.is_adoption == 0"
                    >{{type == '询价中' ? '未采纳' : '未采纳'}}</label>
                  </template>
                </el-table-column>
                <!-- <el-table-column prop="address" label="生成" width="100" v-if="type == '询价结束'">
                  <template slot-scope="scope">
                    <label
                      type="text"
                      class="but3"
                      v-if="!scope.row.flag && scope.row.is_adoption == 2"
                      @click="build(item,scope.row)"
                    >生成采购单</label>
                  </template>
                </el-table-column> -->
              </el-table>
            </div>
          </div>
        </div>
        <!-- <div class="right">
          <p style="margin-bottom:10px;">价格分析</p>
          <p>
            <span>最近采购价：</span>
            <label>
              <span>￥</span>
              {{item.last_price == null ? '暂无' : item.last_price}}
            </label>
          </p>
          <p>
            <span>历史平均采购价：</span>
            <label>
              <span>￥</span>
              {{item.average_price == null ? '暂无' : item.average_price}}
            </label>
          </p>
          <p>
            <span>价格表现：</span>
            <label>{{item.pirce_change == null ? '暂无' : item.pirce_change}}</label>
          </p>
          <p class="more" @click="analyse(item)" v-if="item.pirce_change == null ? false : true">
            <i class="el-icon-plus"></i>
            查看更多
          </p>
        </div> -->
      </div>
    </div>
    <div class="but">
      <el-button size="medium" type="primary" @click="remind" class="save" v-if="type == '询价中'">提醒报价</el-button>
      <el-button size="medium" type="primary" class="save" v-if="type == '询价结束'">保存</el-button>
      <el-button size="medium" type="primary" class="save" v-if="type == '询价结束'" @click="download">报价单导出</el-button>
      <!-- <el-button size="medium" type="primary" class="save" v-if="type == '询价结束'">留做备案</el-button>
      <el-button size="medium" type="primary" class="save" v-if="type == '询价结束'">删除</el-button> -->
    </div>
    <div class="darkBox" v-if="recommendflag">
      <div class="main">
        <div class="top">
          <span>推荐供应商</span>
          <i class="el-icon-question"></i>
          <i class="el-icon-circle-close right" @click="recommendflag = false"></i>
          <i class="el-icon-search right"></i>
          <i class="el-icon-refresh right"></i>
        </div>
        <el-table
          ref="multipleTable"
          :data="tableData2"
          tooltip-effect="dark"
          style="width: 100%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" width="55"></el-table-column>
          <el-table-column prop="full_name" show-overflow-tooltip label="供应商名称"></el-table-column>
          <el-table-column width="100" prop="is_purchase" label="采购记录">
            <template slot-scope="scope">
              <i class="el-icon-success yes" v-if="scope.row.is_purchase == 1 ? true : false"></i>
            </template>
          </el-table-column>
          <el-table-column prop="is_category" width="100" label="分类">
            <template slot-scope="scope">
              <i class="el-icon-success yes" v-if="scope.row.is_category == 1 ? true : false"></i>
            </template>
          </el-table-column>
          <el-table-column prop="is_model" width="100" label="型号">
            <template slot-scope="scope">
              <i class="el-icon-success yes" v-if="scope.row.is_model == 1 ? true : false"></i>
            </template>
          </el-table-column>
        </el-table>
        <el-button size="mini" class="sure" @click="sureSupplier">确认选择</el-button>
      </div>
    </div>
    <div class="darkBox" v-if="analyseflag">
      <div class="main">
        <div class="top">
          <span>价格分析</span>
          <i class="el-icon-question"></i>
          <i class="el-icon-circle-close right" @click="analyseflag = false"></i>
          <i class="el-icon-refresh right"></i>
        </div>
        <div class="analyse">
          <div class="analyse_top">
            <p>
              商品名称：
              <span style="color:#333;font-weight:bolder">{{good_name}}</span>
            </p>
            <p>
              <!-- <span>京东实时价格</span>
              <label><span>￥</span>{{jd_price}}</label>-->
              <span>平台最近采购价格</span>
              <label>
                <span>￥</span>
                {{last_price}}
              </label>
              <span>平台平均采购价格</span>
              <label>
                <span>￥</span>
                {{average_price}}
              </label>
              <span>价格趋势评定</span>
              <label>{{pirce_change}}</label>
            </p>
          </div>
          <div class="analyse_bottom">
            <p style="font-size:14px;">平台采购历史价格</p>
            <el-table :data="tableData3" :max-height="350" style="width: 100%">
              <el-table-column prop="purchase.purchase_num" label="采购单号"></el-table-column>
              <el-table-column prop="add_date" label="采购时间">
                <template slot-scope="scope">
                  <span>{{timestampToTime2(scope.row.add_date)}}</span>
                </template>
              </el-table-column>
              <el-table-column prop="unit" label="单位"></el-table-column>
              <el-table-column prop="purchase_num" label="数量"></el-table-column>
              <el-table-column prop="purchase_price" label="单价"></el-table-column>
            </el-table>
          </div>
        </div>
      </div>
    </div>
    <div class="darkBox" v-if="logflag">
      <div class="main">
        <div class="top">
          <span>报价记录</span>
          <i class="el-icon-question"></i>
          <i class="el-icon-circle-close right" @click="logflag = false"></i>
        </div>
        <div class="analyse">
          <div class="analyse_top">
            <p>
              商品名称：
              <span style="color:#333;font-weight:bolder">{{good_name}}</span>
            </p>
          </div>
          <div class="analyse_bottom">
            <el-table :data="tableData4" :max-height="450" style="width: 100%">
              <el-table-column prop="supplier_name" show-overflow-tooltip label="供应商名称"></el-table-column>
              <el-table-column prop="price" label="单价" width="150"></el-table-column>
              <el-table-column prop="num" label="数量" width="100"></el-table-column>
              <el-table-column prop="count" label="总价" width="150"></el-table-column>
              <el-table-column prop="add_date" label="报价日期" width="150">
                <template slot-scope="scope">
                  <span>{{timestampToTime2(scope.row.add_date)}}</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
    </div>
    <div class="darkBox" v-if="supplierflag">
      <div class="mains">
        <div class="top">
          <span>检索供应商</span>
          <i class="el-icon-circle-close close" @click="supplierflag = false"></i>
          <i class="el-icon-refresh close" @click="resets"></i>
        </div>
        <div class="middle">
          <div class="lefts">
            <p>关键字</p>
            <el-input placeholder="请输入内容" v-model="name" class="input-with-select" size="mini">
              <el-select v-model="region" slot="prepend" placeholder="请选择" style="width:80px">
                <el-option label="名称" value="full_name"></el-option>
                <el-option label="联系人" value="contact"></el-option>
                <el-option label="品牌" value="main_brand"></el-option>
                <el-option label="主营范围" value="main_business"></el-option>
              </el-select>
            </el-input>
            <p>供应商类型</p>
            <el-select size="mini" v-model="suppliers_type">
              <el-option label="类型不限" value=" "></el-option>
              <el-option label="厂家" value="厂家"></el-option>
              <el-option label="总代理" value="总代理"></el-option>
              <el-option label="经销商" value="经销商"></el-option>
              <el-option label="子公司" value="子公司"></el-option>
              <el-option label="分公司" value="分公司"></el-option>
              <el-option label="服务商" value="服务商"></el-option>
              <el-option label="京东" value="京东"></el-option>
              <el-option label="淘宝" value="淘宝"></el-option>
              <el-option label="阿里巴巴" value="阿里巴巴"></el-option>
            </el-select>
            <p style="margin-top:10px;text-align:center;">
              <el-button size="mini" @click="resets">重置</el-button>
              <el-button size="mini" @click="find">过滤</el-button>
            </p>
          </div>
          <div class="right">
            <el-table
              :data="tableDatass"
              :max-height="485"
              style="width: 100%"
              ref="multipleTables"
              @selection-change="handleSelectionChangess"
              size="mini"
            >
              <el-table-column type="selection" width="55"></el-table-column>
              <el-table-column
                property="short_name"
                width="150"
                :show-overflow-tooltip="true"
                label="供应商简称"
              ></el-table-column>
              <el-table-column
                property="full_name"
                label="供应商全称"
                :show-overflow-tooltip="true"
                width="200"
              ></el-table-column>
              <el-table-column property="type" label="类型" width="100"></el-table-column>
              <el-table-column property="contact" label="联系人" width="100"></el-table-column>
              <el-table-column
                property="address"
                label="地址"
                :show-overflow-tooltip="true"
                width="100"
              ></el-table-column>
              <el-table-column
                property="cate_name"
                label="分类名称"
                :show-overflow-tooltip="true"
                width="200"
              ></el-table-column>
              <el-table-column
                property="main_brand"
                label="主营范围"
                :show-overflow-tooltip="true"
                width="250"
              ></el-table-column>
            </el-table>
            <div class="pagings">
              <el-pagination
                @size-change="handleSizeChanges"
                @current-change="handleCurrentChanges"
                :current-page="currentPages"
                :page-sizes="[20,50,100]"
                :page-size="pagesizes"
                layout="total, sizes, prev, pager, next, jumper"
                :total="totals"
              ></el-pagination>
            </div>
          </div>
        </div>
        <div class="bottom">
          <el-button size="mini" type="primary" @click="sureadds" class="sure">确认选择</el-button>
        </div>
      </div>
    </div>
    <div class="darkBox" v-if="biddingflag">
      <div class="main">
        <div class="top">
          <span>竞价明细</span>
          <i class="el-icon-question"></i>
          <i class="el-icon-circle-close right" @click="biddingflag = false"></i>
        </div>
        <div class="bidding">
          <div class="bidding_top">
            <p>
              竞价名称：
              <label>{{bidding_name}}</label>
            </p>
            <p>
              <span>竞价时间：</span>
              <label>{{timestampToTime2(bidding_time)}}</label>
              <span>送货日期：</span>
              <label>{{timestampToTime(delivery_dates)}}</label>
              <span>联系电话：</span>
              <label>{{bidding_phone}}</label>
              <span>送货地址：</span>
              <label>{{delivery_address}}</label>
            </p>
          </div>
          <div class="bidding_bottom">
            <p style="font-size:14px;">商品列表</p>
            <el-table :data="tableData4" :max-height="450" style="width: 100%">
              <el-table-column type="index" label="序号" width="60"></el-table-column>
              <el-table-column
                label="产品名称"
                min-width="150"
                prop="goods_name"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column label="品目" min-width="100" prop="item" :show-overflow-tooltip="true"></el-table-column>
              <el-table-column
                label="品牌"
                min-width="100"
                prop="brand"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column
                label="规格型号"
                min-width="100"
                prop="specification_model"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column label="数量" width="100" prop="quantity"></el-table-column>
              <el-table-column label="单价" width="150" prop="unit_price">
                <template slot-scope="scope">
                  <span class="money_color">{{ scope.row.unit_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="单位" width="100" prop="unit"></el-table-column>
              <el-table-column label="产品描述" min-width="200" prop="goods_description"></el-table-column>
              <el-table-column label="付款时间" width="120" prop="payment_time">
                <template slot-scope="scope">
                  <span>{{ timestampToTime(scope.row.payment_time) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="支付方式" width="100" prop="payment_method" align="center"></el-table-column>
            </el-table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import "./iconfont.css";
export default {
  data() {
    return {
      //询价单名称
      enquiry_name: "",
      flag1: false,
      // 紧急程度
      priority: 3,
      tableData: [],
      tableData2: [],
      tableData3: [],
      tableData4: [],
      multipleSelection: [],
      enquiry_user: [],
      flag2: false,
      //
      deadline: null,
      flag3: false,
      // 送货时间
      delivery_date: null,
      flag4: false,
      // 备注
      remark: "",
      flag5: false,
      is_supplies_see: false,
      customer_name: "",
      flag6: false,
      delivery_address: "",
      flag7: false,
      phone: "",
      flag8: false,
      area: "",
      flag9: false,
      addflag: false,
      keyword: "",
      option: [],
      loading: false,
      good: {
        enquiry_item_id: "",
        enquiry_id: "",
        goods_name: "",
        goods_id: "",
        cate_name: "",
        brand: "",
        model: "",
        num: "",
        unit: "",
        supplier_name: ""
      },
      // 推荐供应商
      recommendflag: false,
      analyseflag: false,
      logflag: false,
      jd_price: 0,
      average_price: 0,
      last_price: 0,
      pirce_change: "",
      good_name: "",
      // 选择的商品明细
      choose_good: {},
      annex_list: undefined,
      supplierflag: false,
      tableDatass: [],
      multipleSelectionss: [],
      totals: 0,
      pagesizes: 20,
      currentPages: 1,
      name: "",
      region: "full_name",
      suppliers_type: "",
      files: [],
      filesflag: false,
      type: "",
      bidding_num: "",
      biddingflag: false,
      bidding_name: "",
      bidding_time: "",
      delivery_dates: "",
      bidding_phone: "",
      delivery_address: "",
      schedule: "",
      options: [],
      enquiry_sale:'',
      sale_id:'',
      flag10:false,
      discount:'',
      price_mode:'1',
      all_check:false
    };
  },
  computed: {
    baseUrls() {
      return this.$store.state.baseUrls;
    },
    user_id(){
      return localStorage.getItem('user_id')
    }
  },
  methods: {
    distype(row){
      if(row.quote){
        var flag = true
        for(var i=0;i<row.quote.length;i++){
          if(row.quote[i].is_adoption == 2){
            flag = false
            return false
          }
        }
        return true
      }else{
        return true
      }
    },
    checkAll(){
      if(this.price_mode == '1'){
        for(var i=0;i<this.tableData.length;i++){
          this.tableData[i].chooseflag = this.all_check
        }
      }else{
        for(var i=0;i<this.tableData.length;i++){
          if(this.tableData[i].quote){
            var flag = true
            for(var j=0;j<this.tableData[i].quote.length;j++){
              if(this.tableData[i].quote[j].is_adoption == 2){
                flag = false
              }
            }
            this.tableData[i].chooseflag = this.all_check
          }else{
             this.tableData[i].chooseflag = false
          }
        }
      }
    },
    showInvoice(row){
      if(row == 0){
        return '不开票'
      }else if(row == 1){
        return '增票'
      }else if(row == 2){
        return '普票'
      }else{
        return '电子'
      }
    },
    changeprice1(row){
      row.count =this.fixed (row.price * row.num)
      var info = {
        price: row.price,
        count: row.count,
      };
      this.$patchs(
        "api/service/inquiry/enquiries/items/" + row.enquiry_item_id,
        this.encode(info)
      ).then(res => {
        this.$notify({
          title: "成功",
          message: "修改成功",
          type: "success"
        });
        this.update();
      },err => {
        this.update();
      });
    },
    changeprice2(row){
      row.price =this.fixed (row.count / row.num)
      var info = {
        price: row.price,
        count: row.count,
      };
      this.$patchs(
        "api/service/inquiry/enquiries/items/" + row.enquiry_item_id,
        this.encode(info)
      ).then(res => {
        this.$notify({
          title: "成功",
          message: "修改成功",
          type: "success"
        });
        this.update();
      },err => {
        this.update();
      });
    },
    close() {
      this.flag1 = false;
      this.flag2 = false;
      this.flag3 = false;
      this.flag4 = false;
      this.flag5 = false;
      this.flag6 = false;
      this.flag7 = false;
      this.flag8 = false;
      this.flag9 = false;
      this.flag10 = false;
    },
    getFile() {
      //获取file内容
      let files = this.$refs.fileId.files[0];
      this.annex_list = files;
    },
    // 返回
    back() {
      this.$router.go(-1);
    },
    // 勾选推荐供应商
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    // 询价单名称
    point1() {
      this.close();
      this.flag1 = true;
      var that = this;
      setTimeout(function() {
        that.$refs.enquiry_name.focus();
      }, 100);
    },
    blur1() {
      this.close();
      this.flag1 = false;
    },
    // 询价单人员
    point2() {
      this.close();
      this.flag2 = true;
      var that = this;
      setTimeout(function() {
        that.$refs.enquiry_user.focus();
      }, 100);
    },
    blur2() {
      this.close();
      this.flag2 = false;
      this.saves();
    },
    // 销售员
    point10() {
      this.close()
      this.flag10 = true;
      var that = this
      setTimeout(function(){
        that.$refs.sale_id.focus()
      },100)
    },
    blur10(val) {
      this.close()
      this.flag10 = false;
      let obj = {};
      obj = this.options.find(item => {
        return item.admin_id === val;
      });
      this.enquiry_sale = obj.username;
    },
    // 推送时间
    point3() {
      this.close();
      this.flag3 = true;
      var that = this;
      setTimeout(function() {
        that.$refs.deadline.focus();
      }, 100);
    },
    blur3() {
      this.close();
      this.flag3 = false;
      this.saves();
    },
    // 送货时间
    point4() {
      this.close();
      this.flag4 = true;
      var that = this;
      setTimeout(function() {
        that.$refs.delivery_date.focus();
      }, 100);
    },
    blur4() {
      this.close();
      this.flag4 = false;
    },
    // 备注
    point5() {
      this.close();
      this.flag5 = true;
      var that = this;
      setTimeout(function() {
        that.$refs.remark.focus();
      }, 100);
    },
    blur5() {
      this.close();
      this.flag5 = false;
    },
    // 客户名称
    point6() {
      this.close();
      this.flag6 = true;
      var that = this;
      setTimeout(function() {
        that.$refs.customer_name.focus();
      }, 100);
    },
    blur6() {
      this.close();
      this.flag6 = false;
    },
    // 送货地址
    point7() {
      this.close();
      this.flag7 = true;
      var that = this;
      setTimeout(function() {
        that.$refs.delivery_address.focus();
      }, 100);
    },
    blur7() {
      this.close();
      this.flag7 = false;
    },
    // 电话
    point8() {
      this.close();
      this.flag8 = true;
      var that = this;
      setTimeout(function() {
        that.$refs.phone.focus();
      }, 100);
    },
    blur8() {
      this.close();
      this.flag8 = false;
    },
    // 电话
    point9() {
      this.close();
      this.flag9 = true;
      var that = this;
      setTimeout(function() {
        that.$refs.area.focus();
      }, 100);
    },
    blur9() {
      this.close();
      this.flag9 = false;
      this.saves();
    },
    showArea(row) {
      if (row == "") {
        return "— —";
      } else if (row == 1) {
        return "东部";
      } else if (row == 2) {
        return "西部";
      } else if (row == 3) {
        return "南部";
      } else if (row == 4) {
        return "北部";
      } else if (row == 5) {
        return "中部";
      } else if (row == 6) {
        return "北京";
      }
    },
    showUser(row) {
      if (row == "") {
        return "— —";
      } else {
        var user = row.join(",");
        return user;
      }
    },
    handleSelectionChangess(val) {
      if (val.length > 1) {
        this.$refs.multipleTables.clearSelection();
        let array = val.pop();
        this.$refs.multipleTables.toggleRowSelection(array);
        this.multipleSelectionss = array;
      } else {
        this.multipleSelectionss = val;
      }
    },
    showSupplier(item) {
      item.addflag = false;
      this.good.enquiry_item_id = item.enquiry_item_id;
      this.good.enquiry_id = item.enquiry_id;
      this.good.goods_name = item.goods_name;
      this.good.goods_id = item.goods_id;
      this.good.cate_name = item.cate_name;
      this.good.brand = item.brand;
      this.good.model = item.model;
      this.good.num = item.num;
      this.good.unit = item.unit;
      this.supplierflag = true;
      var find = {
        name: this.name,
        num: 1,
        count: 20,
        type: this.region,
        register_source: 1,
        query_type: 1,
        suppliers_type: this.suppliers_type
      };
      this.$post("/supplier-list", this.encode(find)).then(res => {
        if (res.success == "true") {
          (this.tableDatass = res.result.info), (this.totals = res.result.sum);
        } else {
          this.tableDatass = [];
          this.totals = 0;
        }
      });
    },
    handleSizeChanges(val) {
      this.pagesizes = val;
      this.currentPages = 1;
      var find = {
        name: this.name,
        num: this.currentPages,
        count: this.pagesizes,
        type: this.region,
        register_source: 1,
        query_type: 1,
        suppliers_type: this.suppliers_type
      };
      this.$post("/supplier-list", this.encode(find)).then(res => {
        if (res.success == "true") {
          (this.tableDatass = res.result.info), (this.totals = res.result.sum);
        } else {
          this.tableDatass = [];
          this.totals = 0;
        }
      });
    },
    handleCurrentChanges(val) {
      this.currentPages = val;
      var find = {
        name: this.name,
        num: this.currentPages,
        count: this.pagesizes,
        type: this.region,
        register_source: 1,
        query_type: 1,
        suppliers_type: this.suppliers_type
      };
      this.$post("/supplier-list", this.encode(find)).then(res => {
        if (res.success == "true") {
          (this.tableDatass = res.result.info), (this.totals = res.result.sum);
        } else {
          this.tableDatass = [];
          this.totals = 0;
        }
      });
    },
    resets() {
      this.name = "";
      this.currentPages = 1;
      this.region = "full_name";
      this.suppliers_type = "";
      var find = {
        name: this.name,
        num: this.currentPages,
        count: this.pagesizes,
        type: this.region,
        register_source: 1,
        query_type: 1,
        suppliers_type: this.suppliers_type
      };
      this.$post("/supplier-list", this.encode(find)).then(res => {
        if (res.success == "true") {
          (this.tableDatass = res.result.info), (this.totals = res.result.sum);
        } else {
          this.tableDatass = [];
          this.totals = 0;
        }
      });
    },
    find() {
      this.currentPages = 1;
      var find = {
        name: this.name,
        num: this.currentPages,
        count: this.pagesizes,
        type: this.region,
        register_source: 1,
        query_type: 1,
        suppliers_type: this.suppliers_type
      };
      this.$post("/supplier-list", this.encode(find)).then(res => {
        if (res.success == "true") {
          (this.tableDatass = res.result.info), (this.totals = res.result.sum);
        } else {
          this.tableDatass = [];
          this.totals = 0;
        }
      });
    },
    sureadds() {
      if (this.multipleSelectionss.length == 0) {
        this.$notify.error({
          title: "提示",
          message: "请选择供应商"
        });
      } else {
        var info = {
          supplier_id: this.multipleSelectionss[0].supplier_id,
          enquiry_item_id: this.good.enquiry_item_id,
          enquiry_id: this.good.enquiry_id,
          goods_name: this.good.goods_name,
          goods_id: this.good.goods_id,
          cate_name: this.good.cate_name,
          brand: this.good.brand,
          model: this.good.model,
          num: this.good.num,
          unit: this.good.unit,
          supplier_name: this.multipleSelectionss[0].full_name
        };
        this.$posts(
          "api/service/inquiry/enquiries/items/quotes",
          this.encode(info)
        ).then(res => {
          this.$notify({
            title: "成功",
            message: "添加成功",
            type: "success"
          });
          this.$refs.multipleTables.clearSelection();
          this.update();
        });
      }
    },
    // 价格分析
    analyse(row) {
      this.analyseflag = true;
      this.good_name = row.goods_name;
      this.$fetchs(
        "api/service/purchase/purchases/detail?p_detail_id=" + row.purchase_id
      ).then(res => {
        this.jd_price = res.data.jd_price == null ? 0 : res.data.jd_price;
        this.last_price = res.data.last_price == null ? 0 : res.data.last_price;
        this.average_price =
          res.data.average_price == null ? 0 : res.data.average_price;
        this.pirce_change =
          res.data.pirce_change == null ? "暂无" : res.data.pirce_change;
        this.tableData3 = res.data;
      });
    },
    addSupplier(item) {
      item.addflag = true;
      this.good.enquiry_item_id = item.enquiry_item_id;
      this.good.enquiry_id = item.enquiry_id;
      this.good.goods_name = item.goods_name;
      this.good.goods_id = item.goods_id;
      this.good.cate_name = item.cate_name;
      this.good.brand = item.brand;
      this.good.model = item.model;
      this.good.num = item.num;
      this.good.unit = item.unit;
    },
    // 选择商品
    chooseSupplier(val) {
      let obj = {};
      obj = this.option.find(item => {
        return item.supplier_id === val;
      });
      this.good.supplier_name = obj.full_name;
    },
    // 添加明细
    addGood(item) {
      var info = {
        supplier_id: this.keyword,
        enquiry_item_id: this.good.enquiry_item_id,
        enquiry_id: this.good.enquiry_id,
        goods_name: this.good.goods_name,
        goods_id: this.good.goods_id,
        cate_name: this.good.cate_name,
        brand: this.good.brand,
        model: this.good.model,
        num: this.good.num,
        unit: this.good.unit,
        supplier_name: this.good.supplier_name
      };
      this.$posts(
        "api/service/inquiry/enquiries/items/quotes",
        this.encode(info)
      ).then(res => {
        this.$notify({
          title: "成功",
          message: "添加成功",
          type: "success"
        });
        this.keyword = "";
        this.option = [];
        item.addflag = false;
        this.update();
      });
      // this.tableData.push(good)
    },
    del(row) {
      // this.tableData.splice(this.tableData.indexOf(row), 1);
      this.$dels(
        "api/service/inquiry/enquiries/items/" + row.enquiry_item_id
      ).then(res => {
        this.$notify({
          title: "成功",
          message: "删除成功",
          type: "success"
        });
        this.update();
      });
    },
    pauseGood(item) {
      item.addflag = false;
      this.keyword = "";
      this.option = [];
    },
    budget1(row) {
      var regNeg = /^\d+(?=\.{0,1}\d+$|$)/;
      if (regNeg.test(row.num) && row.num != 0) {
        if (row.price != "") {
          row.count =this.fixed (row.num * row.price);
        }
      } else {
        row.num = "";
        row.count = "";
      }
    },
    budget2(row) {
      var regNeg = /^\d+(?=\.{0,1}\d+$|$)/;
      if (regNeg.test(row.price) && row.price != 0) {
        if (row.num != "") {
          row.count =this.fixed (row.num * row.price);
        }
      } else {
        row.price = "";
        row.count = "";
      }
    },
    open(row) {
      window.open(row);
    },
    last(row) {
      var name = row.substring(row.lastIndexOf("/") + 1);
      return name;
    },
    // 推荐供应商
    recommend(row) {
      this.choose_good = row;
      this.recommendflag = true;
      this.$fetchs(
        "api/service/inquiry/enquiries/items/recommend/supplier?goods_id=" +
          row.goods_id
      ).then(res => {
        this.tableData2 = [];
        var result = res.data;
        for (var i = 0; i < result.category.length; i++) {
          this.tableData2.push({
            full_name: result.category[i].full_name,
            supplier_id: result.category[i].supplier_id,
            is_category: 1,
            is_model: 0,
            is_purchase: 0
          });
        }
        for (var i = 0; i < result.model.length; i++) {
          this.tableData2.push({
            full_name: result.model[i].full_name,
            supplier_id: result.model[i].supplier_id,
            is_category: 0,
            is_model: 1,
            is_purchase: 0
          });
        }
        for (var i = 0; i < result.purchase.length; i++) {
          this.tableData2.push({
            full_name: result.purchase[i].full_name,
            supplier_id: result.purchase[i].supplier_id,
            is_category: 0,
            is_model: 0,
            is_purchase: 1
          });
        }
      });
    },
    sureSupplier() {
      if (this.multipleSelection.length == 0) {
        this.$notify.error({
          title: "提示",
          message: "请选择供应商"
        });
      } else {
        var supplier_id = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          supplier_id += this.multipleSelection[i].supplier_id + ",";
          // var supplier = {}
          // supplier.full_name = this.multipleSelection[i].full_name,
          // supplier.supplier_id = this.multipleSelection[i].supplier_id
          // this.choose_good.supplier_id.push(supplier)
        }
        supplier_id = supplier_id.substring(0, supplier_id.length - 1);
        this.$fetchs(
          "api/service/inquiry/enquiries/items?goods_id=" +
            this.choose_good.goods_id +
            "&enquiry_item_id=" +
            this.choose_good.enquiry_item_id +
            "&spuulier_id=" +
            supplier_id
        ).then(res => {
          this.recommendflag = false;
        });
      }
    },
    // 删除供应商
    delSupplier(item, row) {
      row.supplier_id.splice(row.supplier_id.indexOf(item), 1);
    },
    // 紧急程度
    prioritys() {
      if (this.priority == 1) {
        this.priority = 3;
      } else {
        this.priority = this.priority - 1;
      }
      this.saves();
    },
    timestampToTime(timestamp) {
      var time = new Date(timestamp).getTime();
      if (time > 10000000000) {
        time = time / 1000;
      }
      if (time === 0 || time == null) {
        return "— —";
      } else {
        var date = new Date(time * 1000);
        var Y = date.getFullYear() + "-";
        var M =
          (date.getMonth() + 1 < 10
            ? "0" + (date.getMonth() + 1)
            : date.getMonth() + 1) + "-";
        var D = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        return Y + M + D;
      }
    },
    timestampToTime2(timestamp) {
      var time = new Date(timestamp).getTime();
      if (time > 10000000000) {
        time = time / 1000;
      }
      if (time === 0 || time == null) {
        return "— —";
      } else {
        var date = new Date(time * 1000);
        var Y = date.getFullYear() + "-";
        var M =
          (date.getMonth() + 1 < 10
            ? "0" + (date.getMonth() + 1)
            : date.getMonth() + 1) + "-";
        var D =
          date.getDate() < 10
            ? "0" + date.getDate() + " "
            : date.getDate() + " ";
        var H = date.getHours() + ":";
        var M2 =
          (date.getMinutes() < 10
            ? "0" + date.getMinutes()
            : date.getMinutes()) + ":";
        var S =
          date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        return Y + M + D + H + M2 + S;
      }
    },
    remoteMethod(query) {
      if (query !== "") {
        this.loading = true;
        setTimeout(() => {
          var good = {
            name: query,
            status: "full_name",
            type: "supplies"
          };
          this.$post("/supplies-dim-query", this.encode(good)).then(res => {
            if (res.success == "true") {
              this.option = res.result;
              this.loading = false;
            } else {
              this.option = [];
              this.loading = false;
            }
          });
        }, 200);
      } else {
        this.option = [];
      }
    },
    help(item, row) {
      row.flag = true;
    },
    sureHelp(item, row) {
      if (row.price == "") {
        this.$notify.error({
          title: "提示",
          message: "报价（单）不能为空"
        });
      } else if (row.count == "") {
        this.$notify.error({
          title: "提示",
          message: "报价（总）不能为空"
        });
      } else {
        var good = {
          price: row.price,
          count: row.count,
          quote_item_id: row.quote_item_id
        };
        if (row.remark != "") {
          good.remark = row.remark;
        }
        this.$patchs(
          "api/service/inquiry/quotes/items/" + row.quote_item_id,
          this.encode(good)
        ).then(res => {
          this.$notify({
            title: "成功",
            message: "报价成功",
            type: "success"
          });
          this.update();
        });
      }
    },
    pauseHelp(item, row) {
      row.flag = false;
      this.update();
    },
    accept(item, row) {
      if (row.price == "0.00" || row.count == "0.00") {
        this.$notify.error({
          title: "提示",
          message: "该供应商还未报价"
        });
      } else {
        var good = {
          is_adoption: 2,
          quote_item_id: row.quote_item_id
        };
        this.$patchs(
          "api/service/inquiry/quotes/items/" + row.quote_item_id,
          this.encode(good)
        ).then(res => {
          this.$notify({
            title: "成功",
            message: "采纳成功",
            type: "success"
          });
          this.update();
        });
      }
    },
    build(item, row) {
      var result = JSON.parse(JSON.stringify(this.tableData));
      var obj = [];
      var supplier_id = row.supplier_id;
      var supplier_name = row.supplier_name;
      for (var i = 0; i < result.length; i++) {
        for (var j = 0; j < result[i].quote.length; j++) {
          if (
            (result[i].quote[j].supplier_id =
              row.supplier_id && result[i].quote[j].is_adoption == 2)
          ) {
            obj.push(result[i].quote[j]);
          }
        }
      }
      var goodlist = [];
      for (var i = 0; i < obj.length; i++) {
        goodlist.push({
          goods_id: obj[i].goods_id == null ? "" : obj[i].goods_id,
          purchase_price: obj[i].price,
          purchase_num: obj[i].num,
          unit: obj[i].unit,
          remark: obj[i].remark,
          goods_name: obj[i].goods_name,
          tax_rate: "",
          cate_name: obj[i].cate_name,
          sku: "",
          is_anxious: false
        });
      }
      var item = {
        supplier_name: supplier_name,
        supplier_id: supplier_id,
        goodlist: goodlist,
        delivery_date: this.delivery_date / 1000
      };
      this.$store.commit("addofferBillings", item);
      this.$router.push("/offerBillings");
    },
    showBidding() {
      this.biddingflag = true;
      var list = {
        bidding_num: this.bidding_num,
        bidding_name: "",
        bidding_time: "",
        delivery_address: "",
        goods_key_words: "",
        status: "",
        company_id: "",
        push_status: "",
        page: {
          count: 10,
          num: 1
        }
      };
      var data = {
        method: "bidding.get",
        info: JSON.stringify(list)
      };
      this.$post("/v2/bidding", this.encode(data)).then(res => {
        if (res.success == true) {
          for (var i = 0; i < res.result.data.length; i++) {
            if (this.bidding_num == res.result.data[i].bidding_num) {
              this.tableData4 = res.result.data[i].bid_goods;
              this.bidding_name = res.result.data[i].bidding_name;
              this.bidding_time = res.result.data[i].bidding_time;
              this.delivery_dates = res.result.data[i].delivery_date;
              this.bidding_phone = res.result.data[i].phone;
              this.delivery_address = res.result.data[i].delivery_address;
            }
          }
        } else {
        }
      });
    },
    // 刷新
    update() {
      const loading = this.$loading({
        lock: true,
        text: "Loading",
        spinner: "el-icon-loading",
        background: "rgba(0, 0, 0, 0.7)"
      });
      this.$fetchs(
        "api/service/inquiry/enquiries/" + this.$route.params.id + '?add_type=2&enquiry_id='+this.$route.params.id
      ).then(res => {
        var result = res.data;
        this.enquiry_name = result.enquiry_name;
        this.priority = result.priority;
        this.enquiry_user = result.enquiry_user.split(",");
        this.remark = result.remark;
        this.customer_name = result.customer_name;
        this.delivery_address = result.delivery_address;
        this.phone = result.phone;
        this.area = result.area;
        this.is_supplies_see = result.is_supplies_see == 1 ? true : false;
        this.delivery_date = result.delivery_date * 1000;
        this.deadline = result.deadline * 1000;
        this.bidding_num = result.bidding_num;
        this.schedule = result.schedule;
        this.enquiry_sale = result.enquiry_sale
        this.sale_id = result.sale_id
        for (var i = 0; i < result.goods.length; i++) {
          result.goods[i].addflag = false;
          result.goods[i].chooseflag = false;
          if (result.goods[i].quote) {
            for (var j = 0; j < result.goods[i].quote.length; j++) {
              result.goods[i].quote[j].flag = false;
            }
          }
        }
        this.tableData = result.goods;
        var files = result.annex_list;
        if (files == "" || files == null) {
          this.filesflag = false;
        } else {
          this.filesflag = true;
          files = files.split(",");
          this.files = files;
        }
        loading.close();
      });
    },
    // 报价单日志
    log(item) {
      this.good_name = item.goods_name;
      var id = "";
      for (var i = 0; i < item.quote.length; i++) {
        id += item.quote[i].quote_item_id + ",";
      }
      id = id.substring(0, id.length - 1);
      this.logflag = true;
      this.$fetchs("api/service/inquiry/quotes/items/" + id + "/logs").then(
        res => {
          this.tableData4 = res.data;
        }
      );
    },
    // 提醒报价
    remind() {
      var info = {
        enquiry_id: this.$route.params.id
      };
      this.$posts("api/service/inquiry/quotes/message", this.encode(info)).then(
        res => {
          this.$notify({
            title: "成功",
            message: "通知成功",
            type: "success"
          });
        }
      );
    },
    download(){
      var id  = ''
      for(var i=0;i<this.tableData.length;i++){
        if(this.tableData[i].chooseflag == true){
          id += this.tableData[i].enquiry_item_id + ','
        }
      }
      id = id.substring(0,id.length - 1)
      const query = {
        enquiry_id:this.$route.params.id
      };
      if(id == ''){

      }else{
        query.enquiry_item_id = id
      }
      this.axios({
        method: 'get',
        url: this.baseUrls+'api/service/inquiry/export?'+this.encode(query),
        data:this.encode(query),
        responseType: 'blob',
      }).then(response => {
        const content = response.data
        const blob = new Blob([content])
        const time = this.timestampToTime(new Date().getTime() / 1000)
        const fileName = time + '.pdf'
        if ('download' in document.createElement('a')) { // 非IE下载
          const elink = document.createElement('a')
          elink.download = fileName
          elink.style.display = 'none'
          elink.href = URL.createObjectURL(blob)
          document.body.appendChild(elink)
          elink.click()
          URL.revokeObjectURL(elink.href) // 释放URL 对象
          document.body.removeChild(elink)
        } else { // IE10+下载
          navigator.msSaveBlob(blob, fileName)
        }
        // eslint-disable-next-line handle-callback-err
      }).catch(error => {
      })
    },
    yusuan(){
      var id  = ''
      for(var i=0;i<this.tableData.length;i++){
        if(this.tableData[i].chooseflag == true){
          id += this.tableData[i].enquiry_item_id + ','
        }
      }
      id = id.substring(0,id.length - 1)
      if(id == ''){
        this.$notify.error({
          title: "提示",
          message: "请勾选明细"
        });
      }else{
        if(this.discount == ''){
          this.$notify.error({
            title: "提示",
            message: "请输入折扣"
          });
        }else{
          var obj = []
          for(var i=0;i<this.tableData.length;i++){
            if(this.tableData[i].chooseflag == true){
              if(this.price_mode == '1'){
                obj.push({
                  price:this.fixed(this.tableData[i].price * this.discount / 100),
                  count:this.fixed(this.tableData[i].price * this.discount / 100 * this.tableData[i].num),
                  enquiry_item_id:this.tableData[i].enquiry_item_id
                })
              }else{
                for(var j=0;j<this.tableData[i].quote.length;j++){
                  if(this.tableData[i].quote[j].is_adoption == 2){
                    obj.push({
                      price:this.fixed(this.tableData[i].quote[j].price * this.discount / 100),
                      count:this.fixed(this.tableData[i].quote[j].price * this.discount / 100 * this.tableData[i].num),
                      enquiry_item_id:this.tableData[i].enquiry_item_id
                    })
                    break
                  }
                }
              }
            }
          }
          var info = {
            cust_price: JSON.stringify(obj)
          };
          this.$patchs("api/service/inquiry/enquiries/items/"+id,this.encode(info)).then(
            res => {
              this.$notify({
                title: "成功",
                message: "添加成功",
                type: "success"
              });
              this.discount = ''
              this.update();
            }
          );
        }
      }
    },
    saves() {
      if (this.enquiry_user.length == 0) {
        this.$notify.error({
          title: "提示",
          message: "请选择询价人员"
        });
      } else if (this.deadline == null) {
        this.$notify.error({
          title: "提示",
          message: "请选择推送时间"
        });
      } else {
        var formData = new FormData();
        if (this.annex_list != undefined) {
          formData.append("annex_list[]", this.annex_list);
        }
        var delivery_date = parseInt(
          new Date(this.delivery_date).getTime() / 1000
        );
        var deadline = parseInt(new Date(this.deadline).getTime() / 1000);
        var is_supplies_see = this.is_supplies_see == true ? 1 : 0;
        var enquiry_user = JSON.parse(JSON.stringify(this.enquiry_user));
        enquiry_user = enquiry_user.join(",");
        formData.append("enquiry_user", enquiry_user);
        formData.append("deadline", deadline);
        formData.append("priority", this.priority);
        this.$posts(
          "api/service/inquiry/enquiries/" + this.$route.params.id,
          formData
        ).then(res => {
          this.$notify({
            title: "成功",
            message: "更新基本信息成功",
            type: "success"
          });
          this.update();
        });
      }
    },
    save() {
      if (this.enquiry_name == "") {
        this.$notify.error({
          title: "提示",
          message: "请输入询价单名称"
        });
      } else if (this.enquiry_user.length == 0) {
        this.$notify.error({
          title: "提示",
          message: "请选择询价人员"
        });
      } else if (this.deadline == null) {
        this.$notify.error({
          title: "提示",
          message: "请选择推送时间"
        });
      } else if (this.delivery_date == null) {
        this.$notify.error({
          title: "提示",
          message: "请选择送货时间"
        });
      } else if (this.customer_name == "") {
        this.$notify.error({
          title: "提示",
          message: "请输入客户名称"
        });
      } else if (this.delivery_address == "") {
        this.$notify.error({
          title: "提示",
          message: "请输入送货地址"
        });
      } else if (this.phone == "") {
        this.$notify.error({
          title: "提示",
          message: "请输入联系电话"
        });
      } else {
        if (this.tableData.length == 0) {
          this.$notify.error({
            title: "提示",
            message: "请添加商品明细"
          });
        } else {
          var flag = true;
          for (var i = 0; i < this.tableData.length; i++) {
            if (this.tableData[i].count == "") {
              this.$notify.error({
                title: "提示",
                message: "商品预算总金额不能为空"
              });
              break;
            }
          }
          if (flag == true) {
            // var table = JSON.parse(JSON.stringify(this.tableData))
            // for(var i=0;i<table.length;i++){
            //   var supplier = ''
            //   for(var j=0;j<table[i].supplier_id.length;j++){
            //     supplier += table[i].supplier_id[j].supplier_id + ','
            //   }
            //   supplier = supplier.substring(0,supplier.length - 1)
            //   table[i].supplier_id = supplier
            // }
            // var formData = new FormData();
            // if(this.annex_list != undefined){
            //   formData.append("annex_list[]", this.annex_list);
            // }
            // var delivery_date = parseInt(new Date(this.delivery_date).getTime() / 1000);
            // var deadline = parseInt(new Date(this.deadline).getTime() / 1000);
            // var is_supplies_see = this.is_supplies_see == true ? 1 : 0;
            // formData.append("enquiry_name", this.enquiry_name);
            // formData.append("enquiry_user", this.enquiry_user);
            // formData.append("delivery_date", delivery_date);
            // formData.append("delivery_address", this.delivery_address);
            // formData.append("is_supplies_see", is_supplies_see);
            // formData.append("phone", this.phone);
            // formData.append("remark", this.remark);
            // formData.append("deadline", deadline);
            // formData.append("priority", this.priority);
            // formData.append("customer_name", this.customer_name);
            // formData.append("delivery_address", this.delivery_address);
            // formData.append("goods", JSON.stringify(table));
            // this.axios
            // .post(this.baseUrls + "api/service/inquiry/enquiries", formData)
            // .then(res => {

            // })
            // .catch(error => {});
            var info = {
              enquiry_id: this.$route.params.id
            };
            this.$posts(
              "api/service/inquiry/push/enquiries",
              this.encode(info)
            ).then(res => {
              this.$notify({
                title: "成功",
                message: "推送成功",
                type: "success"
              });
            });
          }
        }
      }
    }
  },
  created() {
    const loading = this.$loading({
      lock: true,
      text: "Loading",
      spinner: "el-icon-loading",
      background: "rgba(0, 0, 0, 0.7)"
    });
    var info = {
      type: "auth"
    };
    this.$post("/admin-list", this.encode(info)).then(res => {
      this.options = res.result;
    });
    if (this.$route.params.type == 2) {
      this.type = "询价中";
    } else if (this.$route.params.type == 3) {
      this.type = "询价结束";
    } else if (this.$route.params.type == 4) {
      this.type = "留做备案";
    } else {
      this.type = "询价过期";
    }
    this.$fetchs("api/service/inquiry/enquiries/" + this.$route.params.id + '?add_type=2&enquiry_id='+this.$route.params.id).then(
      res => {
        var result = res.data;
        this.enquiry_name = result.enquiry_name;
        this.priority = result.priority;
        this.enquiry_user = result.enquiry_user.split(",");
        this.remark = result.remark;
        this.customer_name = result.customer_name;
        this.delivery_address = result.delivery_address;
        this.phone = result.phone;
        this.area = result.area;
        this.is_supplies_see = result.is_supplies_see == 1 ? true : false;
        this.delivery_date = result.delivery_date * 1000;
        this.deadline = result.deadline * 1000;
        this.bidding_num = result.bidding_num;
        this.schedule = result.schedule;
        this.enquiry_sale = result.enquiry_sale
        this.sale_id = result.sale_id
        for (var i = 0; i < result.goods.length; i++) {
          result.goods[i].addflag = false;
          result.goods[i].chooseflag = false;
          if (result.goods[i].quote) {
            for (var j = 0; j < result.goods[i].quote.length; j++) {
              result.goods[i].quote[j].flag = false;
            }
          }
        }
        this.tableData = result.goods;
        var files = result.annex_list;
        if (files == "" || files == null) {
          this.filesflag = false;
        } else {
          this.filesflag = true;
          files = files.split(",");
          this.files = files;
        }
        loading.close();
      }
    );
  }
};
</script>

<style lang="less" scoped>
.offerDetail {
  padding: 10px;
  color: #333;
  .head {
    b {
      font-size: 20px;
      font-weight: normal;
      margin-left: 10px;
    }
    span {
      margin-left: 40px;
    }
    label {
      color: #007aff;
      text-decoration: underline;
      cursor: pointer;
    }
    i {
      color: #bfbfbf;
      font-size: 30px;
      cursor: pointer;
      vertical-align: bottom;
    }
    i:nth-of-type(2) {
      float: right;
    }
  }
  .info {
    margin-top: 30px;
    overflow: hidden;
    .left,
    .center,
    .right {
      float: left;
      p {
        span {
          font-size: 14px;
        }
        .red {
          color: #ff7171;
          font-size: 15px;
        }
        .grey {
          color: #c7c7cc;
          font-size: 12px;
        }

        .ib,.ob {
          display: inline-block;
          width: 150px;
          .danger {
            width: 80px;
            height: 30px;
            line-height: 30px;
            text-align: center;
            background: #ff7171;
            color: white;
            display: inline-block;
            border-radius: 2px;
            cursor: pointer;
          }
          .success {
            width: 80px;
            height: 30px;
            line-height: 30px;
            text-align: center;
            display: inline-block;
            border-radius: 2px;
            background: #5ac8fa;
            color: white;
            cursor: pointer;
          }
          .warning {
            width: 80px;
            height: 30px;
            line-height: 30px;
            text-align: center;
            display: inline-block;
            border-radius: 2px;
            background: #e6a23c;
            color: white;
            cursor: pointer;
          }
        }
        .ob{
          width: 100px;
        }
      }
      .lh25 {
        line-height: 25px;
        span {
          color: #666;
        }
      }
      .lh30 {
        line-height: 40px;
        margin-bottom: 10px;
        .blue {
          color: #007aff;
        }
        span {
          color: #666;
        }
      }
      .bbb {
        color: #000;
        font-size: 12px;
      }
    }
    .long {
      width: 300px;
      display: inline-block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      vertical-align: top;
    }
    .short {
      width: 150px;
      display: inline-block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      vertical-align: top;
    }
    .min {
      width: 100px;
      display: inline-block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      vertical-align: top;
    }
  }
  .form {
    width: 100%;
    h3 {
      font-size: 15px;
      font-weight: normal;
      line-height: 40px;
    }
    .part {
      display: flex;
      margin-bottom: 20px;
      .left {
        flex: 1;
        .top {
          border: 1px solid #eaeaea;
          padding: 10px;
          height: 70px;
          background: #f2f2f7;
          p {
            line-height: 25px;
            color: #666;
            span {
              color: #333;
              font-weight: bolder;
              margin-right: 20px;
            }
          }
        }
        .bottom {
          margin-top: 10px;
          border: 1px solid #eaeaea;
          position: relative;
          .add {
            background: #f9f9f9;
            line-height: 30px;
            color: #248af7;
            padding-left: 10px;
            font-size: 14px;
            i {
              font-size: 14px;
              font-weight: bolder;
            }
          }
          .table {
            width: 100%;
            .but1 {
              color: #007aff;
              border: 1px solid #a3d0fd;
              width: 60px;
              display: inline-block;
              text-align: center;
              border-radius: 4px;
              background: #e6f1fc;
              cursor: pointer;
            }
            .but2 {
              color: #c7c7cc;
              border: 1px solid #c7c7cc;
              width: 60px;
              display: inline-block;
              text-align: center;
              border-radius: 4px;
              background: white;
              cursor: pointer;
            }
            .but3 {
              color: #007aff;
              border: 1px solid #a3d0fd;
              width: 80px;
              display: inline-block;
              text-align: center;
              border-radius: 4px;
              background: #e6f1fc;
              cursor: pointer;
            }
            .buts {
              color: #007aff;
              border: 1px solid #007aff;
              padding: 2px 10px;
              border-radius: 10px;
              cursor: pointer;
            }
            .sure {
              background: #007aff;
              color: white;
            }
          }
        }
      }
      .right {
        border: 1px solid #eaeaea;
        width: 250px;
        margin-left: 10px;
        padding: 10px;
        position: relative;
        background: #f2f2f7;
        p {
          line-height: 25px;
          padding-right: 20px;
          > span {
            display: inline-block;
            width: 100px;
            text-align: right;
          }
          > label {
            float: right;
          }
        }
        .more {
          position: absolute;
          left: 10px;
          bottom: 10px;
          color: #007aff;
          cursor: pointer;
          i {
            font-weight: bolder;
          }
        }
      }
    }
  }
  .but {
    margin-top: 20px;
    text-align: center;
    .save {
      background: #e6f1fc;
      color: #1989fa;
      border: 1px solid #a3d0fd;
      width: 150px;
    }
  }
  .darkBox {
    width: 100%;
    height: 100%;
    position: fixed;
    left: 0;
    top: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 100;
    .main {
      width: 70%;
      height: 600px;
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
          font-size: 18px;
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
      .sure {
        background: #3f51b5;
        color: white;
        position: absolute;
        bottom: 10px;
        right: 10px;
      }
      .analyse {
        .analyse_top {
          > p {
            line-height: 25px;
            label {
              color: #fb6e60;
              margin: 0 20px;
            }
          }
        }
        .analyse_bottom {
          margin-top: 20px;
        }
      }
      .bidding {
        .bidding_top {
          > p {
            line-height: 25px;
            label {
              margin: 0 20px;
              color: #333;
              font-weight: bolder;
            }
          }
        }
        .bidding_bottom {
          margin-top: 20px;
        }
      }
    }
    .mains {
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

        > span {
          font-size: 18px;
          font-weight: bolder;
        }

        .close {
          font-size: 18px;
          float: right;
          margin: 11px 5px;
          color: #bfbfbf;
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
        .lefts {
          width: 200px;
          height: 100%;
          float: left;
          border: 1px solid #eaeaea;
          background: #f4f4f4;
          padding: 10px;
          p {
            line-height: 30px;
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
      .pagings {
        bottom: 0;
      }
    }
  }
  .yes {
    color: #34c758;
    font-size: 20px;
  }
  .no {
    color: white;
    font-size: 20px;
  }
}
</style>

<style lang="less">
.offerDetail .el-table td {
  border-bottom: none !important;
}
.offerDetail .el-table th {
  background: #f2f2f7;
}
</style>