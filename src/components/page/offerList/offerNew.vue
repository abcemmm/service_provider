<template>
  <div class="offerNew" @click="listFlag = false">
    <div class="head">
      <i class="el-icon-back" @click="back"></i>
      <b>询价单制作</b>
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
            class="long"
            v-if="flag1 == false"
            :title="enquiry_name"
            v-bind:class="enquiry_name == '' ? 'bbb' : ''"
            style="cursor: pointer;"
            @click="point1"
          >{{enquiry_name == '' ? '— —' : enquiry_name}}</span>
          <el-input size="mini" style="width:300px" v-model="enquiry_name" v-else @blur="blur1" ref="enquiry_name"></el-input>
        </p>
        <P class="lh25">
          <span class="ib">需送货时间</span>
          <span class="ib">备注</span>
        </P>
        <p class="lh30">
          <span
            v-bind:class="delivery_date == null ? 'bbb' : ''"
            v-if="flag4 == false"
            style="cursor: pointer;width:150px;display:inline-block"
            @click="point4"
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
            class="short"
            v-bind:class="remark == '' ? 'bbb' : ''"
            v-if="flag5 == false"
            :title="remark"
            style="cursor: pointer;"
            @click="point5"
          >{{remark == '' ? '— —' : remark}}</span>
          <el-input size="mini" style="width:150px" v-model="remark" v-else @blur="blur5" ref="remark"></el-input>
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
              @click="prioritys"
            >{{priority == 3 ? 'High' : priority == 2 ? 'Middle' : 'Low'}}</span>
          </span>
          <span
            class="min"
            v-bind:class="area == '' ? 'bbb' : ''"
            v-if="flag9 == false"
            style="cursor: pointer;"
            @click="point9"
          >{{showArea(area)}}</span>
          <el-select size="mini" style="width:100px" v-model="area" v-else @change="blur9" ref="area" >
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
            @click="point2"
          >{{showUser(enquiry_user)}}</span>
          <el-select size="mini" style="width:150px" v-model="enquiry_user" v-else ref="enquiry_user" multiple filterable @change="blur2">
            <el-option v-for="item in options" :key="item.admin_id" :label="item.username" :value="item.username"></el-option>
          </el-select>
          <span
            class="min bbb"
            v-if="flag10 == false"
            style="cursor: pointer;"
            :title="enquiry_sale"
            @click="point10"
          >{{enquiry_sale == '' ? '— —' : enquiry_sale}}</span>
          <el-select size="mini" style="width:100px" v-model="sale_id" v-else ref="sale_id" filterable @change="blur10">
            <el-option v-for="item in options" :key="item.admin_id" :label="item.username" :value="item.admin_id"></el-option>
          </el-select> -->
        </p>
        <P class="lh25">
          <el-checkbox v-model="is_supplies_see" v-show="false">供应商可查看客户信息</el-checkbox>
          <span style="display:inline-block;"></span>
        </P>
        <p class="lh30">
          <span>客户名称：</span>
          <label
            class="short"
            v-bind:class="customer_name == '' ? 'bbb' : ''"
            v-if="flag6 == false"
            :title="customer_name"
            style="cursor: pointer;"
            @click="point6"
          >{{customer_name == '' ? '— —' : customer_name}}</label>
          <el-input size="mini" style="width:150px" v-model="customer_name" v-else @blur="blur6" ref="customer_name"></el-input>
          <span>送货地址：</span>
          <label
            class="short"
            v-bind:class="delivery_address == '' ? 'bbb' : ''"
            v-if="flag7 == false"
            :title="delivery_address"
            style="cursor: pointer;"
            @click="point7"
          >{{delivery_address == '' ? '— —' : delivery_address}}</label>
          <el-input size="mini" style="width:150px" v-model="delivery_address" v-else @blur="blur7" ref="delivery_address"></el-input>
        </p>
      </div>
      <div class="right">
        <p class="lh25">
          <span style="margin-right:20px;">报价期限</span>
          <!-- <el-checkbox>询价期限内，供应商可更新报价内容</el-checkbox> -->
        </p>
        <p class="lh30">
          <span class="blue">推送时间 ~</span>
          <span
            v-bind:class="deadline == null ? 'bbb' : ''"
            v-if="flag3 == false"
            style="cursor: pointer;margin-left:20px;"
            @click="point3"
          >{{timestampToTime2(deadline)}}</span>
          <el-date-picker
            v-model="deadline"
            type="datetime"
            v-else
            ref="deadline"
            style="width:200px"
            size="mini"
            @change="blur3"
            :picker-options="pickerOptions"
            placeholder="选择日期">
          </el-date-picker>
        </p>
        <P class="lh25">
          <span class="ib">联系电话</span>
          <span class="ib">附件</span>
        </P>
        <p class="lh30">
          <span
            v-bind:class="phone == '' ? 'bbb' : ''"
            v-if="flag8 == false"
            style="cursor: pointer;width:150px;display:inline-block"
            @click="point8"
          >{{phone == '' ? '— —' : phone}}</span>
          <el-input size="mini" style="width:150px" v-model="phone" v-else @blur="blur8" ref="phone"></el-input>
          <input type="file" ref="fileId" @change="getFile" multiple />
        </p>
      </div>
    </div>
    <div class="form">
      <h3>选择供应商</h3>
      <div class="add">
        <div v-if="addflag == 0" @click="addgood" style="cursor: pointer;float:left">
          <i class="el-icon-circle-plus-outline"></i> 添加询价商品
        </div>
        <div v-if="addflag == 1" style="position:relative">
          <!-- <el-select
            v-model="keyword"
            filterable
            remote
            @change="chooseGood"
            size="mini"
            style="width:300px"
            reserve-keyword
            placeholder="请输入关键词"
            :remote-method="remoteMethod"
            :loading="loading"
          >
            <el-option
              v-for="item in option"
              :key="item.goods_id"
              :label="item.goods_name"
              :value="item.goods_id"
            ></el-option>
          </el-select> -->
          <el-input size="mini" style="width:300px" v-model="good.goods_name" placeholder="请输入商品名称" @keyup.native="findGoods($event)"></el-input>
          <span
            class="iconfont icon-RectangleCopy1"
            style="color:#FF9502;font-size:24px;cursor: pointer;vertical-align:middle"
            @click="showGood"
          ></span>
          <!-- <span class="iconfont icon-RectangleCopy2" style="color:#FF9502;font-size:24px;cursor: pointer;vertical-align:middle"></span> -->
          <el-button size="mini" type="primary" round @click="addGood">确定</el-button>
          <el-button size="mini" round @click="pauseGood">取消</el-button>
          <div class="goodlist" v-if="listFlag">
            <ul>
              <li v-for="(item,index) in returnGood" :title="item.goods_name" :key="item.index" @click="pointGood(item)" v-bind:class="index == now1 ? 'active' : ''">{{item.goods_name}}</li>
            </ul>
          </div>
        </div>
        <!-- <div v-if="addflag == 0" @click="addsupplier" style="cursor: pointer;float:left;margin-left:20px;">
          <i class="el-icon-circle-plus-outline"></i> 批量绑定供应商
        </div> -->
        <div v-if="addflag == 2" style="position:relative">
          <el-select
              v-model="supplier_id"
              filterable
              remote
              size="mini"
              @change="changeSupplier"
              style="width:300px"
              reserve-keyword
              placeholder="请输入供应商"
              :remote-method="remoteMethod"
              :loading="loading">
              <el-option
                v-for="item in option"
                :key="item.supplier_id"
                :label="item.full_name"
                :value="item.supplier_id">
              </el-option>
            </el-select>
            <div class="supplier_one" v-for="(item,index) in supplierlist" :key="index">
              <span @click="delone(item)">×</span>
              {{item.full_name}}
            </div>
            <el-button size="mini" type="primary" round @click="addSupplier">确定</el-button>
            <el-button size="mini" round @click="pauseSupplier">取消</el-button>
        </div>
      </div>
      <el-table :data="tableData" style="width: 100%" highlight-current-row @row-click="handleChange" @header-click='empty' class="tb-edit" ref="singleTable" stripe @selection-change="handleChanges" :header-cell-class-name="must"> 
        <el-table-column
          type="selection"
          width="55">
        </el-table-column>
        <el-table-column prop="goods_name" label width="40">
          <template slot-scope="scope">
            <el-popover placement="right" width="50" trigger="hover">
              <el-button type="text" @click="del(scope.row)">删除</el-button>
              <i class="el-icon-more" slot="reference"></i>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column prop="goods_name" label="商品名称" min-width="200" show-overflow-tooltip>
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.goods_name"></el-input>
            <span>{{scope.row.goods_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label=" " width="120">
          <template slot-scope="scope">
            <span
              class="iconfont icon-RectangleCopy1"
              style="color:#FF9502;font-size:24px;cursor: pointer;vertical-align:middle"
              @click.stop="showGood"
            ></span>
            <span
              class="iconfont icon-RectangleCopy2"
              style="color:#FF9502;font-size:24px;cursor: pointer;vertical-align:middle"
              @click.stop="analyse(scope.row)"
            ></span>
            <span
              class="iconfont icon-RectangleCopy"
              style="color:#FF9502;font-size:24px;cursor: pointer;vertical-align:middle"
              @click.stop="log(scope.row)"
            ></span>
          </template>
        </el-table-column>
        <!-- <el-table-column prop="address" label="军网品类"></el-table-column>
        <el-table-column prop="address" label="申合信品类"></el-table-column>-->
        <el-table-column prop="cate_name" label="分类" width="100" show-overflow-tooltip>
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.cate_name"></el-input>
            <span>{{scope.row.cate_name}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="brand" label="品牌" width="100" show-overflow-tooltip>
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.brand"></el-input>
            <span>{{scope.row.brand}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="model" label="型号" width="100" show-overflow-tooltip>
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.model"></el-input>
            <span>{{scope.row.model}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="num" label="数量" width="100">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.num" @blur="budget1(scope.row)"></el-input>
            <span>{{scope.row.num == '' ? '— —' : scope.row.num}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="unit" label="单位" width="100">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.unit"></el-input>
            <span>{{scope.row.unit}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="unit" label="规格" width="100">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.spec"></el-input>
            <span>{{scope.row.spec  == '' ? '— —' : scope.row.spec}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="unit" label="备注" width="100">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.remark"></el-input>
            <span>{{scope.row.remark == '' ? '— —' : scope.row.remark}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="unit" label="图片" width="100">
          <template slot-scope="scope">
            <i class="el-icon-view" style="color:#FF9502;font-size:16px;cursor: pointer;vertical-align:middle" v-show="scope.row.image != ''" @click.stop="showPic(scope.row)"></i>
            <i class="el-icon-upload2" style="color:#FF9502;font-size:16px;cursor: pointer;vertical-align:middle" @click.stop="pic(scope.row)"></i>
          </template>
        </el-table-column>
        <el-table-column prop="budget_price" label="预算单价" width="150">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.budget_price" @blur="budget2(scope.row)"></el-input>
            <span>{{scope.row.budget_price == '' ? '— —' : scope.row.budget_price}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="budget_count" label="预算总价" width="150">
          <template slot-scope="scope">
            <el-input size="mini" v-model="scope.row.budget_count" @blur="budget3(scope.row)"></el-input>
            <span>{{scope.row.budget_count == '' ? '— —' : scope.row.budget_count}}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column prop="address" label="产品描述"></el-table-column> -->
        <!-- <el-table-column prop="address" label="支付方式"></el-table-column> -->
        <!-- <el-table-column prop="address" label="付款时间"></el-table-column> -->
        <!-- <el-table-column prop="supplier_id" label="供应商" min-width="300">
          <template slot-scope="scope">
            <span v-if="scope.row.supplier_id.length == 0" class="supplier_one">添加供应商</span>
            <div class="supplier_one" v-for="(item,index) in scope.row.supplier_id" :key="index">
              <span @click.stop="delSupplier(item,scope.row)">×</span>
              {{item.full_name}}
            </div>
            <el-select
              v-model="keyword"
              filterable
              remote
              @change="chooseSupplier"
              @focus="getSupplier(scope.row)"
              size="mini"
              style="width:300px"
              reserve-keyword
              placeholder="请输入供应商"
              :remote-method="remoteMethod"
              :loading="loading">
              <el-option
                v-for="item in option"
                :key="item.supplier_id"
                :label="item.full_name"
                :value="item.supplier_id">
              </el-option>
            </el-select>
          </template>
        </el-table-column> -->
        <!-- <el-table-column label=" " fixed="right" width="80">
          <template slot-scope="scope">
            <span
              class="iconfont icon-RectangleCopy1"
              style="color:#FF9502;font-size:24px;cursor: pointer;vertical-align:middle"
              @click.stop="showSupplier(scope.row)"
            ></span>
            <span
              v-if="scope.row.goods_id == null || scope.row.goods_id == 0 ? false : true"
              class="iconfont icon-RectangleCopy"
              style="color:#FF9502;font-size:24px;cursor: pointer;vertical-align:middle"
              @click.stop="recommend(scope.row)"
            ></span>
            <span
              v-else
              class="iconfont icon-RectangleCopy"
              style="color:#888;font-size:24px;cursor: pointer;vertical-align:middle"
            ></span>
          </template>
        </el-table-column> -->
      </el-table>
    </div>
    <div class="but">
      <el-button size="medium" type="primary" @click="save" class="save">保存询价单</el-button>
      <!-- <el-button size="medium" type="primary" @click="saves" class="save">推送询价单</el-button> -->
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
          :max-height="400"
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
            <p>商品名称：
              <span style="color:#333;font-weight:bolder">{{good_name}}</span>
            </p>
            <p>
              <!-- <span>京东实时价格</span>
              <label>
                <span>￥</span>
                {{jd_price}}
              </label> -->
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
              <el-table-column prop="purchase_num" label="采购单号"></el-table-column>
              <el-table-column prop="add_date" label="采购时间">
                <template slot-scope="scope">
                  <span>{{timestampToTime2(scope.row.add_date)}}</span>
                </template>
              </el-table-column>
              <el-table-column prop="full_name" label="供应商"></el-table-column>
              <el-table-column prop="count" label="总价"></el-table-column>
              <el-table-column prop="num" label="数量"></el-table-column>
              <el-table-column prop="price" label="单价"></el-table-column>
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
          <i class="el-icon-refresh right"></i>
        </div>
        <div class="analyse">
          <div class="analyse_bottom">
            <el-table :data="tableData4" :max-height="410" style="width: 100%">
              <el-table-column prop="goods_name" label="商品名称" show-overflow-tooltip></el-table-column>
              <el-table-column prop="price" label="单价" width="150"></el-table-column>
              <el-table-column prop="num" label="数量" width="100"></el-table-column>
              <el-table-column prop="count" label="总金额" width="150"></el-table-column>
              <el-table-column prop="supplier_name" label="供应商名称" width="200" show-overflow-tooltip></el-table-column>
              <el-table-column prop="adoption_date" label="报价时间" width="150">
                <template slot-scope="scope">
                  <span>{{timestampToTime2(scope.row.adoption_date)}}</span>
                </template>
              </el-table-column>
            </el-table>
            <div class="pagings">
              <el-pagination
                @size-change="handleSizeChangess"
                @current-change="handleCurrentChangess"
                :current-page="currentPagess"
                :page-sizes="[20,50,100]"
                :page-size="pagesizess"
                layout="total, sizes, prev, pager, next, jumper"
                :total="totalss"
              ></el-pagination>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="darkBox" v-if="darkflag">
      <div class="mains">
        <div class="top">
          <span>检索商品</span>
          <i class="el-icon-circle-close close" @click="darkflag = false"></i>
          <i class="el-icon-refresh close" @click="reset"></i>
          <el-input
            size="mini"
            placeholder="关键字"
            class="width150"
            @keyup.enter.native="search"
            v-model="keyword"
          ></el-input>
          <el-input
            size="mini"
            placeholder="sku"
            class="width150"
            v-model="sku"
            @keyup.enter.native="search"
          ></el-input>
        </div>
        <div class="middle">
          <div class="left">
            <el-input
              size="mini"
              class="search1"
              style="width:185px;"
              placeholder="输入关键字进行过滤"
              v-model="filterText"
            >
              <i slot="prefix" class="el-input__icon el-icon-search"></i>
            </el-input>
            <el-tree
              :data="type"
              :props="defaultPropss"
              @node-click="handleNodeClicks"
              node-key="id"
              :default-expanded-keys="[1]"
              :accordion="true"
              :filter-node-method="filterNode"
              ref="tree2"
              v-bind:style="{ height: 450 + 'px' }"
              class="trees"
            ></el-tree>
          </div>
          <div class="right">
            <el-table
              :data="tableDatas"
              v-loading="loading"
              :max-height="485"
              style="width: 100%"
              ref="multipleTable"
              @selection-change="handleSelectionChanges"
              size="mini"
            >
              <el-table-column type="selection" width="55" :selectable="disableCheckbox"></el-table-column>
              <el-table-column
                prop="type"
                label="类型"
                align="center"
                width="80"
                :formatter="formatState"
              ></el-table-column>
              <el-table-column label="商品编号" align="center" width="90">
                <template slot-scope="scope">
                  <!-- <el-button
                                        size="mini"
                                        type="text"
                                        @click="checkGood(scope.row)"
                                        :disabled="is_admin == 1 ? false : scope.row.company_id == companyId ? false : true"
                  >{{ scope.row.sku }}</el-button>-->
                  <span>{{scope.row.sku}}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="cate_name"
                label="分类"
                :show-overflow-tooltip="true"
                align="center"
                width="140"
              ></el-table-column>
              <el-table-column
                prop="goods_name"
                label="名称"
                :show-overflow-tooltip="true"
                width="400"
              ></el-table-column>
              <el-table-column prop="unit" label="单位" align="center" width="50"></el-table-column>
              <el-table-column prop="shop_price" label="售价" align="center" width="100">
                <template slot-scope="scope">
                  <span style="color:#FF9900;">{{fixed(scope.row.shop_price * 1)}}</span>
                </template>
              </el-table-column>
              <el-table-column prop="cost_price" label="进价" align="center" width="100">
                <template slot-scope="scope">
                  <span style="color:#FF9900;">{{fixed(scope.row.cost_price * 1)}}</span>
                </template>
              </el-table-column>
              <el-table-column prop="sales_num" label="销售数量" align="center" width="80"></el-table-column>
              <el-table-column prop="sales_count" label="销售次数" align="center" width="80"></el-table-column>
              <el-table-column prop="stock" label="库存" align="center" width="70"></el-table-column>
            </el-table>
            <div class="pagings">
              <el-pagination
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
                :current-page="currentPage"
                :page-sizes="[20,50,100]"
                :page-size="pagesize"
                layout="total, sizes, prev, pager, next, jumper"
                :total="total"
              ></el-pagination>
            </div>
          </div>
        </div>
        <div class="bottom">
          <el-button size="mini" type="primary" @click="sureadd" class="sure">确认选择</el-button>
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
            <el-input placeholder="请输入内容" v-model="name" class="input-with-select" size="mini" >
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
              ref="multipleTable"
              @selection-change="handleSelectionChangess"
              size="mini"
            >
              <el-table-column type="selection" width="55"></el-table-column>
              <el-table-column
                property="short_name"
                width="150"
                :show-overflow-tooltip="true"
                label="供应商简称">
              </el-table-column>
              <el-table-column
                property="full_name"
                label="供应商全称"
                :show-overflow-tooltip="true"
                width="200">
              </el-table-column>
              <el-table-column
                property="type"
                label="类型"
                width="100">
              </el-table-column>
              <el-table-column
                property="contact"
                label="联系人"
                width="150">
              </el-table-column>
              <el-table-column
                property="address"
                label="地址"
                :show-overflow-tooltip="true"
                width="200">
              </el-table-column>
              <el-table-column
                property="cate_name"
                label="分类名称"
                :show-overflow-tooltip="true"
                width="200">
              </el-table-column>
              <el-table-column
                property="main_brand"
                label="主营范围"
                :show-overflow-tooltip="true"
                width="250">
              </el-table-column>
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
    <form id="form" style="display:none">
      <input type="file" name="file[]" ref="pic" @change="upload_pic">
    </form>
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
      multipleSelection: [],
      multipleSelect: [],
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
      area:'',
      flag9: false,
      addflag: 0,
      keyword: "",
      option: [],
      loading: false,
      good: {
        goods_name: "",
        cate_name: "",
        brand: "",
        model: "",
        num: "",
        unit: "",
        budget_price: "",
        budget_count: "",
        goods_id: "",
        supplier_id: [],
        spec:"",
        remark:'',
        image:""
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
      tableDatas: [],
      type: [],
      darkflag: false,
      defaultPropss: {
        children: "children",
        label: "cate_name"
      },
      multipleSelections: [],
      total: 0,
      pagesize: 20,
      currentPage: 1,
      filterText: "",
      supplierflag:false,
      tableDatass:[],
      multipleSelectionss:[],
      totals: 0,
      pagesizes: 20,
      currentPages: 1,
      name:"",
      region:'full_name',
      suppliers_type:'',
      currentRow:null,
      returnGood:[],
      listFlag:false,
      options:[],
      pickerOptions: { // 限制收货时间不让选择今天以前的
      　　disabledDate(time) {
      　　　　return time.getTime() < Date.now() - 24 * 60 * 60 * 1000
      　　}
      },
      supplierlist:[],
      supplier_id:'',
      enquiry_sale:'',
      sale_id:'',
      flag10:false,
      tableData4:[],
      currentPagess:1,
      pagesizess:20,
      totalss:0,
      goods_id:''
    };
  },
  computed: {
    baseUrls() {
      return this.$store.state.baseUrls;
    }
  },
  watch: {
    filterText(val) {
      this.$refs.tree2.filter(val);
    }
  },
  methods: {
    pic(row){
      this.choose_good = row
      this.$refs.pic.click()
    },
    upload_pic(){
      var form = document.getElementById("form");
      var fd = new FormData(form);
      this.$posts('api/service/inquiry/uploads/img',fd)
          .then((res) => {
            this.choose_good.image = res.data.path[0]
          })
    },
    showPic(row){
      window.open(row.image)
    },
    must(obj) {
      if(obj.columnIndex == 2 || obj.columnIndex == 4 || obj.columnIndex == 5 || obj.columnIndex == 6 || obj.columnIndex == 7 || obj.columnIndex == 8) {
        return 'must';
      }
    },
    findGoods(e){
			e = e || event
			if(e.keyCode==38||e.keyCode==40)return;
			var good = {
				goods_name:this.good.goods_name,
				type:'goods'
			}
			this.$post('/goods-keyword',this.encode(good))
				.then((res) => {
					if(res.success == 'true'){
						this.returnGood = res.result
						this.listFlag = true
					}else{
						this.returnGood = []
					}
				})
    },
    pointGood(row){
      this.$fetch("/goods-basic-query/" + row.goods_id).then(res => {
        if (res.success == "true") {
          this.good.goods_name = res.result.full_name;
          this.good.cate_name = res.result.cate_name;
          this.good.brand = res.result.brand_name;
          this.good.model = res.result.model;
          this.good.num = "";
          this.good.unit = res.result.unit;
          this.good.budget_price = "";
          this.good.budget_count = "";
          this.good.goods_id = res.result.goods_id;
          this.good.supplier_id = [];
          this.good.spec = ''
          this.good.remark = ''
          this.good.image = ''
        } else {
        }
      });
    },
    handleChange(val) {
    },
    empty(){
      var that = this
      setTimeout(function(){
        that.$refs.singleTable.setCurrentRow();
      },100)
    },
    addgood(){
      this.addflag = 1
      this.good.goods_name = '';
      this.good.cate_name = '';
      this.good.brand = '';
      this.good.model = '';
      this.good.num = "";
      this.good.unit = '';
      this.good.spec = ''
      this.good.remark = ''
      this.good.budget_price = "";
      this.good.budget_count = "";
      this.good.goods_id = null;
      this.good.supplier_id = [];
    },
    addsupplier(){
      this.addflag = 2
      this.supplierlist = []
    },
    close(){
      this.flag1 = false
      this.flag2 = false
      this.flag3 = false
      this.flag4 = false
      this.flag5 = false
      this.flag6 = false
      this.flag7 = false
      this.flag8 = false
      this.flag9 = false
      this.flag10 = false
    },
    getFile() {
      //获取file内容
      let files = this.$refs.fileId.files[0];
      this.annex_list = files;
    },
    showGood() {
      this.darkflag = true;
      this.addflag = 0;
      this.keyword = "";
    },
    search() {
      this.currentPage = 1;
      var goods = {
        num: 1,
        count: 20,
        name: this.keyword,
        sku: this.sku,
        cate_id: this.cate_id
      };
      this.$post("/goods-list", this.encode(goods)).then(res => {
        if (res.success == "true") {
          this.tableDatas = res.result.info;
          this.total = res.result.count;
        } else {
          this.$notify({
            title: "提示",
            message: res.message,
            type: "warning"
          });
          this.tableDatas = [];
          this.total = 0;
        }
      });
    },
    reset() {
      this.currentPage = 1;
      this.cate_id = "";
      this.sku = "";
      this.keyword = "";
      var goods = {
        num: 1,
        count: 20,
        name: this.keyword,
        sku: this.sku
      };
      this.$post("/goods-list", this.encode(goods)).then(res => {
        if (res.success == "true") {
          this.tableDatas = res.result.info;
          this.total = res.result.count;
        } else {
          this.$notify({
            title: "提示",
            message: res.message,
            type: "warning"
          });
          this.tableDatas = [];
          this.total = 0;
        }
      });
    },
    handleNodeClicks(data) {
      this.currentPage = 1;
      this.sku = "";
      this.keyword = "";
      this.cate_id = data.cate_id;
      var goods = {
        cate_id: this.cate_id,
        num: 1,
        count: 20,
        name: this.keyword,
        sku: this.sku
      };
      this.$post("/goods-list", this.encode(goods)).then(res => {
        if (res.success == "true") {
          this.tableDatas = res.result.info;
          this.total = res.result.count;
        } else {
          this.$notify({
            title: "提示",
            message: res.message,
            type: "warning"
          });
          this.tableDatas = [];
          this.total = 0;
        }
      });
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.cate_name.indexOf(value) !== -1;
    },
    handleSelectionChanges(val) {
      this.multipleSelections = val;
    },
    handleSelectionChangess(val) {
      this.multipleSelectionss = val;
    },
    disableCheckbox(row, rowIndex) {
      if (row.type == "mother") {
        return false;
      } else {
        return true;
      }
    },
    formatState: function(row, column, cellValue) {
      if (cellValue === "mother") {
        return "母商品";
      } else if (cellValue === "child") {
        return "子商品";
      } else if (cellValue === "single") {
        return "单一商品";
      }
    },
    handleSizeChange(val) {
      this.pagesize = val;
      this.currentPage = 1;
      var goods = {
        cate_id: this.cate_id,
        num: this.currentPage,
        count: this.pagesize,
        sku: this.sku,
        cate_id: this.cate_id
      };
      this.$post("/goods-list", this.encode(goods)).then(res => {
        if (res.success == "true") {
          this.tableDatas = res.result.info;
          this.total = res.result.count;
        } else {
          this.$notify({
            title: "提示",
            message: res.message,
            type: "warning"
          });
          this.tableDatas = [];
        }
      });
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      var goods = {
        cate_id: this.cate_id,
        num: this.currentPage,
        count: this.pagesize,
        sku: this.sku,
        cate_id: this.cate_id
      };
      this.$post("/goods-list", this.encode(goods)).then(res => {
        if (res.success == "true") {
          this.tableDatas = res.result.info;
          this.total = res.result.count;
        } else {
          this.$notify({
            title: "提示",
            message: res.message,
            type: "warning"
          });
          this.tableDatas = [];
        }
      });
    },
    sureadd() {
      if (this.multipleSelections.length == 0) {
        this.$notify.error({
          title: "提示",
          message: "请选择商品"
        });
      } else {
        for (var i = 0; i < this.tableData.length; i++) {
          for (var j = 0; j < this.multipleSelections.length; j++) {
            if (
              this.tableData[i].goods_id == this.multipleSelections[j].goods_id
            ) {
              this.$notify.error({
                title: "提示",
                message: "编号" + this.multipleSelections[j].sku + "已添加"
              });
              return;
            }
          }
        }
        for (var i = 0; i < this.multipleSelections.length; i++) {
          var obj = {
            goods_name: this.multipleSelections[i].goods_name,
            cate_name: this.multipleSelections[i].cate_name,
            brand: this.multipleSelections[i].brand_name,
            model: this.multipleSelections[i].model,
            num: "",
            unit: this.multipleSelections[i].unit,
            budget_price: "",
            budget_count: "",
            goods_id: this.multipleSelections[i].goods_id,
            supplier_id: [],
            spec:'',
            remark:"",
            image:''
          };
          this.tableData.push(obj);
        }
        this.$notify({
          title: "成功",
          message: "添加成功",
          type: "success"
        });
        // this.darkflag = false
      }
    },
    showSupplier(row){
      this.choose_good = row;
      this.supplierflag = true
      var find = {
				name:this.name,
				num:1,
				count:20,
				type:this.region,
				register_source:1,
				query_type:1,
				suppliers_type:this.suppliers_type			
			}
			this.$post('/supplier-list',this.encode(find))
        .then((res) => {
					if(res.success == 'true'){
						this.tableDatass = res.result.info,
						this.totals = res.result.sum
					}else{
						this.tableDatass = []
						this.totals = 0
					}
        })
    },
    handleSizeChanges(val) {
      this.pagesizes = val;
      this.currentPages = 1;
      var find = {
				name:this.name,
				num:this.currentPages,
				count:this.pagesizes,
				type:this.region,
				register_source:1,
				query_type:1,
				suppliers_type:this.suppliers_type			
			}
			this.$post('/supplier-list',this.encode(find))
        .then((res) => {
					if(res.success == 'true'){
						this.tableDatass = res.result.info,
						this.totals = res.result.sum
					}else{
						this.tableDatass = []
						this.totals = 0
					}
        })
    },
    handleCurrentChanges(val) {
      this.currentPages = val;
      var find = {
				name:this.name,
				num:this.currentPages,
				count:this.pagesizes,
				type:this.region,
				register_source:1,
				query_type:1,
				suppliers_type:this.suppliers_type			
			}
			this.$post('/supplier-list',this.encode(find))
        .then((res) => {
					if(res.success == 'true'){
						this.tableDatass = res.result.info,
						this.totals = res.result.sum
					}else{
						this.tableDatass = []
						this.totals = 0
					}
        })
    },
    resets(){
      this.name = ''
      this.currentPages = 1
      this.region = 'full_name'
      this.suppliers_type = ''
      var find = {
				name:this.name,
				num:this.currentPages,
				count:this.pagesizes,
				type:this.region,
				register_source:1,
				query_type:1,
				suppliers_type:this.suppliers_type			
			}
			this.$post('/supplier-list',this.encode(find))
        .then((res) => {
					if(res.success == 'true'){
						this.tableDatass = res.result.info,
						this.totals = res.result.sum
					}else{
						this.tableDatass = []
						this.totals = 0
					}
        })
    },
    find(){
      this.currentPages = 1
      var find = {
				name:this.name,
				num:this.currentPages,
				count:this.pagesizes,
				type:this.region,
				register_source:1,
				query_type:1,
				suppliers_type:this.suppliers_type			
			}
			this.$post('/supplier-list',this.encode(find))
        .then((res) => {
					if(res.success == 'true'){
						this.tableDatass = res.result.info,
						this.totals = res.result.sum
					}else{
						this.tableDatass = []
						this.totals = 0
					}
        })
    },
    sureadds(){
      if (this.multipleSelectionss.length == 0) {
        this.$notify.error({
          title: "提示",
          message: "请选择供应商"
        });
      } else {
        for (var i = 0; i < this.multipleSelectionss.length; i++) {
          var supplier = {};
          (supplier.full_name = this.multipleSelectionss[i].full_name),
            (supplier.supplier_id = this.multipleSelectionss[i].supplier_id);
          this.choose_good.supplier_id.push(supplier);
        }
        this.supplierflag = false;
      }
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
      this.close()
      this.flag1 = true;
      var that = this
      setTimeout(function(){
        that.$refs.enquiry_name.focus()
      },100)
    },
    blur1() {
      this.close()
      this.flag1 = false;
    },
    // 询价单人员
    point2() {
      this.close()
      this.flag2 = true;
      var that = this
      setTimeout(function(){
        that.$refs.enquiry_user.focus()
      },100)
    },
    blur2() {
      this.close()
      this.flag2 = false;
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
      this.close()
      this.flag3 = true;
      var that = this
      setTimeout(function(){
        that.$refs.deadline.focus()
      },100)
    },
    blur3() {
      this.close()
      this.flag3 = false;
    },
    // 送货时间
    point4() {
      this.close()
      this.flag4 = true;
      var that = this
      setTimeout(function(){
        that.$refs.delivery_date.focus()
      },100)
    },
    blur4() {
      this.close()
      this.flag4 = false;
    },
    // 备注
    point5() {
      this.close()
      this.flag5 = true;
      var that = this
      setTimeout(function(){
        that.$refs.remark.focus()
      },100)
    },
    blur5() {
      this.close()
      this.flag5 = false;
    },
    // 客户名称
    point6() {
      this.close()
      this.flag6 = true;
      var that = this
      setTimeout(function(){
        that.$refs.customer_name.focus()
      },100)
    },
    blur6() {
      this.close()
      this.flag6 = false;
    },
    // 送货地址
    point7() {
      this.close()
      this.flag7 = true;
      var that = this
      setTimeout(function(){
        that.$refs.delivery_address.focus()
      },100)
    },
    blur7() {
      this.close()
      this.flag7 = false;
    },
    // 电话
    point8() {
      this.close()
      this.flag8 = true;
      var that = this
      setTimeout(function(){
        that.$refs.phone.focus()
      },100)
    },
    blur8() {
      this.close()
      this.flag8 = false;
    },
    // 电话
    point9() {
      this.close()
      this.flag9 = true;
      var that = this
      setTimeout(function(){
        that.$refs.area.focus()
      },100)
    },
    blur9() {
      this.close()
      this.flag9 = false;
    },
    showArea(row){
      if(row == ''){
        return '— —'
      }else if(row == 1){
        return '东部'
      }else if(row == 2){
        return '西部'
      }else if(row == 3){
        return '南部'
      }else if(row == 4){
        return '北部'
      }else if(row == 5){
        return '中部'
      }else if(row == 6){
        return '北京'
      }
    },
    showUser(row){
      if(row == ''){
        return '— —'
      }else{
        var user = row.join(',')
        return user
      }
    },
    // 价格分析
    analyse(row) {
      this.analyseflag = true;
      this.good_name = row.goods_name;
      this.$fetchs(
        "api/service/inquiry/enquiries/items/analysis/" + row.goods_id
      ).then(res => {
        this.jd_price = res.data.jd_price;
        this.last_price = res.data.last_price;
        this.average_price = res.data.average_price;
        this.pirce_change = res.data.pirce_change;
        this.tableData3 = res.data.purchase;
      });
    },
    log(row) {
      this.logflag = true;
      this.goods_id = row.goods_id
      var query = {
        goods_id:row.goods_id,
        page:this.currentPagess,
        num:this.pagesizess,
        is_adoption:2
      }
      this.$fetchs(
        "api/service/inquiry/quotes/items?"+this.encode(query)
      ).then(res => {
        this.tableData4 = res.data.data
        this.totalss = res.data.meta.pagination.total;
      });
    },
    handleSizeChangess(val){
      this.pagesizess = val
      this.currentPagess = 1
      var query = {
        goods_id:this.goods_id,
        page:this.currentPagess,
        num:this.pagesizess,
        is_adoption:2
      }
      this.$fetchs(
        "api/service/inquiry/quotes/items?"+this.encode(query)
      ).then(res => {
        this.tableData4 = res.data.data
        this.totalss = res.data.meta.pagination.total;
      });
    },
    handleCurrentChangess(val){
      this.currentPagess = val
      var query = {
        goods_id:this.goods_id,
        page:this.currentPagess,
        num:this.pagesizess,
        is_adoption:2
      }
      this.$fetchs(
        "api/service/inquiry/quotes/items?"+this.encode(query)
      ).then(res => {
        this.tableData4 = res.data.data
        this.totalss = res.data.meta.pagination.total;
      });
    },
    // 选择商品
    chooseGood() {
      this.$fetch("/goods-basic-query/" + this.keyword).then(res => {
        if (res.success == "true") {
          this.good.goods_name = res.result.full_name;
          this.good.cate_name = res.result.cate_name;
          this.good.brand = res.result.brand_name;
          this.good.model = res.result.model;
          this.good.num = "";
          this.good.unit = res.result.unit;
          this.good.budget_price = "";
          this.good.budget_count = "";
          this.good.goods_id = res.result.goods_id;
          this.good.supplier_id = [];
          this.good.spec = ''
          this.good.remark = ''
          this.good.image = ''
        } else {
        }
      });
    },
    // 添加明细
    addGood() {
      if (this.good.goods_name == "") {
        this.$notify.error({
          title: "提示",
          message: "商品名称不能为空"
        });
      } else {
        var good = JSON.parse(JSON.stringify(this.good));
        this.tableData.push(good);
        this.good.goods_name = "";
        this.option = [];
      }
      this.addflag = 0
    },
    addSupplier(){
      if(this.multipleSelect.length == 0){
          this.$notify.error({
            title: "提示",
            message: "请勾选商品明细"
          });
      }else if(this.supplierlist.length == 0){
        this.$notify.error({
            title: "提示",
            message: "请添加绑定的供应商"
          });
      }else{
        for(var i=0;i<this.multipleSelect.length;i++){
          this.multipleSelect[i].supplier_id = this.multipleSelect[i].supplier_id.concat(this.supplierlist)
        }
        this.empty()
      }
    },
    del(row) {
      this.tableData.splice(this.tableData.indexOf(row), 1);
    },
    pauseGood() {
      this.addflag = 0;
      this.keyword = "";
      this.option = [];
    },
    pauseSupplier(){
      this.addflag = 0
    },
    budget1(row) {
      var regNeg = /^\d+(?=\.{0,1}\d+$|$)/;
      if (regNeg.test(row.num) && row.num != 0) {
        if (row.budget_price != "") {
          row.budget_count =this.fixed (row.num * row.budget_price);
        }
      } else {
        row.num = "";
        row.budget_count = "";
      }
    },
    budget2(row) {
      var regNeg = /^\d+(?=\.{0,1}\d+$|$)/;
      if (regNeg.test(row.budget_price) && row.budget_price != 0) {
        if (row.num != "") {
          row.budget_count =this.fixed (row.num * row.budget_price);
        }
      } else {
        row.budget_price = "";
        row.budget_count = "";
      }
    },
    budget3(row) {
      var regNeg = /^\d+(?=\.{0,1}\d+$|$)/;
      if (regNeg.test(row.budget_count) && row.budget_count != 0) {
        if (row.num != "") {
          row.budget_price =this.fixed (row.budget_count / row.num);
        }
      } else {
        row.budget_count = "";
        row.budget_price = "";
      }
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
        for (var i = 0; i < this.multipleSelection.length; i++) {
          var supplier = {};
          (supplier.full_name = this.multipleSelection[i].full_name),
            (supplier.supplier_id = this.multipleSelection[i].supplier_id);
          this.choose_good.supplier_id.push(supplier);
        }
        this.recommendflag = false;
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
    },
    timestampToTime(timestamp) {
      var time = new Date(timestamp).getTime();
      if(time > 10000000000){
        time = time / 1000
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
      if(time > 10000000000){
        time = time / 1000
      }
      if (time === 0 || time == null) {
        return "— —";
      } else {
        var date = new Date(time * 1000)
        var Y = date.getFullYear() + '-'
        var M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-'
        var D = date.getDate() < 10 ? '0' + date.getDate() + ' ' : date.getDate() + ' '
        var H = date.getHours() + ':'
        var M2 = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':'
        var S = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds()
        return Y + M + D + H + M2 + S
      }
    },
    getSupplier(row){
      this.choose_good = row
    },
    chooseSupplier(val){
      let obj = {};
      obj = this.option.find((item)=>{
        return item.supplier_id === val;
      });
      var supplier = {};
      (supplier.full_name = obj.full_name),
        (supplier.supplier_id = val);
      this.choose_good.supplier_id.push(supplier);
      this.empty()
    },
    remoteMethod(query) {
      if (query !== '') {
        this.loading = true;
        setTimeout(() => {
          var good = {
            name: query,
            status: 'full_name',
            type:'supplies'
          }
          this.$post('/supplies-dim-query', this.encode(good)).then(res => {
            if (res.success == 'true') {
              this.option = res.result
              this.loading = false;
            } else {
              this.option = [];
              this.loading = false;
            }
          })
        }, 200);
      } else {
        this.option = [];
      }
    },
     save() {
      if (this.enquiry_name == "") {
        this.$notify.error({
          title: "提示",
          message: "请输入询价单名称"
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
      } else if (this.area == "") {
        this.$notify.error({
          title: "提示",
          message: "请选择地区"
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
            if (this.tableData[i].num == "") {
              this.$notify.error({
                title: "提示",
                message: "商品数量不能为空"
              });
              flag = false
              break;
            }
          }
          if (flag == true) {
            var table = JSON.parse(JSON.stringify(this.tableData));
            for (var i = 0; i < table.length; i++) {
              var supplier = "";
              for (var j = 0; j < table[i].supplier_id.length; j++) {
                supplier += table[i].supplier_id[j].supplier_id + ",";
              }
              supplier = supplier.substring(0, supplier.length - 1);
              table[i].supplier_id = supplier;
              table[i].goods_name = table[i].goods_name;
              table[i].is_purchase = 0;
            }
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
            enquiry_user = enquiry_user.join(',')
            formData.append("enquiry_name", this.enquiry_name);
            formData.append("enquiry_sale", this.enquiry_sale);
            formData.append("sale_id", this.sale_id);
            formData.append("enquiry_user", enquiry_user);
            formData.append("delivery_date", delivery_date);
            formData.append("delivery_address", this.delivery_address);
            formData.append("is_supplies_see", is_supplies_see);
            formData.append("phone", this.phone);
            formData.append("remark", this.remark);
            formData.append("deadline", deadline);
            formData.append("priority", this.priority);
            formData.append("customer_name", this.customer_name);
            formData.append("delivery_address", this.delivery_address);
            formData.append("area", this.area);
            formData.append("goods", JSON.stringify(table));
            formData.append("add_type", 2);
            formData.append("service_id", sessionStorage.getItem('service_id'));
            formData.append("service_name", sessionStorage.getItem('service_name'));
            this.$posts("api/service/inquiry/enquiries",formData).then(res => {
                this.$notify({
                  title: "成功",
                  message: "新建成功",
                  type:'success'
                });
                this.$router.go(-1)
            });
          }
        }
      }
    },
      saves() {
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
      } else if (this.area == "") {
        this.$notify.error({
          title: "提示",
          message: "请选择地区"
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
            if (this.tableData[i].num == "") {
              this.$notify.error({
                title: "提示",
                message: "商品数量不能为空"
              });
              flag = false
              break;
            }
          }
          if (flag == true) {
            var table = JSON.parse(JSON.stringify(this.tableData));
            for (var i = 0; i < table.length; i++) {
              var supplier = "";
              for (var j = 0; j < table[i].supplier_id.length; j++) {
                supplier += table[i].supplier_id[j].supplier_id + ",";
              }
              supplier = supplier.substring(0, supplier.length - 1);
              table[i].supplier_id = supplier;
              table[i].goods_name = table[i].goods_name;
            }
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
            enquiry_user = enquiry_user.join(',')
            formData.append("enquiry_name", this.enquiry_name);
            formData.append("enquiry_user", enquiry_user);
            formData.append("delivery_date", delivery_date);
            formData.append("delivery_address", this.delivery_address);
            formData.append("is_supplies_see", is_supplies_see);
            formData.append("phone", this.phone);
            formData.append("remark", this.remark);
            formData.append("deadline", deadline);
            formData.append("priority", this.priority);
            formData.append("customer_name", this.customer_name);
            formData.append("delivery_address", this.delivery_address);
            formData.append("area", this.area);
            formData.append("goods", JSON.stringify(table));
            formData.append("add_type", 2);
            this.$posts("api/service/inquiry/enquiries",formData).then(res => {
                this.$notify({
                  title: "成功",
                  message: "新建询价单成功",
                  type:'success'
                });
                var enquiry_id = res.data.enquiry_id
                var info = {
                  enquiry_id: enquiry_id
                };
                this.$posts(
                  "api/service/inquiry/push/enquiries",
                  this.encode(info)
                ).then(res => {
                  this.$notify({
                    title: "成功",
                    message: "推送成功",
                    type:'success'
                  });
                  this.$router.go(-1)
                },err => {
                  this.$router.go(-1)
                });
                // this.$router.go(-1)
            });
          }
        }
      }
    },
    changeSupplier(val) {
      let obj = {};
      obj = this.option.find(item => {
        return item.supplier_id === val;
      });
      for(var i=0;i<this.supplierlist.length;i++){
        if(this.supplierlist[i].supplier_id == val){
          return
        }
      }
      this.supplierlist.push({
        full_name:obj.full_name,
        supplier_id:val
      })
      this.supplier_id = ''
    },
    delone(row){
      this.supplierlist.splice(this.supplierlist.indexOf(row), 1);
    },
    handleChanges(val){
      this.multipleSelect = val
    }
  },
  created() {
    this.$fetch("/cate-list/all").then(res => {
      this.type = res.result;
    });
    var info = {
      type: 'auth'
    }
    // this.$post("/admin-list",this.encode(info)).then(res => {
    //   this.options = res.result
    //   this.sale_id = localStorage.getItem('user_id') * 1
    //   let obj = {};
    //   obj = this.options.find(item => {
    //     return item.admin_id === this.sale_id;
    //   });
    //   this.enquiry_sale = obj.username;
    // });
    this.reset();
  }
};
</script>

<style lang="less" scoped>
.offerNew {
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
    i{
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
        span{
          color: #666;
        }
      }
      .lh30 {
        line-height: 40px;
        margin-bottom: 10px;
        .blue {
          color: #007aff;
        }
        span{
          color: #666;
        }
      }
      .bbb{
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
    .min{
      width: 100px;
      display: inline-block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      vertical-align: top;
    }
  }
  .form {
    h3 {
      font-size: 15px;
      font-weight: normal;
    }
    .add {
      background: #e6f1fb;
      margin-top: 5px;
      line-height: 35px;
      height: 35px;
      color: #248af7;
      padding-left: 10px;
      font-size: 14px;
      i {
        font-size: 18px;
        font-weight: bolder;
      }
      .goodlist{
			position: absolute;
			left: 0;
			top:30px;
			z-index: 2;
			ul{
				list-style: none;
				border: 1px solid #eaeaea;
				max-height: 502px;
				overflow: hidden;
				.active{
					background-color: #1053be;
		            color: white;
				}
				li{
					width: 450px;
					height: 25px;
					line-height: 25px;
					text-indent: 10px;
					background-color: white;
          overflow: hidden;
          color: #666;
				}
				li:hover{
					background-color: #1053be;
					color: white;
				}
			}
		}
    }
    .supplier_one {
      border: 1px solid #007aff;
      display: inline-block;
      height: 20px;
      line-height: 20px;
      border-radius: 12.5px;
      padding: 0 5px;
      position: relative;
      vertical-align: middle;;
      margin-right: 15px;
      span {
        position: absolute;
        display: inline-block;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #bfbfbf;
        color: white;
        line-height: 10px;
        text-align: center;
        top: -4px;
        right: -12px;
        cursor: pointer;
      }
    }
  }
  .but {
    margin-top: 20px;
    text-align: center;
    .save{
      background: #E6F1FC;
      color: #1989FA;
      border: 1px solid #A3D0FD;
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
      height: 500px;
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
          p{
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
.offerNew table th.must div:before {
				content: '*';
				color: #ff1818;
			}
</style>