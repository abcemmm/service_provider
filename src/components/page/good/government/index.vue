<template>
  <div class="commodity main-back" @click="hidecommodity">
    <div class="zhengcai shadow">
      <span>选择平台：</span>
      <el-select v-model="vuex.platmid" placeholder="请选择平台" class="input margin" @change="change($event)" size="mini"
        filterable>
        <el-option v-for="item in platform" :label="item.name" :key="item.id" :value="item.id"></el-option>
      </el-select>
      <el-button type="primary" icon="el-icon-menu" size="mini" class="show" @click="showflag = !showflag"></el-button>
      <el-button icon="el-icon-menu" size="mini" class="show" @click="show_g" v-if="vuex.alias_name == 'yy_nygyyw'">查看商品
      </el-button>
      <el-button icon="el-icon-menu" size="mini" class="show" @click="optionflag = true"
        v-if="vuex.alias_name == 'yc_yangcai_dianzi'">类目属性
      </el-button>
      <el-button icon="el-icon-menu" size="mini" class="show" @click="optionflagss = true"
        v-if="vuex.alias_name == 'hubei_wuhan'">
        类目属性</el-button>
      <el-button icon="el-icon-menu" size="mini" class="show" @click="optionflags = true"
        v-if="vuex.alias_name == 'yy_cs'">类目属性
      </el-button>
      <el-button icon="el-icon-menu" size="mini" class="show" @click="optionflagssss = true"
        v-if="vuex.alias_name == 'bs_swhy' || vuex.alias_name == 'bs' || vuex.alias_name == 'bs_welfare'">类目属性
      </el-button>
      <el-button icon="el-icon-menu" size="mini" class="show" @click="optionflagsssss = true"
        v-if="vuex.alias_name == 'xt_bengbu'">
        类目属性
      </el-button>
      <el-button icon="el-icon-menu" size="mini" class="show" @click="areaflag = true"
        v-if="vuex.alias_name == 'yy_cs'">商品产地
      </el-button>
      <el-button icon="el-icon-refresh" size="mini" plain type="primary" class="show" @click="refreshAttr"
        v-if="vuex.alias_name == 'hubei_wuhan'">更新类目属性</el-button>
      <el-button icon="el-icon-refresh" size="mini" class="show" plain type="primary" @click="refreshBrand"
        v-if="vuex.alias_name == 'hubei_wuhan'">更新品牌</el-button>
      <!-- <el-button size="mini" type="text" class="show" v-if="vuex.alias_name == 'yc_yangcai_dianzi' || vuex.alias_name == 'yg_hongyuan' ? true : false" @click="bosi">订单列表</el-button> -->
      <!--<el-button class="addbtn" @click="addFlat">添加政采平台</el-button>-->
      <!--<el-input v-model="addname" size="mini" placeholder="请输入名称" style="width: 219px;" class="input1" v-if="addflat" ></el-input>-->
      <!--<el-button type="success" class="btn" @click="aShow">{{xianshi}}</el-button>-->
      <!--<el-button type="success" class="btn clearA" @click="clearAll">回收站</el-button>-->
    </div>
    <div id="apps" v-bind:style="'height:' + (bodyHeight - 137) + 'px'" v-show="showflag">
      <!-- 左侧伸缩部分 -->
      <transition name="left">
        <div v-show="leftshow" id="leftDiv" class="layout-left"
          :style="{ marginLeft: leftDomMargin, width: leftDomWidth }">
          <div class="left shadow" v-show="addShow" v-bind:style="'height:' + (bodyHeight - 137) + 'px'">
            <div class="search">
              <span>
                <!--<i class="el-icon-circle-plus"></i>-->
                选品池
              </span>
              <div class="list">
                <!-- <el-input v-model="keyWord" size="mini" placeholder="请输入分类或商品名称" style="width: 219px;" class="input1" @keyup.native="put($event)" @keydown.up.native='selectUp' @keydown.down.native='1'></el-input>
				    <el-select v-model="form.region"  placeholder="按分类搜索" class="input2" size="mini"  @change="change0">
				      	<el-option label="分类" value="cate"></el-option>
				        <el-option label="商品" value="goods"></el-option>
				        <el-option label="严选" value="yanxuan"></el-option>
                </el-select>-->
                <!--<el-input
	              size="mini"
	              style="width:150px"
	              placeholder="品牌"
	              @keyup.native="puts($event)"
	              v-model="vuex.brandName"
                ></el-input>-->
                <el-input size="mini" style="width:150px" placeholder="sku" v-model="search_sku" clearable></el-input>
                <el-input size="mini" style="width:150px" placeholder="关键字" v-model="search_keyword" clearable class="m5">
                </el-input>
                <el-select v-model="is_important" placeholder="是否重点" style="width:100px" size="mini" clearable
                  v-if="vuex.alias_name == 'shx_jw'">
                  <el-option label="自选商品" :value="0"></el-option>
                  <el-option label="重点商品" :value="1"></el-option>
                </el-select>
                <!-- <el-input v-model="vuex.keyWord" size="mini" placeholder="请输入分类或商品名称" style="width: 250px;"
                  @keyup.native="put($event)" @keydown.up.native="selectUp" @keydown.down.native="selectDown">
                  <el-select v-model="vuex.region" placeholder="按分类搜索" size="mini" style="width:80px" @change="change0"
                    slot="append">
                    <el-option label="分类" value="cate"></el-option>
                    <el-option label="商品" value="goods"></el-option>
                  </el-select>
                  <i slot="suffix" class="el-input__icon el-icon-copy-document"
                    style="cursor: pointer;color:#409eff;font-size:16px" v-if="vuex.region == 'cate'"
                    @click="cateflag = true"></i>
                </el-input> -->
                <div id="goodList" v-show="goodFlag" @mousemove="enter" @mouseout="out">
                  <ul>
                    <li v-for="(item, index) in returnGood" :key="item.cate_id" :title="messages(item)"
                      @click="pointGood(item)" :class="index == now ? 'active' : ''">
                      {{ item.cate_name }}{{ item.full_name }}{{ item.brand_name }}</li>
                  </ul>
                </div>
                <!--<el-button size="mini" @click="Moreoptions" >高级搜索</el-button>-->

                <div class="darkBox" v-if="darkFlag">
                  <div v-drag class="receive shadow">
                    <h3>
                      更多选项
                      <span @click="resetForm">×</span>
                    </h3>
                    <div class="receivePart">
                      <el-form :model="vuex" :inline="true" ref="ruleForm" label-width="100px" class="demo-ruleForm"
                        size="mini">
                        <el-form-item class="form_item" label="标签：">
                          <el-select v-model="vuex.tag_id" placeholder="选择标签" size="mini" class="width126"
                            @change="changetag($event)">
                            <el-option label="标签不限" value=" "></el-option>
                            <el-option v-for="item in returntag" :label="item.tag_name" :value="item.tag_id"
                              :key="item.tag_id"></el-option>
                          </el-select>
                        </el-form-item>

                        <el-form-item class="form_item" label="品牌：">
                          <el-input size="mini" class="width126" placeholder="品牌" @keyup.native="puts($event)"
                            v-model="vuex.brandName"></el-input>
                        </el-form-item>

                        <el-form-item class="form_item" label="公司：" v-if="vuex.alias_name == 'yc_yangcai_dianzi'">
                          <el-select v-model="vuex.company_id" placeholder="选择公司" size="mini" style="width:365px"
                            clearable>
                            <el-option v-for="item in companyList" :key="item.company_id" :label="item.company_name"
                              :value="item.company_id"></el-option>
                          </el-select>
                        </el-form-item>
                      </el-form>
                    </div>
                    <div id="brandList" v-show="brandFlags">
                      <ul>
                        <li v-for="(item, index) in returnBrands" :key="index" @click="pointBrands(item)">
                          {{ item.brand_name }}</li>
                      </ul>
                    </div>
                    <div class="button">
                      <el-button type="primary" class="sure" @click="sure">确认</el-button>
                      <el-button type="primary" class="delete" @click="resetForm">取消</el-button>
                    </div>
                  </div>
                </div>
                <!--标签：-->
                <!--<el-select
	              v-model="vuex.tag_id"
	              placeholder="选择标签"
	              size="mini"
	              style="width:100px"
	              @change="changetag($event)"
	              slot="append"
	            >
	              <el-option label="标签不限" value=" "></el-option>
	              <el-option
	                v-for="item in returntag"
	                :label="item.tag_name"
	                :value="item.tag_id"
	                :key="item.tag_id"
	              ></el-option>
                </el-select>-->
              </div>
              <!-- <el-button size="mini" @click="Moreoptions">高级搜索</el-button> -->
              <div class="pin">
                <el-input @click.stop.native="correct" size="mini" class="input0 m5" placeholder="选择平台分类"
                  v-model="treeName">
                </el-input>
                <el-tree :data="options" :props="defaultProps" @node-click="handleNodeClick" node-key="id"
                  :default-expanded-keys="[0]" :accordion="true" v-if="treeFlag" :filter-node-method="filterNode"
                  ref="tree2">
                </el-tree>
              </div>
              <!-- <div class="pin">
                <el-input slot="reference" size="mini" class="input0" :placeholder="placeholder"
                  v-if="vuex.platFlag == true ? true : false" v-model="brand" @keyup.native="search($event)"
                  @focus="point" @keydown.up.native="selectUp2" @keydown.down.native="selectDown2"></el-input>
                <div class="brandlist" v-if="listFlag" @mousemove="enter2" @mouseout="out2">
                  <ul>
                    <li v-for="(item,index) in returnBrand" :key="item.index" @click="pointBrand(item)"
                      :class="index == now2?'active':''">{{item.brand_name}}</li>
                  </ul>
                </div>
              </div> -->

              <div class="pin">
                <!--<el-button class="btn1" @click="bShow" type="primary">移入商品池</el-button>-->
                <!-- <el-select v-model="form.regioner"  placeholder="选择平台分类" class="input6 margin" size="mini" @change="change2($event)" v-if="zcFlag">
					      <el-option
					      	v-for = "item in options"
					      	:label="item.cate_name+'('+item.goods_count+')'"
					      	:key = "item.id"
					      	:value = 'item.id'>
					      </el-option>
                </el-select>-->

                <!--<el-input
		          	@click.stop.native="correct"

		            size="mini"
		            class="input0"
		            placeholder="选择平台分类"
								v-model="treeName"
                ></el-input>-->

                <!--<el-input
		            v-model="keyword"
		            size="mini"
		            placeholder="请输入平台的分类"
		            class="input0"
		            @keyup.native="lei($event)"
		            @keydown.up.native="selectUp0"
		            @keydown.down.native="selectDown0"
		            v-if="zcFlag1"
                ></el-input>-->
                <!--<div id="goodList0" v-show="goodFlag0" @mousemove="enter0" @mouseout="out0">
		            <ul>
		              <li
		                v-for="(item,index) in returnGood0"
		                :key="item.id"
		                @click="pointGood0(item)"
		                :class="index == now0? 'active':''"
		              >{{item.cate_name}}{{item.full_name}}</li>
		            </ul>
                </div>-->
                <!--<el-button
		            @click.stop="correct"
		            type="success"
		            size="mini"
		            v-if="butFlag"
                >{{title}}</el-button>-->
                <!--<el-input
		            slot="reference"
		            size="mini"
		            class="input0"
		            :placeholder="placeholder"
		            v-if="vuex.platFlag == true ? true : false"
		            v-model="brand"
		            @keyup.native="search($event)"
		            @keydown.up.native="selectUp2"
		            @keydown.down.native="selectDown2"
                ></el-input>-->

                <!--<el-button class="addbtn1" @click="addgenre">添加政采分类</el-button>-->
                <!--<el-input v-model="genername" size="mini" placeholder="请输入分类" style="width: 219px;" class="input1" ></el-input>-->
                <el-button size="mini" type="primary" @click="find_good()">查询</el-button>
                <i class="el-icon-refresh" style="font-size: 30px;vertical-align: middle;margin:0 8px;cursor: pointer;"
                  @click="reset_good"></i>
                <el-button class="movegoods" size="mini" @click="bShow" type="success">移入商品池</el-button>
              </div>
            </div>

            <el-table ref="multipleTable" :data="tableData3" @row-click="rowClick" :max-height="bodyHeight - 245"
              tooltip-effect="dark" style="width: 100%" @selection-change="handleSelectionChange">
              <el-table-column type="selection" fixed="left" width="50" :selectable="checkSelectable"></el-table-column>
              <el-table-column prop="sku" label="商品编号" min-width="100">
                <template slot-scope="scope">
                  <el-button size="mini" type="success" @click="checkGood(scope.row)">{{ scope.row.sku }}</el-button>
                </template>
              </el-table-column>
              <el-table-column label="商品分类" min-width="100" :show-overflow-tooltip="true" prop="category_one.cate_name">
              </el-table-column>
              <el-table-column label="平台分类" min-width="100" :show-overflow-tooltip="true" prop="cate_name">
              </el-table-column>
              <el-table-column label="平台品牌" min-width="100" :show-overflow-tooltip="true" prop="brand_name">
              </el-table-column>
              <!-- <el-table-column label="商品来源" min-width="100" prop="belong">
                <template slot-scope="scope">
                  <span>{{scope.row.belong == 'self' ? '自营商品' : '网易严选'}}</span>
                </template>
              </el-table-column> -->
              <el-table-column prop="type" label="商品类型" min-width="90" :formatter="formatState"></el-table-column>
              <el-table-column prop="type" label="军网标签" min-width="150" v-if="vuex.alias_name == 'shx_jw'">
                <template slot-scope="scope">
                  <span>{{ scope.row.is_important == 1 ? "重点商品" : scope.row.is_important == 2 ? "快速商品" : "自选商品" }}</span>
                  <!-- <span @click.stop>
                    <el-switch v-model="scope.row.is_important" active-text="重点" inactive-text="自选" :active-value="1"
                      :inactive-value="0" @change="states(scope.row)">
                    </el-switch>
                  </span> -->
                </template>
              </el-table-column>
              <el-table-column prop="goods_name" label="商品名称" min-width="200" :show-overflow-tooltip="true">
              </el-table-column>
              <el-table-column label="主图详图是否齐全" min-width="120">
                <template slot-scope="scope">
                  <span :class="active_tab(scope.row.is_yes_img)">{{
                    scope.row.is_yes_img == 1 ? '是' : '否'
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="upc" label="商品条形码" width="120" :show-overflow-tooltip="true">
                <template slot-scope="scope">
                  <span :class="active_tabs(scope.row.upc)">{{
                    scope.row.upc == '' ? '无' : scope.row.upc
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="sale_specifications" label="销售规格" min-width="100"></el-table-column>
              <el-table-column prop="standard_unit" label="标准计量单位" min-width="100"></el-table-column>
              <el-table-column prop="shop_price" label="商城售价" min-width="100"></el-table-column>
              <el-table-column prop="stock" label="商品库存" min-width="100"></el-table-column>
              <el-table-column prop="company.company_name" label="所属公司" min-width="200" :show-overflow-tooltip="true">
              </el-table-column>
            </el-table>

            <div class="paging">
              <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
                :current-page="vuex.currentPage" :page-sizes="[20, 50, 100]" :page-size="vuex.pagesize"
                layout="total, sizes, prev, pager, next, jumper" :total="total"></el-pagination>
            </div>
          </div>
        </div>
      </transition>
      <!-- 伸缩按钮部分 -->

      <div class="layout-area">
        <div>
          <img class="imgs" src="../../../../assets/img/leftorright.png" />
          <!--<span v-if='leftshow'><</span>
          <span v-if='!leftshow'>></span>-->
        </div>
      </div>
      <!-- 添加拖动代理div -->
      <div id="proxyDiv" class="layout-proxy" @mousedown.prevent="dragStart" :style="{ left: proxyDomLeft }"></div>
      <!-- 中间内容部分 -->
      <div id="centerDiv" class="layout-center" :style="{ width: centerDomWid }">
        <div class="right shadow" v-if="nshow" v-bind:style="'width:100%;height:' + (bodyHeight - 137) + 'px'">
          <div class="search1">
            <span class="chi">商品池</span>
            <div class="lili">
              <el-input v-model="keyWord1" size="mini" placeholder="请输入分类或商品名称" @keyup.native="put1"
                @keydown.up.native="selectUp1" @keydown.down.native="selectDown1">
                <el-select v-model="form.regionn" placeholder="按分类搜索" style="width:80px;" size="mini" @change="change3"
                  slot="append">
                  <el-option label="分类" value="cate"></el-option>
                  <el-option label="商品" value="goods"></el-option>
                  <el-option label="供应商" value="supplier"></el-option>
                  <el-option label="品牌" value="brand"></el-option>
                  <el-option label="物料编码" value="matnr" v-if="vuex.alias_name == 'yg_zcyp'"></el-option>
                </el-select>
              </el-input>
              <div id="goodList1" v-show="goodFlag1" @mousemove="enter1" @mouseout="out1">
                <ul>
                  <li v-for="(item, index) in returnGood1" :key="item.id" :title="messageGood(item)"
                    @click="pointGood1(item)" :class="index == now1 ? 'active' : ''">
                    {{ item.cate_name }}{{ item.goods_name }}{{ item.brand_name }}</li>
                </ul>
              </div>
            </div>
            <div class="mod">
              <el-select v-model="is_importants" placeholder="是否重点" style="width:100px" size="mini" clearable
                v-if="vuex.alias_name == 'shx_jw'" class="m5" @change="reset_plat_good">
                <el-option label="自选商品" :value="0"></el-option>
                <el-option label="重点商品" :value="1"></el-option>
              </el-select>
              <el-select v-if="vuex.alias_name == 'shx_jw'" v-model="platform_approve_status" placeholder="审核状态"
                size="mini" style="width:100px" @change="reset_plat_good" slot="append" clearable>
                <el-option label="待审核" value="0"></el-option>
                <el-option label="审核通过" value="1"></el-option>
                <el-option label="审批拒绝" value="2"></el-option>
                <el-option label="审核中" value="3"></el-option>
                <el-option label="已推送审核" value="4"></el-option>
              </el-select>
              <span style="margin:0 2px 0 20px">批量操作:</span>
              <el-select v-if="belongflag" v-model="form.belong" placeholder="请选择" size="mini" style="width:100px"
                @change="change4" slot="append">
                <el-option label="全部" value></el-option>
                <!-- <el-option label="严选" value="yanxuan"></el-option> -->
                <el-option label="中汇豪泰" value="haotai"></el-option>
              </el-select>
              <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
                v-if="vuex.alias_name != 'hubei_wuhan' && vuex.alias_name != '内蒙古自治区电商' && vuex.alias_name != 'bs_gansu' && vuex.alias_name != 'yc_yangcai_dianzi' && vuex.alias_name != 'yy_nygyyw' && vuex.alias_name != 'new_shenzhen' && vuex.alias_name != 'shx_jw' ? true : false">
                <el-option label="请选择" value="0"></el-option>
                <el-option label="批量上架" value="1"></el-option>
                <el-option label="批量下架" value="2"></el-option>
                <el-option v-if="vuex.platType == 'request' ? true : false" label="批量更新" value="3"></el-option>
                <el-option label="批量导入" v-if="vuex.platType == 'request' ? true : false" value="4"></el-option>
                <el-option label="批量删除" value="5"></el-option>
                <el-option label="批量修改分类" value="6"></el-option>
                <el-option label="批量修改商品" value="10"
                  v-if="vuex.alias_name == 'yg_daqing' || vuex.alias_name == 'yg_gs' || vuex.alias_name == 'yg_nmg' || vuex.alias_name == 'yg_hongyuan' || vuex.alias_name == 'yg_shandong' ? true : false">
                </el-option>
                <el-option label="批量重新推送" value="14" v-if="developer_id == 1"></el-option>
                <el-option label="批量推送" value="15" v-if="vuex.alias_name == 'yy_cs'"></el-option>
                <el-option label="批量修改" value="19" v-if="vuex.alias_name == 'yy_cs'"></el-option>
              </el-select>
              <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
                v-if="vuex.alias_name == 'hubei_wuhan' ? true : false">
                <el-option label="请选择" value="0"></el-option>
                <el-option label="批量上架" value="1"></el-option>
                <el-option label="批量下架" value="2"></el-option>
                <el-option label="批量上传" value="7"></el-option>
                <el-option label="批量更新价格" value="8"></el-option>
                <el-option label="批量更新库存" value="9"></el-option>
              </el-select>
              <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
                v-if="vuex.alias_name == '内蒙古自治区电商' || vuex.alias_name == 'bs_gansu' ? true : false">
                <el-option label="请选择" value="0"></el-option>
                <el-option label="批量上架" value="11"></el-option>
                <el-option label="批量下架" value="12"></el-option>
              </el-select>
              <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
                v-if="vuex.alias_name == 'yc_yangcai_dianzi' ? true : false">
                <el-option label="请选择" value="0"></el-option>
                <el-option label="批量上架" value="1"></el-option>
                <el-option label="批量下架" value="2"></el-option>
                <el-option label="批量更新" value="13"></el-option>
              </el-select>
              <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
                v-if="vuex.alias_name == 'yy_nygyyw' ? true : false">
                <el-option label="请选择" value="0"></el-option>
                <el-option label="批量发布商品" value="16"></el-option>
                <el-option label="批量更新商品" value="17"></el-option>
                <el-option label="批量删除" value="5"></el-option>
                <el-option label="批量更新状态" value="18"></el-option>
              </el-select>
              <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
                v-if="vuex.alias_name == 'new_shenzhen' ? true : false">
                <el-option label="请选择" value="0"></el-option>
                <el-option label="商品新增" value="20"></el-option>
                <el-option label="商品信息更新" value="21"></el-option>
                <el-option label="图片更新" value="22"></el-option>
                <el-option label="商品上架" value="23"></el-option>
                <el-option label="商品下架" value="24"></el-option>
                <el-option label="价格更新" value="25"></el-option>
              </el-select>
              <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
                v-if="vuex.alias_name == 'shx_jw' ? true : false">
                <el-option label="请选择" value="0"></el-option>
                <el-option label="商品新增" value="26"></el-option>
                <el-option label="商品信息更新" value="27"></el-option>
                <el-option label="图片更新" value="28"></el-option>
                <!-- <el-option label="商品上架" value="29"></el-option>
                <el-option label="商品下架" value="30"></el-option> -->
                <el-option label="价格更新" value="31"></el-option>
                <el-option label="更新信息结果" value="32"></el-option>
              </el-select>
              <!-- <el-select v-model="regionguid"  placeholder="请选择" size="mini" style="width:120px" slot="append" v-if="vuex.alias_name == 'yc_yangcai_dianzi' || vuex.alias_name == 'yg_hongyuan' ? true : false">
          	<el-option v-for="(item,index) in goodaddress" :key="index" :label="item.name" :value="item.gover_address_id"></el-option>
              </el-select>-->
              <el-input @click.stop.native="correctss" size="mini" class="input0" placeholder="选择地区"
                v-model="regionguname"
                v-if="vuex.alias_name == '内蒙古自治区电商' || vuex.alias_name == 'bs_gansu' ? true : false"></el-input>
              <el-tree :data="goodaddress" :props="defaultPropss" @node-click="handleNodeClickss" node-key="id"
                :default-expanded-keys="[0]" :accordion="true" v-if="treeFlagss" :filter-node-method="filterNodess"
                ref="tree2ss">
                <!--<span class="custom-tree-node" slot-scope="{ node, data }">
              <span>{{ node.label +'（' + data.goods_count +'）'}}</span>
                </span>-->
              </el-tree>
              <el-input @click.stop.native="corrects" size="mini" class="input0" placeholder="选择平台分类" v-model="treeNames"
                v-if="batch_operation == '6' ? true : false"></el-input>
              <el-tree :data="options" :props="defaultProps" @node-click="handleNodeClicks" node-key="id"
                :default-expanded-keys="[0]" :accordion="true" v-if="treeFlags" :filter-node-method="filterNodes"
                ref="tree2s">
                <!--<span class="custom-tree-node" slot-scope="{ node, data }">
              <span>{{ node.label +'（' + data.goods_count +'）'}}</span>
                </span>-->
              </el-tree>
              <el-button class="btn3 m5" @click="batchOperation" size="mini" type="success">提交</el-button>
            </div>
            <div class="num">
              <!--<span>商品数量：{{this.total1}}</span>-->
              <!-- <el-tooltip class="item" effect="dark" content="填折扣率（例:0.5 意思是批量改成5折）" placement="top" v-if="moneyflag">
                <el-input v-model="money" size="mini" placeholder="批量修改价格" class="changeprice"
                  @keyup.native="changemoney"></el-input>
              </el-tooltip>
              <el-tooltip class="item" effect="dark" content="批量修改库存" placement="top" v-if="stockflag">
                <el-input v-model="stock" size="mini" placeholder="批量修改库存" class="changeprice"
                  @keyup.native="changestock" ref="stock"></el-input>
              </el-tooltip> -->
              <!-- <el-tooltip effect="dark" content="导出" placement="top">
                <img class="imgs" @click="getExcel" src="../../../../assets/img/download.png" />
              </el-tooltip> -->
              <!-- <el-tooltip effect="dark" content="回收站" placement="top">
                <img class="imgs" @click="clearAll" src="../../../../assets/img/recycle.png" />
              </el-tooltip> -->
              <i class="el-icon-refresh" style="font-size: 30px;vertical-align: middle;margin:0 8px;cursor: pointer;"
                @click="update"></i>
              <!-- <el-button size="mini" type="primary" @click="lookLog">操作日志</el-button> -->
              <el-button size="mini" type="primary" @click="get_shelf_states_result" v-if="vuex.alias_name == 'yg_zcyp'">
                商品上架状态结果</el-button>
              <el-popover placement="right" v-if="vuex.alias_name == 'yc_yangcai_dianzi'" trigger="click">
                <el-select size="mini" style="width:100px" placeholder="推送状态" v-model="vuex.is_put" clearable
                  @change="put_change">
                  <el-option :value="1" label="未推送"></el-option>
                  <el-option :value="2" label="推送成功"></el-option>
                  <el-option :value="3" label="推送失败"></el-option>
                </el-select>
                <el-select size="mini" style="width:100px" placeholder="上架状态" v-model="vuex.state" clearable
                  @change="put_change">
                  <el-option :value="1" label="下架"></el-option>
                  <el-option :value="2" label="上架"></el-option>
                </el-select>
                <el-button slot="reference" size="mini" type="text">更多查询</el-button>
              </el-popover>
              <a v-show="false" v-bind:href="url" id="download"></a>
            </div>
          </div>

          <el-table ref="multipleSelection" :data="tableData4" @row-click="rowClick2" :max-height="bodyHeight - 245"
            border tooltip-effect="dark" @selection-change="handleSelectionChange1" style="width: 100%"
            @select-all="selectAll">
            <el-table-column type="selection" fixed="left" width="50"></el-table-column>
            <el-table-column label="商品编号" min-width="100" prop="sku">
              <template slot-scope="scope">
                <el-button size="mini" :type="scope.row.supplier_id == 0 ? 'danger' : 'success'"
                  @click="checkGood(scope.row)">{{ scope.row.sku }}</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="productcode" label="军网商品编码" min-width="120" v-if="vuex.alias_name == 'shx_jw'"
              key="productcode">
              <template slot-scope="scope">
                <span>{{ scope.row.productcode == '' ? '--' : scope.row.productcode }}</span>
              </template>
            </el-table-column>
            <el-table-column label="物料编码" min-width="100" prop="sku" v-if="vuex.alias_name == 'yg_zcyp'">
              <template slot-scope="scope">
                <!-- <el-button type="text" @click="modmatnr(scope.row)">{{ scope.row.matnr == '' ? '未配置' : scope.row.matnr }}</el-button> -->
                <span>{{ scope.row.matnr == '' ? '未配置' : scope.row.matnr }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品分类" min-width="100" :show-overflow-tooltip="true" prop="cate_name">
              <template slot-scope="scope">
                <el-button size="mini" type="text" v-if="vuex.alias_name == 'yy_cs'" @click="showCate(scope.row)">
                  {{ scope.row.cate_name }}</el-button>
                <span v-else>{{ scope.row.cate_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品来源" min-width="100" prop="belong">
              <template slot-scope="scope">
                <span>{{ scope.row.belong == 'self' ? '自营商品' : '网易严选' }}</span>
              </template>
            </el-table-column>
            <el-table-column label="推送结果" min-width="100" v-if="vuex.platType == 'request' ? true : false" prop="is_put">
              <template slot-scope="scope">
                <el-tag :type="putType(scope.row.is_put)">{{ putText(scope.row.is_put) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="商品名称" prop="goods_name" :show-overflow-tooltip="true" min-width="250">
              <template slot-scope="scope">
                <el-button size="mini" type="text" @click="modname(scope.row)" :disabled="dis(scope.row)">{{
                  scope.row.goods_name }}</el-button>
              </template>
            </el-table-column>
            <el-table-column label="推送状态" prop="goods_name" width="100" v-if="vuex.alias_name == 'yc_yangcai_dianzi'">
              <template slot-scope="scope">
                <span>{{ put_type(scope.row.is_put) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="type" label="军网标签" min-width="90" v-if="vuex.alias_name == 'shx_jw'">
              <template slot-scope="scope">
                <span>{{ scope.row.is_important == 1 ? "重点商品" : scope.row.is_important == 2 ? "快速商品" : "自选商品" }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="type" label="平台审核" min-width="100" v-if="vuex.alias_name == 'shx_jw'">
              <template slot-scope="scope">
                <span v-bind:class="show_statuss(scope.row)">{{ approve_status_show(scope.row) }}</span>
                <el-button size="mini" type="text" @click.stop="again(scope.row)" v-if="scope.row.approve_status == 2">
                  重新提交审核</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="approve_details" label="审核详情" min-width="150" v-if="vuex.alias_name == 'shx_jw'">
            </el-table-column>
            <el-table-column prop="type" :label="TEXT.company_name_short + '审核'" min-width="100">
              <template slot-scope="scope">
                <span v-bind:class="show_status(scope.row.shx_approve_status)">{{ scope.row.shx_approve_status == 0 ?
                  '等待审核' : scope.row.shx_approve_status == 1 ? '已通过' : '不通过' }}</span>
                <el-button size="mini" type="text" @click.stop="del(scope.row)"
                  v-if="scope.row.shx_approve_status != 2 ? false : true">删除</el-button>
              </template>
            </el-table-column>
            <!-- <el-table-column label="同步" prop="goods_name" :show-overflow-tooltip="true" width="80">
              <template slot-scope="scope">
                <el-button size="mini" @click="tongbu(scope.row)">同步</el-button>
              </template>
            </el-table-column> -->
            <el-table-column label="商品编码" prop="goods_name" v-if="hebeiFlag" min-width="200">
              <template slot-scope="scope">
                <el-input size="mini" v-model="scope.row.product_id" @blur="saveproductId(scope.row)"
                  @focus="getproductId(scope.row)"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="商品名称" prop="goods_name" v-if="hebeiFlag" min-width="200">
              <template slot-scope="scope">
                <el-input size="mini" v-model="scope.row.product_name" @blur="saveproductName(scope.row)"
                  @focus="getproductName(scope.row)" :title="scope.row.product_name"></el-input>
              </template>
            </el-table-column>
            <el-table-column v-if="hebeiFlag" label="商品参考链接" prop="goods_name" min-width="200">
              <template slot-scope="scope">
                <el-input size="mini" v-model="scope.row.product_url" @blur="saveproductUrl(scope.row)"
                  @focus="getproductUrl(scope.row)" :title="scope.row.product_url"></el-input>
              </template>
            </el-table-column>
            <el-table-column v-if="tongmeiFlag" label="自营商品价格" prop="goods_name" min-width="150">
              <template slot-scope="scope">
                <el-input size="mini" @blur="saveproductsPrice1(scope.row)" @focus="getproductsPrice1(scope.row)"
                  v-model="scope.row.product_price"></el-input>
              </template>
            </el-table-column>
            <el-table-column v-if="tongmeiFlag" label="自营参考链接" prop="goods_name" min-width="200">
              <template slot-scope="scope">
                <el-input size="mini" @blur="saveproductsUrl1(scope.row)" @focus="getproductsUrl1(scope.row)"
                  v-model="scope.row.product_url" :title="scope.row.product_url"></el-input>
              </template>
            </el-table-column>
            <el-table-column v-if="tongmeiFlag" label="京东商品价格" prop="goods_name" min-width="150">
              <template slot-scope="scope">
                <el-input size="mini" @blur="saveproductsPrice2(scope.row)" @focus="getproductsPrice2(scope.row)"
                  v-model="scope.row.jd_product_price"></el-input>
              </template>
            </el-table-column>
            <el-table-column v-if="tongmeiFlag" label="京东参考链接" prop="goods_name" min-width="200">
              <template slot-scope="scope">
                <el-input size="mini" @blur="saveproductsUrl2(scope.row)" @focus="getproductsUrl2(scope.row)"
                  v-model="scope.row.jd_product_url" :title="scope.row.jd_product_url"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="品牌" prop="brand_name" min-width="150" :show-overflow-tooltip="true">
            </el-table-column>
            <el-table-column prop="upc" label="商品条形码" width="120" :show-overflow-tooltip="true">
            </el-table-column>
            <el-table-column label="自定义品牌" prop="brandname" min-width="150" :show-overflow-tooltip="true"
              v-if="vuex.alias_name == 'yg_daqing'">
              <template slot-scope="scope">
                <el-button size="mini" type="text" @click="modbrand(scope.row)">
                  {{ scope.row.brandname == '' ? '未配置' : scope.row.brandname }}</el-button>
              </template>
            </el-table-column>
            <!-- <el-table-column label="商城售价" min-width="150" prop="price">
              <template slot-scope="scope">
                <el-input size="mini" v-model="scope.row.price" @blur="savePrice(scope.row,$event)" disabled></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="discount" label="商品折扣" width="150">
              <template slot-scope="scope">
                <el-input size="mini" v-model="scope.row.discount" @blur="savePrice(scope.row,$event)"
                  @focus="getPrice(scope.row)"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="gover_discount" label="平台折扣" min-width="100"></el-table-column>
            <el-table-column v-if="vuex.alias_name == 'shuidianbaju'" label="八局折扣" min-width="100">
              <template slot-scope="scope">
                <span>{{scope.row.baju_discount}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="criterion_price" label="标准售价" min-width="150"></el-table-column> -->
            <el-table-column prop="discount_price" label="平台售价" min-width="150">
              <template slot-scope="scope">
                <el-input size="mini" v-model="scope.row.discount_price" @blur="savePrice(scope.row, $event)"
                  @focus="getPrice(scope.row)" :disabled="dis(scope.row)"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="cost_price" label="进价" min-width="150"></el-table-column>
            <el-table-column prop="cost_price" label="进售比" :sortable="true" :sort-method="sortByVesselName"
              min-width="100">
              <template slot-scope="scope">
                <span>{{ scope.row.cost_price == 0 ? '--' : fixeds(scope.row.discount_price /
                  scope.row.cost_price, 2) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品库存" min-width="150" prop="stock">
              <template slot-scope="scope">
                <el-input size="mini" v-model="scope.row.stock" @blur="saveStock(scope.row, $event)"
                  :disabled="dis(scope.row)"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="市场价" prop="mkt_price" min-width="150"></el-table-column>
            <el-table-column label="单位" prop="unit" min-width="100"></el-table-column>
            <el-table-column label="添加时间" min-width="150" prop="add_date">
              <template slot-scope="scope">
                <span>{{ timestampToTime2(scope.row.add_date) }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="company_name" label="所属公司" :sortable="true" min-width="200"
              :show-overflow-tooltip="true"></el-table-column>
            <el-table-column prop="company_name" label="上下架" fixed="right" min-width="150">
              <template slot-scope="scope">
                <el-tag size="mini" v-bind:type="scope.row.state == 0 ? 'danger' : 'success'">
                  {{ scope.row.state == 0 ? '已下架' : '已上架' }}</el-tag>
                <el-button size="mini" type="text" @click.stop="state(scope.row, 1)"
                  :disabled="dis(scope.row)">上架</el-button>
                <el-button size="mini" type="text" @click.stop="state(scope.row, 2)"
                  :disabled="dis(scope.row)">下架</el-button>
              </template>
            </el-table-column>
            <!-- <el-table-column label="操作" :sortable="true" fixed="right" prop="state" min-width="120">
              <template slot-scope="scope">
                <el-button size="mini" type="text" @click.stop="del(scope.row)"
                  v-if="(scope.row.state == 1 && vuex.alias_name == 'shx_jw') ? false : true">删除</el-button>
                <el-popover placement="left" width="376" v-if="tongmeiFlag == true" trigger="click">
                  <el-button type="text" @click="add">新增</el-button>
                  <el-table :data="gridDatas">
                    <el-table-column width="150" property="price" label="价格">
                      <template slot-scope="scope">
                        <el-input size="mini" v-model="scope.row.price"></el-input>
                      </template>
                    </el-table-column>
                    <el-table-column width="100" property="amount" label="数量">
                      <template slot-scope="scope">
                        <el-input size="mini" v-model="scope.row.amount"></el-input>
                      </template>
                    </el-table-column>
                    <el-table-column width="100" label="操作">
                      <template slot-scope="scope">
                        <el-button size="mini" type="text" @click="dels(scope.row)">删除</el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                  <el-button type="text" @click="save(scope.row)">保存</el-button>
                  <el-button slot="reference" type="text" @click="showladder(scope.row)">阶梯报价</el-button>
                </el-popover>
                <el-button size="mini" type="text" @click.stop="check(scope.row)"
                  v-if="vuex.alias_name == '内蒙古自治区电商' || vuex.alias_name == 'bs_gansu' ? true : false">状态</el-button>
                <el-dropdown v-if="vuex.alias_name == 'yy_cs' ? true : false" style="margin-left:10px;color:#409eff">
                  <span class="el-dropdown-link">
                    修改<i class="el-icon-arrow-down el-icon--right"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item @click.native="getCateInfo(scope.row)">修改属性</el-dropdown-item>
                    <el-dropdown-item @click.native="getAreaInfo(scope.row)">修改产地</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
                <el-button type="text"
                  v-if="vuex.alias_name == 'bs_swhy' || vuex.alias_name == 'bs' || vuex.alias_name == 'bs_welfare'"
                  @click="swhymod(scope.row)">修改属性</el-button>
              </template>
            </el-table-column> -->
          </el-table>

          <div class="paging1">
            <el-pagination @size-change="handleSizeChange1" @current-change="handleCurrentChange1"
              :current-page="currentPage1" :page-sizes="[20, 50, 100]" :page-size="pagesize1"
              layout="total, sizes, prev, pager, next, jumper" :total="total1"></el-pagination>
          </div>
        </div>
      </div>
    </div>
    <div id="app2" v-bind:style="'height:' + (bodyHeight - 137) + 'px'" v-show="!showflag">
      <div class="top shadow" v-bind:style="'height:' + (bodyHeight - 142) / 2 + 'px'">
        <div class="search">
          <span>
            <!--<i class="el-icon-circle-plus"></i>-->
            选品池
          </span>
          <div class="list">
            <!-- <el-input v-model="keyWord" size="mini" placeholder="请输入分类或商品名称" style="width: 219px;" class="input1" @keyup.native="put($event)" @keydown.up.native='selectUp' @keydown.down.native='1'></el-input>
				    <el-select v-model="form.region"  placeholder="按分类搜索" class="input2" size="mini"  @change="change0">
				      	<el-option label="分类" value="cate"></el-option>
				        <el-option label="商品" value="goods"></el-option>
				        <el-option label="严选" value="yanxuan"></el-option>
            </el-select>-->
            <!--<el-input
	              size="mini"
	              style="width:150px"
	              placeholder="品牌"
	              @keyup.native="puts($event)"
	              v-model="vuex.brandName"
            ></el-input>-->
            <el-input size="mini" style="width:150px" placeholder="sku" v-model="search_sku" clearable></el-input>
            <el-input size="mini" style="width:150px" placeholder="关键字" v-model="search_keyword" clearable class="m5">
            </el-input>
            <el-select v-model="is_important" placeholder="是否重点" style="width:100px" size="mini" clearable
              v-if="vuex.alias_name == 'shx_jw'">
              <el-option label="自选商品" :value="0"></el-option>
              <el-option label="重点商品" :value="1"></el-option>
            </el-select>
            <!-- <el-input v-model="vuex.keyWord" size="mini" placeholder="请输入分类或商品名称" style="width: 250px;"
              @keyup.native="put($event)" @keydown.up.native="selectUp" @keydown.down.native="selectDown">
              <el-select v-model="vuex.region" placeholder="按分类搜索" size="mini" style="width:80px" @change="change0"
                slot="append">
                <el-option label="分类" value="cate"></el-option>
                <el-option label="商品" value="goods"></el-option>
              </el-select>
              <i slot="suffix" class="el-input__icon el-icon-copy-document"
                style="cursor: pointer;color:#409eff;font-size:16px" v-if="vuex.region == 'cate'"
                @click="cateflag = true"></i>
            </el-input> -->
            <div id="goodList" v-show="goodFlag" @mousemove="enter" @mouseout="out">
              <ul>
                <li v-for="(item, index) in returnGood" :key="item.cate_id" :title="messages(item)"
                  @click="pointGood(item)" :class="index == now ? 'active' : ''">
                  {{ item.cate_name }}{{ item.full_name }}{{ item.brand_name }}</li>
              </ul>
            </div>
            <!--<el-button size="mini" @click="Moreoptions" >高级搜索</el-button>-->

            <div class="darkBox" v-if="darkFlag">
              <div v-drag class="receive shadow">
                <h3>
                  更多选项
                  <span @click="resetForm">×</span>
                </h3>
                <div class="receivePart">
                  <el-form :model="vuex" :inline="true" ref="ruleForm" label-width="100px" class="demo-ruleForm"
                    size="mini">
                    <el-form-item class="form_item" label="标签：">
                      <el-select v-model="vuex.tag_id" placeholder="选择标签" size="mini" class="width126"
                        @change="changetag($event)">
                        <el-option label="标签不限" value=" "></el-option>
                        <el-option v-for="item in returntag" :label="item.tag_name" :value="item.tag_id"
                          :key="item.tag_id"></el-option>
                      </el-select>
                    </el-form-item>

                    <el-form-item class="form_item" label="品牌：">
                      <el-input size="mini" class="width126" placeholder="品牌" @keyup.native="puts($event)"
                        v-model="vuex.brandName"></el-input>
                    </el-form-item>

                    <el-form-item class="form_item" label="公司：" v-if="vuex.alias_name == 'yc_yangcai_dianzi'">
                      <el-select v-model="vuex.company_id" placeholder="选择公司" size="mini" style="width:365px" clearable>
                        <el-option v-for="item in companyList" :key="item.company_id" :label="item.company_name"
                          :value="item.company_id"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-form>
                </div>
                <div id="brandList" v-show="brandFlags">
                  <ul>
                    <li v-for="(item, index) in returnBrands" :key="index" @click="pointBrands(item)">{{ item.brand_name
                    }}
                    </li>
                  </ul>
                </div>
                <div class="button">
                  <el-button type="primary" class="sure" @click="sure">确认</el-button>
                  <el-button type="primary" class="delete" @click="resetForm">取消</el-button>
                </div>
              </div>
            </div>
            <!--标签：-->
            <!--<el-select
	              v-model="vuex.tag_id"
	              placeholder="选择标签"
	              size="mini"
	              style="width:100px"
	              @change="changetag($event)"
	              slot="append"
	            >
	              <el-option label="标签不限" value=" "></el-option>
	              <el-option
	                v-for="item in returntag"
	                :label="item.tag_name"
	                :value="item.tag_id"
	                :key="item.tag_id"
	              ></el-option>
            </el-select>-->
          </div>
          <!-- <el-button size="mini" @click="Moreoptions">高级搜索</el-button> -->
          <div class="pin">
            <el-input @click.stop.native="correct" size="mini" class="input0 m5" placeholder="选择平台分类" v-model="treeName">
            </el-input>
            <el-tree :data="options" :props="defaultProps" @node-click="handleNodeClick" node-key="id"
              :default-expanded-keys="[0]" :accordion="true" v-if="treeFlag" :filter-node-method="filterNode"
              ref="tree22">
            </el-tree>
          </div>
          <!-- <div class="pin">
            <el-input slot="reference" size="mini" class="input0" :placeholder="placeholder"
              v-if="vuex.platFlag == true ? true : false" v-model="brand" @keyup.native="search($event)" @focus="point"
              @keydown.up.native="selectUp2" @keydown.down.native="selectDown2"></el-input>
            <div class="brandlist" v-if="listFlag" @mousemove="enter2" @mouseout="out2">
              <ul>
                <li v-for="(item,index) in returnBrand" :key="item.index" @click="pointBrand(item)"
                  :class="index == now2?'active':''">{{item.brand_name}}</li>
              </ul>
            </div>
          </div> -->

          <div class="pin">
            <!--<el-button class="btn1" @click="bShow" type="primary">移入商品池</el-button>-->
            <!-- <el-select v-model="form.regioner"  placeholder="选择平台分类" class="input6 margin" size="mini" @change="change2($event)" v-if="zcFlag">
					      <el-option
					      	v-for = "item in options"
					      	:label="item.cate_name+'('+item.goods_count+')'"
					      	:key = "item.id"
					      	:value = 'item.id'>
					      </el-option>
            </el-select>-->

            <!--<el-input
		          	@click.stop.native="correct"

		            size="mini"
		            class="input0"
		            placeholder="选择平台分类"
								v-model="treeName"
            ></el-input>-->

            <!--<el-input
		            v-model="keyword"
		            size="mini"
		            placeholder="请输入平台的分类"
		            class="input0"
		            @keyup.native="lei($event)"
		            @keydown.up.native="selectUp0"
		            @keydown.down.native="selectDown0"
		            v-if="zcFlag1"
            ></el-input>-->
            <!--<div id="goodList0" v-show="goodFlag0" @mousemove="enter0" @mouseout="out0">
		            <ul>
		              <li
		                v-for="(item,index) in returnGood0"
		                :key="item.id"
		                @click="pointGood0(item)"
		                :class="index == now0? 'active':''"
		              >{{item.cate_name}}{{item.full_name}}</li>
		            </ul>
            </div>-->
            <!--<el-button
		            @click.stop="correct"
		            type="success"
		            size="mini"
		            v-if="butFlag"
            >{{title}}</el-button>-->
            <!--<el-input
		            slot="reference"
		            size="mini"
		            class="input0"
		            :placeholder="placeholder"
		            v-if="vuex.platFlag == true ? true : false"
		            v-model="brand"
		            @keyup.native="search($event)"
		            @keydown.up.native="selectUp2"
		            @keydown.down.native="selectDown2"
            ></el-input>-->

            <!--<el-button class="addbtn1" @click="addgenre">添加政采分类</el-button>-->
            <!--<el-input v-model="genername" size="mini" placeholder="请输入分类" style="width: 219px;" class="input1" ></el-input>-->
            <el-button size="mini" type="primary" @click="find_good()">查询</el-button>
            <i class="el-icon-refresh" style="font-size: 30px;vertical-align: middle;margin:0 8px;cursor: pointer;"
              @click="reset_good"></i>
            <el-button class="movegoods" size="mini" @click="bShow" type="success">移入商品池</el-button>
          </div>
        </div>

        <el-table ref="multipleTables" :data="tableData3" @row-click="rowClick"
          :max-height="((bodyHeight - 142) / 2) - 70" tooltip-effect="dark" style="width: 100%"
          @selection-change="handleSelectionChange">
          <el-table-column type="selection" fixed="left" width="50" :selectable="checkSelectable"></el-table-column>
          <el-table-column prop="sku" label="商品编号" min-width="100">
            <template slot-scope="scope">
              <el-button size="mini" type="success" @click="checkGood(scope.row)">{{ scope.row.sku }}</el-button>
            </template>
          </el-table-column>
          <el-table-column label="商品分类" min-width="100" :show-overflow-tooltip="true" prop="category_one.cate_name">
          </el-table-column>
          <el-table-column label="平台分类" min-width="100" :show-overflow-tooltip="true" prop="cate_name">
          </el-table-column>
          <el-table-column label="平台品牌" min-width="100" :show-overflow-tooltip="true" prop="brand_name">
          </el-table-column>
          <!-- <el-table-column label="商品来源" min-width="100" prop="belong">
            <template slot-scope="scope">
              <span>{{scope.row.belong == 'self' ? '自营商品' : '网易严选'}}</span>
            </template>
          </el-table-column> -->
          <el-table-column prop="type" label="商品类型" min-width="90" :formatter="formatState"></el-table-column>
          <el-table-column prop="type" label="军网标签" min-width="150" v-if="vuex.alias_name == 'shx_jw'">
            <template slot-scope="scope">
              <span>{{ scope.row.is_important == 1 ? "重点商品" : scope.row.is_important == 2 ? "快速商品" : "自选商品" }}</span>
              <!-- <span @click.stop>
                <el-switch v-model="scope.row.is_important" active-text="重点" inactive-text="自选" :active-value="1"
                  :inactive-value="0" @change="states(scope.row)">
                </el-switch>
              </span> -->
            </template>
          </el-table-column>
          <el-table-column prop="goods_name" label="商品名称" min-width="200" :show-overflow-tooltip="true">
          </el-table-column>
          <el-table-column label="主图详图是否齐全" min-width="120">
            <template slot-scope="scope">
              <span :class="active_tab(scope.row.is_yes_img)">{{
                scope.row.is_yes_img == 1 ? '是' : '否'
              }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="upc" label="商品条形码" width="120" :show-overflow-tooltip="true">
            <template slot-scope="scope">
              <span :class="active_tabs(scope.row.upc)">{{
                scope.row.upc == '' ? '无' : scope.row.upc
              }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="sale_specifications" label="销售规格" min-width="100"></el-table-column>
          <el-table-column prop="standard_unit" label="标准计量单位" min-width="100"></el-table-column>
          <el-table-column prop="shop_price" label="商城售价" min-width="100"></el-table-column>
          <el-table-column prop="stock" label="商品库存" min-width="100"></el-table-column>
          <el-table-column prop="company.company_name" label="所属公司" min-width="200" :show-overflow-tooltip="true">
          </el-table-column>
        </el-table>

        <div class="paging">
          <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
            :current-page="vuex.currentPage" :page-sizes="[20, 50, 100]" :page-size="vuex.pagesize"
            layout="total, sizes, prev, pager, next, jumper" :total="total"></el-pagination>
        </div>
      </div>
      <div class="bottom shadow" v-bind:style="'height:' + (bodyHeight - 142) / 2 + 'px'">
        <div class="search1">
          <span class="chi">商品池</span>
          <div class="lili">
            <el-input v-model="keyWord1" size="mini" placeholder="请输入分类或商品名称" @keyup.native="put1"
              @keydown.up.native="selectUp1" @keydown.down.native="selectDown1">
              <el-select v-model="form.regionn" placeholder="按分类搜索" style="width:80px;" size="mini" @change="change3"
                slot="append">
                <el-option label="分类" value="cate"></el-option>
                <el-option label="商品" value="goods"></el-option>
                <el-option label="供应商" value="supplier"></el-option>
                <el-option label="品牌" value="brand"></el-option>
                <el-option label="物料编码" value="matnr" v-if="vuex.alias_name == 'yg_zcyp'"></el-option>
              </el-select>
            </el-input>
            <div id="goodList1" v-show="goodFlag1" @mousemove="enter1" @mouseout="out1">
              <ul>
                <li v-for="(item, index) in returnGood1" :key="item.id" :title="messageGood(item)"
                  @click="pointGood1(item)" :class="index == now1 ? 'active' : ''">
                  {{ item.cate_name }}{{ item.goods_name }}{{ item.brand_name }}</li>
              </ul>
            </div>
          </div>
          <div class="mod">
            <el-select v-model="is_importants" placeholder="是否重点" style="width:100px" size="mini" clearable
              v-if="vuex.alias_name == 'shx_jw'" class="m5" @change="reset_plat_good">
              <el-option label="自选商品" :value="0"></el-option>
              <el-option label="重点商品" :value="1"></el-option>
            </el-select>
            <el-select v-if="vuex.alias_name == 'shx_jw'" v-model="platform_approve_status" placeholder="审核状态" size="mini"
              style="width:100px" @change="reset_plat_good" slot="append" clearable>
              <el-option label="待审核" value="0"></el-option>
              <el-option label="审核通过" value="1"></el-option>
              <el-option label="审批拒绝" value="2"></el-option>
              <el-option label="审核中" value="3"></el-option>
              <el-option label="已推送审核" value="4"></el-option>
            </el-select>
            <span style="margin:0 2px 0 20px">批量操作:</span>
            <el-select v-if="belongflag" v-model="form.belong" placeholder="请选择" size="mini" style="width:100px"
              @change="change4" slot="append">
              <el-option label="全部" value></el-option>
              <!-- <el-option label="严选" value="yanxuan"></el-option> -->
              <el-option label="中汇豪泰" value="haotai"></el-option>
            </el-select>
            <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
              v-if="vuex.alias_name != 'hubei_wuhan' && vuex.alias_name != '内蒙古自治区电商' && vuex.alias_name != 'bs_gansu' && vuex.alias_name != 'yc_yangcai_dianzi' && vuex.alias_name != 'yy_nygyyw' && vuex.alias_name != 'new_shenzhen' && vuex.alias_name != 'shx_jw' ? true : false">
              <el-option label="请选择" value="0"></el-option>
              <el-option label="批量上架" value="1"></el-option>
              <el-option label="批量下架" value="2"></el-option>
              <el-option v-if="vuex.platType == 'request' ? true : false" label="批量更新" value="3"></el-option>
              <el-option label="批量导入" v-if="vuex.platType == 'request' ? true : false" value="4"></el-option>
              <el-option label="批量删除" value="5"></el-option>
              <el-option label="批量修改分类" value="6"></el-option>
              <el-option label="批量修改商品" value="10"
                v-if="vuex.alias_name == 'yg_daqing' || vuex.alias_name == 'yg_gs' || vuex.alias_name == 'yg_nmg' || vuex.alias_name == 'yg_hongyuan' || vuex.alias_name == 'yg_shandong' ? true : false">
              </el-option>
              <el-option label="批量重新推送" value="14" v-if="developer_id == 1"></el-option>
              <el-option label="批量推送" value="15" v-if="vuex.alias_name == 'yy_cs'"></el-option>
              <el-option label="批量修改" value="19" v-if="vuex.alias_name == 'yy_cs'"></el-option>
            </el-select>
            <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
              v-if="vuex.alias_name == 'hubei_wuhan' ? true : false">
              <el-option label="请选择" value="0"></el-option>
              <el-option label="批量上架" value="1"></el-option>
              <el-option label="批量下架" value="2"></el-option>
              <el-option label="批量上传" value="7"></el-option>
              <el-option label="批量更新价格" value="8"></el-option>
              <el-option label="批量更新库存" value="9"></el-option>
            </el-select>
            <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
              v-if="vuex.alias_name == '内蒙古自治区电商' || vuex.alias_name == 'bs_gansu' ? true : false">
              <el-option label="请选择" value="0"></el-option>
              <el-option label="批量上架" value="11"></el-option>
              <el-option label="批量下架" value="12"></el-option>
            </el-select>
            <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
              v-if="vuex.alias_name == 'yc_yangcai_dianzi' ? true : false">
              <el-option label="请选择" value="0"></el-option>
              <el-option label="批量上架" value="1"></el-option>
              <el-option label="批量下架" value="2"></el-option>
              <el-option label="批量更新" value="13"></el-option>
            </el-select>
            <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
              v-if="vuex.alias_name == 'yy_nygyyw' ? true : false">
              <el-option label="请选择" value="0"></el-option>
              <el-option label="批量发布商品" value="16"></el-option>
              <el-option label="批量更新商品" value="17"></el-option>
              <el-option label="批量删除" value="5"></el-option>
              <el-option label="批量更新状态" value="18"></el-option>
            </el-select>
            <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
              v-if="vuex.alias_name == 'new_shenzhen' ? true : false">
              <el-option label="请选择" value="0"></el-option>
              <el-option label="商品新增" value="20"></el-option>
              <el-option label="商品信息更新" value="21"></el-option>
              <el-option label="图片更新" value="22"></el-option>
              <el-option label="商品上架" value="23"></el-option>
              <el-option label="商品下架" value="24"></el-option>
              <el-option label="价格更新" value="25"></el-option>
            </el-select>
            <el-select v-model="batch_operation" placeholder="请选择" size="mini" style="width:120px" slot="append"
              v-if="vuex.alias_name == 'shx_jw' ? true : false">
              <el-option label="请选择" value="0"></el-option>
              <el-option label="商品新增" value="26"></el-option>
              <el-option label="商品信息更新" value="27"></el-option>
              <el-option label="图片更新" value="28"></el-option>
              <!-- <el-option label="商品上架" value="29"></el-option>
              <el-option label="商品下架" value="30"></el-option> -->
              <el-option label="价格更新" value="31"></el-option>
              <el-option label="更新信息结果" value="32"></el-option>
            </el-select>
            <!-- <el-select v-model="regionguid"  placeholder="请选择" size="mini" style="width:120px" slot="append" v-if="vuex.alias_name == 'yc_yangcai_dianzi' || vuex.alias_name == 'yg_hongyuan' ? true : false">
          	<el-option v-for="(item,index) in goodaddress" :key="index" :label="item.name" :value="item.gover_address_id"></el-option>
            </el-select>-->
            <el-input @click.stop.native="correctss" size="mini" class="input0" placeholder="选择地区" v-model="regionguname"
              v-if="vuex.alias_name == '内蒙古自治区电商' || vuex.alias_name == 'bs_gansu' ? true : false"></el-input>
            <el-tree :data="goodaddress" :props="defaultPropss" @node-click="handleNodeClickss" node-key="id"
              :default-expanded-keys="[0]" :accordion="true" v-if="treeFlagss" :filter-node-method="filterNodess"
              ref="tree22ss">
              <!--<span class="custom-tree-node" slot-scope="{ node, data }">
              <span>{{ node.label +'（' + data.goods_count +'）'}}</span>
              </span>-->
            </el-tree>
            <el-input @click.stop.native="corrects" size="mini" class="input0" placeholder="选择平台分类" v-model="treeNames"
              v-if="batch_operation == '6' ? true : false"></el-input>
            <el-tree :data="options" :props="defaultProps" @node-click="handleNodeClicks" node-key="id"
              :default-expanded-keys="[0]" :accordion="true" v-if="treeFlags" :filter-node-method="filterNodes"
              ref="tree22s">
              <!--<span class="custom-tree-node" slot-scope="{ node, data }">
              <span>{{ node.label +'（' + data.goods_count +'）'}}</span>
              </span>-->
            </el-tree>
            <el-button class="btn3 m5" @click="batchOperation" size="mini" type="success">提交</el-button>
          </div>
          <div class="num">
            <!--<span>商品数量：{{this.total1}}</span>-->
            <!-- <el-tooltip class="item" effect="dark" content="填折扣率（例:0.5 意思是批量改成5折）" placement="top" v-if="moneyflag">
              <el-input v-model="money" size="mini" placeholder="批量修改价格" class="changeprice"
                @keyup.native="changemoney"></el-input>
            </el-tooltip>
            <el-tooltip class="item" effect="dark" content="批量修改库存" placement="top" v-if="stockflag">
              <el-input v-model="stock" size="mini" placeholder="批量修改库存" class="changeprice" @keyup.native="changestock"
                ref="stock"></el-input>
            </el-tooltip> -->
            <!-- <el-tooltip effect="dark" content="导出" placement="top">
              <img class="imgs" @click="getExcel" src="../../../../assets/img/download.png" />
            </el-tooltip> -->
            <!-- <el-tooltip effect="dark" content="回收站" placement="top">
              <img class="imgs" @click="clearAll" src="../../../../assets/img/recycle.png" />
            </el-tooltip> -->
            <i class="el-icon-refresh" style="font-size: 30px;vertical-align: middle;margin:0 8px;cursor: pointer;"
              @click="update"></i>
            <!-- <el-button size="mini" type="primary" @click="lookLog">操作日志</el-button> -->
            <el-popover placement="right" v-if="vuex.alias_name == 'yc_yangcai_dianzi'" trigger="click">
              <el-select size="mini" style="width:100px" placeholder="推送状态" v-model="vuex.is_put" clearable
                @change="put_change">
                <el-option :value="1" label="未推送"></el-option>
                <el-option :value="2" label="推送成功"></el-option>
                <el-option :value="3" label="推送失败"></el-option>
              </el-select>
              <el-select size="mini" style="width:100px" placeholder="上架状态" v-model="vuex.state" clearable
                @change="put_change">
                <el-option :value="1" label="下架"></el-option>
                <el-option :value="2" label="上架"></el-option>
              </el-select>
              <el-button slot="reference" size="mini" type="text">更多查询</el-button>
            </el-popover>
            <a v-show="false" v-bind:href="url" id="download"></a>
          </div>
        </div>

        <el-table ref="multipleSelection" :data="tableData4" @row-click="rowClick2" border
          :max-height="((bodyHeight - 142) / 2) - 70" tooltip-effect="dark" @selection-change="handleSelectionChange1"
          style="width: 100%" @select-all="selectAll">
          <el-table-column type="selection" fixed="left" width="50"></el-table-column>
          <el-table-column label="商品编号" min-width="100" prop="sku">
            <template slot-scope="scope">
              <el-button size="mini" :type="scope.row.supplier_id == 0 ? 'danger' : 'success'"
                @click="checkGood(scope.row)">{{ scope.row.sku }}</el-button>
            </template>
          </el-table-column>
          <el-table-column prop="productcode" label="军网商品编码" min-width="120" v-if="vuex.alias_name == 'shx_jw'"
            key="productcode">
            <template slot-scope="scope">
              <span>{{ scope.row.productcode == '' ? '--' : scope.row.productcode }}</span>
            </template>
          </el-table-column>
          <el-table-column label="物料编码" min-width="100" prop="sku" v-if="vuex.alias_name == 'yg_zcyp'">
            <template slot-scope="scope">
              <!-- <el-button type="text" @click="modmatnr(scope.row)">{{ scope.row.matnr == '' ? '未配置' : scope.row.matnr }}</el-button> -->
              <span>{{ scope.row.matnr == '' ? '未配置' : scope.row.matnr }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品分类" min-width="100" :show-overflow-tooltip="true" prop="cate_name">
            <template slot-scope="scope">
              <el-button size="mini" type="text" v-if="vuex.alias_name == 'yy_cs'" @click="showCate(scope.row)">
                {{ scope.row.cate_name }}</el-button>
              <span v-else>{{ scope.row.cate_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品来源" min-width="100" prop="belong">
            <template slot-scope="scope">
              <span>{{ scope.row.belong == 'self' ? '自营商品' : '网易严选' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="推送结果" min-width="100" v-if="vuex.platType == 'request' ? true : false" prop="is_put">
            <template slot-scope="scope">
              <el-tag :type="putType(scope.row.is_put)">{{ putText(scope.row.is_put) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" prop="goods_name" :show-overflow-tooltip="true" min-width="250">
            <template slot-scope="scope">
              <el-button size="mini" type="text" @click="modname(scope.row)" :disabled="dis(scope.row)">{{
                scope.row.goods_name }}</el-button>
            </template>
          </el-table-column>
          <el-table-column label="推送状态" prop="goods_name" width="100" v-if="vuex.alias_name == 'yc_yangcai_dianzi'">
            <template slot-scope="scope">
              <span>{{ put_type(scope.row.is_put) }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="type" label="军网标签" min-width="90" v-if="vuex.alias_name == 'shx_jw'">
            <template slot-scope="scope">
              <span>{{ scope.row.is_important == 1 ? "重点商品" : scope.row.is_important == 2 ? "快速商品" : "自选商品" }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="type" label="平台审核" min-width="100" v-if="vuex.alias_name == 'shx_jw'">
            <template slot-scope="scope">
              <span v-bind:class="show_statuss(scope.row)">{{ approve_status_show(scope.row) }}</span>
              <el-button size="mini" type="text" @click.stop="again(scope.row)" v-if="scope.row.approve_status == 2">
                重新提交审核</el-button>
            </template>
          </el-table-column>
          <el-table-column prop="approve_details" label="审核详情" min-width="150" v-if="vuex.alias_name == 'shx_jw'">
          </el-table-column>
          <el-table-column prop="type" :label="TEXT.company_name_short + '审核'" min-width="100">
            <template slot-scope="scope">
              <span v-bind:class="show_status(scope.row.shx_approve_status)">{{ scope.row.shx_approve_status == 0 ? '等待审核'
                : scope.row.shx_approve_status == 1 ? '已通过' : '不通过' }}</span>
              <el-button size="mini" type="text" @click.stop="del(scope.row)"
                v-if="scope.row.shx_approve_status != 2 ? false : true">删除</el-button>
            </template>
          </el-table-column>
          <!-- <el-table-column label="同步" prop="goods_name" :show-overflow-tooltip="true" width="80">
            <template slot-scope="scope">
              <el-button size="mini" @click="tongbu(scope.row)">同步</el-button>
            </template>
          </el-table-column> -->
          <el-table-column label="商品编码" prop="goods_name" v-if="hebeiFlag" min-width="200">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.product_id" @blur="saveproductId(scope.row)"
                @focus="getproductId(scope.row)"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" prop="goods_name" v-if="hebeiFlag" min-width="200">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.product_name" @blur="saveproductName(scope.row)"
                @focus="getproductName(scope.row)" :title="scope.row.product_name"></el-input>
            </template>
          </el-table-column>
          <el-table-column v-if="hebeiFlag" label="商品参考链接" prop="goods_name" min-width="200">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.product_url" @blur="saveproductUrl(scope.row)"
                @focus="getproductUrl(scope.row)" :title="scope.row.product_url"></el-input>
            </template>
          </el-table-column>
          <el-table-column v-if="tongmeiFlag" label="自营商品价格" prop="goods_name" min-width="150">
            <template slot-scope="scope">
              <el-input size="mini" @blur="saveproductsPrice1(scope.row)" @focus="getproductsPrice1(scope.row)"
                v-model="scope.row.product_price"></el-input>
            </template>
          </el-table-column>
          <el-table-column v-if="tongmeiFlag" label="自营参考链接" prop="goods_name" min-width="200">
            <template slot-scope="scope">
              <el-input size="mini" @blur="saveproductsUrl1(scope.row)" @focus="getproductsUrl1(scope.row)"
                v-model="scope.row.product_url" :title="scope.row.product_url"></el-input>
            </template>
          </el-table-column>
          <el-table-column v-if="tongmeiFlag" label="京东商品价格" prop="goods_name" min-width="150">
            <template slot-scope="scope">
              <el-input size="mini" @blur="saveproductsPrice2(scope.row)" @focus="getproductsPrice2(scope.row)"
                v-model="scope.row.jd_product_price"></el-input>
            </template>
          </el-table-column>
          <el-table-column v-if="tongmeiFlag" label="京东参考链接" prop="goods_name" min-width="200">
            <template slot-scope="scope">
              <el-input size="mini" @blur="saveproductsUrl2(scope.row)" @focus="getproductsUrl2(scope.row)"
                v-model="scope.row.jd_product_url" :title="scope.row.jd_product_url"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="品牌" prop="brand_name" min-width="150" :show-overflow-tooltip="true">
          </el-table-column>
          <el-table-column prop="upc" label="商品条形码" width="120" :show-overflow-tooltip="true">
          </el-table-column>
          <el-table-column label="自定义品牌" prop="brandname" min-width="150" :show-overflow-tooltip="true"
            v-if="vuex.alias_name == 'yg_daqing'">
            <template slot-scope="scope">
              <el-button size="mini" type="text" @click="modbrand(scope.row)">
                {{ scope.row.brandname == '' ? '未配置' : scope.row.brandname }}</el-button>
            </template>
          </el-table-column>
          <!-- <el-table-column label="商城售价" min-width="150" prop="price">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.price" @blur="savePrice(scope.row,$event)" disabled></el-input>
            </template>
          </el-table-column>
          <el-table-column prop="discount" label="商品折扣" width="150">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.discount" @blur="savePrice(scope.row,$event)"
                @focus="getPrice(scope.row)"></el-input>
            </template>
          </el-table-column>
          <el-table-column prop="gover_discount" label="平台折扣" min-width="100"></el-table-column>
          <el-table-column v-if="vuex.alias_name == 'shuidianbaju'" label="八局折扣" min-width="100">
            <template slot-scope="scope">
              <span>{{scope.row.baju_discount}}</span>
            </template>
          </el-table-column>
          <el-table-column prop="criterion_price" label="标准售价" min-width="150"></el-table-column> -->
          <el-table-column prop="discount_price" label="平台售价" min-width="150">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.discount_price" @blur="savePrice(scope.row, $event)"
                @focus="getPrice(scope.row)" :disabled="dis(scope.row)"></el-input>
            </template>
          </el-table-column>
          <el-table-column prop="cost_price" label="进价" min-width="150"></el-table-column>
          <el-table-column prop="cost_price" label="进售比" :sortable="true" :sort-method="sortByVesselName" min-width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.cost_price == 0 ? '--' : fixeds(scope.row.discount_price /
                scope.row.cost_price, 2) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品库存" min-width="150" prop="stock">
            <template slot-scope="scope">
              <el-input size="mini" v-model="scope.row.stock" @blur="saveStock(scope.row, $event)"
                :disabled="dis(scope.row)"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="市场价" prop="mkt_price" min-width="150"></el-table-column>
          <el-table-column label="单位" prop="unit" min-width="100"></el-table-column>
          <el-table-column label="添加时间" min-width="150" prop="add_date">
            <template slot-scope="scope">
              <span>{{ timestampToTime2(scope.row.add_date) }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="company_name" label="所属公司" :sortable="true" min-width="200"
            :show-overflow-tooltip="true"></el-table-column>
          <el-table-column prop="company_name" label="上下架" fixed="right" min-width="150">
            <template slot-scope="scope">
              <el-tag size="mini" v-bind:type="scope.row.state == 0 ? 'danger' : 'success'">
                {{ scope.row.state == 0 ? '已下架' : '已上架' }}</el-tag>
              <el-button size="mini" type="text" @click.stop="state(scope.row, 1)"
                :disabled="dis(scope.row)">上架</el-button>
              <el-button size="mini" type="text" @click.stop="state(scope.row, 2)"
                :disabled="dis(scope.row)">下架</el-button>
            </template>
          </el-table-column>
          <!-- <el-table-column label="操作" :sortable="true" fixed="right" prop="state" min-width="120">
            <template slot-scope="scope">
              <el-button size="mini" type="text" @click.stop="del(scope.row)"
                v-if="(scope.row.state == 1 && vuex.alias_name == 'shx_jw') ? false : true">删除</el-button>
              <el-popover placement="left" width="376" v-if="tongmeiFlag == true" trigger="click">
                <el-button type="text" @click="add">新增</el-button>
                <el-table :data="gridDatas">
                  <el-table-column width="150" property="price" label="价格">
                    <template slot-scope="scope">
                      <el-input size="mini" v-model="scope.row.price"></el-input>
                    </template>
                  </el-table-column>
                  <el-table-column width="100" property="amount" label="数量">
                    <template slot-scope="scope">
                      <el-input size="mini" v-model="scope.row.amount"></el-input>
                    </template>
                  </el-table-column>
                  <el-table-column width="100" label="操作">
                    <template slot-scope="scope">
                      <el-button size="mini" type="text" @click="dels(scope.row)">删除</el-button>
                    </template>
                  </el-table-column>
                </el-table>
                <el-button type="text" @click="save(scope.row)">保存</el-button>
                <el-button slot="reference" type="text" @click="showladder(scope.row)">阶梯报价</el-button>
              </el-popover>
              <el-button size="mini" type="text" @click.stop="check(scope.row)"
                v-if="vuex.alias_name == '内蒙古自治区电商' || vuex.alias_name == 'bs_gansu' ? true : false">状态</el-button>
              <el-dropdown v-if="vuex.alias_name == 'yy_cs' ? true : false" style="margin-left:10px;color:#409eff">
                <span class="el-dropdown-link">
                  修改<i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item @click.native="getCateInfo(scope.row)">修改属性</el-dropdown-item>
                  <el-dropdown-item @click.native="getAreaInfo(scope.row)">修改产地</el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
              <el-button type="text"
                v-if="vuex.alias_name == 'bs_swhy' || vuex.alias_name == 'bs' || vuex.alias_name == 'bs_welfare'"
                @click="swhymod(scope.row)">修改属性</el-button>
            </template>
          </el-table-column> -->
        </el-table>

        <div class="paging1">
          <el-pagination @size-change="handleSizeChange1" @current-change="handleCurrentChange1"
            :current-page="currentPage1" :page-sizes="[20, 50, 100]" :page-size="pagesize1"
            layout="total, sizes, prev, pager, next, jumper" :total="total1"></el-pagination>
        </div>
      </div>
    </div>
    <el-dialog title="收货地址" :visible.sync="dialogTableVisible">
      <el-table :data="gridData" :max-height="400">
        <el-table-column property="name" label="地区" align="center"></el-table-column>
        <el-table-column property="name" label="状态" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.goods == undefined ? '未设置' : scope.row.goods.status == 0 ? '已下架' : '已上架' }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <div class="darkBoxs" v-if="optionflag">
      <div class="main">
        <div class="top">
          <span>类目属性</span>
          <i class="el-icon-close right" @click="optionflag = false"></i>
        </div>
        <div class="middle">
          <h3>销售属性</h3>
          <div class="bidding" v-for="(item, index) in dan1" :key="index">
            <p>
              <span>{{ item.option_type == 1 ? '*' : '' }}</span>
              {{ item.attr_name }}：
            </p>
            <el-select filterable style="width:100%;" size="mini" v-model="forms[item.category_attr_id].value">
              <el-option v-for="items in item.attr_values" :key="items.category_attr_value_id"
                :label="items.attr_value_name" :value="items.category_attr_value_id"></el-option>
            </el-select>
          </div>
          <div class="bidding" v-for="(item, index) in duo1" :key="index">
            <p>
              <span>{{ item.option_type == 1 ? '*' : '' }}</span>
              {{ item.attr_name }}：
            </p>
            <el-select filterable style="width:100%;" size="mini" v-model="forms[item.category_attr_id].value" multiple>
              <el-option v-for="items in item.attr_values" :key="items.category_attr_value_id"
                :label="items.attr_value_name" :value="items.category_attr_value_id"></el-option>
            </el-select>
          </div>
          <div class="bidding" v-for="(item, index) in shu1" :key="index">
            <p>
              <span>{{ item.option_type == 1 ? '*' : '' }}</span>
              {{ item.attr_name }}：
            </p>
            <el-input filterable style="width:100%;" size="mini" v-model="forms[item.attr_id].value">
            </el-input>
          </div>
          <h3>商品属性</h3>
          <div class="bidding" v-for="(item, index) in dan2" :key="index">
            <p>
              <span>{{ item.option_type == 1 ? '*' : '' }}</span>
              {{ item.attr_name }}：
            </p>
            <el-select filterable style="width:100%;" size="mini" v-model="forms[item.category_attr_id].value">
              <el-option v-for="items in item.attr_values" :key="items.category_attr_value_id"
                :label="items.attr_value_name" :value="items.category_attr_value_id"></el-option>
            </el-select>
          </div>
          <div class="bidding" v-for="(item, index) in duo2" :key="index">
            <p>
              <span>{{ item.option_type == 1 ? '*' : '' }}</span>
              {{ item.attr_name }}：
            </p>
            <el-select filterable style="width:100%;" size="mini" v-model="forms[item.category_attr_id].value" multiple>
              <el-option v-for="items in item.attr_values" :key="items.category_attr_value_id"
                :label="items.attr_value_name" :value="items.category_attr_value_id"></el-option>
            </el-select>
          </div>
          <div class="bidding" v-for="(item, index) in shu2" :key="index">
            <p>
              <span>{{ item.option_type == 1 ? '*' : '' }}</span>
              {{ item.attr_name }}：
            </p>
            <el-input style="width:100%;" size="mini" v-model="forms[item.attr_id].value">
            </el-input>
          </div>
        </div>

        <div class="bottom">
          <el-button size="mini" @click="optionflag = false" type="primary">确认</el-button>
        </div>
      </div>
    </div>
    <div class="darkBoxs" v-if="optionflagsssss">
      <div class="main">
        <div class="top">
          <span>{{ attrName }}</span>
          <i class="el-icon-close right" @click="optionflagsssss = false"></i>
        </div>
        <div class="middle">
          <h3>商品属性</h3>
          <div class="bidding" v-for="(item, index) in shu1" :key="index">
            <p>
              <span>*</span>
              {{ item.attr_name }}：
            </p>
            <el-input style="width:100%;" size="mini" v-model="forms[item.id].value"></el-input>
          </div>
        </div>
        <div class="bottom">
          <el-button size="mini" @click="closebb" type="primary">确认</el-button>
        </div>
      </div>
    </div>
    <div class="darkBoxs" v-if="jwflag">
      <div class="main">
        <div class="top">
          <span>分类属性</span>
          <i class="el-icon-close right" @click="jwflag = false"></i>
        </div>
        <div class="middle">
          <!-- <div v-for="(item,index) in jwform" :key="index">
            <h3>{{item.name}}</h3>
            <div class="bidding" v-for="(items,indexs) in item.child" :key="indexs">
              <p>
                <span v-if="items.is_must == 1">*</span>
                {{items.name}}：
              </p>
              <el-input style="width:100%;" size="mini" v-model="items.val"></el-input>
            </div>
          </div> -->
          <div class="bidding" v-for="(item, index) in shu1" :key="index">
            <p>
              <span>{{ item.isrequire == 'true' ? '*' : '' }}</span>
              {{ item.param_name }}：
            </p>
            <el-input filterable style="width:100%;" size="mini" v-model="forms[item.param_id].value">
            </el-input>
          </div>
          <div class="bidding" v-for="(item, index) in num1" :key="index">
            <p>
              <span>{{ item.isrequire == 'true' ? '*' : '' }}</span>
              {{ item.param_name }}：
            </p>
            <el-input type="number" filterable style="width:100%;" size="mini" v-model="forms[item.param_id].value">
            </el-input>
          </div>
          <div class="bidding" v-for="(item, index) in dan1" :key="index">
            <p>
              <span>{{ item.isrequire == 'true' ? '*' : '' }}</span>
              {{ item.param_name }}：
            </p>
            <el-select filterable style="width:100%;" size="mini" v-model="forms[item.param_id].value">
              <el-option v-for="items in item.paramsvalues" :key="items.value_id" :label="items.value_text"
                :value="items.value_id"></el-option>
            </el-select>
          </div>
          <div class="bidding" v-for="(item, index) in duo1" :key="index">
            <p>
              <span>{{ item.isrequire == 'true' ? '*' : '' }}</span>
              {{ item.param_name }}：
            </p>
            <el-select filterable style="width:100%;" size="mini" v-model="forms[item.param_id].value" multiple>
              <el-option v-for="items in item.paramsvalues" :key="items.value_id" :label="items.value_text"
                :value="items.value_id"></el-option>
            </el-select>
          </div>
        </div>
        <div class="bottom">
          <el-button size="mini" @click="closejw" type="primary">确认</el-button>
        </div>
      </div>
    </div>
    <div class="darkBoxs" v-if="optionflags">
      <div class="main">
        <div class="top">
          <span>{{ attrName }}</span>
          <i class="el-icon-close right" @click="optionflags = false"></i>
        </div>
        <div class="middle">
          <h3>销售属性</h3>
          <div class="bidding" v-for="(item, index) in dan1" :key="index">
            <p>
              <span>*</span>
              {{ item.attrNm }}：
            </p>
            <el-select filterable style="width:100%;" size="mini" v-model="forms[item.attrNm].value">
              <el-option v-for="items in item.attr_values" :key="items" :label="items" :value="items"></el-option>
            </el-select>
          </div>
          <h3>商品属性</h3>
          <div class="bidding" v-for="(item, index) in dan2" :key="index">
            <p>
              <span>*</span>
              {{ item.attrNm }}：
            </p>
            <el-select filterable style="width:100%;" size="mini" v-model="forms[item.attrNm].value">
              <el-option v-for="items in item.attr_values" :key="items" :label="items" :value="items"></el-option>
            </el-select>
          </div>
          <h3 v-if="showSystem">系统属性</h3>
          <div class="bidding" v-if="showSystem">
            <p>
              <span>*</span>
              操作系统：
            </p>
            <el-select filterable style="width:100%;" size="mini" v-model="systemType">
              <el-option label="无" value="false"></el-option>
              <el-option v-for="item in returnSystem" :key="item.paraKey" :label="item.paraName" :value="item.paraKey">
              </el-option>
            </el-select>
          </div>
        </div>

        <div class="bottom">
          <el-button size="mini" @click="closeAttr" type="primary">确认</el-button>
        </div>
      </div>
    </div>
    <div class="darkBoxs" v-if="optionflagss">
      <div class="main">
        <div class="top">
          <span>{{ attrName }}</span>
          <i class="el-icon-close right" @click="optionflagss = false"></i>
        </div>
        <div class="middle">
          <div class="bidding" v-for="(item, index) in dan1" :key="index">
            <p>
              <!-- <span>*</span> -->
              {{ item.attr_name }}：
            </p>
            <el-input style="width:100%;" size="mini" v-model="forms[item.attr_name].value" clearable></el-input>
          </div>
        </div>
        <div class="bottom">
          <el-button size="mini" @click="closeAttr" type="primary">确认</el-button>
        </div>
      </div>
    </div>
    <div class="darkBoxs" v-if="optionflagsss">
      <div class="main">
        <div class="top">
          <span>选择分类</span>
          <i class="el-icon-close right" @click="optionflagsss = false"></i>
        </div>
        <div class="middle">
          <el-input size="mini" class="input0" placeholder="选择平台分类" v-model="treeNamesss"></el-input>
          <el-tree :data="options" :props="defaultProps" @node-click="handleNodeClicksss" highlight-current
            :expand-on-click-node="false" node-key="id" :default-expanded-keys="[0]" :accordion="true"
            :filter-node-method="filterNodesss" ref="tree3">
            <!--<span class="custom-tree-node" slot-scope="{ node, data }">
            <span>{{ node.label +'（' + data.goods_count +'）'}}</span>
            </span>-->
          </el-tree>
        </div>
        <div class="bottom">
          <el-button size="mini" @click="sureCate" type="primary">确认</el-button>
        </div>
      </div>
    </div>
    <div class="darkBoxs" v-if="optionflagssss">
      <div class="main">
        <div class="top">
          <span>{{ attrName }}</span>
          <i class="el-icon-close right" @click="optionflagssss = false"></i>
        </div>
        <div class="middle">
          <h3>商品属性</h3>
          <div class="bidding" v-for="(item, index) in shu1" :key="index">
            <p>
              <span>*</span>
              {{ item.attr_name }}：
            </p>
            <el-input style="width:100%;" size="mini" v-model="forms[item.id].value"></el-input>
          </div>
        </div>
        <div class="bottom">
          <el-button size="mini" @click="closeswhy" type="primary">确认</el-button>
        </div>
      </div>
    </div>
    <div class="darkBoxs" v-if="cateflag">
      <div class="main">
        <div class="top">
          <span>选择分类</span>
          <i class="el-icon-close right" @click="cateflag = false"></i>
        </div>
        <div class="middle">
          <el-input size="mini" class="input0" placeholder="选择平台分类" v-model="cateName"></el-input>
          <el-tree :data="cateList" :props="defaultProps" @node-click="cateNodeClick" highlight-current
            :expand-on-click-node="false" node-key="id" :default-expanded-keys="[0]" :accordion="true"
            :filter-node-method="cateNode" ref="catetree">
            <!--<span class="custom-tree-node" slot-scope="{ node, data }">
            <span>{{ node.label +'（' + data.goods_count +'）'}}</span>
            </span>-->
          </el-tree>
        </div>
        <div class="bottom">
          <el-button size="mini" @click="cateflag = false" type="primary">取消</el-button>
        </div>
      </div>
    </div>

    <div class="darkBoxs" v-if="areaflag">
      <div class="mains">
        <div class="top">
          <span>{{ areaTitle }}</span>
          <i class="el-icon-close right" @click="areaflag = false; areaTitle = '商品产地'"></i>
        </div>
        <div class="middle">
          <el-select size="mini" v-model="goodsProvince" @change="provinceChange" filterable>
            <el-option v-for="item in returnProvince" :key="item.gover_address_id" :label="item.name"
              :value="item.gover_address_id"></el-option>
          </el-select>
          <el-select size="mini" v-model="goodsCity" @change="cityChange" v-if="showCity" filterable>
            <el-option v-for="item in returnCity" :key="item.gover_address_id" :label="item.name"
              :value="item.gover_address_id"></el-option>
          </el-select>
          <el-select size="mini" v-model="goodsArea" v-if="showArea" filterable>
            <el-option v-for="item in returnArea" :key="item.gover_address_id" :label="item.name"
              :value="item.gover_address_id"></el-option>
          </el-select>
        </div>
        <div class="bottom">
          <el-button size="mini" @click="saveArea" type="primary">确认</el-button>
        </div>
      </div>
    </div>

    <!-- 操作日志弹窗 -->
    <div class="popup" style="z-index:999;" v-if="logFlag">
      <div class="popup_inside">
        <div class="inside_top">
          <span>操作日志</span>
          <i class="el-icon-close close" @click="logFlag = false; current_page = 1"></i>
        </div>
        <div class="inside_middle">
          <el-table v-loading="loadings" :data="tableData" style="width: 100%;overflow:auto;" height="520"
            :default-sort="{ prop: 'date' }">
            <el-table-column prop="add_date" label="操作时间" width="150" sortable>
              <template slot-scope="scope">
                <span>
                  {{ timestampToTime2(scope.row.add_date) }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="goods_name" label="商品" min-width="200" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="user_name" label="操作人" width="100">
            </el-table-column>
            <el-table-column class="address-resord" prop="action" label="操作项" min-width="80">
              <template slot="header" slot-scope="scope">
                <el-dropdown @command="filterTag">
                  <span class="el-dropdown-link">
                    操作项<i class="el-icon-arrow-down el-icon--right"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item command>全部</el-dropdown-item>
                    <el-dropdown-item v-for="item in record" :key="item.value" :command="item.value">{{ item.text }}
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </template>
            </el-table-column>
            <el-table-column prop="content" label="操作记录" min-width="200" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="ip" label="IP" min-width="100">
            </el-table-column>
          </el-table>
          <div class="pagings pagings-pop">
            <!-- <el-pagination @size-change="handleSizeChange_l" @current-change="handleCurrentChange_l" :current-page="current_page" :page-sizes="[2, 5, 10]" :page-size="per_page" layout="total, sizes, prev, pager, next, jumper" :total="total_l"></el-pagination> -->
            <el-pagination background @size-change="handleSizeChange_l" @current-change="handleCurrentChange_l"
              :current-page.sync="current_page" :page-size="per_page" layout="total, prev, pager, next,jumper"
              :total="total_l">
            </el-pagination>
          </div>
        </div>
        <div class="inside_bottom">
          <!-- <el-button size="mini" type="primary" @click="sureadds" class="sure">确 定</el-button> -->
        </div>
      </div>
    </div>
    <el-dialog title="提示" :visible.sync="dialogVisible" width="50%">
      <div style="height:200px;overflow:auto">
        <p v-for="(item, index) in message" :key="index" style="line-height:25px;">
          {{ item.platformGoodsCode + ' ' + item.message }}</p>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>

    <el-dialog title="提示" :visible.sync="jwdialogVisible" width="50%">
      <div style="height:200px;overflow:auto">
        <p v-for="(item, index) in jwmessage" :key="index" style="line-height:25px;">{{ item.sku + ' ' + item.state }}</p>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="jwdialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>

    <el-dialog title="提示" :visible.sync="ycdialogVisible" width="50%">
      <div style="height:200px;overflow:auto">
        <p v-for="(item, index) in ycmessage" :key="index" style="line-height:25px;">{{ item.sku + ' ' + item.reason }}
        </p>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="ycdialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>

    <div class="popup" style="z-index:999;" v-if="goodflag">
      <div class="popup_inside" style="width:100%">
        <div class="inside_top">
          <span>已推送商品</span>
          <i class="el-icon-close close" @click="goodflag = false"></i>
        </div>
        <div class="inside_middle">
          <el-input size="mini" v-model="skuId" placeholder="sku编码" style="width:150px"></el-input>
          <el-select size="mini" v-model="upAct" placeholder="是否入库" clearable>
            <el-option label="否" value="0"></el-option>
            <el-option label="是" value="1"></el-option>
          </el-select>
          <el-select size="mini" v-model="originGoodsUpAct" placeholder="上下架" clearable>
            <el-option label="下架" value="0"></el-option>
            <el-option label="上架" value="1"></el-option>
          </el-select>
          <el-select size="mini" v-model="isSatisfyAgreement" placeholder="是否符合协议要求" clearable>
            <el-option label="符合" value="0"></el-option>
            <el-option label="不符合" value="1"></el-option>
          </el-select>
          <el-button size="mini" @click="reset_g">重置</el-button>
          <el-button size="mini" type="success" @click="find_g">搜索</el-button>
          <el-table :data="tableData_g" style="width: 100%;overflow:auto;margin-top:10px" height="485">
            <el-table-column prop="skuId" label="sku编码" min-width="100" show-overflow-tooltip></el-table-column>
            <el-table-column prop="originSupplierIdDesc" label="供应商简称" min-width="100" show-overflow-tooltip>
            </el-table-column>
            <el-table-column prop="salePrice" label="销售价" min-width="150" show-overflow-tooltip></el-table-column>
            <el-table-column prop="costPrice" label="成本价" min-width="150" show-overflow-tooltip></el-table-column>
            <el-table-column prop="goodsName" label="商品" min-width="200" show-overflow-tooltip></el-table-column>
            <el-table-column prop="firstCategoryName" label="一级分类" min-width="100"></el-table-column>
            <el-table-column prop="secondCategoryName" label="二级分类" min-width="100"></el-table-column>
            <el-table-column prop="thirdCategoryName" label="三级分类" min-width="100"></el-table-column>
            <el-table-column prop="brandName" label="品牌" min-width="100" show-overflow-tooltip></el-table-column>
            <el-table-column prop="upAct" label="是否入库" min-width="100">
              <template slot-scope="scope">
                <span>{{ scope.row.upAct == 0 ? '否' : '是' }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="originGoodsUpAct" label="上下架状态" min-width="100">
              <template slot-scope="scope">
                <span>{{ scope.row.originGoodsUpAct == 0 ? '下架' : '上架' }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="isSatisfyAgreement" label="是否符合协议要求" min-width="120">
              <template slot-scope="scope">
                <span>{{ scope.row.isSatisfyAgreement == 0 ? '符合' : '不符合' }}</span>
              </template>
            </el-table-column>
          </el-table>
          <div class="pagings pagings-pop">
            <el-pagination background @size-change="handleSizeChange_g" @current-change="handleCurrentChange_g"
              :current-page.sync="currentPage_g" :page-size="pagesize_g" layout="total, prev, pager, next,jumper"
              :total="total_g"></el-pagination>
          </div>
        </div>
        <div class="inside_bottom">
          <!-- <el-button size="mini" type="primary" @click="sureadds" class="sure">确 定</el-button> -->
        </div>
      </div>
    </div>


    <!-- 商品上架状态结果 -->
    <el-dialog title="商品上架状态结果" :visible.sync="PutontheshelfDialog" width="90%" :before-close="handleClose">
      <div>
        <div>
          <el-row :gutter="20">
            <el-col :span="5">
              <div class="grid-content bg-purple">
                <span>sku：</span>
                <el-input style="width: 120px;" v-model="updowstatussku" placeholder="请输入内容"></el-input>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="grid-content bg-purple">
                <span>上下架状态：</span>
                <el-select v-model="updownframe" placeholder="请选择">
                  <el-option v-for="item in updownframeoptions" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="grid-content bg-purple">
                <span>审核状态：</span>
                <el-select v-model="reviewstates" placeholder="请选择">
                  <el-option v-for="item in reviewoptions" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
              </div>
            </el-col>
            <el-col :span="3">
              <div class="grid-content bg-purple">
                <el-button type="primary" @click='serchShelf'>搜索</el-button>
              </div>
            </el-col>
          </el-row>
        </div>
        <div>
          <el-table :data="PutontheshelfList" style="width: 100%;overflow:auto;margin-top:10px;height: 480px;">
            <el-table-column prop="sku" label="sku编码"></el-table-column>
            <el-table-column prop="states" label="上下架状态">
              <template slot-scope='scope'>
                {{ scope.row.states == 1 ? '上架' : '下架' }}
              </template>
            </el-table-column>
            <el-table-column prop="type" label="审核状态">
              <template slot-scope='scope'>
                {{ scope.row.type == 1 ? '审核通过' : (scope.row.type == 2 ? '审核不通过' : (scope.row.type == 3 ? '管理员下架' : '其他'))
                }}
              </template>
            </el-table-column>
            <el-table-column prop="add_date" width="160px" label="添加时间"></el-table-column>
            <el-table-column prop="remark" label="说明" width="900px"></el-table-column>
          </el-table>
        </div>
        <div style="height: 40px;">
          <el-pagination @size-change="handleSizeChangeupdow" @current-change="handleCurrentChangeupdow"
            :current-page="currentPage4" :page-sizes="[10, 20, 50]" :page-size="Pagesize4"
            layout="total, sizes, prev, pager, next, jumper" :total="Putontheshelfsum">
          </el-pagination>
        </div>

      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="PutontheshelfDialog = false">确 定</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
export default {
  name: "/commodity",
  data() {
    return {
      PutontheshelfDialog: false, // 商品上架状态结果弹窗
      dialogVisible: false,
      message: [],
      jwdialogVisible: false,
      jwmessage: [],
      ycdialogVisible: false,
      ycmessage: [],
      valueLog: "",
      goodsIdArr: [],
      loadings: false,
      currentPage_l: 1,
      pagesize_l: "",
      total_l: "", //总条数
      current_page: 1, //当前页码
      last_page: 0, //总页码
      per_page: 20, //每页显示条数
      record: [{
        text: "移入商品池",
        value: "1"
      },
      {
        text: "商品折扣",
        value: "2"
      },
      {
        text: "商品库存",
        value: "3"
      },
      {
        text: "商品上架",
        value: "4"
      },
      {
        text: "商品下架",
        value: "5"
      },
      {
        text: "删除",
        value: "6"
      },
      ],
      logFlag: false,
      tableData: [],
      stock: "",
      leftshow: true,
      layoutX: 800,
      leftDomMargin: "0px",
      leftDomWidth: "800px",
      centerDomWid: "calc(100% - 5px - 800px)",
      proxyDomLeft: "800px",
      belongflag: false,
      darkFlag: false,
      batch_operation: "0",
      //		      	show:false,
      size: "100%",
      addShow: true,
      hebeiFlag: false,
      pagFlag: true,
      nshow: true,
      platform: [],
      options: [],
      optionn: [],
      companyId: "",
      tableData3: [],
      tableData4: [],
      pagesize: 20,
      currentPage: 1,
      pagesize1: 20,
      currentPage1: 1,
      total: 0,
      treeName: "",
      treeNames: "",
      total1: 0,
      goodFlag: false,
      goodFlag1: false,
      goodFlag0: false,
      keyword: "",
      keyWord: "",
      keyWord1: "",
      returnGood: [],
      returnGood0: [],
      returnGood1: [],
      val: "",
      val1: "",
      item_type: "cate",
      item_id: "",
      poor_type: "cate",
      belong: "",
      poor_id: "",
      zc_id: "",
      zc_num: "",
      addflat: true,
      addname: "",
      returntag: [],
      genername: "",
      product_id: "",
      product_name: "",
      product_url: "",
      flag: true,
      addRoof: false,
      addclass: false,
      fl_id: "",
      fl_num: "",
      number: "",
      now: -1,
      now0: -1,
      now1: -1,
      now2: -1,
      enterFlag: true,
      enterFlag0: true,
      enterFlag1: true,
      enterFlag2: true,
      listFlag: false,
      returnBrand: [],
      brand: "",
      defaultProps: {
        children: "children",
        label: "cate_name"
      },
      defaultPropss: {
        children: "children",
        label: "name"
      },
      brandId: "",
      zcFlag: false,
      returnBrands: [],
      brandFlags: false,
      discount: "",
      zcFlag1: true,
      money: "",
      treeFlag: false,
      treeFlags: false,
      treeFlagss: false,
      moneytype: "",
      form: {
        name: "",
        region: "cate",
        regionn: "cate",
        regioner: "",
        date1: "",
        date2: "",
        delivery: false,
        type: [],
        resource: "",
        desc: "",
        belong: ""
      },
      //		        morem:'',
      multipleTable: [],
      multipleSelection: [],
      title: "搜索",
      long: "",
      xianshi: "隐藏选品栏目",
      poolFlag: false,
      dimFlag: false,
      queryFlag: false,
      platFlag: false,
      butFlag: true,
      placeholder: "品牌",
      allid: "",
      url: "",
      alias_name: "",
      disabled: false,
      showflag: false,
      moneyflag: true,
      stockflag: true,
      goodaddress: [],
      regionguid: "",
      regionguname: "",
      dialogTableVisible: false,
      gridData: [],
      other_id: "",
      optionflag: false,
      optionflags: false,
      optionflagss: false,
      optionflagssss: false,
      optionflagsssss: false,
      dan1: [],
      duo1: [],
      boo1: [],
      shu1: [],
      num1: [],
      dan2: [],
      duo2: [],
      boo2: [],
      shu2: [],
      forms: {},
      companyList: [],
      tongmeiFlag: false,
      gridDatas: [],
      developer_id: 0,
      attrName: '类目属性',
      old: {},
      new: {},
      chooseGood: {},
      optionflagsss: false,
      treeNamesss: [],
      new_cate_id: '',
      new_cate_name: '',

      cateflag: false,
      cateList: [],
      cateName: '',

      areaflag: false,
      areaTitle: '商品产地',
      goodsProvince: '',
      goodsCity: '',
      goodsArea: '',
      returnProvince: '',
      returnCity: '',
      returnArea: '',
      showCity: false,
      showArea: false,

      systemType: '',
      returnSystem: [],
      showSystem: false,
      sku: '',

      goodflag: false,
      tableData_g: [],
      currentPage_g: 1,
      pagesize_g: 1000,
      total_g: 0,
      skuId: '',
      upAct: '',
      originGoodsUpAct: '',
      isSatisfyAgreement: '',
      PutontheshelfList: [], //商品上架状态结果
      Putontheshelfsum: '', //商品上架总条数
      updowstatussku: '',
      currentPage4: 1,
      Pagesize4: 10,
      updownframe: '', //上下架
      updownframeoptions: [{
        value: '',
        label: '全部'
      }, {
        value: '1',
        label: '上架'
      }, {
        value: '0',
        label: '下架'
      }],
      reviewstates: '', //审核状态
      reviewoptions: [{
        value: '',
        label: '全部'
      }, {
        value: '1',
        label: '审核通过'
      }, {
        value: '2',
        label: '审核不通过'
      }, {
        value: '3',
        label: '管理员下架'
      }],
      jwflag: false,
      jwform: [],
      result: [],
      paramflag: true,
      search_sku: '',
      search_keyword: '',
      gover_cate_id: '',
      is_important: '',
      is_importants: '',
      platform_approve_status: ''
    };
  },
  watch: {
    treeName(val) {
      if (val != '') {
        this.$refs.tree2.filter(val);
        this.$refs.tree22.filter(val);
      }
    },
    treeNames(val) {
      if (val != '') {
        this.$refs.tree2s.filter(val);
        this.$refs.tree22s.filter(val);
      }
    },
    treeNamesss(val) {
      if (val != '') {
        this.$refs.tree3.filter(val);
      }
    },
    cateName(val) {
      if (val != '') {
        this.$refs.catetree.filter(val);
      }
    },
    regionguname(val) {
      if (val != '') {
        this.$refs.tree2ss.filter(val);
        this.$refs.tree22ss.filter(val);
      }
    },
    batch_operation(val) {
      this.treeNames = "";
      this.number = "";
    }
  },
  methods: {
    active_tab(e) {
      if (e == 0) {
        return 'red'
      }
    },
    active_tabs(e) {
      if (e == '') {
        return 'red'
      }
    },
    checkSelectable(row) {
      if(this.vuex.alias_name == 'shx_jw'){
        if (row.is_yes_img == 1 && row.upc != '' && row.sale_specifications != null && row.standard_unit != null && row.sale_specifications != '' && row.standard_unit != '') {
          return true
        } else {
          return false
        }
      }else{
        if (row.is_yes_img == 1) {
          return true
        } else {
          return false
        }
      }
    },
    dis(row) {
      if (this.vuex.alias_name == 'jjys_plat') {
        if (row.service_provider == sessionStorage.company_id) {
          return false
        } else {
          return true
        }
      } else {
        return false
      }
    },
    show_status(row) {
      if (row == 0) {
        return ''
      } else if (row == 1) {
        return 'success'
      } else if (row == 2) {
        return 'danger'
      }
    },
    show_statuss(row) {
      if (row.approve_status == 0) {
        return ''
      } else if (row.approve_status == 1) {
        return 'success'
      } else if (row.approve_status == 2) {
        return 'danger'
      } else if (row.approve_status == 3) {
        return ''
      } else if (row.approve_status == 4) {
        return ''
      }
    },
    approve_status_show(row) {
      if (row.approve_status == 0) {
        return '待审核'
      } else if (row.approve_status == 1) {
        return '审核通过'
      } else if (row.approve_status == 2) {
        return '审批拒绝'
      } else if (row.approve_status == 3) {
        return '审核中'
      } else if (row.approve_status == 4) {
        return '已推送审核'
      }
    },
    again(row) {
      this.$confirm('是否确认重新提交审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        var skuInfo1 = [];
        skuInfo1.push({
          sku: row.sku,
          updateType: 2
        })
        const query1 = {
          skuInfo: JSON.stringify(skuInfo1)
        };
        this.$postss(
          "api/jw/sendproductupdateinfo",
          this.encode(query1)
        ).then((res) => { });
        var skuInfo2 = [];
        skuInfo2.push({
          sku: row.sku,
          updateType: 3
        })
        const query2 = {
          skuInfo: JSON.stringify(skuInfo2)
        };
        this.$postss(
          "api/jw/sendproductupdateinfo",
          this.encode(query2)
        ).then((res) => { });
        var skuInfo3 = [];
        skuInfo3.push({
          sku: row.sku,
          updateType: 6
        })
        const query3 = {
          skuInfo: JSON.stringify(skuInfo3)
        };
        this.$postss(
          "api/jw/sendproductupdateinfo",
          this.encode(query3)
        ).then((res) => { });
        this.$alert('重新推送已提交，正在审核中，请隔天查看审核结果', '提示', {
          confirmButtonText: '确定',
          callback: action => { }
        });
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消'
        });
      });
    },
    states(row) {
      var query = {
        goods_ids: row.goods_id,
        is_important: row.is_important == 1 ? 1 : 0,
      };
      this.$posts("api/service/good/setGoodsImportant", this.encode(query)).then(
        (res) => {
          if (res.status_code == 200) {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success",
            });
            this.search_good()
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message,
            });
          }
        })
    },
    find_good() {
      this.vuex.currentPage = 1
      this.search_good()
    },
    reset_good() {
      this.vuex.currentPage = 1
      this.search_sku = ''
      this.search_keyword = ''
      this.gover_cate_id = ''
      this.is_important = ''
      this.search_good()
    },
    search_good() {
      var shu = {
        gover_id: this.vuex.platmid,
        count: this.vuex.pagesize,
        page: this.vuex.currentPage,
        sku: this.search_sku,
        keyword: this.search_keyword,
        gover_cate_id: this.treeName == '' ? '' : this.gover_cate_id
      };
      if (this.vuex.alias_name == 'shx_jw') {
        shu.is_important = this.is_important
      }
      this.$fetchs("api/service/good/getGoods?" + this.encode(shu)).then(
        (res) => {
          if (res.data.data.length != 0) {
            this.tableData3 = res.data.data;
            this.total = res.data.total;
          } else {
            this.tableData3 = [];
            this.total = 0
          }
        }
      );
    },
    reset_plat_good() {
      this.currentPage1 = 1
      this.search_plat_good()
    },
    search_plat_good() {
      var more = {
        company_id: this.service_id
      }
      if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
        more.is_put = this.vuex.is_put
        more.state = this.vuex.state
      }
      if (this.vuex.alias_name == 'shx_jw') {
        more.is_important = this.is_importants
        more.platform_approve_status = this.platform_approve_status
      }
      this.$fetch(
        "/government-goods-pool/" +
        this.vuex.platmid +
        "/" +
        this.currentPage1 +
        "/" +
        this.pagesize1 +
        '?' +
        this.encode(more)
      ).then(res => {
        if (res.success == "true") {
          this.tableData4 = res.result.info;
          this.total1 = res.result.sum;
        } else {
          this.tableData4 = [];
          this.total1 = 0;
        }
      });
    },
    search_plat_goods() {
      var shu = {
        type: this.poor_type,
        id: this.poor_id,
        gover_id: this.vuex.platmid,
        count: this.pagesize1,
        num: this.currentPage1,
        belong: this.form.belong,
        company_id: this.service_id
      };
      if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
        shu.is_put = this.vuex.is_put
        shu.state = this.vuex.state
      }
      this.$post("/government-goods-pool-query", this.encode(shu)).then(
        res => {
          if (res.success == "true") {
            this.tableData4 = res.result.info;
            this.total1 = res.result.sum;
          } else {
            this.tableData4 = [];
            this.total1 = 0;
          }
        }
      );
    },
    //商品上架状态结果 分页
    handleSizeChangeupdow(val) {
      console.log(`每页 ${val} 条`);
      this.Pagesize4 = val
      this.serchShelf()
    },
    handleCurrentChangeupdow(val) {
      console.log(`当前页: ${val}`);
      this.currentPage4 = val
      this.serchShelf()
    },
    serchShelf() {
      var query = {
        page: this.currentPage4,
        count: this.Pagesize4,
        sku: this.updowstatussku,
        states: this.updownframe,
        type: this.reviewstates
      };
      this.$post("yg_zcyp/api/product/get_shelf_states_result", this.encode(query)).then(
        (res) => {
          console.log(res)
          if (res.success == true) {
            this.PutontheshelfDialog = true
            this.PutontheshelfList = res.result.info
            this.Putontheshelfsum = res.result.sum
            console.log(this.Putontheshelfsum)
          } else {
            this.PutontheshelfList = []
            this.Putontheshelfsum = 0
            this.$notify.error({
              title: '错误',
              message: res.desc
            })
          }
        })
    },
    //商品上架状态结果
    get_shelf_states_result() {
      //只有中材叶片显示
      console.log(this.vuex.platmid)
      this.serchShelf()
      this.PutontheshelfDialog = true
    },
    modmatnr(row) {
      this.$prompt('请输入物料编码', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /\S/,
        inputValue: row.matnr,
        inputErrorMessage: '物料编码不能为空'
      }).then(({
        value
      }) => {
        var query = {
          sku: row.sku,
          matnr: value
        };
        this.$post("/yg_zcyp/product/setMatnr", this.encode(query)).then(
          (res) => {
            if (res.success == true) {
              this.$notify({
                title: "成功",
                message: res.desc,
                type: "success",
              });
              this.refresh()
            } else {
              this.$notify.error({
                title: "提示",
                message: res.desc,
              });
            }
          }
        );
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '取消修改'
        });
      });
    },
    show_g() {
      this.goodflag = true
      this.currentPage_g = 1
      this.search_g()
    },
    reset_g() {
      this.currentPage_g = 1
      this.skuId = ''
      this.upAct = ''
      this.originGoodsUpAct = ''
      this.isSatisfyAgreement = ''
      this.search_g()
    },
    find_g() {
      this.currentPage_g = 1
      this.search_g()
    },
    search_g() {
      var list = {
        currentPage: this.currentPage_g,
        pageSize: this.pagesize_g,
        skuId: this.skuId,
        upAct: this.upAct,
        originGoodsUpAct: this.originGoodsUpAct,
        isSatisfyAgreement: this.isSatisfyAgreement
      };
      this.$postss("/api/gyyw/get/push/goods", this.encode(list)).then(
        (res) => {
          if (res.returnCode != 99) {
            this.tableData_g = res.returnData.businessData
            this.total_g = res.returnData.totalRows
            this.$notify({
              title: "成功",
              message: res.returnMsg,
              type: "success",
            });
          } else {
            this.tableData_g = []
            this.total_g = 0
            this.$notify.error({
              title: "提示",
              message: res.returnMsg,
            });
          }
        }
      );
    },
    handleSizeChange_g(val) {
      this.pagesize_g = val
      this.currentPage_g = 1
      this.search_g()
    },
    handleCurrentChange_g(val) {
      this.currentPage_g = val
      this.search_g()
    },
    sortByVesselName(obj1, obj2) {
      let val1 = obj1.cost_price == 0 ? 0 : this.fixeds(obj1.discount_price / obj1.cost_price, 2)
      let val2 = obj2.cost_price == 0 ? 0 : this.fixeds(obj2.discount_price / obj2.cost_price, 2)
      return val1 - val2
    },
    handleSizeChange_l(val) {
      console.log(val);
      this.per_page = val;
      this.current_page = 1;
      this.lookLog();
    },
    handleCurrentChange_l(val) {
      this.current_page = val;
      this.lookLog();
    },
    lookLog() {
      if (this.goodsIdArr.length > 1) {
        this.$notify.error({
          title: "错误",
          message: "只能选择一条数据",
        });
      } else {
        if (this.vuex.platmid != "") {
          this.logFlag = true;
          this.loadings = true;
          let query = {
            type: this.valueLog,
            gover_id: this.vuex.platmid,
            goods_id: this.goodsIdArr,
            page: this.current_page,
            num: this.per_page,
          };
          this.$fetchs("/api/pcadmin/logs?" + this.encode(query)).then(
            (res) => {
              if (res) {
                this.tableData = res.data;
                this.total_l = res.meta.pagination.total; //总条数
                this.last_page = res.meta.pagination.last_page; //总页码
                // this.current_page = res.meta.pagination.current_page; //当前页码
                this.per_page = res.meta.pagination.per_page; //每页显示条数
                this.loadings = false;
              } else {
                this.loadings = false;
                this.$notify({
                  title: "错误",
                  message: "",
                });
              }
            },
            (err) => {
              this.loadings = false;
              this.$notify({
                title: "警告",
                message: "",
                type: "warning",
              });
            }
          );
        } else {
          this.$notify({
            title: "警告",
            message: "请选择平台",
            type: "warning",
          });
        }
      }
    },
    filterTag(value) {
      this.valueLog = value;
      this.current_page = 1;
      this.lookLog();
    },
    sureadds() {
      this.logFlag = false;
    },
    saveArea() {
      if (this.areaTitle == '商品产地') {
        this.areaflag = false
      } else {
        var goodsArea = {
          goodsArea: this.goodsArea,
          goodsCity: this.goodsCity,
          goodsProvince: this.goodsProvince
        }
        var query = {
          gover_id: this.vuex.platmid,
          skus: this.sku,
          goodsArea: JSON.stringify(goodsArea)
        };
        this.$posts("api/pcadmin/government/goods/updateArea", this.encode(query)).then(res => {
          if (res.success == 'true') {
            const query = {
              gover_id: this.vuex.platmid,
              skus: this.sku
            };
            this.$postss(
              "api/changsha/product/updateGoods",
              this.encode(query)
            ).then(res => {
              if (res.success != "true") {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.message,
                  type: "success"
                });
                this.areaflag = false
              }
            });
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message
            });
          }
        });
      }
    },
    getAreaInfo(row) {
      this.areaTitle = '修改产地'
      this.sku = row.sku
      var query = {
        gover_id: this.vuex.platmid,
        sku: row.sku
      };
      this.$posts("api/pcadmin/government/goods/getGoodsArea", this.encode(query)).then(res => {
        console.log(res)
        this.areaflag = true
        this.goodsProvince = res.goodsProvince.gover_address_id
        var ress = res
        if (res.goodsCity == '') {
          this.showCity = false
          this.showArea = false
          this.goodsCity = ''
          this.goodsArea = ''
        } else {
          let obj = {};
          obj = this.returnProvince.find(item => {
            return item.gover_address_id === this.goodsProvince; //筛选出匹配数据
          });
          var query = {
            gover_id: this.vuex.platmid,
            pid: obj.id
          };
          this.$postss("api/changsha/product/getArea", this.encode(query)).then(res => {
            if (res.length == 0) {
              this.returnCity = []
              this.showCity = false
              this.showArea = false
            } else {
              this.returnCity = res
              this.showCity = true
              this.goodsCity = ress.goodsCity.gover_address_id
              if (res.goodsArea == '') {
                this.showArea = false
                this.goodsArea = ''
              } else {
                let obj = {};
                obj = this.returnCity.find(item => {
                  return item.gover_address_id === this.goodsCity; //筛选出匹配数据
                });
                var query = {
                  gover_id: this.vuex.platmid,
                  pid: obj.id
                };
                this.$postss("api/changsha/product/getArea", this.encode(query)).then(res => {
                  if (res.length == 0) {
                    this.returnArea = []
                    this.showArea = false
                  } else {
                    this.returnArea = res
                    this.showArea = true
                    this.goodsArea = ress.goodsArea.gover_address_id
                  }
                });
              }
            }
          });
        }
      });
    },
    swhymod(row) {
      console.log(row)
      this.chooseGood = row;
      var query = {
        cate_id: row.gover_cate_id,
        gover_id: this.vuex.platmid,
      };
      this.$postss(
        "api/bosi-swhy/goodsCategoryAttr", this.encode(query)
      ).then((res) => {
        if (res.data.length == 0) { } else {
          this.forms = {};
          var forms = {};
          this.shu1 = [];
          for (var key in res.data) {
            forms[res.data[key].id] = {
              attr_name: res.data[key].attr_name,
              value: "",
            };
            this.shu1.push(res.data[key]);
          }
          this.forms = forms;
          this.optionflagssss = true;
          this.attrName = "修改属性";
        }
      });
    },
    provinceChange() {
      this.goodsCity = ''
      this.goodsArea = ''
      let obj = {};
      obj = this.returnProvince.find(item => {
        return item.gover_address_id === this.goodsProvince; //筛选出匹配数据
      });
      var query = {
        gover_id: this.vuex.platmid,
        pid: obj.id
      };
      this.$postss("api/changsha/product/getArea", this.encode(query)).then(res => {
        if (res.length == 0) {
          this.returnCity = []
          this.showCity = false
          this.showArea = false
        } else {
          this.returnCity = res
          this.showCity = true
        }
      });
    },
    cityChange() {
      this.goodsArea = ''
      let obj = {};
      obj = this.returnCity.find(item => {
        return item.gover_address_id === this.goodsCity; //筛选出匹配数据
      });
      var query = {
        gover_id: this.vuex.platmid,
        pid: obj.id
      };
      this.$postss("api/changsha/product/getArea", this.encode(query)).then(res => {
        if (res.length == 0) {
          this.returnArea = []
          this.showArea = false
        } else {
          this.returnArea = res
          this.showArea = true
        }
      });
    },
    refreshAttr() {
      if (this.zc_num == '') {
        this.$notify.error({
          title: "提示",
          message: '请选择分类'
        });
      } else {
        var query = {
          cate_num: this.zc_num
        }
        this.$post("/hubei-get-cate-attribute", this.encode(query)).then(res => {
          if (res.success == "true") {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success"
            });
            var shu = {
              id: this.form.regioner
            };
            this.$post("/hubei-query-goods-attr", this.encode(shu)).then(res => {
              if (res.success == 'false') { } else {
                this.forms = {};
                var forms = {};
                this.dan1 = [];
                for (var key in res.result) {
                  forms[res.result[key].attr_name] = {
                    id: key,
                    value: ""
                  };
                  this.dan1.push(res.result[key]);
                }
                this.forms = forms;
                this.optionflagss = true;
                this.attrName = "类目属性";
              }
            });
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message
            });
          }
        });
      }

    },
    refreshBrand() {
      this.$post("/hubei-get-brands").then(res => {
        if (res.success == "true") {
          this.$notify({
            title: "成功",
            message: res.message,
            type: "success"
          });
        } else {
          this.$notify.error({
            title: "提示",
            message: res.message
          });
        }
      });
    },
    showCate(row) {
      this.chooseGood = row
      this.optionflagsss = true
      this.new_cate_id = ''
      this.new_cate_name = ''
      this.$fetch("/government-cate-list/" + this.vuex.platmid).then(
        res => {
          if (res.success == "true") {
            this.options = res.result;
          } else {
            this.options = [];
          }
        }
      );
    },
    sureCate() {
      if (this.new_cate_name != '' && this.new_cate_id != '') {
        this.optionflagsss = false
        var query = {
          cate_name: this.new_cate_name,
          gover_id: this.vuex.platmid
        }
        this.$fetchs(
          "api/pcadmin/government/cateVal?" +
          this.encode(query)
        ).then(res => {
          if (res.length == 0) { } else {
            this.forms = {};
            var forms = {};
            this.dan1 = [];
            this.duo1 = [];
            this.boo1 = [];
            this.dan2 = [];
            this.duo2 = [];
            this.boo2 = [];
            for (var key in res) {
              forms[res[key].attrNm] = {
                id: '',
                value: ''
              };
              if (res[key].attrType == "规格") {
                this.dan1.push(res[key]);
              } else {
                this.dan2.push(res[key]);
              }
            }
            this.forms = forms;
            this.optionflags = true;
            this.attrName = '分类属性'
          }
        });
      } else {
        this.$notify.error({
          title: "提示",
          message: "请选择最小级分类"
        });
      }
    },
    closeswhy() {
      if (this.attrName == "类目属性") {
        this.optionflagssss = false
      } else {
        for (var key in this.forms) {
          if (
            this.forms[key].value == ""
          ) {
            this.$notify.error({
              title: "提示",
              message: "带*号类目属性不能为空",
            });
            return;
          }
        }
        console.log(this.forms)
        var Param = {}
        for (var key in this.forms) {
          Param[this.forms[key].attr_name] = this.forms[key].value
        }
        const query = {
          gover_id: this.vuex.platmid,
          gover_goods_id: this.chooseGood.id,
          Param: JSON.stringify(Param)
        };
        this.$postss(
          "api/bosi-swhy/api/egoods/properties/update",
          this.encode(query)
        ).then((res) => {
          if (res.respCode == "0") {
            this.$notify({
              title: "成功",
              message: '修改成功',
              type: "success",
            });
            this.optionflagssss = false
          } else {
            this.$notify.error({
              title: "提示",
              message: res.respMsg,
            });
          }
        });
      }
    },
    closebb() {
      this.optionflagsssss = false
    },
    closejw() {
      if (this.multipleTable.length == 0) {
        this.$notify({
          title: "提示",
          message: "请选择商品",
          type: "warning",
        });
      } else {
        var param_values = []
        var skus = "";
        for (var i = 0; i < this.multipleTable.length; i++) {
          skus += this.multipleTable[i].sku + ",";
        }
        skus = skus.substring(0, skus.length - 1);

        for (var key in this.forms) {
          const element = this.forms[key];
          if (element.value == '') {
            if (element.isrequire == 'true') {
              this.$notify({
                title: "提示",
                message: element.name + '为必填项，不能为空',
                type: "warning",
              });
              return
            }
          } else {
            if (element.input_type == 2) {
              let value = element.value.join(',')
              param_values.push({
                param_id: key,
                param_value: value,
                ordernum: element.ordernum,
                input_type: element.input_type
              })
            } else {
              param_values.push({
                param_id: key,
                param_value: element.value,
                ordernum: element.ordernum,
                input_type: element.input_type
              })
            }
          }
        }
        // for (let i = 0; i < this.jwform.length; i++) {
        //   const element = this.jwform[i];
        //   for (let j = 0; j < element.child.length; j++) {
        //     const elements = element.child[j];
        //     if (elements.val == '') {
        //       if (elements.is_must == 1) {
        //         this.$notify({
        //           title: "提示",
        //           message: elements.name + '为必填项，不能为空',
        //           type: "warning",
        //         });
        //         return
        //       }
        //     } else {
        //       param_values.push({
        //         param_id: elements.param_id,
        //         param_value: elements.val
        //       })
        //     }
        //   }
        // }

        const query = {
          skus: skus,
          param_values: JSON.stringify(param_values)
        };
        this.$postss(
          "api/jw/saveCategoryParam",
          this.encode(query)
        ).then((res) => {
          if (res.isSuccess != true) {
            this.$notify.error({
              title: "提示",
              message: res.returnMsg,
            });
          } else {
            this.$notify({
              title: "提示",
              message: res.returnMsg,
              type: "success",
            });
            this.jwflag = false
          }
        });
      }
    },
    closeAttr() {
      if (this.attrName == "类目属性") {
        this.optionflags = false;
        this.optionflagss = false;
      } else if (this.attrName == "分类属性") {
        for (var key in this.forms) {
          if (this.forms[key].value == "") {
            this.$notify.error({
              title: "提示",
              message: "类目属性不能为空"
            });
            return;
          }
        }
        var attr = [];
        for (var key in this.forms) {
          var obj = {};
          (obj.attrNm = key), (obj.attrValue = this.forms[key].value);
          attr.push(obj);
        }
        var query = {
          update_attribute: 1,
          update_parameter: 1,
          update_cate: 1,
          goryAttrValIds: JSON.stringify(attr),
          cate_name: this.new_cate_name,
          cate_id: this.new_cate_id,
          sku: this.chooseGood.sku,
          gover_id: this.vuex.platmid
        };
        this.$postss(
          "api/changsha/product/updateAttr",
          this.encode(query)
        ).then(res => {
          if (res.success == "true") {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success"
            });
            this.optionflags = false;
            this.search_plat_good()
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message
            });
          }
        });
      } else {
        this.new = JSON.parse(JSON.stringify(this.forms));
        var update_attribute = 0;
        var update_parameter = 0;
        for (var key in this.old) {
          if (this.old[key].value != this.new[key].value) {
            if (this.new[key].id == null) {
              update_attribute = 1;
            } else {
              update_parameter = 1;
            }
          }
        }
        if (update_attribute == 0 && update_parameter == 0) {
          this.$notify.error({
            title: "提示",
            message: "商品属性未改动"
          });
        } else {
          var attr = [];
          for (var key in this.new) {
            var obj = {};
            (obj.attrNm = key), (obj.attrValue = this.new[key].value);
            if (this.new[key].id != null) {
              obj.u_uid = this.new[key].id;
            }
            attr.push(obj);
          }
          var query = {
            update_attribute: update_attribute,
            update_parameter: update_parameter,
            update_cate: 0,
            goryAttrValIds: JSON.stringify(attr),
            cate_name: this.chooseGood.cate_name,
            cate_id: this.chooseGood.cate_id,
            sku: this.chooseGood.sku,
            gover_id: this.vuex.platmid
          };
          this.$postss(
            "api/changsha/product/updateAttr",
            this.encode(query)
          ).then(res => {
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              this.optionflags = false;
              this.search_plat_good()
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
            }
          });
        }
      }
    },
    getCateInfo(row) {
      this.chooseGood = row
      var update = {
        sku: row.sku,
        gover_id: this.vuex.platmid
      };
      this.$fetchs("api/pcadmin/government/cateInfo?" + this.encode(update)).then(
        res => {
          this.forms = {};
          var forms = {};
          this.dan1 = [];
          this.duo1 = [];
          this.boo1 = [];
          this.dan2 = [];
          this.duo2 = [];
          this.boo2 = [];
          value:
          for (var key in res) {
            forms[res[key].attrNm] = {
              value: res[key].attrValue,
              id: res[key].u_uid
            };
            if (res[key].attrType == "规格") {
              this.dan1.push(res[key]);
            } else {
              this.dan2.push(res[key]);
            }
          }
          this.forms = forms;
          this.old = JSON.parse(JSON.stringify(this.forms))
          this.optionflags = true;
          this.attrName = '修改属性'
        }
      );
    },
    modname(row) {
      var name = row.goods_name;
      var id = row.id;
      var sku = row.sku;
      this.$prompt("请输入要更改的商品名称", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputPattern: /\S/,
        inputErrorMessage: "商品名称不正确",
        inputValue: name
      })
        .then(({
          value
        }) => {
          if (name == value) {
            this.$notify.error({
              title: "提示",
              message: "商品名称未改动"
            });
          } else {
            var update = {
              type: "update_goods_name",
              goods_name: value,
              id: id,
              gover_id: this.vuex.platmid,
              sku: sku
            };
            this.$patch("/government-goods-update", this.encode(update)).then(
              res => {
                if (res.success == "true") {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success"
                  });
                  if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
                    const query = {
                      gover_id: this.vuex.platmid,
                      sku: sku,
                      type: "update",
                      supplierCode: this.vuex.plat_code
                    };
                    this.$postss(
                      "api/yc/procurement/product/pushGoods",
                      this.encode(query)
                    ).then(res => {
                      if (res.success != true) {
                        this.$notify.error({
                          title: "提示",
                          message: res.resultMsg
                        });
                      }
                    });
                  }
                  if (this.vuex.alias_name == 'yy_cs') {
                    const query = {
                      gover_id: this.vuex.platmid,
                      skus: sku,
                    };
                    this.$postss(
                      "api/changsha/product/updateGoods",
                      this.encode(query)
                    ).then(res => {
                      if (res.success != 'true') {
                        this.$notify.error({
                          title: "提示",
                          message: res.message
                        });
                      } else {
                        this.$notify({
                          title: "提示",
                          message: res.message,
                          type: "success"
                        });
                      }
                    });
                  }
                  if (this.vuex.alias_name == 'shx_jw') {
                    var skuInfo = [];
                    skuInfo.push({
                      sku: sku,
                      updateType: 2
                    })
                    const query = {
                      skuInfo: JSON.stringify(skuInfo)
                    };
                    this.$postss(
                      "api/jw/sendproductupdateinfo",
                      this.encode(query)
                    ).then((res) => {
                      if (res.isSuccess != true) {
                        this.$notify.error({
                          title: "提示",
                          message: res.returnMsg,
                        });
                        if (res.skuList.length != 0) {
                          this.ycdialogVisible = true
                          this.ycmessage = res.skuList
                        } else {
                          this.ycdialogVisible = false
                          this.ycmessage = []
                        }
                      } else {
                        this.$notify({
                          title: "提示",
                          message: res.returnMsg,
                          type: "success",
                        });
                      }
                    });
                  }
                  this.refresh();
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                  this.refresh();
                }
              }
            );
          }
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "取消更改"
          });
        });
    },
    modbrand(row) {
      var brand = row.brandname;
      var id = row.goods_id;
      this.$prompt("请输入要更改的自定义品牌", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        // inputPattern: /\S/,
        // inputErrorMessage: "自定义品牌不能为空",
        inputValue: brand,
      })
        .then(({
          value
        }) => {
          if (brand == value) {
            this.$notify.error({
              title: "提示",
              message: "自定义品牌未改动",
            });
          } else {
            var update = {
              type: "brand",
              brand_name: value,
              goods_id: id,
              gover_id: this.vuex.platmid,
            };
            this.$patch("/government-goods-update", this.encode(update)).then(
              (res) => {
                if (res.success == "true") {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success",
                  });
                  this.refresh();
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message,
                  });
                  this.refresh();
                }
              }
            );
          }
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "取消更改",
          });
        });
    },
    tongbu(row) {
      var id = row.id;
      var goods_id = row.goods_id;
      var sku = row.sku;
      var update = {
        type: "get_goods_name",
        goods_id: goods_id,
        id: id,
        gover_id: this.vuex.platmid,
        sku: sku
      };
      this.$patch("/government-goods-update", this.encode(update)).then(res => {
        if (res.success == "true") {
          this.$notify({
            title: "成功",
            message: res.message,
            type: "success"
          });
          if (this.vuex.alias_name == 'shx_dnyg') {
            var querys = {
              goods_id: goods_id,
              gover_id: this.vuex.platmid,
            }
            this.$postss("api/dnyg/update", this.encode(querys)).then(
              (res) => {
                if (res.success == true) {
                  this.$notify({
                    title: "成功",
                    message: res.resultMsg,
                    type: "success",
                  });
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.resultMsg,
                  });
                }
              }
            );
          }
          if (this.vuex.alias_name == 'yc_yangcai_dianzi' || this.vuex.alias_name == 'hljzfcg') {
            const query = {
              gover_id: this.vuex.platmid,
              sku: sku,
              type: "update",
              supplierCode: this.vuex.plat_code
            };
            this.$postss(
              "api/yc/procurement/product/pushGoods",
              this.encode(query)
            ).then(res => {
              if (res.success != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.resultMsg
                });
              }
            });
          }
          if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
            'bs_welfare') {
            const query = {
              gover_id: this.vuex.platmid,
              gover_goods_id: row.id,
            };
            this.$postss(
              "api/bosi-swhy/api/egoods/detail/update",
              this.encode(query)
            ).then((res) => {
              if (res.respCode == "0") {
                this.$notify({
                  title: "成功",
                  message: '更新成功',
                  type: "success",
                });
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.respMsg,
                });
              }
            });
          }
          this.refresh();
        } else {
          this.$notify.error({
            title: "提示",
            message: res.message
          });
          this.refresh();
        }
      });
    },
    bosi() {
      this.$router.push("/bosiList");
    },
    /*左侧伸缩隐藏*/
    slide() {
      this.leftshow = !this.leftshow;
      let that = this;
      if (!this.leftshow) {
        //隐藏左侧div
        that.proxyDomLeft = -that.layoutX + "px";
        that.leftDomMargin = -that.layoutX + "px";
        that.centerDomWid = "calc(100% - 5px)";
      } else {
        setTimeout(function () {
          that.proxyDomLeft = that.layoutX + "px";
          that.leftDomMargin = "0px";
          that.centerDomWid = "calc(100% - 5px - " + that.layoutX + "px)";
        }, 30);
      }
    },
    /*拖拽*/
    dragStart(e) {
      let that = this; //保存this到that
      e.target.style.opacity = 0.8;
      /*当鼠标在拖动div按下时绑定鼠标移动事件*/
      document.onmousemove = function (event) {
        that.proxyDomLeft = event.clientX - 140 + "px";
        //拖动时更改代理div的位置，跟随鼠标运动
      };
      document.onmouseup = function (event) {
        var a = event.clientX - 140;
        that.layoutX = a; //保存鼠标抬起的位置，
        e.target.style.opacity = 0; //代理div不可见
        that.leftDomWidth = a + "px";
        that.centerDomWid = "calc(100% - 5px - " + a + "px)";
        //还原事件
        document.onmousemove = null;
        document.onmouseup = null;
      };
    },
    batchOperation() {
      if (this.batch_operation == "0") {
        this.$notify({
          title: "提示",
          message: "请选择操作",
          type: "warning"
        });
      } else if (this.batch_operation == "1") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择商品",
            type: "warning"
          });
        } else {
          var id = "";
          var sku = "";
          var gover_goods_id = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            id += this.multipleSelection[i].goods_id + ",";
            sku += this.multipleSelection[i].sku + ",";
            gover_goods_id += this.multipleSelection[i].id + ",";
          }
          id = id.substring(0, id.length - 1);
          sku = sku.substring(0, sku.length - 1);
          gover_goods_id = gover_goods_id.substring(0, gover_goods_id.length - 1);

          var put = {
            goods_id: id,
            state: 1,
            gover_id: this.vuex.platmid
          };
          this.$patch("/government-goods-is-put", this.encode(put)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                if (this.vuex.alias_name == 'yc_yangcai_dianzi' || this.vuex.alias_name == 'hljzfcg') {
                  const query = {
                    skus: sku,
                    type: 10,
                    supplierCode: this.vuex.plat_code
                  };
                  this.$postss(
                    "api/yc/procurement/product/applyChangeSkuShelfStatus",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != true) {
                      this.$notify.error({
                        title: "提示",
                        message: res.resultMsg
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'shx_dnyg') {
                  const query = {
                    skus: sku,
                    type: 1
                  };
                  this.$postss(
                    "api/dnyg/stateUpdate",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != true) {
                      this.$notify.error({
                        title: "提示",
                        message: res.resultMsg
                      });
                    } else {
                      this.$notify({
                        title: "成功",
                        message: res.resultMsg,
                        type: 'success'
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'yy_cs') {
                  const query = {
                    skus: sku,
                    gover_id: this.vuex.platmid,
                    type: 'state',
                    goodsState: 1
                  };
                  this.$postss(
                    "api/changsha/product/saveGoodsStatus",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != 'true') {
                      this.$notify.error({
                        title: "提示",
                        message: res.message
                      });
                    } else {
                      this.$notify({
                        title: "提示",
                        message: res.message,
                        type: "success"
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
                  'bs_welfare') {
                  const query = {
                    gover_id: this.vuex.platmid,
                    gover_goods_id: gover_goods_id,
                  };
                  this.$postss(
                    "api/bosi-swhy/api/egoods/status/update",
                    this.encode(query)
                  ).then((res) => {
                    if (res.respCode == "0") {
                      this.$notify({
                        title: "成功",
                        message: '推送成功',
                        type: "success",
                      });
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.respMsg,
                      });
                    }
                  });
                }
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
                this.refresh();
              }
            }
          );
        }
      } else if (this.batch_operation == "2") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择商品",
            type: "warning"
          });
        } else {
          var id = "";
          var sku = "";
          var gover_goods_id = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            id += this.multipleSelection[i].goods_id + ",";
            sku += this.multipleSelection[i].sku + ",";
            gover_goods_id += this.multipleSelection[i].id + ",";
          }
          id = id.substring(0, id.length - 1);
          sku = sku.substring(0, sku.length - 1);
          gover_goods_id = gover_goods_id.substring(0, gover_goods_id.length - 1);

          var down = {
            goods_id: id,
            state: 0,
            gover_id: this.vuex.platmid
          };
          this.$patch("/government-goods-is-put", this.encode(down)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                if (this.vuex.alias_name == 'yc_yangcai_dianzi' || this.vuex.alias_name == 'hljzfcg') {
                  const query = {
                    skus: sku,
                    type: 20,
                    supplierCode: this.vuex.plat_code
                  };
                  this.$postss(
                    "api/yc/procurement/product/applyChangeSkuShelfStatus",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != true) {
                      this.$notify.error({
                        title: "提示",
                        message: res.resultMsg
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'shx_dnyg') {
                  const query = {
                    skus: sku,
                    type: 2
                  };
                  this.$postss(
                    "api/dnyg/stateUpdate",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != true) {
                      this.$notify.error({
                        title: "提示",
                        message: res.resultMsg
                      });
                    } else {
                      this.$notify({
                        title: "成功",
                        message: res.resultMsg,
                        type: 'success'
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'yy_cs') {
                  const query = {
                    skus: sku,
                    gover_id: this.vuex.platmid,
                    type: "state",
                    goodsState: 0
                  };
                  this.$postss(
                    "api/changsha/product/saveGoodsStatus",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != "true") {
                      this.$notify.error({
                        title: "提示",
                        message: res.message
                      });
                    } else {
                      this.$notify({
                        title: "提示",
                        message: res.message,
                        type: "success"
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
                  'bs_welfare') {
                  const query = {
                    gover_id: this.vuex.platmid,
                    gover_goods_id: gover_goods_id,
                  };
                  this.$postss(
                    "api/bosi-swhy/api/egoods/status/update",
                    this.encode(query)
                  ).then((res) => {
                    if (res.respCode == "0") {
                      this.$notify({
                        title: "成功",
                        message: '推送成功',
                        type: "success",
                      });
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.respMsg,
                      });
                    }
                  });
                }
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
                this.refresh();
              }
            }
          );
        }
      } else if (this.batch_operation == "3") {
        var id = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          id += this.multipleSelection[i].goods_id + ",";
        }
        id = id.substring(0, id.length - 1);
        if (id == "") {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          this.$confirm("是否推送?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          }).then(() => {
            var list = {
              gover_id: this.vuex.platmid,
              goods_id: id,
              type: "update"
            };
            this.$post("/government-request-goods-all", this.encode(list)).then(
              res => {
                if (res.success == "true") {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success"
                  });
                  this.refresh();
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                  this.refresh();
                }
              }
            );
          });
        }
      } else if (this.batch_operation == "4") {
        var id = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          id += this.multipleSelection[i].goods_id + ",";
        }
        id = id.substring(0, id.length - 1);
        if (id == "") {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          this.$confirm("是否导入?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          }).then(() => {
            var list = {
              gover_id: this.vuex.platmid,
              goods_id: id,
              type: "add"
            };
            this.$post("/government-request-goods-all", this.encode(list)).then(
              res => {
                if (res.success == "true") {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success"
                  });
                  this.refresh();
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                  this.refresh();
                }
              }
            );
          });
        }
      } else if (this.batch_operation == "5") {
        var id = "";
        var sku = ''
        for (var i = 0; i < this.multipleSelection.length; i++) {
          id += this.multipleSelection[i].goods_id + ",";
          sku += this.multipleSelection[i].sku + ",";
        }
        id = id.substring(0, id.length - 1);
        sku = sku.substring(0, sku.length - 1);
        if (id == "") {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          this.$confirm("是否删除?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          }).then(() => {
            var list = {
              gover_id: this.vuex.platmid,
              goods_id: id
            };
            this.$patch("/government-goods-delete/", this.encode(list)).then(
              res => {
                if (res.success == "true") {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success"
                  });
                  if (this.vuex.alias_name == 'yy_nygyyw') {
                    const loading = this.$loading({
                      lock: true,
                      text: 'Loading',
                      spinner: 'el-icon-loading',
                      background: 'rgba(0, 0, 0, 0.7)'
                    });
                    var list = {
                      goods_id: id,
                    };
                    this.$postss("/api/gyyw/delete/goods", this.encode(list)).then(
                      (res) => {
                        loading.close();
                        if (res.returnCode == "00") {
                          this.$notify({
                            title: "成功",
                            message: res.returnMsg,
                            type: "success",
                          });
                        } else {
                          this.$notify.error({
                            title: "提示",
                            message: res.returnMsg,
                          });
                        }
                        if (res.returnData.length != 0) {
                          this.dialogVisible = true
                          this.message = res.returnData
                        } else {
                          this.dialogVisible = false
                          this.message = []
                        }
                      }
                    );
                  }
                  if (this.vuex.alias_name == 'yy_cs') {
                    const query = {
                      gover_id: this.vuex.platmid,
                      skus: sku,
                    };
                    this.$postss(
                      "api/changsha/product/delPushGoods",
                      this.encode(query)
                    ).then((res) => {
                      if (res.success != "true") {
                        this.$notify.error({
                          title: "提示",
                          message: res.message,
                        });
                      } else {
                        this.$notify({
                          title: "提示",
                          message: res.message,
                          type: "success",
                        });
                      }
                    });
                  }
                  this.refresh();
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                  this.refresh();
                }
              }
            );
          });
        }
      } else if (this.batch_operation == "6") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          if (this.number == "") {
            this.$notify({
              title: "提示",
              message: "请选择分类",
              type: "warning"
            });
          } else {
            var id = "";
            for (var i = 0; i < this.multipleSelection.length; i++) {
              id += this.multipleSelection[i].goods_id + ",";
            }
            id = id.substring(0, id.length - 1);
            var list = {
              gover_id: this.vuex.platmid,
              goods_id: id,
              type: "cate_id",
              number: this.number
            };
            this.$patch("/government-goods-update", this.encode(list)).then(
              res => {
                if (res.success == "true") {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success"
                  });
                  this.refresh();
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                  this.refresh();
                }
              }
            );
          }
        }
      } else if (this.batch_operation == "7") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          var id = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            id += this.multipleSelection[i].goods_id + ",";
          }
          id = id.substring(0, id.length - 1);
          var list = {
            goods_id: id
          };
          this.$post("/hubei-push-goods", this.encode(list)).then(res => {
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              this.refresh();
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
              this.refresh();
            }
          });
        }
      } else if (this.batch_operation == "8") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          var id = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            id += this.multipleSelection[i].goods_id + ",";
          }
          id = id.substring(0, id.length - 1);
          var list = {
            goods_id: id
          };
          this.$post("/hubei-push-goods-price", this.encode(list)).then(res => {
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              this.refresh();
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
              this.refresh();
            }
          });
        }
      } else if (this.batch_operation == "9") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          var id = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            id += this.multipleSelection[i].goods_id + ",";
          }
          id = id.substring(0, id.length - 1);
          var list = {
            goods_id: id
          };
          this.$post("/hubei-push-goods-stock", this.encode(list)).then(res => {
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              this.refresh();
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
              this.refresh();
            }
          });
        }
      } else if (this.batch_operation == "10") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          var id = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            id += this.multipleSelection[i].sku + ",";
          }
          id = id.substring(0, id.length - 1);
          var list = {
            type: "update_des_model",
            sku: id,
            gover_id: this.vuex.platmid
          };
          this.$patch("/government-goods-update", this.encode(list)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
                this.refresh();
              }
            }
          );
        }
      } else if (this.batch_operation == "11") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          if (this.regionguid == "") {
            this.$notify({
              title: "提示",
              message: "请选择区域",
              type: "warning"
            });
          } else {
            var id = "";
            for (var i = 0; i < this.multipleSelection.length; i++) {
              id += this.multipleSelection[i].id + ",";
            }
            id = id.substring(0, id.length - 1);
            var list = {
              id: id,
              regionguid: this.regionguid,
              gover_id: this.vuex.platmid,
              gover_name: this.vuex.alias_name == '内蒙古自治区电商' ? "neimeng" : "gansu",
              sellstatus: 1
            };
            this.$post("/bosi/setSaless", this.encode(list)).then(res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
                this.refresh();
              }
            });
          }
        }
      } else if (this.batch_operation == "12") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          if (this.regionguid == "") {
            this.$notify({
              title: "提示",
              message: "请选择区域",
              type: "warning"
            });
          } else {
            var id = "";
            for (var i = 0; i < this.multipleSelection.length; i++) {
              id += this.multipleSelection[i].id + ",";
            }
            id = id.substring(0, id.length - 1);
            var list = {
              id: id,
              regionguid: this.regionguid,
              gover_id: this.vuex.platmid,
              gover_name: this.vuex.alias_name == '内蒙古自治区电商' ? "neimeng" : "gansu",
              sellstatus: 0
            };
            this.$post("/bosi/setSaless", this.encode(list)).then(res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
                this.refresh();
              }
            });
          }
        }
      } else if (this.batch_operation == "13") {
        var sku = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          sku += this.multipleSelection[i].sku + ",";
        }
        sku = sku.substring(0, sku.length - 1);
        if (sku == "") {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          this.$confirm("是否推送?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          }).then(() => {
            const query = {
              gover_id: this.vuex.platmid,
              sku: sku,
              type: "update",
              supplierCode: this.vuex.plat_code
            };
            this.$postss(
              "api/yc/procurement/product/pushGoods",
              this.encode(query)
            ).then(res => {
              if (res.success != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.resultMsg
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: "更新成功",
                  type: "success"
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "14") {
        var sku = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          sku += this.multipleSelection[i].sku + ",";
        }
        sku = sku.substring(0, sku.length - 1);
        if (sku == "") {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          this.$confirm("是否推送?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          }).then(() => {
            const query = {
              gover_id: this.vuex.platmid,
              skus: sku,
            };
            this.$post(
              "/government-goods-move-message",
              this.encode(query)
            ).then(res => {
              if (res.success != 'true') {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.message,
                  type: "success"
                });
              }
            });
          });
        }
      } else if (this.batch_operation == '15') {
        var sku = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          sku += this.multipleSelection[i].sku + ",";
        }
        sku = sku.substring(0, sku.length - 1);
        if (sku == "") {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else {
          this.$confirm("是否推送?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          }).then(() => {
            const query = {
              gover_id: this.vuex.platmid,
              skus: sku,
            };
            this.$postss(
              "api/changsha/product/pushGoods",
              this.encode(query)
            ).then(res => {
              if (res.success != 'true') {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.message,
                  type: "success"
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "16") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          const loading = this.$loading({
            lock: true,
            text: 'Loading',
            spinner: 'el-icon-loading',
            background: 'rgba(0, 0, 0, 0.7)'
          });
          var id = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            id += this.multipleSelection[i].goods_id + ",";
          }
          id = id.substring(0, id.length - 1);
          var list = {
            goods_id: id,
          };
          this.$postss("/api/gyyw/push/goods", this.encode(list)).then(
            (res) => {
              loading.close();
              if (res.returnCode == "00") {
                this.$notify({
                  title: "成功",
                  message: res.returnMsg,
                  type: "success",
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
                this.refresh();
              }
              if (res.returnData.length != 0) {
                this.dialogVisible = true
                this.message = res.returnData
              } else {
                this.dialogVisible = false
                this.message = []
              }
            }
          );
        }
      } else if (this.batch_operation == "17") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          const loading = this.$loading({
            lock: true,
            text: 'Loading',
            spinner: 'el-icon-loading',
            background: 'rgba(0, 0, 0, 0.7)'
          });
          var id = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            id += this.multipleSelection[i].goods_id + ",";
          }
          id = id.substring(0, id.length - 1);
          var list = {
            goods_id: id,
          };
          this.$postss("/api/gyyw/renew/goods", this.encode(list)).then(
            (res) => {
              loading.close();
              if (res.returnCode == "00") {
                this.$notify({
                  title: "成功",
                  message: res.returnMsg,
                  type: "success",
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
                this.refresh();
              }
              if (res.returnData.length != 0) {
                this.dialogVisible = true
                this.message = res.returnData
              } else {
                this.dialogVisible = false
                this.message = []
              }
            }
          );
        }
      } else if (this.batch_operation == "18") {
        if (this.multipleSelection.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          const loading = this.$loading({
            lock: true,
            text: 'Loading',
            spinner: 'el-icon-loading',
            background: 'rgba(0, 0, 0, 0.7)'
          });
          var id = "";
          for (var i = 0; i < this.multipleSelection.length; i++) {
            id += this.multipleSelection[i].goods_id + ",";
          }
          id = id.substring(0, id.length - 1);
          var list = {
            goods_id: id,
          };
          this.$postss("/api/gyyw/update/goods/sku/status", this.encode(list)).then(
            (res) => {
              loading.close();
              if (res.returnCode == "00") {
                this.$notify({
                  title: "成功",
                  message: res.returnMsg,
                  type: "success",
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
                this.refresh();
              }
              if (res.returnData.length != 0) {
                this.dialogVisible = true
                this.message = res.returnData
              } else {
                this.dialogVisible = false
                this.message = []
              }
            }
          );
        }
      } else if (this.batch_operation == "19") {
        var sku = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          sku += this.multipleSelection[i].sku + ",";
        }
        sku = sku.substring(0, sku.length - 1);
        if (sku == "") {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              gover_id: this.vuex.platmid,
              skus: sku,
            };
            this.$postss(
              "api/changsha/product/updateGoods",
              this.encode(query)
            ).then((res) => {
              if (res.success != "true") {
                this.$notify.error({
                  title: "提示",
                  message: res.message,
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.message,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "20") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 1
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/newsz/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "21") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 2
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/newsz/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "22") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 3
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/newsz/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "23") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 4
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/newsz/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "24") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 5
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/newsz/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "25") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 6
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/newsz/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "26") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 1
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/jw/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
                if (res.skuList.length != 0) {
                  this.ycdialogVisible = true
                  this.ycmessage = res.skuList
                } else {
                  this.ycdialogVisible = false
                  this.ycmessage = []
                }
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "27") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 2
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/jw/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
                if (res.skuList.length != 0) {
                  this.ycdialogVisible = true
                  this.ycmessage = res.skuList
                } else {
                  this.ycdialogVisible = false
                  this.ycmessage = []
                }
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "28") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 3
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/jw/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
                if (res.skuList.length != 0) {
                  this.ycdialogVisible = true
                  this.ycmessage = res.skuList
                } else {
                  this.ycdialogVisible = false
                  this.ycmessage = []
                }
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "29") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 4
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/jw/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
                if (res.skuList.length != 0) {
                  this.ycdialogVisible = true
                  this.ycmessage = res.skuList
                } else {
                  this.ycdialogVisible = false
                  this.ycmessage = []
                }
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "30") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 5
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/jw/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
                if (res.skuList.length != 0) {
                  this.ycdialogVisible = true
                  this.ycmessage = res.skuList
                } else {
                  this.ycdialogVisible = false
                  this.ycmessage = []
                }
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "31") {
        var skuInfo = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuInfo.push({
            sku: this.multipleSelection[i].sku,
            updateType: 6
          })
        }
        if (skuInfo.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuInfo: JSON.stringify(skuInfo)
            };
            this.$postss(
              "api/jw/sendproductupdateinfo",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
                if (res.skuList.length != 0) {
                  this.ycdialogVisible = true
                  this.ycmessage = res.skuList
                } else {
                  this.ycdialogVisible = false
                  this.ycmessage = []
                }
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
            });
          });
        }
      } else if (this.batch_operation == "32") {
        var skuList = [];
        for (var i = 0; i < this.multipleSelection.length; i++) {
          skuList.push({
            sku: this.multipleSelection[i].sku
          })
        }
        if (skuList.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning",
          });
        } else {
          this.$confirm("是否批量修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const query = {
              skuList: JSON.stringify(skuList)
            };
            this.$postss(
              "api/jw/getApprovalResult",
              this.encode(query)
            ).then((res) => {
              if (res.isSuccess != true) {
                this.$notify.error({
                  title: "提示",
                  message: res.returnMsg,
                });
              } else {
                this.$notify({
                  title: "提示",
                  message: res.returnMsg,
                  type: "success",
                });
              }
              if (res.skuList.length != 0) {
                this.jwdialogVisible = true
                this.jwmessage = res.returnData
              } else {
                this.jwdialogVisible = false
                this.jwmessage = []
              }
            });
          });
        }
      }
    },
    Moreoptions() {
      this.darkFlag = true;
    },
    resetForm() {
      this.darkFlag = false;
      this.sendinflag = false;
    },
    handleSelectionChange(val) {
      this.multipleTable = val;
      return
      var query = {
        sku: this.multipleTable.sku,
        gover_id: this.vuex.platmid
      }
      this.detail_flag = true
      this.$fetchs("api/service/good/getCategoryParam?" + this.encode(query)).then(
        (res) => {
          if (res.status_code == 200) {
            this.paramflag = true
            this.treeName = res.data.cate.cate_name;
            this.form.regioner = res.data.cate.cate_id;
            this.zc_id = res.data.cate.cate_id;
            this.zc_num = res.data.cate.cate_num;
            this.result = res.data.result
            if (this.vuex.alias_name == 'xt_bengbu') {
              let obj = {}
              for (let i = 0; i < this.result.length; i++) {
                const element = this.result[i];
                obj[element.id] = {
                  attr_name: element.attr_name,
                  value: element.value
                }
              }
              console.log(obj)
              this.forms = obj
            } else if (this.vuex.alias_name == 'yc_yangcai') {
              var forms = {};
              for (var i = 0; i < this.result.length; i++) {
                if (this.result[i].select_type == 3) {
                  forms[this.result[i].attr_id] = {
                    id: "input",
                    value: this.result[i].value,
                    option_type: this.result[i].option_type,
                  };
                } else {
                  forms[this.result[i].category_attr_id] = {
                    id: "",
                    value: this.result[i].value,
                    option_type: this.result[i].option_type,
                  };
                }
              }
              console.log(forms)
              this.forms = forms
            } else if (this.vuex.alias_name == 'hubei_wuhan') {
              let obj = {}
              for (let i = 0; i < this.result.length; i++) {
                const element = this.result[i];
                obj[element.name] = {
                  id: element.id,
                  value: element.value
                }
              }
              console.log(obj)
              this.forms = obj
            }
          } else {
            this.paramflag = false
          }
        }
      );
    },
    messages(item) {
      if (this.vuex.region == "cate") {
        return item.cate_name;
      } else if (this.vuex.region == "goods") {
        return item.full_name;
      } else if (this.vuex.region == "yanxuan") {
        return item.cate_name;
      } else if (this.vuex.region == "brands") {
        return item.brand_name;
      }
    },
    changetag(obj) {
      this.vuex.keyWord = "";
      this.vuex.cateId = "";
      this.vuex.region = "cate";
      this.item_type = "cate";
      this.tableData3 = [];
      this.total = 0;
    },
    messageGood(item) {
      if (this.form.regionn == "cate") {
        return item.cate_name;
      } else if (this.form.regionn == "goods") {
        return item.goods_name;
      }
    },
    handleSelectionChange1(val) {
      this.goodsIdArr = [];
      val.forEach((e) => {
        this.goodsIdArr.push(e.goods_id);
      });
      this.multipleSelection = val;
    },
    //没页数量
    handleSizeChange(val) {
      this.vuex.pagesize = val;
      this.vuex.currentPage = 1;
      this.search_good()
    },

    //		       改变页数选品
    handleCurrentChange(val) {
      this.vuex.currentPage = val;
      this.search_good()
    },
    formatState: function (row, column, cellValue) {
      if (cellValue === "child") {
        return "子商品";
      } else if (cellValue === "single") {
        return "单一商品";
      }
    },

    aShow() {
      //					this.addShow == true?false:true
      //					this.pagFlag == true?false:true
      if (this.addShow == true) {
        this.addShow = false;
        this.xianshi = "显示选品栏目";
      } else {
        this.addShow = true;
        this.xianshi = "隐藏选品栏目";
      }
      //                    if(this.pagFlag==true){
      //                    	this.pagFlag=false
      //                    }else{
      //                    	this.pagFlag=true
      //                    }
    },
    checkGood(row) {
      const sku = row.sku;
      const id = row.goods_id;
      this.$router.push({
        path: "/checkGoods/" + id + '/' + this.service_id,
      });
      return
      var flag = false;
      var breads = [];
      var route = [];
      route = JSON.parse(JSON.stringify(this.vuexRoute));
      breads = JSON.parse(JSON.stringify(this.vuexBread));
      breads.push("商品信息 " + sku);
      // this.$store.commit('clearBread',breads)
      if (this.vuexPages.length == 0) {
        this.$store.commit("addPage", {
          n: "商品信息" + sku,
          u: "/checkGoods/" + id,
          b: breads,
          r: route
        });
        this.$router.push({
          path: "/checkGoods/" + id
        });
      } else {
        for (var i = 0; i < this.vuexPages.length; i++) {
          if ("商品信息" + sku == this.vuexPages[i].n) {
            flag = true;
            this.$router.push({
              path: "/checkGoods/" + id
            });
          }
        }
        if (flag == false) {
          if (this.vuexPages.length == 10) {
            this.$notify({
              title: "提示",
              message: "当前已打开10个窗口",
              type: "warning"
            });
            this.$router.push(this.vuexPages[this.vuexPages.length - 1].u);
            this.$store.commit(
              "clearBread",
              this.vuexPages[this.vuexPages.length - 1].b
            );
            this.$store.commit(
              "clearRoute",
              this.vuexPages[this.vuexPages.length - 1].r
            );
          } else {
            this.$store.commit("addPage", {
              n: "商品信息" + sku,
              u: "/checkGoods/" + id,
              b: breads,
              r: route
            });
            this.$router.push({
              path: "/checkGoods/" + id
            });
          }
        }
      }
    },
    //添加政采平台
    addFlat() {
      this.addRoof = true;
    },
    //点击确定
    //				saveAdd(){
    //					var name = {
    //						name : this.addname
    //					}
    //					this.$post('/government-platform-insert',this.encode(name))
    //					.then((res) => {
    //						if(res.success == "true"){
    //							this.$notify({
    //								title:'成功',
    //	                            message:res.message,
    //	                            type:'success'
    //							})
    //							this.$fetch('/government-platform-list')
    //						    	.then((res) =>{
    //						    		if(res.success == 'true'){
    //						    			this.platform = res.result
    //						    		}else{
    //						    			this.platform= []
    //						    		}
    //						    	})
    //						    	this.addRoof = false
    //						    	 this.addname = ''
    //						}else{
    //							this.$notify.error({
    //								title:'提示',
    //	                            message:res.message,
    //							})
    //						}
    //					})
    //				},
    //点击取消
    delAdd() {
      this.addRoof = false;
      this.addname = "";
    },
    //添加分类
    addgenre() {
      this.addclass = true;
    },
    delAdd1() {
      this.addclass = false;
      this.genername = "";
    },
    saveAdd1() {
      var genre = {
        gover_id: this.vuex.platmid,
        cate_name: this.genername
      };
      this.$post("/government-cate-insert", this.encode(genre)).then(res => {
        if (res.success == "true") {
          this.$notify({
            title: "成功",
            message: res.message,
            type: "success"
          });
          this.$fetch("/government-cate-list/" + this.vuex.platmid).then(
            res => {
              if (res.success == "true") {
                this.options = res.result;
              } else {
                this.options = [];
              }
            }
          );
          this.addclass = false;
          this.genername = "";
        } else {
          this.$notify.error({
            title: "提示",
            message: res.message
          });
        }
      });
    },
    //回收站
    clearAll() {
      if (this.vuex.platmid == "") {
        this.$notify.error({
          title: "提示",
          message: "请选择平台"
        });
      } else {
        var pflag = false;
        var route = [];
        route = JSON.parse(JSON.stringify(this.vuexRoute));
        if (this.vuexPages.length == 0) {
          this.$store.commit("addPage", {
            n: "回收站 ",
            u: "/recycle",
            r: route
          });
          this.$router.push({
            name: "recycle"
          });
        } else {
          for (var i = 0; i < this.vuexPages.length; i++) {
            if ("回收站 " == this.vuexPages[i].n) {
              pflag = true;
              this.$router.push({
                name: "recycle"
              });
            }
          }
          if (pflag == false) {
            if (this.vuexPages.length == 10) {
              this.$notify({
                title: "提示",
                message: "当前已打开10个窗口",
                type: "warning"
              });
              this.$router.push(this.vuexPages[this.vuexPages.length - 1].u);
              this.$store.commit(
                "clearRoute",
                this.vuexPages[this.vuexPages.length - 1].r
              );
            } else {
              this.$store.commit("addPage", {
                n: "回收站 ",
                u: "/recycle",
                r: route
              });
              this.$router.push({
                name: "recycle"
              });
            }
          }
        }
      }
    },
    //移入商品池
    bShow() {
      if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
        var flag = true;
        // if (this.brandId == "") {
        //   this.$notify.error({
        //     title: "提示",
        //     message: "请选择品牌"
        //   });
        //   flag = false;
        // }
        if (flag == true) {
          var allo = "";
          for (var i = 0; i < this.multipleTable.length; i++) {
            allo += this.multipleTable[i].goods_id + ",";
          }
          allo = allo.substring(0, allo.length - 1);
          var order = {
            goods_id: allo,
            gover_id: this.vuex.platmid,
            approve_type: 1,
            approve_content: ''
          };
          this.$posts("api/service/good/approve?" + this.encode(order)).then(
            (res) => {
              if (res.status_code == 200) {
                this.$alert('提交审批成功，请等待后台审核', '提示', {
                  confirmButtonText: '确定',
                  callback: action => {
                    this.refresh();
                  }
                });
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
          return
          this.$post("/government-goods-move", this.encode(order)).then(res => {
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              var order = {
                id: allo,
                gover_id: this.vuex.platmid,
                gover_name: this.vuex.alias_name == '内蒙古自治区电商' ? "neimeng" : "gansu"
              };
              this.$post("/bosi/CreateGoods", this.encode(order)).then(res => {
                this.search_plat_good()
              });
              this.flag = true;
              this.keyWord1 = "";
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
              this.search_plat_good()
              this.flag = true;
              this.keyWord1 = "";
            }
          });
        }
      } else if (this.vuex.is_open_gover_category == 0) {
        var flag = true;
        // if (this.vuex.platOpen == 1) {
        //   if (this.brandId == "") {
        //     this.$notify.error({
        //       title: "提示",
        //       message: "请选择品牌"
        //     });
        //     flag = false;
        //   }
        // }
        // if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
        //   'bs_welfare') {
        //   for (var key in this.forms) {
        //     if (
        //       this.forms[key].value == ""
        //     ) {
        //       this.$notify.error({
        //         title: "提示",
        //         message: "带*号类目属性不能为空",
        //       });
        //       flag = false;
        //       this.optionflagssss = true;
        //       return;
        //     }
        //   }
        // }
        if (this.multipleTable.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择商品",
            type: "warning",
          });
          return
        }
        // if (this.zc_id == "" && this.fl_id == "") {
        //   this.$notify({
        //     title: "提示",
        //     message: "请选择分类1",
        //     type: "warning",
        //   });
        //   return
        // }
        if (flag == true) {
          var allo = "";
          var sku = "";
          for (var i = 0; i < this.multipleTable.length; i++) {
            allo += this.multipleTable[i].goods_id + ",";
            sku += this.multipleTable[i].sku + ",";
          }
          allo = allo.substring(0, allo.length - 1);
          sku = sku.substring(0, sku.length - 1);
          if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
            var order = {
              goods_id: allo,
              gover_id: this.vuex.platmid,
              cate_id: this.zc_num == "" ? this.fl_num : this.zc_num,
              id: this.brandId,
              approve_type: 1,
              approve_content: ''
            };
          } else {
            if (this.vuex.platType == "request") {
              var order = {
                goods_id: allo,
                gover_id: this.vuex.platmid,
                approve_type: 1,
                approve_content: ''
              };
            } else {
              var order = {
                goods_id: allo,
                gover_id: this.vuex.platmid,
                approve_type: 1,
                approve_content: ''
              };
            }
          }
          if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
            'bs_welfare') {
            console.log(this.forms)
            var Param = {}
            for (var key in this.forms) {
              Param[this.forms[key].attr_name] = this.forms[key].value
            }
          }
          this.$posts("api/service/good/approve?" + this.encode(order)).then(
            (res) => {
              if (res.status_code == 200) {
                this.$alert('提交审批成功，请等待后台审核', '提示', {
                  confirmButtonText: '确定',
                  callback: action => {
                    this.refresh();
                  }
                });
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
          return
          this.$post("/government-goods-move", this.encode(order)).then(res => {
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
                var order = {
                  id: allo,
                  gover_id: this.vuex.platmid,
                  gover_name: this.vuex.alias_name == '内蒙古自治区电商' ? "neimeng" : "gansu"
                };
                this.$post("/bosi/CreateGoods", this.encode(order)).then(
                  res => {
                    this.search_plat_good()
                  }
                );
              }
              if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
                'bs_welfare') {
                const query = {
                  gover_id: this.vuex.platmid,
                  sku: sku,
                  Param: JSON.stringify(Param)
                };
                this.$postss(
                  "/api/bosi-swhy/api/egoods/import",
                  this.encode(query)
                ).then((res) => {
                  if (res.respCode == "0") {
                    this.$notify({
                      title: "成功",
                      message: '推送成功',
                      type: "success",
                    });
                  } else {
                    this.$notify.error({
                      title: "提示",
                      message: res.respMsg,
                    });
                  }
                });
              }
              this.search_plat_good()
              this.flag = true;
              this.keyWord1 = "";
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
              this.search_plat_good()
              this.flag = true;
              this.keyWord1 = "";
            }
          });
        }
      } else if (this.vuex.alias_name == 'yg_zcyp') {
        if (this.multipleTable.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择商品",
            type: "warning",
          });
        }
        // else if (this.zc_id == "" && this.fl_id == "") {
        //   this.$notify({
        //     title: "提示",
        //     message: "请选择分类",
        //     type: "warning",
        //   });
        // } 
        else {
          if (this.multipleTable.length > 1) {
            this.$notify({
              title: "提示",
              message: "只能单个商品移入商品池",
              type: "warning",
            });
            return
          }
          var flag = true;
          // if (this.vuex.platOpen == 1) {
          //   if (this.brandId == "") {
          //     this.$notify.error({
          //       title: "提示",
          //       message: "请选择品牌",
          //     });
          //     flag = false;
          //   }
          // }
          if (flag == true) {
            var allo = "";
            var sku = "";
            for (var i = 0; i < this.multipleTable.length; i++) {
              allo += this.multipleTable[i].goods_id + ",";
              sku += this.multipleTable[i].sku + ",";
            }
            allo = allo.substring(0, allo.length - 1);
            sku = sku.substring(0, sku.length - 1);
            if (this.vuex.alias_name == 'yg_zcyp') {
              console.log(sku)
              this.$prompt('请输入物料编码', '提示', {
                confirmButtonText: '确定',
                showClose: false,
                showCancelButton: false,
                closeOnClickModal: false,
                inputPattern: /\S/,
                inputErrorMessage: '物料编码不能为空'
              }).then(({
                value
              }) => {

                if (this.vuex.platType == "request") {
                  var order = {
                    goods_id: allo,
                    gover_id: this.vuex.platmid,
                    approve_type: 1,
                    approve_content: ''
                  };
                } else {
                  var order = {
                    goods_id: allo,
                    gover_id: this.vuex.platmid,
                    approve_type: 1,
                    approve_content: ''
                  };
                }
                this.$posts("api/service/good/approve?" + this.encode(order)).then(
                  (res) => {
                    if (res.status_code == 200) {
                      this.$alert('提交审批成功，请等待后台审核', '提示', {
                        confirmButtonText: '确定',
                        callback: action => {
                          this.refresh();
                        }
                      });
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.message
                      });
                    }
                  }
                );
                return
                this.$post("/government-goods-move", this.encode(order)).then(
                  (res) => {
                    if (res.success == "true") {
                      this.$notify({
                        title: "成功",
                        message: res.message,
                        type: "success",
                      });

                      var query = {
                        sku: sku,
                        matnr: value
                      };
                      this.$post("/yg_zcyp/product/setMatnr", this.encode(query)).then(
                        (res) => {
                          if (res.success == true) {
                            this.$notify({
                              title: "成功",
                              message: res.desc,
                              type: "success",
                            });
                            var updata = {
                              type: "discount",
                              number: 1,
                              goods_id: allo,
                              gover_id: this.vuex.platmid,
                              sku: sku,
                            };
                            this.$patch("/government-goods-update", this.encode(updata)).then(
                              (res) => {
                                if (res.success == "true") {
                                  this.$notify({
                                    title: "成功",
                                    message: res.message,
                                    type: "success",
                                  });
                                  this.search_plat_good()
                                  this.flag = true;
                                  this.keyWord1 = "";
                                } else {
                                  this.$notify.error({
                                    title: "提示",
                                    message: res.message,
                                  });
                                }
                              }
                            );
                          } else {
                            this.$notify.error({
                              title: "提示",
                              message: res.desc,
                            });
                          }
                        }
                      );
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.message,
                      });
                      this.search_plat_good()
                      this.flag = true;
                      this.keyWord1 = "";
                    }
                  }
                );
              }).catch(() => {
                this.$message({
                  type: 'info',
                  message: '取消修改'
                });
              });
            }
          }
        }
      } else {
        if (this.multipleTable.length == 0) {
          this.$notify({
            title: "提示",
            message: "请选择商品",
            type: "warning"
          });
        }
        // else if (this.zc_id == "" && this.fl_id == "") {
        //   this.$notify({
        //     title: "提示",
        //     message: "请选择分类",
        //     type: "warning"
        //   });
        // } 
        else {
          var flag = true;
          // if (this.vuex.platOpen == 1) {
          //   if (this.brandId == "") {
          //     this.$notify.error({
          //       title: "提示",
          //       message: "请选择品牌"
          //     });
          //     flag = false;
          //   }
          // }
          // if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
          //   for (var key in this.forms) {
          //     if (this.forms[key].value == '' && this.forms[key].option_type == '1') {
          //       this.$notify.error({
          //         title: "提示",
          //         message: "带*号类目属性不能为空"
          //       });
          //       flag = false;
          //       this.optionflag = true
          //       return
          //     }
          //   }
          // }
          // if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
          //   'bs_welfare') {
          //   for (var key in this.forms) {
          //     if (
          //       this.forms[key].value == ""
          //     ) {
          //       this.$notify.error({
          //         title: "提示",
          //         message: "带*号类目属性不能为空",
          //       });
          //       flag = false;
          //       this.optionflagssss = true;
          //       return;
          //     }
          //   }
          // }
          // if (this.vuex.alias_name == 'hubei_wuhan') {
          //   flag = false
          //   // for (var key in this.forms) {
          //   //   if (
          //   //     this.forms[key].value == ""
          //   //   ) {
          //   //     this.$notify.error({
          //   //       title: "提示",
          //   //       message: "带*号类目属性不能为空"
          //   //     });
          //   //     flag = false;
          //   //     this.optionflagss = true;
          //   //     return;
          //   //   }
          //   // }
          //   for (var key in this.forms) {
          //     if (
          //       this.forms[key].value != ""
          //     ) {
          //       flag = true
          //     }
          //   }
          //   if (flag == false) {
          //     this.$notify.error({
          //       title: "提示",
          //       message: "类目属性不能都为空"
          //     });
          //     this.optionflagss = true;
          //   }
          // }
          // if (this.vuex.alias_name == 'yy_cs') {
          //   for (var key in this.forms) {
          //     if (this.forms[key].value == '') {
          //       this.$notify.error({
          //         title: "提示",
          //         message: "类目属性不能为空"
          //       });
          //       flag = false;
          //       this.optionflags = true
          //       return
          //     }
          //   }
          //   if (this.goodsProvince == '') {
          //     this.$notify.error({
          //       title: "提示",
          //       message: "请选择商品产地"
          //     });
          //     return
          //   }
          // }
          // if (this.vuex.alias_name == 'xt_bengbu') {
          //   for (var key in this.forms) {
          //     if (
          //       this.forms[key].value == ""
          //     ) {
          //       this.$notify.error({
          //         title: "提示",
          //         message: "带*号类目属性不能为空",
          //       });
          //       flag = false;
          //       this.optionflagsssss = true;
          //       return;
          //     }
          //   }
          // }
          if (flag == true) {
            var allo = "";
            var sku = "";
            for (var i = 0; i < this.multipleTable.length; i++) {
              allo += this.multipleTable[i].goods_id + ",";
              sku += this.multipleTable[i].sku + ",";
            }
            allo = allo.substring(0, allo.length - 1);
            sku = sku.substring(0, sku.length - 1);
            if (this.vuex.platType == "request") {
              var order = {
                goods_id: allo,
                gover_id: this.vuex.platmid,
                approve_type: 1,
                approve_content: ''
              };
            } else {
              var order = {
                goods_id: allo,
                gover_id: this.vuex.platmid,
                approve_type: 1,
                approve_content: ''
              };
            }
            // if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
            //   var attr = "";
            //   var attrs = {}
            //   for (var key in this.forms) {
            //     if (this.forms[key].id == 'input') {
            //       if (this.forms[key].value != '') {
            //         attrs[key] = this.forms[key].value
            //       }
            //     } else {
            //       if (this.forms[key].value != '') {
            //         if (typeof this.forms[key].value == Object) {
            //           attr += this.forms[key].value.join(",") + ",";
            //         } else {
            //           attr += this.forms[key].value + ",";
            //         }
            //       }
            //     }
            //   }
            //   attr = attr.substring(0, attr.length - 1);
            //   order.is_attrVal = 1
            //   order.goryAttrValIds = attr
            //   order.attr_val_type = JSON.stringify(attrs)
            // }
            // if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
            //   'bs_welfare') {
            //   console.log(this.forms)
            //   var Param = {}
            //   for (var key in this.forms) {
            //     Param[this.forms[key].attr_name] = this.forms[key].value
            //   }
            // }
            // if (this.vuex.alias_name == 'hubei_wuhan') {
            //   var obj2 = [];
            //   for (var key in this.forms) {
            //     if (this.forms[key].value != '') {
            //       obj2.push({
            //         attr_id: this.forms[key].id,
            //         attr_value: this.forms[key].value
            //       });
            //     }
            //   }
            //   order.attr_data = JSON.stringify(obj2);
            // }
            // if (this.vuex.alias_name == 'xt_bengbu') {
            //   var attrs = {};
            //   for (var key in this.forms) {
            //     if (this.forms[key].value != "") {
            //       attrs[key] = this.forms[key].value;
            //     }
            //   }
            //   order.is_attrVal = 1;
            //   order.goryAttrValIds = '';
            //   order.attr_val_type = JSON.stringify(attrs);
            // }
            // if (this.vuex.alias_name == 'yy_cs') {
            //   var obj2 = []
            //   for (var key in this.forms) {
            //     obj2.push({
            //       attrNm: key,
            //       attrValue: encodeURIComponent(this.forms[key].value)
            //     })
            //   }
            //   order.is_attrVal = 1
            //   order.goryAttrValIds = JSON.stringify(obj2)
            //   order.cate_name = this.treeName
            //   order.brand_name = this.brand
            //   var goodsArea = {
            //     goodsArea: this.goodsArea,
            //     goodsCity: this.goodsCity,
            //     goodsProvince: this.goodsProvince
            //   }
            //   order.goodsArea = JSON.stringify(goodsArea);
            //   if (this.treeName == '台式电脑' || this.treeName == '笔记本电脑') {
            //     order.systemType = this.systemType
            //   }
            // }
            this.$posts("api/service/good/approve?" + this.encode(order)).then(
              (res) => {
                if (res.status_code == 200) {
                  this.$alert('提交审批成功，请等待后台审核', '提示', {
                    confirmButtonText: '确定',
                    callback: action => {
                      this.refresh();
                    }
                  });
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                }
              }
            );
            return
            this.$post("/government-goods-move", this.encode(order)).then(
              res => {
                if (res.success == "true") {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success"
                  });
                  if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
                    var attr = "";
                    for (var key in this.forms) {
                      if (typeof this.forms[key].value == Object) {
                        attr += this.forms[key].value.join(",") + ",";
                      } else {
                        attr += this.forms[key].value + ",";
                      }
                    }
                    attr = attr.substring(0, attr.length - 1);
                    const query = {
                      type: "update",
                      gover_id: this.vuex.platmid,
                      cate_num: this.zc_num == "" ? this.fl_num : this.zc_num,
                      y_brand_id: this.vuex.y_brand_id,
                      sku: sku,
                      // categoryAttrValIds: attr
                    };
                    this.$postss(
                      "/api/yc/procurement/product/pushGoods",
                      this.encode(query)
                    ).then(res => {
                      if (res.success != true) {
                        this.$notify.error({
                          title: "提示",
                          message: res.resultMsg
                        });
                      }
                    });
                  }
                  if (this.vuex.alias_name == 'yy_cs') {
                    const query = {
                      gover_id: this.vuex.platmid,
                      skus: sku,
                    };
                    this.$postss(
                      "/api/changsha/product/pushGoods",
                      this.encode(query)
                    ).then(res => {
                      if (res.success == 'true') {
                        this.$notify({
                          title: '成功',
                          message: res.message,
                          type: 'success'
                        })
                      } else {
                        this.$notify.error({
                          title: '提示',
                          message: res.message,
                        })
                      }
                    });
                  }
                  if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
                    'bs_welfare') {
                    const query = {
                      gover_id: this.vuex.platmid,
                      sku: sku,
                      Param: JSON.stringify(Param)
                    };
                    this.$postss(
                      "/api/bosi-swhy/api/egoods/import",
                      this.encode(query)
                    ).then((res) => {
                      if (res.respCode == "0") {
                        this.$notify({
                          title: "成功",
                          message: '推送成功',
                          type: "success",
                        });
                      } else {
                        this.$notify.error({
                          title: "提示",
                          message: res.respMsg,
                        });
                      }
                    });
                  }
                  var more = "?company_id=" + this.service_id;
                  if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
                    more += '&is_put=' + this.vuex.is_put
                    more += '&state=' + this.vuex.state
                  }
                  if (this.vuex.alias_name == 'shx_jw') {
                    var skuInfo = [];
                    for (var i = 0; i < this.multipleTable.length; i++) {
                      skuInfo.push({
                        sku: this.multipleTable[i].sku,
                        updateType: 1
                      })
                    }
                    const query = {
                      skuInfo: JSON.stringify(skuInfo)
                    };
                    this.$postss(
                      "api/jw/sendproductupdateinfo",
                      this.encode(query)
                    ).then((res) => {
                      if (res.isSuccess != true) {
                        this.$notify.error({
                          title: "提示",
                          message: res.returnMsg,
                        });
                      } else {
                        this.$notify({
                          title: "提示",
                          message: res.returnMsg,
                          type: "success",
                        });
                      }
                    });
                  }
                  this.search_plat_good()
                  this.flag = true;
                  this.keyWord1 = "";
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                  this.search_plat_good()
                  this.flag = true;
                  this.keyWord1 = "";
                }
              }
            );
          }
        }
      }
    },
    update() {
      this.flag = true
      this.currentPage1 = 1
      this.search_plat_good()
    },
    //政采平台
    change(val) {
      this.listFlag = false;
      this.batch_operation = ''
      for (let i = 0; i < this.platform.length; i++) {
        if (val == this.platform[i].id) {
          this.vuex.alias_name = this.platform[i].alias_name;
          this.vuex.plat_code = this.platform[i].plat_code;
        }
      }
      let obj = {};
      obj = this.platform.find(item => {
        return item.id === val;
      });
      this.developer_id = obj.developer_id
      this.vuex.platName = obj.name;
      this.vuex.platType = obj.type;
      this.vuex.platOpen = obj.open_brand;
      this.vuex.platModel = obj.model;
      this.vuex.is_open_gover_category = obj.is_open_gover_category;
      this.vuex.level = obj.level;
      if (this.vuex.alias_name == "xd_hebei") {
        this.hebeiFlag = true;
      } else {
        this.hebeiFlag = false;
      }
      if (this.vuex.alias_name == "xd_tongmei") {
        this.tongmeiFlag = true;
      } else {
        this.tongmeiFlag = false;
      }
      if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
        this.vuex.platFlag = true;
        this.moneyflag = false;
        this.stockflag = false;
        var address = {
          gover_id: this.vuex.platmid,
          gover_name: this.vuex.alias_name == '内蒙古自治区电商' ? "neimeng" : "gansu"
        };
        this.$post("/bosi/getGoodsAddress", this.encode(address)).then(res => {
          if (res.success == "true") {
            this.goodaddress = res.result;
          }
        });
      } else {
        this.moneyflag = true;
        this.stockflag = true;
        if (this.vuex.platOpen == 1) {
          this.vuex.platFlag = true;
        } else {
          this.vuex.platFlag = false;
        }
      }

      if (this.vuex.is_open_gover_category == 0) {
        this.zcFlag = false;
        this.zcFlag1 = false;
        this.butFlag = false;
      } else {
        this.zcFlag = false;
        this.zcFlag1 = true;
        this.butFlag = true;
      }
      // this.$fetch("/government-cate-list/" + this.vuex.platmid).then(res => {
      //   if (res.success == "true") {
      //     this.options = res.result;
      //   } else {
      //     this.options = [];
      //   }
      // });
      this.currentPage1 = 1
      this.search_plat_good()
      this.vuex.keyWord = "";
      this.vuex.region = "cate";
      this.vuex.cateId = "";
      this.keyWord1 = "";
      this.keyword = "";
      this.fl_id = "";
      this.form.regioner = "";
      this.zc_id = "";
      this.tableData3 = [];
      this.total = 0;
      this.item_type = "cate";
      this.form.regionn = "cate";
      this.belongflag = false;
      if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
        this.placeholder = "品牌查询";
      } else {
        this.placeholder = "品牌";
      }
      this.reset_good()
      this.paramflag = true
    },
    //政采分类选项
    change2(val) {
      this.zc_id = this.form.regioner;
      let obj2 = {};
      obj2 = this.options.find(item => {
        return item.id === val;
      });
      this.zc_num = obj2.cate_num;
    },
    //选品中分类商品改变
    change0() {
      this.item_type = this.vuex.region;
      if (this.vuex.keyWord == "") {
        this.goodFlag = false;
        this.returnGood = [];
      } else {
        var good = {
          keyword: this.vuex.keyWord,
          type: this.vuex.region,
          gover_id: this.vuex.platmid,
          company_id: this.service_id
        };
        this.$post("/government-dim-select-query", this.encode(good)).then(
          res => {
            if (res.success == "true") {
              this.returnGood = res.result;
              this.dimFlag = true;
            } else {
              this.returnGood = [{
                cate_name: "没有匹配到的结果",
                cate_id: ""
              }];
              this.dimFlag = false;
            }
            this.goodFlag = true;
          }
        );
      }
    },
    //分类模糊
    lei(e) {
      e = e || event;
      if (e.keyCode == 38 || e.keyCode == 40) return;
      if (e.keyCode == 13) {
        this.goodFlag0 = false;
        this.returnGood0 = [];
        return;
      }
      if (this.keyword == "") {
        this.goodFlag0 = false;
        this.returnGood0 = [];
      }
      var good1 = {
        name: this.keyword,
        gover_id: this.vuex.platmid
      };
      this.$post("/government-keyword-list-query", this.encode(good1)).then(
        res => {
          if (res.success == "true") {
            this.returnGood0 = res.result;
            this.queryFlag = true;
          } else {
            this.returnGood0 = [{
              cate_name: "没有匹配到的结果",
              cate_num: "",
              id: ""
            }];
            this.queryFlag = false;
          }
          this.goodFlag0 = true;
        }
      );
    },

    pointGood0(item) {
      if (this.queryFlag == true) {
        this.fl_id = item.id;
        this.fl_num = item.cate_num;
        this.keyword = item.cate_name;
        // if(this.vuex.platModel == 'guangzhou'){
        // 	this.placeholder = '节能环保对应品牌'
        if (item.is_energy == 1) {
          this.$message({
            message: "该分类为节能环保分类,请对照节能环保商品表中的品牌添加该品牌",
            type: "warning"
          });
        } else {
          this.disabled = false;
        }
        // }else{
        // 	this.placeholder = '品牌'
        // }
      } else {
        this.keyword = "";
      }
      this.goodFlag0 = false;
    },
    //选品li列表
    pointGood(item) {
      this.item_type = this.vuex.region;
      if (this.dimFlag == true) {
        if (this.item_type == "yanxuan") {
          this.item_type = "cate";
        }
        if (this.item_type == "cate") {
          this.vuex.cateId = item.cate_id;
          this.vuex.keyWord = item.cate_name;
        } else if (this.item_type == "goods") {
          this.vuex.cateId = item.goods_id;
          this.vuex.keyWord = item.full_name;
        } else {
          this.vuex.cateId = item.brand_id;
          this.vuex.keyWord = item.brand_name;
        }
        this.vuex.currentPage = 1;
        var shu = {
          type: this.item_type,
          id: this.vuex.cateId,
          gover_id: this.vuex.platmid,
          count: this.vuex.pagesize,
          num: this.vuex.currentPage,
          tag_id: this.vuex.tag_id,
          brand_id: this.vuex.brandId,
          company_id: this.service_id
        };
        // if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
        //   shu.company_id = this.vuex.company_id
        // }
        this.$post("/government-goods-keyword-query", this.encode(shu)).then(
          res => {
            if (res.success == "true") {
              this.tableData3 = res.result.info;
              this.total = res.result.sum;
              if (this.total == 1) {
                var that = this
                setTimeout(function () {
                  that.$refs.multipleTable.toggleRowSelection(that.tableData3[0], true);
                  that.$refs.multipleTables.toggleRowSelection(that.tableData3[0], true);
                }, 500)
              }
            } else {
              this.tableData3 = [];
              this.$notify.error({
                title: "提示",
                message: res.message
              });
            }
          }
        );
      } else {
        this.vuex.keyWord = "";
      }
      this.goodFlag = false;
    },
    pointBrands(item) {
      this.vuex.brandId = item.brand_id;
      this.vuex.brandName = item.brand_name;
      this.brandFlags = false;
    },
    sure() {
      this.darkFlag = false;
      this.vuex.currentPage = 1;
      if (this.vuex.cateId == "") {
        this.$notify.error({
          title: "提示",
          message: "分类名称不能为空"
        });
      } else {
        var shu = {
          type: this.item_type,
          id: this.vuex.cateId,
          gover_id: this.vuex.platmid,
          count: this.vuex.pagesize,
          num: this.vuex.currentPage,
          tag_id: this.vuex.tag_id,
          brand_id: this.vuex.brandId,
          company_id: this.service_id,
        };
        // if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
        //   shu.company_id = this.vuex.company_id
        // }
        this.$post("/government-goods-keyword-query", this.encode(shu)).then(
          res => {
            if (res.success == "true") {
              this.tableData3 = res.result.info;
              this.total = res.result.sum;
            } else {
              this.tableData3 = [];
              this.$notify.error({
                title: "提示",
                message: res.message
              });
            }
          }
        );
      }
    },
    //选品input框
    put(e) {
      e = e || event;
      if (e.keyCode == 38 || e.keyCode == 40) return;
      if (e.keyCode == 13) {
        this.vuex.currentPage = 1;
        var shu = {
          type: this.item_type == "yanxuan" ? "cate" : this.item_type,
          id: this.vuex.cateId,
          gover_id: this.vuex.platmid,
          count: this.vuex.pagesize,
          num: this.vuex.currentPage,
          tag_id: this.vuex.tag_id,
          brand_id: this.vuex.brandId,
          company_id: this.service_id
        };
        // if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
        //   shu.company_id = this.vuex.company_id
        // }
        this.$post("/government-goods-keyword-query", this.encode(shu)).then(
          res => {
            if (res.success == "true") {
              this.tableData3 = res.result.info;
              this.total = res.result.sum;
            } else {
              this.tableData3 = [];
              this.$notify.error({
                title: "提示",
                message: res.message
              });
            }
          }
        );
        this.goodFlag = false;
        this.returnGood = [];
        return;
      }
      if (this.vuex.keyWord == "") {
        this.goodFlag = false;
        this.returnGood = [];
      } else {
        var good1 = {
          keyword: this.vuex.keyWord,
          type: this.vuex.region,
          gover_id: this.vuex.platmid,
          company_id: this.service_id
        };
        this.$post("/government-dim-select-query", this.encode(good1)).then(
          res => {
            if (res.success == "true") {
              this.returnGood = res.result;
              this.dimFlag = true;
            } else {
              this.returnGood = [{
                cate_name: "没有匹配到的结果",
                cate_id: ""
              }];
              this.dimFlag = false;
            }
            this.goodFlag = true;
          }
        );
      }
    },
    puts(e) {
      if (this.vuex.brandName == "") {
        this.brandFlags = false;
        this.returnBrands = [];
        this.vuex.brandId = "";
        //      if (this.vuex.cateId != "") {
        //        var shu = {
        //          type: this.item_type,
        //          id: this.vuex.cateId,
        //          gover_id: this.vuex.platmid,
        //          count: this.vuex.pagesize,
        //          num: this.vuex.currentPage,
        //          tag_id: this.vuex.tag_id,
        //          brand_id: this.vuex.brandId
        //        };
        //        this.$post("/government-goods-keyword-query", this.encode(shu)).then(
        //          res => {
        //            if (res.success == "true") {
        //              this.tableData3 = res.result.info;
        //              this.total = res.result.sum;
        //            } else {
        //              this.tableData3 = [];
        //              this.$notify.error({
        //                title: "提示",
        //                message: res.message
        //              });
        //            }
        //          }
        //        );
        //      }
      } else {
        var good1 = {
          name: this.vuex.brandName
        };
        this.$post("/goods-brands-query", this.encode(good1)).then(res => {
          if (res.success == "true") {
            this.returnBrands = res.result;
          } else {
            this.returnBrands = [{
              brand_name: "没有匹配到的结果",
              brand_id: ""
            }];
          }
          this.brandFlags = true;
        });
      }
    },
    handleSizeChange1(val1) {
      this.pagesize1 = val1;
      this.currentPage1 = 1;
      if (this.flag == false) {
        this.search_plat_goods()
      } else {
        this.search_plat_good()
      }
    },
    //			      商品池分页
    handleCurrentChange1(val1) {
      this.currentPage1 = val1;
      if (this.flag == false) {
        this.search_plat_goods()
      } else {
        this.search_plat_good()
      }
    },
    put_type(row) {
      if (row == 0) {
        return '未推送'
      } else if (row == 1) {
        return '推送成功'
      } else {
        return '推送失败'
      }
    },
    put_change() {
      this.currentPage1 = 1;
      if (this.flag == false) {
        this.search_plat_goods()
      } else {
        this.search_plat_good()
      }
    },
    //商品池分类，商品搜索
    change3() {
      this.poor_type = this.form.regionn;
      this.form.belong = "";
      if (this.poor_type == "supplier") {
        this.belongflag = true;
      } else {
        this.belongflag = false;
      }
      if (this.keyWord1 == "" && this.poor_type !== "supplier") {
        this.goodFlag = false;
        this.returnGood1 = [];
      } else if (this.poor_type == "supplier" && this.keyWord1 == "") {
        this.goodFlag = false;
        this.returnGood1 = [];

        this.search_plat_goods()
      } else {
        if (this.poor_type != 'matnr') {
          var good = {
            keyword: this.keyWord1,
            type: this.poor_type,
            gover_id: this.vuex.platmid,
            belong: this.form.belong,
            company_id: this.service_id
          };
          this.$post("/government-dim-goodspool-query", this.encode(good)).then(
            res => {
              if (res.success == "true") {
                this.returnGood1 = res.result;
                this.poolFlag = true;
              } else {
                this.returnGood1 = [{
                  goods_name: "没有匹配到的结果",
                  goods_id: ""
                }];
                this.poolFlag = false;
              }
              this.goodFlag1 = true;
            }
          );
        } else {
          this.goodFlag = false;
          this.returnGood1 = [];
        }
      }
    },
    change4() {
      this.poor_type = this.form.regionn;
      if (this.keyWord1 == "") {
        this.goodFlag = false;
        this.returnGood1 = [];
        this.search_plat_goods()
      } else {
        var good = {
          keyword: this.keyWord1,
          type: this.poor_type,
          gover_id: this.vuex.platmid,
          belong: this.form.belong,
          company_id: this.service_id
        };
        this.$post("/government-dim-goodspool-query", this.encode(good)).then(
          res => {
            if (res.success == "true") {
              this.returnGood1 = res.result;
              this.poolFlag = true;
            } else {
              this.returnGood1 = [{
                goods_name: "没有匹配到的结果",
                goods_id: ""
              }];
              this.poolFlag = false;
            }
            this.goodFlag1 = true;
          }
        );
      }
    },
    //商品池li框搜索
    pointGood1(item) {
      this.flag = false;
      if (this.poolFlag == true) {
        if (this.poor_type == "cate") {
          if (this.vuex.platType == "request") {
            this.poor_id = item.cate_num;
            this.keyWord1 = item.cate_name;
          } else {
            this.poor_id = item.id;
            this.keyWord1 = item.cate_name;
          }
        } else if (this.poor_type == "brand") {
          this.poor_id = item.id;
          this.keyWord1 = item.brand_name;
        } else {
          this.poor_id = item.goods_id;
          this.keyWord1 = item.goods_name;
        }
        this.currentPage1 = 1;
        this.search_plat_goods()
      } else {
        this.keyWord1 = "";
      }
      this.goodFlag1 = false;
    },
    //商品池input搜索
    put1(e) {
      e = e || event;
      if (e.keyCode == 38 || e.keyCode == 40) return;
      if (e.keyCode == 13) {
        this.currentPage1 = 1;
        this.search_plat_goods()

        this.goodFlag1 = false;
        this.returnGood1 = [];
        return;
      }
      if (this.keyWord1 == "") {
        // this.goodFlag1 = false;
        // this.returnGood1 = [];
        // this.search_plat_good()
      } else {
        if (this.poor_type != 'matnr') {
          var good = {
            keyword: this.keyWord1,
            type: this.poor_type,
            gover_id: this.vuex.platmid,
            belong: this.form.belong,
            company_id: this.service_id
          };
          this.$post("/government-dim-goodspool-query", this.encode(good)).then(
            res => {
              if (res.success == "true") {
                this.returnGood1 = res.result;
                this.poolFlag = true;
              } else {
                this.returnGood1 = [{
                  goods_name: "没有匹配到的结果",
                  goods_id: ""
                }];
                this.poolFlag = false;
              }
              this.goodFlag1 = true;
            }
          );
        }
      }
    },
    //修改价格
    getPrice(row) {
      this.discount = row.discount_price;
    },
    getproductId(row) {
      this.product_id = row.product_id;
    },
    getproductName(row) {
      this.product_name = row.product_name;
    },
    getproductUrl(row) {
      this.product_url = row.product_url;
    },
    savePrice(row, e) {
      if (row.discount_price == "" || row.discount_price == 0) {
        this.$notify({
          title: "提示",
          message: "平台售价不能为空或0",
          type: "warning"
        });
        this.refresh();
      }
      // else if(row.discount * 1 > 1){
      //   this.$notify({
      //     title: "提示",
      //     message: "折扣不能大于1",
      //     type: "warning"
      //   });
      //   this.refresh();
      // }
      else {
        if (row.discount_price * 1 == this.discount * 1) {

        } else {
          var updata = {
            type: "discount",
            number: this.fixeds(row.discount_price / row.price, 18),
            goods_id: row.goods_id,
            gover_id: this.vuex.platmid,
            sku: row.sku
          };
          this.$patch("/government-goods-update", this.encode(updata)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                if (this.vuex.alias_name == 'yc_yangcai_dianzi' || this.vuex.alias_name == 'hljzfcg') {
                  const query = {
                    skus: row.sku,
                    supplierCode: this.vuex.plat_code
                  };
                  this.$postss(
                    "api/yc/procurement/product/updateSkuPrice",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != true) {
                      this.$notify.error({
                        title: "提示",
                        message: res.resultMsg
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'yy_cs') {
                  const query = {
                    skus: row.sku,
                    gover_id: this.vuex.platmid,
                    type: 'price'
                  };
                  this.$postss(
                    "api/changsha/product/saveGoodsStatus",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != 'true') {
                      this.$notify.error({
                        title: "提示",
                        message: res.message
                      });
                    } else {
                      this.$notify({
                        title: "成功",
                        message: res.message,
                        type: 'success'
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'shx_dnyg') {
                  const query = {
                    goods_id: row.goods_id,
                    gover_id: this.vuex.platmid,
                  };
                  this.$postss(
                    "api/dnyg/priceUpdate",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != true) {
                      this.$notify.error({
                        title: "提示",
                        message: res.resultMsg
                      });
                    } else {
                      this.$notify({
                        title: "成功",
                        message: res.resultMsg,
                        type: 'success'
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
                  'bs_welfare') {
                  const query = {
                    gover_id: this.vuex.platmid,
                    gover_goods_id: row.id,
                  };
                  this.$postss(
                    "api/bosi-swhy/api/egoods/price/update",
                    this.encode(query)
                  ).then((res) => {
                    if (res.respCode == "0") {
                      this.$notify({
                        title: "成功",
                        message: '推送成功',
                        type: "success",
                      });
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.respMsg,
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'yy_nygyyw') {
                  const loading = this.$loading({
                    lock: true,
                    text: 'Loading',
                    spinner: 'el-icon-loading',
                    background: 'rgba(0, 0, 0, 0.7)'
                  });
                  const query = {
                    goods_id: row.goods_id,
                  };
                  this.$postss(
                    "api/gyyw/update/goods/price",
                    this.encode(query)
                  ).then((res) => {
                    loading.close();
                    if (res.returnCode == "00") {
                      this.$notify({
                        title: "成功",
                        message: res.returnMsg,
                        type: "success",
                      });
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.returnMsg,
                      });
                    }
                    if (res.returnData.length != 0) {
                      this.dialogVisible = true
                      this.message = res.returnData
                    } else {
                      this.dialogVisible = false
                      this.message = []
                    }
                  });
                }
                if (this.vuex.alias_name == 'shx_jw') {
                  var skuInfo = [];
                  skuInfo.push({
                    sku: row.sku,
                    updateType: 6
                  })
                  const query = {
                    skuInfo: JSON.stringify(skuInfo)
                  };
                  this.$postss(
                    "api/jw/sendproductupdateinfo",
                    this.encode(query)
                  ).then((res) => {
                    if (res.isSuccess != true) {
                      this.$notify.error({
                        title: "提示",
                        message: res.returnMsg,
                      });
                      if (res.skuList.length != 0) {
                        this.ycdialogVisible = true
                        this.ycmessage = res.skuList
                      } else {
                        this.ycdialogVisible = false
                        this.ycmessage = []
                      }
                    } else {
                      this.$notify({
                        title: "提示",
                        message: res.returnMsg,
                        type: "success",
                      });
                    }
                  });
                }
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
        }
      }
    },
    saveproductId(row) {
      if (row.product_id == "" || row.product_id == 0) {
        this.$notify({
          title: "提示",
          message: "商品编码不能为空或0",
          type: "warning"
        });
        this.refresh();
      } else {
        if (row.product_id == this.product_id) { } else {
          var params = {
            gover_id: this.vuex.platmid,
            gover_goods_id: row.id,
            product_id: row.product_id
          };
          this.$post("/government-insert-params", this.encode(params)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
        }
      }
    },
    saveproductName(row) {
      if (row.product_name == "") {
        this.$notify({
          title: "提示",
          message: "商品名称不能为空",
          type: "warning"
        });
        this.refresh();
      } else {
        if (row.product_name == this.product_name) { } else {
          var params = {
            gover_id: this.vuex.platmid,
            gover_goods_id: row.id,
            product_name: row.product_name
          };
          this.$post("/government-insert-params", this.encode(params)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
        }
      }
    },
    saveproductUrl(row) {
      if (row.product_url == "") {
        this.$notify({
          title: "提示",
          message: "商品参考链接不能为空",
          type: "warning"
        });
        this.refresh();
      } else {
        if (row.product_url == this.product_url) { } else {
          var params = {
            gover_id: this.vuex.platmid,
            gover_goods_id: row.id,
            product_url: row.product_url
          };
          this.$post("/government-insert-params", this.encode(params)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
        }
      }
    },
    getproductsPrice1(row) {
      this.discount = row.product_price
    },
    getproductsPrice2(row) {
      this.discount = row.jd_product_price
    },
    getproductsUrl1(row) {
      this.product_url = row.product_url
    },
    getproductsUrl2(row) {
      this.product_url = row.jd_product_url
    },
    saveproductsPrice1(row) {
      var reg = /^(\+|-)?([1-9][0-9]*(\.\d+)?|(0\.(?!0+$)\d+))$/;
      if (reg.test(row.product_price) == false) {
        this.$notify({
          title: "提示",
          message: "请输入正确的价格",
          type: "warning"
        });
        this.refresh();
      } else {
        if (row.product_price == this.discount) { } else {
          var params = {
            gover_id: this.vuex.platmid,
            gover_goods_id: row.id,
            map_type: 1,
            product_price: row.product_price
          };
          this.$post("/government-insert-params", this.encode(params)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
        }
      }
    },
    saveproductsPrice2(row) {
      var reg = /^(\+|-)?([1-9][0-9]*(\.\d+)?|(0\.(?!0+$)\d+))$/;
      if (reg.test(row.jd_product_price) == false) {
        this.$notify({
          title: "提示",
          message: "请输入正确的价格",
          type: "warning"
        });
        this.refresh();
      } else {
        if (row.jd_product_price == this.discount) { } else {
          var params = {
            gover_id: this.vuex.platmid,
            gover_goods_id: row.id,
            map_type: 2,
            product_price: row.jd_product_price
          };
          this.$post("/government-insert-params", this.encode(params)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
        }
      }
    },
    saveproductsUrl1(row) {
      if (row.product_url == "") {
        this.$notify({
          title: "提示",
          message: "商品参考链接不能为空",
          type: "warning"
        });
        this.refresh();
      } else {
        if (row.product_url == this.product_url) { } else {
          var params = {
            gover_id: this.vuex.platmid,
            gover_goods_id: row.id,
            map_type: 1,
            product_url: row.product_url
          };
          this.$post("/government-insert-params", this.encode(params)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
        }
      }
    },
    saveproductsUrl2(row) {
      if (row.jd_product_url == "") {
        this.$notify({
          title: "提示",
          message: "商品参考链接不能为空",
          type: "warning"
        });
        this.refresh();
      } else {
        if (row.jd_product_url == this.product_url) { } else {
          var params = {
            gover_id: this.vuex.platmid,
            gover_goods_id: row.id,
            map_type: 2,
            product_url: row.jd_product_url
          };
          this.$post("/government-insert-params", this.encode(params)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
              }
            }
          );
        }
      }
    },
    showladder(row) {
      var table = JSON.parse(row.ladder)
      this.gridDatas = table
    },
    dels(row) {
      this.gridDatas.splice(this.gridDatas.indexOf(row), 1);
    },
    add() {
      this.gridDatas.push({
        price: '',
        amount: ''
      })
    },
    save(row) {
      var ladder = JSON.stringify(this.gridDatas)
      var params = {
        gover_id: this.vuex.platmid,
        goods_id: row.goods_id,
        type: 'ladder',
        ladder: ladder
      };
      this.$patch("/government-goods-update", this.encode(params)).then(
        res => {
          if (res.success == "true") {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success"
            });
            this.refresh();
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message
            });
          }
        }
      );
    },
    //批量修改价格
    changemoney(e) {
      e = e || event;
      if (e.keyCode == 38 || e.keyCode == 40) return;
      if (e.keyCode == 13) {
        if (
          this.multipleSelection.length == this.long &&
          this.multipleSelection.length != ""
        ) {
          this.moneytype = "all_pic";
        } else if (
          this.multipleSelection.length != this.long &&
          this.multipleSelection.length != ""
        ) {
          this.moneytype = "batch_pic";
        } else {
          this.moneytype = "";
        }
        var moneys = "";
        var sku = "";
        var gover_goods_id = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          moneys += this.multipleSelection[i].goods_id + ",";
          sku += this.multipleSelection[i].sku + ",";
          gover_goods_id += this.multipleSelection[i].id + ",";
        }
        moneys = moneys.substring(0, moneys.length - 1);
        sku = sku.substring(0, sku.length - 1);
        gover_goods_id = gover_goods_id.substring(0, gover_goods_id.length - 1);
        if (moneys == "") {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else if (this.money == "") {
          this.$notify({
            title: "提示",
            message: "请输入折扣率",
            type: "warning"
          });
        } else {
          var order = {
            type: this.moneytype,
            number: this.trim(this.money),
            goods_id: moneys,
            gover_id: this.vuex.platmid
          };
          this.$patch("/government-goods-update", this.encode(order)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
                  const query = {
                    skus: sku,
                    supplierCode: this.vuex.plat_code
                  };
                  this.$postss(
                    "api/yc/procurement/product/updateSkuPrice",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != true) {
                      this.$notify.error({
                        title: "提示",
                        message: res.resultMsg
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'yy_cs') {
                  const query = {
                    skus: sku,
                    gover_id: this.vuex.platmid,
                    type: 'price'
                  };
                  this.$postss(
                    "api/changsha/product/saveGoodsStatus",
                    this.encode(query)
                  ).then(res => {
                    if (res.success != 'true') {
                      this.$notify.error({
                        title: "提示",
                        message: res.message
                      });
                    } else {
                      this.$notify({
                        title: "成功",
                        message: res.message,
                        type: 'success'
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
                  'bs_welfare') {
                  const query = {
                    gover_id: this.vuex.platmid,
                    gover_goods_id: gover_goods_id,
                  };
                  this.$postss(
                    "api/bosi-swhy/api/egoods/price/update",
                    this.encode(query)
                  ).then((res) => {
                    if (res.respCode == "0") {
                      this.$notify({
                        title: "成功",
                        message: '推送成功',
                        type: "success",
                      });
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.respMsg,
                      });
                    }
                  });
                }
                if (this.vuex.alias_name == 'yy_nygyyw') {
                  const loading = this.$loading({
                    lock: true,
                    text: 'Loading',
                    spinner: 'el-icon-loading',
                    background: 'rgba(0, 0, 0, 0.7)'
                  });
                  const query = {
                    goods_id: moneys,
                  };
                  this.$postss(
                    "api/gyyw/update/goods/price",
                    this.encode(query)
                  ).then((res) => {
                    loading.close();
                    if (res.returnCode == "00") {
                      this.$notify({
                        title: "成功",
                        message: res.returnMsg,
                        type: "success",
                      });
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.returnMsg,
                      });
                    }
                    if (res.returnData.length != 0) {
                      this.dialogVisible = true
                      this.message = res.returnData
                    } else {
                      this.dialogVisible = false
                      this.message = []
                    }
                  });
                }
                this.refresh();
                this.money = "";
                this.moneytype = "";
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
                this.money = "";
                this.moneytype = "";
              }
            }
          );
        }
      }
    },
    changestock(e) {
      e = e || event;
      if (e.keyCode == 38 || e.keyCode == 40) return;
      if (e.keyCode == 13) {
        this.$refs["stock"].blur();
        var moneys = "";
        var sku = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          moneys += this.multipleSelection[i].goods_id + ",";
          sku += this.multipleSelection[i].sku + ",";
        }
        moneys = moneys.substring(0, moneys.length - 1);
        sku = sku.substring(0, sku.length - 1);
        if (moneys == "") {
          this.$notify({
            title: "提示",
            message: "请选择明细",
            type: "warning"
          });
        } else if (this.stock == "" || this.stock == 0) {
          this.$notify({
            title: "提示",
            message: "请输入库存",
            type: "warning"
          });
        } else {
          this.$confirm("是否确认修改库存?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              var info = {
                stock: this.stock,
                goods_id: moneys,
                gover_id: this.vuex.platmid
              };
              var good = {
                method: "gover.goods.stocks.update",
                info: JSON.stringify(info)
              };
              this.$post("v2/goods", this.encode(good)).then(res => {
                if (res.success == "true") {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success"
                  });
                  this.refresh();
                  if (this.vuex.alias_name == 'yy_cs') {
                    const query = {
                      skus: sku,
                      gover_id: this.vuex.platmid
                    };
                    this.$postss(
                      "api/changsha/product/updateGoodStock",
                      this.encode(query)
                    ).then(res => {
                      if (res.success != 'true') {
                        this.$notify.error({
                          title: "提示",
                          message: res.message
                        });
                      } else {
                        this.$notify({
                          title: "成功",
                          message: res.message,
                          type: 'success'
                        });
                      }
                    });
                  } else if (this.vuex.alias_name == 'yy_nygyyw') {
                    const loading = this.$loading({
                      lock: true,
                      text: 'Loading',
                      spinner: 'el-icon-loading',
                      background: 'rgba(0, 0, 0, 0.7)'
                    });
                    const query = {
                      goods_id: moneys,
                    };
                    this.$postss(
                      "api/gyyw/update/sku/stock",
                      this.encode(query)
                    ).then((res) => {
                      loading.close();
                      if (res.returnCode == "00") {
                        this.$notify({
                          title: "成功",
                          message: res.returnMsg,
                          type: "success",
                        });
                      } else {
                        this.$notify.error({
                          title: "提示",
                          message: res.returnMsg,
                        });
                      }
                      if (res.returnData.length != 0) {
                        this.dialogVisible = true
                        this.message = res.returnData
                      } else {
                        this.dialogVisible = false
                        this.message = []
                      }
                    });
                  }
                  this.stock = "";
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                  this.stock = "";
                }
              });
            })
            .catch(() => {
              this.$message({
                type: "info",
                message: "已取消删除"
              });
            });
        }
      }
    },
    //修改库存
    saveStock(row, e) {
      if (row.stock == "") {
        this.$notify({
          title: "提示",
          message: "库存不能为空",
          type: "warning"
        });
        this.refresh();
      } else {
        var updata = {
          type: "stock",
          number: row.stock,
          goods_id: row.goods_id,
          gover_id: this.vuex.platmid,
          sku: row.sku
        };
        this.$patch("/government-goods-update", this.encode(updata)).then(
          res => {
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              if (this.vuex.alias_name == 'yy_cs') {
                const query = {
                  skus: row.sku,
                  gover_id: this.vuex.platmid
                };
                this.$postss(
                  "api/changsha/product/updateGoodStock",
                  this.encode(query)
                ).then(res => {
                  if (res.success != 'true') {
                    this.$notify.error({
                      title: "提示",
                      message: res.message
                    });
                  } else {
                    this.$notify({
                      title: "成功",
                      message: res.message,
                      type: 'success'
                    });
                  }
                });
              } else if (this.vuex.alias_name == 'yy_nygyyw') {
                const loading = this.$loading({
                  lock: true,
                  text: 'Loading',
                  spinner: 'el-icon-loading',
                  background: 'rgba(0, 0, 0, 0.7)'
                });
                const query = {
                  goods_id: moneys,
                };
                this.$postss(
                  "api/gyyw/update/sku/stock",
                  this.encode(query)
                ).then((res) => {
                  loading.close();
                  if (res.returnCode == "00") {
                    this.$notify({
                      title: "成功",
                      message: res.returnMsg,
                      type: "success",
                    });
                  } else {
                    this.$notify.error({
                      title: "提示",
                      message: res.returnMsg,
                    });
                  }
                  if (res.returnData.length != 0) {
                    this.dialogVisible = true
                    this.message = res.returnData
                  } else {
                    this.dialogVisible = false
                    this.message = []
                  }
                });
              }
              if (this.vuex.alias_name == 'shx_jw') {
                var skuInfo = [];
                skuInfo.push({
                  sku: row.sku,
                  updateType: 2
                })
                const query = {
                  skuInfo: JSON.stringify(skuInfo)
                };
                this.$postss(
                  "api/jw/sendproductupdateinfo",
                  this.encode(query)
                ).then((res) => {
                  if (res.isSuccess != true) {
                    this.$notify.error({
                      title: "提示",
                      message: res.returnMsg,
                    });
                    if (res.skuList.length != 0) {
                      this.ycdialogVisible = true
                      this.ycmessage = res.skuList
                    } else {
                      this.ycdialogVisible = false
                      this.ycmessage = []
                    }
                  } else {
                    this.$notify({
                      title: "提示",
                      message: res.returnMsg,
                      type: "success",
                    });
                  }
                });
              }
              this.refresh();
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
            }
          }
        );
      }
    },
    saveSKU(row, e) { },
    //上下架状态
    state(row, type) {
      if (this.vuex.alias_name == 'shx_jw') {
        if (type == 1) {
          var skuInfo = [];
          skuInfo.push({
            sku: row.sku,
            updateType: 6
          })
          const query = {
            skuInfo: JSON.stringify(skuInfo)
          };
          this.$postss(
            "api/jw/sendproductupdateinfo",
            this.encode(query)
          ).then((res) => {
            if (res.isSuccess != true) {
              this.$notify.error({
                title: "提示",
                message: res.returnMsg,
              });
              if (res.skuList.length != 0) {
                this.ycdialogVisible = true
                this.ycmessage = res.skuList
              } else {
                this.ycdialogVisible = false
                this.ycmessage = []
              }
            } else {
              this.$notify({
                title: "提示",
                message: res.returnMsg,
                type: "success",
              });
              var skuInfo = [];
              skuInfo.push({
                sku: row.sku,
                updateType: type == 2 ? 5 : 4,
              })
              const query = {
                skuInfo: JSON.stringify(skuInfo)
              };
              this.$postss(
                "api/jw/sendproductupdateinfo",
                this.encode(query)
              ).then((res) => {
                if (res.isSuccess != true) {
                  this.$notify.error({
                    title: "提示",
                    message: res.returnMsg,
                  });
                  if (res.skuList.length != 0) {
                    this.ycdialogVisible = true
                    this.ycmessage = res.skuList
                  } else {
                    this.ycdialogVisible = false
                    this.ycmessage = []
                  }
                } else {
                  this.$notify({
                    title: "提示",
                    message: res.returnMsg,
                    type: "success",
                  });
                  var put = {
                    goods_id: row.goods_id,
                    state: type == 2 ? 0 : 1,
                    gover_id: this.vuex.platmid
                  };
                  this.$patch("/government-goods-is-put", this.encode(put)).then(res => {
                    if (res.success == "true") {
                      this.$notify({
                        title: "成功",
                        message: res.message,
                        type: "success"
                      });
                      this.refresh();
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.message
                      });
                    }
                  });
                }
              });
            }
          });
        } else {
          var skuInfo = [];
          skuInfo.push({
            sku: row.sku,
            updateType: type == 2 ? 5 : 4,
          })
          const query = {
            skuInfo: JSON.stringify(skuInfo)
          };
          this.$postss(
            "api/jw/sendproductupdateinfo",
            this.encode(query)
          ).then((res) => {
            if (res.isSuccess != true) {
              this.$notify.error({
                title: "提示",
                message: res.returnMsg,
              });
              if (res.skuList.length != 0) {
                this.ycdialogVisible = true
                this.ycmessage = res.skuList
              } else {
                this.ycdialogVisible = false
                this.ycmessage = []
              }
            } else {
              this.$notify({
                title: "提示",
                message: res.returnMsg,
                type: "success",
              });
              var put = {
                goods_id: row.goods_id,
                state: type == 2 ? 0 : 1,
                gover_id: this.vuex.platmid
              };
              this.$patch("/government-goods-is-put", this.encode(put)).then(res => {
                if (res.success == "true") {
                  this.$notify({
                    title: "成功",
                    message: res.message,
                    type: "success"
                  });
                  this.refresh();
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                }
              });
            }
          });
        }
      } else {
        var put = {
          goods_id: row.goods_id,
          state: type == 2 ? 0 : 1,
          gover_id: this.vuex.platmid
        };
        this.$patch("/government-goods-is-put", this.encode(put)).then(res => {
          if (res.success == "true") {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success"
            });
            if (this.vuex.alias_name == 'yc_yangcai_dianzi' || this.vuex.alias_name == 'hljzfcg') {
              const query = {
                skus: row.sku,
                type: type == 2 ? 20 : 10,
                supplierCode: this.vuex.plat_code
              };
              this.$postss(
                "api/yc/procurement/product/applyChangeSkuShelfStatus",
                this.encode(query)
              ).then(res => {
                if (res.success != true) {
                  this.$notify.error({
                    title: "提示",
                    message: res.resultMsg
                  });
                }
              });
            }
            if (this.vuex.alias_name == 'shx_dnyg') {
              const query = {
                skus: row.sku,
                type: type == 2 ? 2 : 1
              };
              this.$postss(
                "api/dnyg/stateUpdate",
                this.encode(query)
              ).then(res => {
                if (res.success != true) {
                  this.$notify.error({
                    title: "提示",
                    message: res.resultMsg
                  });
                } else {
                  this.$notify({
                    title: "成功",
                    message: res.resultMsg,
                    type: 'success'
                  });
                }
              });
            }
            if (this.vuex.alias_name == 'yy_cs') {
              const query = {
                skus: row.sku,
                type: 'state',
                gover_id: this.vuex.platmid,
                goodsState: type == 2 ? 0 : 1
              };
              this.$postss(
                "api/changsha/product/saveGoodsStatus",
                this.encode(query)
              ).then(res => {
                if (res.success != 'true') {
                  this.$notify.error({
                    title: "提示",
                    message: res.message
                  });
                } else {
                  this.$notify({
                    title: "提示",
                    message: res.message,
                    type: "success"
                  });
                }
              });
            }
            if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
              'bs_welfare') {
              const query = {
                gover_id: this.vuex.platmid,
                gover_goods_id: row.id,
              };
              this.$postss(
                "api/bosi-swhy/api/egoods/status/update",
                this.encode(query)
              ).then((res) => {
                if (res.respCode == "0") {
                  this.$notify({
                    title: "成功",
                    message: '推送成功',
                    type: "success",
                  });
                } else {
                  this.$notify.error({
                    title: "提示",
                    message: res.respMsg,
                  });
                }
              });
            }
            this.refresh();
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message
            });
          }
        });
      }
    },
    //			批量上架
    allPut() {
      if (this.multipleSelection.length == 0) {
        this.$notify({
          title: "提示",
          message: "请选择商品",
          type: "warning"
        });
      } else {
        var id = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          id += this.multipleSelection[i].goods_id + ",";
        }
        id = id.substring(0, id.length - 1);

        var put = {
          goods_id: id,
          state: 1,
          gover_id: this.vuex.platmid
        };
        this.$patch("/government-goods-is-put", this.encode(put)).then(res => {
          if (res.success == "true") {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success"
            });
            this.refresh();
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message
            });
            this.refresh();
          }
        });
      }
    },
    allDown() {
      if (this.multipleSelection.length == 0) {
        this.$notify({
          title: "提示",
          message: "请选择商品",
          type: "warning"
        });
      } else {
        var id = "";
        for (var i = 0; i < this.multipleSelection.length; i++) {
          id += this.multipleSelection[i].goods_id + ",";
        }
        id = id.substring(0, id.length - 1);

        var down = {
          goods_id: id,
          state: 0,
          gover_id: this.vuex.platmid
        };
        this.$patch("/government-goods-is-put", this.encode(down)).then(res => {
          if (res.success == "true") {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success"
            });
            this.refresh();
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message
            });
            this.refresh();
          }
        });
      }
    },
    //删除
    del(row) {
      this.$confirm("是否删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        var list = {
          gover_id: this.vuex.platmid,
          goods_id: row.goods_id
        };
        this.$patch("/government-goods-delete/", this.encode(list)).then(
          res => {
            if (res.success == "true") {
              this.$notify({
                title: "成功",
                message: res.message,
                type: "success"
              });
              if (this.vuex.alias_name == 'yy_nygyyw') {
                const loading = this.$loading({
                  lock: true,
                  text: 'Loading',
                  spinner: 'el-icon-loading',
                  background: 'rgba(0, 0, 0, 0.7)'
                });
                var list = {
                  goods_id: row.goods_id,
                };
                this.$postss("/api/gyyw/delete/goods", this.encode(list)).then(
                  (res) => {
                    loading.close();
                    if (res.returnCode == "00") {
                      this.$notify({
                        title: "成功",
                        message: res.returnMsg,
                        type: "success",
                      });
                    } else {
                      this.$notify.error({
                        title: "提示",
                        message: res.returnMsg,
                      });
                    }
                    if (res.returnData.length != 0) {
                      this.dialogVisible = true
                      this.message = res.returnData
                    } else {
                      this.dialogVisible = false
                      this.message = []
                    }
                  }
                );
              }
              if (this.vuex.alias_name == 'yy_cs') {
                const query = {
                  gover_id: this.vuex.platmid,
                  skus: row.sku,
                };
                this.$postss(
                  "api/changsha/product/delPushGoods",
                  this.encode(query)
                ).then((res) => {
                  if (res.success != "true") {
                    this.$notify.error({
                      title: "提示",
                      message: res.message,
                    });
                  } else {
                    this.$notify({
                      title: "提示",
                      message: res.message,
                      type: "success",
                    });
                  }
                });
              }
              this.refresh();
            } else {
              this.$notify.error({
                title: "提示",
                message: res.message
              });
              this.refresh();
            }
          }
        );
      });
    },
    check(row) {
      var address = {
        sku: row.sku,
        gover_id: this.vuex.platmid,
        gover_name: this.vuex.alias_name == '内蒙古自治区电商' ? "neimeng" : "gansu"
      };
      this.$post("/bosi/getGoodsAddress", this.encode(address)).then(res => {
        if (res.success == "true") {
          this.dialogTableVisible = true;
          this.gridData = res.result;
        }
      });
    },
    //选中删除
    allDel() {
      var id = "";
      for (var i = 0; i < this.multipleSelection.length; i++) {
        id += this.multipleSelection[i].goods_id + ",";
      }
      id = id.substring(0, id.length - 1);
      if (id == "") {
        this.$notify({
          title: "提示",
          message: "请选择明细",
          type: "warning"
        });
      } else {
        this.$confirm("是否删除?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          var list = {
            gover_id: this.vuex.platmid,
            goods_id: id
          };
          this.$patch("/government-goods-delete/", this.encode(list)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
                this.refresh();
              }
            }
          );
        });
      }
    },
    allFresh() {
      var id = "";
      for (var i = 0; i < this.multipleSelection.length; i++) {
        id += this.multipleSelection[i].goods_id + ",";
      }
      id = id.substring(0, id.length - 1);
      if (id == "") {
        this.$notify({
          title: "提示",
          message: "请选择明细",
          type: "warning"
        });
      } else {
        this.$confirm("是否推送?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          var list = {
            gover_id: this.vuex.platmid,
            goods_id: id,
            type: "update"
          };
          this.$post("/government-request-goods-all", this.encode(list)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
                this.refresh();
              }
            }
          );
        });
      }
    },
    allIn() {
      var id = "";
      for (var i = 0; i < this.multipleSelection.length; i++) {
        id += this.multipleSelection[i].goods_id + ",";
      }
      id = id.substring(0, id.length - 1);
      if (id == "") {
        this.$notify({
          title: "提示",
          message: "请选择明细",
          type: "warning"
        });
      } else {
        this.$confirm("是否导入?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          var list = {
            gover_id: this.vuex.platmid,
            goods_id: id,
            type: "add"
          };
          this.$post("/government-request-goods-all", this.encode(list)).then(
            res => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success"
                });
                this.refresh();
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                });
                this.refresh();
              }
            }
          );
        });
      }
    },
    //如果商品池li选择后 flag变为false，刷新只刷新li所有商品，如果li没有选择，刷新所有商品；
    refresh() {
      if (this.flag == false) {
        this.search_plat_goods()
      } else {
        this.search_plat_good()
      }
    },
    //切换
    cor() {
      this.treeFlag = false;
    },

    correct() {
      //    if (this.zcFlag == true) {
      //      this.zcFlag = false;
      //      this.zcFlag1 = true;

      if (this.brand == "") {
        this.$fetch("/government-cate-list/" + this.vuex.platmid).then(res => {
          if (res.success == "true") {
            this.options = res.result;
          } else {
            this.options = [];
          }
          this.title = "搜索";
          this.form.regioner = "";
          this.treeName = "";
          this.zc_id = "";
          this.treeFlag = true;
        });
      } else {
        if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
          var bosi = {
            other_id: this.other_id,
            gover_id: this.vuex.platmid,
            gover_name: this.vuex.alias_name == '内蒙古自治区电商' ? "neimeng" : "gansu"
          };
          this.$post("/bosi/getBrandsCategory", this.encode(bosi)).then(res => {
            if (res.success == "true") {
              this.options = res.result;
            } else {
              this.options = [];
            }
            this.title = "搜索";
            this.form.regioner = "";
            this.treeName = "";
            this.zc_id = "";
            this.treeFlag = true;
          });
        } else {
          this.$fetch("/government-cate-list/" + this.vuex.platmid).then(
            res => {
              if (res.success == "true") {
                this.options = res.result;
              } else {
                this.options = [];
              }
              this.title = "搜索";
              this.form.regioner = "";
              this.treeName = "";
              this.zc_id = "";
              this.treeFlag = true;
            }
          );
        }
      }
      //    } else {
      //      this.zcFlag = true;
      //      this.zcFlag1 = false;
      //      this.title = "选择";
      //      this.keyword = "";
      //      this.fl_id = "";
      //      this.fl_num = "";
      //      this.treeFlag = true;
      //    }
    },
    corrects() {
      this.$fetch("/government-cate-list/" + this.vuex.platmid).then(
        res => {
          if (res.success == "true") {
            this.options = res.result;
          } else {
            this.options = [];
          }
          this.treeFlags = true;
        }
      );
    },
    correctss() {
      this.treeFlagss = true;
    },
    hidecommodity() {
      this.goodFlag1 = false;
      this.returnGood1 = [];
      this.goodFlag = false;
      this.returnGood = [];
      this.goodFlag0 = false;
      this.returnGood0 = [];
      this.treeFlag = false;
      this.treeFlags = false;
      this.listFlag = false;
    },
    selectUp: function () {
      if (this.returnGood.length != 0) {
        if (this.enterFlag == true) {
          this.now--;
          if (this.now <= -1) this.now = this.returnGood.length - 1;
          if (this.item_type == "cate") {
            this.vuex.cateId = this.returnGood[this.now].cate_id;
            this.vuex.keyWord = this.returnGood[this.now].cate_name;
          } else if (this.item_type == "yanxuan") {
            this.vuex.cateId = this.returnGood[this.now].cate_id;
            this.vuex.keyWord = this.returnGood[this.now].cate_name;
          } else if (this.item_type == "brands") {
            this.vuex.cateId = this.returnGood[this.now].brand_id;
            this.keyWord = this.returnGood[this.now].brand_name;
          } else {
            this.vuex.cateId = this.returnGood[this.now].goods_id;
            this.vuex.keyWord = this.returnGood[this.now].full_name;
          }
        } else {
          this.now = -1;
        }
      }
    },
    selectDown: function () {
      if (this.returnGood.length != 0) {
        if (this.enterFlag == true) {
          this.now++;
          if (this.now == this.returnGood.length) this.now = 0;
          if (this.item_type == "cate") {
            this.vuex.cateId = this.returnGood[this.now].cate_id;
            this.vuex.keyWord = this.returnGood[this.now].cate_name;
          } else if (this.item_type == "yanxuan") {
            this.vuex.cateId = this.returnGood[this.now].cate_id;
            this.vuex.keyWord = this.returnGood[this.now].cate_name;
          } else if (this.item_type == "brands") {
            this.vuex.cateId = this.returnGood[this.now].brand_id;
            this.vuex.keyWord = this.returnGood[this.now].brand_name;
          } else {
            this.vuex.cateId = this.returnGood[this.now].goods_id;
            this.vuex.keyWord = this.returnGood[this.now].full_name;
          }
        } else {
          this.now = -1;
        }
      }
    },
    enter() {
      this.enterFlag = false;
      this.now = -1;
    },
    out() {
      this.enterFlag = true;
      this.now = -1;
    },
    selectUp0: function () {
      if (this.returnGood0.length != 0) {
        if (this.enterFlag0 == true) {
          this.now0--;
          if (this.now0 == -1) this.now0 = this.returnGood0.length - 1;
          this.fl_id = this.returnGood0[this.now0].id;
          this.fl_num = this.returnGood0[this.now0].cate_num;
          this.keyword = this.returnGood0[this.now0].cate_name;
        } else {
          this.now0 = -1;
        }
      }
    },
    selectDown0: function () {
      if (this.returnGood0.length != 0) {
        if (this.enterFlag0 == true) {
          this.now0++;
          if (this.now0 == this.returnGood0.length) this.now0 = 0;
          this.fl_id = this.returnGood0[this.now0].id;
          this.fl_num = this.returnGood0[this.now0].cate_num;
          this.keyword = this.returnGood0[this.now0].cate_name;
        } else {
          this.now0 = -1;
        }
      }
    },
    enter0() {
      this.enterFlag0 = false;
      this.now0 = -1;
    },
    out0() {
      this.enterFlag0 = true;
      this.now0 = -1;
    },
    selectUp1: function () {
      if (this.returnGood1.length != 0) {
        if (this.enterFlag1 == true) {
          this.now1--;
          if (this.now1 == -1) this.now1 = this.returnGood1.length - 1;
          if (this.poor_type == "cate") {
            this.poor_id = this.returnGood1[this.now1].id;
            this.keyWord1 = this.returnGood1[this.now1].cate_name;
          } else {
            this.poor_id = this.returnGood1[this.now1].goods_id;
            this.keyWord1 = this.returnGood1[this.now1].goods_name;
          }
        } else {
          this.now1 = -1;
        }
      }
    },
    selectDown1: function () {
      if (this.returnGood1.length != 0) {
        if (this.enterFlag1 == true) {
          this.now1++;
          if (this.now1 == this.returnGood1.length) this.now1 = 0;
          if (this.poor_type == "cate") {
            this.poor_id = this.returnGood1[this.now1].id;
            this.keyWord1 = this.returnGood1[this.now1].cate_name;
          } else {
            this.poor_id = this.returnGood1[this.now1].goods_id;
            this.keyWord1 = this.returnGood1[this.now1].goods_name;
          }
        } else {
          this.now1 = -1;
        }
      }
    },
    enter1() {
      this.enterFlag1 = false;
      this.now1 = -1;
    },
    out1() {
      this.enterFlag1 = true;
      this.now1 = -1;
    },
    rowClick(row) {
      this.$refs.multipleTable.toggleRowSelection(row);
    },
    rowClick2(row) {
      this.$refs.multipleSelection.toggleRowSelection(row);
    },
    selectAll(selection) {
      this.long = selection.length;
    },

    search(e) {
      e = e || event;
      if (e.keyCode == 38 || e.keyCode == 40) return;
      if (e.keyCode == 13) {
        this.listFlag = false;
        this.returnBrand = [];
        return;
      }
      if (this.brand == "") {
        this.brandId = "";
        this.returnBrand = [];
        this.brandFlag = false;
      } else {
        if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
          if (this.treeName == "") {
            var brand = {
              bank_name: this.brand,
              gover_id: this.vuex.platmid
            };
            this.$post(
              "/government-bosi-brands-query",
              this.encode(brand)
            ).then(res => {
              if (res.success == "true") {
                this.returnBrand = res.result;
                this.brandFlag = true;
              } else {
                this.returnBrand = [{
                  id: "",
                  brand_name: "没有匹配到的结果"
                }];
                this.brandFlag = false;
              }
              this.listFlag = true;
            });
          } else {
            var brand = {
              cate_id: this.zc_id,
              bank_name: this.brand,
              gover_id: this.vuex.platmid
              // gover_name:this.vuex.alias_name == '内蒙古自治区电商' ? 'neimeng' : 'gansu',
            };
            this.$post(
              "/government-bosi-brands-query",
              this.encode(brand)
            ).then(res => {
              if (res.success == "true") {
                this.returnBrand = res.result;
                this.brandFlag = true;
              } else {
                this.returnBrand = [{
                  id: "",
                  brand_name: "没有匹配到的结果"
                }];
                this.brandFlag = false;
              }
              this.listFlag = true;
            });
          }
        } else if (this.vuex.alias_name == 'yy_nygyyw') {
          if (this.treeName == '') {
            this.$notify.error({
              title: "提示",
              message: '请先选择分类',
            });
            return
          }
          var brand = {
            cate_id: this.form.regioner,
            keyword: this.brand,
            // gover_id: this.vuex.platmid,
          };
          this.$postss("/api/gyyw/get/brands/cate", this.encode(brand)).then(
            (res) => {
              if (res.returnCode == "00") {
                this.returnBrand = res.returnData;
                this.brandFlag = true;
              } else {
                this.returnBrand = [{
                  id: "",
                  brand_name: "没有匹配到的结果",
                },];
                this.brandFlag = false;
              }
              this.listFlag = true;
            }
          );
        } else {
          var brand = {
            keyword: this.brand,
            gover_id: this.vuex.platmid
          };
          this.$post("/government-brands-request", this.encode(brand)).then(
            res => {
              if (res.success == "true") {
                this.returnBrand = res.result;
                this.brandFlag = true;
              } else {
                this.returnBrand = [{
                  id: "",
                  brand_name: "没有匹配到的结果"
                }];
                this.brandFlag = false;
              }
              this.listFlag = true;
            }
          );
        }
      }
    },

    point() {
      if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
        if (this.treeName == "") { } else { }
      } else if (this.vuex.alias_name == 'yy_nygyyw') {

      } else {
        var brand = {
          keyword: this.brand,
          gover_id: this.vuex.platmid
        };
        this.$post("/government-brands-request", this.encode(brand)).then(
          res => {
            if (res.success == "true") {
              this.returnBrand = res.result;
              this.brandFlag = true;
            } else {
              this.returnBrand = [{
                id: "",
                brand_name: "没有匹配到的结果"
              }];
              this.brandFlag = false;
            }
            this.listFlag = true;
          }
        );
      }
    },
    selectUp2: function () {
      if (this.returnBrand.length != 0) {
        if (this.enterFlag2 == true) {
          this.now2--;
          if (this.now2 <= -1) this.now = this.returnBrand.length - 1;
          this.brand = this.returnBrand[this.now2].brand_name;
          this.brandId = this.returnBrand[this.now2].id;
          if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
            this.other_id = this.returnBrand[this.now2].other_id;
          }
        } else {
          this.now2 = -1;
        }
      }
    },
    selectDown2: function () {
      if (this.returnBrand.length != 0) {
        if (this.enterFlag2 == true) {
          this.now2++;
          if (this.now2 == this.returnBrand.length) this.now2 = 0;
          this.brand = this.returnBrand[this.now2].brand_name;
          this.brandId = this.returnBrand[this.now2].id;
          if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
            this.other_id = this.returnBrand[this.now2].other_id;
          }
        } else {
          this.now2 = -1;
        }
      }
    },
    enter2() {
      this.enterFlag2 = false;
      this.now2 = -1;
    },
    out2() {
      this.enterFlag2 = true;
      this.now2 = -1;
    },
    pointBrand(item) {
      if (this.brandFlag == true) {
        this.brand = item.brand_name;
        this.brandId = item.id;
        this.vuex.y_brand_id = item.y_brand_id;
        if (this.vuex.alias_name == '内蒙古自治区电商' || this.vuex.alias_name == 'bs_gansu') {
          this.other_id = item.other_id;
        }
      } else {
        this.brand = "";
      }
      this.listFlag = false;
    },
    putText(obj) {
      if (obj == 0) {
        return "失败";
      } else if (obj == 1) {
        return "成功";
      } else {
        return "未推送";
      }
    },
    putType(obj) {
      if (obj == 0) {
        return "danger";
      } else if (obj == 1) {
        return "success";
      } else {
        return "info";
      }
    },
    handleNodeClicksss(data) {
      if (data.children == undefined) {
        console.log(data)
        this.new_cate_id = data.id
        this.new_cate_name = data.cate_name
      }
    },
    cateNodeClick(data) {
      this.vuex.cateId = data.cate_id;
      this.vuex.keyWord = data.cate_name;
      this.vuex.currentPage = 1;
      var shu = {
        type: this.item_type,
        id: this.vuex.cateId,
        gover_id: this.vuex.platmid,
        count: this.vuex.pagesize,
        num: this.vuex.currentPage,
        tag_id: this.vuex.tag_id,
        brand_id: this.vuex.brandId,
        company_id: this.service_id
      };
      // if (this.vuex.alias_name == 'yc_yangcai') {
      //   shu.company_id = this.vuex.company_id;
      // }
      this.$post("/government-goods-keyword-query", this.encode(shu)).then(
        res => {
          if (res.success == "true") {
            this.tableData3 = res.result.info;
            this.total = res.result.sum;
          } else {
            this.tableData3 = [];
            this.$notify.error({
              title: "提示",
              message: res.message
            });
          }
        }
      );
      this.cateflag = false
    },
    handleNodeClick(data) {
      if (data.children == undefined) {
        this.gover_cate_id = data.id
        this.find_good()
        this.treeName = data.cate_name;
        this.treeFlag = false;
      }
      return
      if (data.children == undefined) {
        this.treeName = data.cate_name;
        this.form.regioner = data.id;
        this.zc_id = this.form.regioner;
        this.zc_num = data.cate_num;
        this.treeFlag = false;
        // if(this.vuex.platModel == 'guangzhou'){
        // 	this.placeholder = '节能环保对应品牌'
        if (data.is_energy == 1) {
          this.$message({
            message: "该分类为节能环保分类,请对照节能环保商品表中的品牌添加该品牌",
            type: "warning"
          });
        } else {
          this.disabled = false;
        }
        // }else{
        // 	this.placeholder = '品牌'
        // }
        if (this.vuex.alias_name == 'hubei_wuhan') {
          var shu = {
            id: data.id
          };
          this.$post("/hubei-query-goods-attr", this.encode(shu)).then(res => {
            if (res.success == 'false') { } else {
              this.forms = {};
              var forms = {};
              this.dan1 = [];
              for (var key in res.result) {
                forms[res.result[key].attr_name] = {
                  id: key,
                  value: ""
                };
                this.dan1.push(res.result[key]);
              }
              this.forms = forms;
              this.optionflagss = true;
              this.attrName = "类目属性";
            }
          });
        }
        if (this.vuex.alias_name == 'yc_yangcai_dianzi') {
          const query = {
            cate_num: data.cate_num,
            supplierCode: this.vuex.plat_code
          };
          this.$postss(
            "api/yc/procurement/category/getCateAttrs",
            this.encode(query)
          ).then(res => {
            if (res.length == 0) { } else {
              this.forms = {};
              var forms = {};
              this.dan1 = [];
              this.duo1 = [];
              this.boo1 = [];
              this.shu1 = [];
              this.dan2 = [];
              this.duo2 = [];
              this.boo2 = [];
              this.shu2 = [];
              for (var i = 0; i < res.length; i++) {
                if (res[i].select_type == 3) {
                  forms[res[i].attr_id] = {
                    id: 'input',
                    value: '',
                    option_type: res[i].option_type
                  };
                } else {
                  forms[res[i].category_attr_id] = {
                    id: '',
                    value: '',
                    option_type: res[i].option_type
                  };
                }
                if (res[i].is_sale_attr == "1") {
                  if (res[i].select_type == 1) {
                    this.dan1.push(res[i]);
                  } else if (res[i].select_type == 2) {
                    this.duo1.push(res[i]);
                  } else if (res[i].select_type == 3) {
                    this.shu1.push(res[i]);
                  } else {
                    this.boo1.push(res[i]);
                  }
                } else {
                  if (res[i].select_type == 1) {
                    this.dan2.push(res[i]);
                  } else if (res[i].select_type == 2) {
                    this.duo2.push(res[i]);
                  } else if (res[i].select_type == 3) {
                    this.shu2.push(res[i]);
                  } else {
                    this.boo2.push(res[i]);
                  }
                }
              }
              this.forms = forms;
              this.optionflag = true;
            }
          });
        }
        if (this.vuex.alias_name == 'yy_cs') {
          this.systemType = ''
          if (this.treeName == '台式电脑' || this.treeName == '笔记本电脑') {
            this.showSystem = true
          } else {
            this.showSystem = false

          }
          var query = {
            cate_name: data.cate_name,
            gover_id: this.vuex.platmid
          }
          this.$fetchs(
            "api/pcadmin/government/cateVal?" +
            this.encode(query)
          ).then(res => {
            if (res.length == 0) { } else {
              this.forms = {};
              var forms = {};
              this.dan1 = [];
              this.duo1 = [];
              this.boo1 = [];
              this.dan2 = [];
              this.duo2 = [];
              this.boo2 = [];
              for (var key in res) {
                forms[res[key].attrNm] = {
                  id: '',
                  value: ''
                };
                if (res[key].attrType == "规格") {
                  this.dan1.push(res[key]);
                } else {
                  this.dan2.push(res[key]);
                }
              }
              this.forms = forms;
              this.optionflags = true;
              this.attrName = '类目属性'
            }
          });
        }
        if (this.vuex.alias_name == 'bs_swhy' || this.vuex.alias_name == 'bs' || this.vuex.alias_name ==
          'bs_welfare') {
          var query = {
            cate_id: data.id,
            gover_id: this.vuex.platmid,
          };
          this.$postss(
            "api/bosi-swhy/goodsCategoryAttr", this.encode(query)
          ).then((res) => {
            if (res.data.length == 0) { } else {
              this.forms = {};
              var forms = {};
              this.shu1 = [];
              for (var key in res.data) {
                forms[res.data[key].id] = {
                  attr_name: res.data[key].attr_name,
                  value: "",
                };
                this.shu1.push(res.data[key]);
              }
              this.forms = forms;
              this.optionflagssss = true;
              this.attrName = "类目属性";
            }
          });
        }
        if (this.vuex.alias_name == 'xt_bengbu') {
          var query = {
            cate_num: data.id,
            supplierCode: this.vuex.plat_code
          };
          this.$postss(
            "api/yc/procurement/category/getCateAttrs", this.encode(query)
          ).then((res) => {
            if (res.length == 0) {

            } else {
              this.forms = {};
              var forms = {};
              this.shu1 = [];
              for (var key in res) {
                forms[res[key].id] = {
                  attr_name: res[key].attr_name,
                  value: "",
                };
                this.shu1.push(res[key]);
              }
              this.forms = forms;
              this.optionflagsssss = true;
              this.attrName = "类目属性";
            }
          });
        }
        if (this.vuex.alias_name == 'shx_jw') {
          var query = {
            cate_num: data.cate_num,
          };
          this.$postss(
            "api/jw/getCategoryParam", this.encode(query)
          ).then((res) => {
            if (res.isSuccess != true) {

            } else {
              this.forms = {};
              var forms = {};
              this.shu1 = []
              this.num1 = []
              this.dan1 = []
              this.duo1 = []
              var result = res.result.paramList
              if (result.length == 0) {
                return
              }
              for (let i = 0; i < result.length; i++) {
                const element = result[i];
                forms[element.param_id] = {
                  value: '',
                  name: element.param_name,
                  isrequire: element.isrequire,
                  ordernum: element.ordernum,
                  input_type: element.input_type
                };
                if (element.input_type == 3 || element.input_type == 9 || element.input_type == 10 || element
                  .input_type == 4) {
                  this.shu1.push(element);
                }
                if (element.input_type == 7) {
                  this.num1.push(element);
                }
                if (element.input_type == 1) {
                  this.dan1.push(element);
                }
                if (element.input_type == 2) {
                  this.duo1.push(element);
                }
              }
              this.forms = forms;
              if (this.multipleTable.length != 0) {
                this.jwflag = true;
              }

              // this.jwform = []
              // var result = res.result
              // for (let i = 0; i < result.length; i++) {
              //   const element = result[i];
              //   for (let j = 0; j < element.child.length; j++) {
              //     const elements = element.child[j];
              //     elements.val = ''
              //   }
              // }
              // console.log(result)
              // this.jwform = result
              // if (this.multipleTable.length != 0) {
              //   this.jwflag = true;
              // }
            }
          });
        }
      }
    },
    handleNodeClicks(data) {
      if (data.children == undefined) {
        this.treeNames = data.cate_name;
        this.number = data.id;
        this.treeFlags = false;
      }
    },
    handleNodeClickss(data) {
      if (data.pid != null) {
        this.regionguname = data.name;
        this.regionguid = data.gover_address_id;
        this.treeFlagss = false;
      }
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.cate_name.indexOf(value) !== -1;
    },
    filterNodes(value, data) {
      if (!value) return true;
      return data.cate_name.indexOf(value) !== -1;
    },
    filterNodess(value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },
    filterNodesss(value, data) {
      if (!value) return true;
      return data.cate_name.indexOf(value) !== -1;
    },
    cateNode(value, data) {
      if (!value) return true;
      return data.cate_name.indexOf(value) !== -1;
    },
    getExcel() {
      var id = "";
      for (var i = 0; i < this.multipleSelection.length; i++) {
        id += this.multipleSelection[i].goods_id + ",";
      }
      id = id.substring(0, id.length - 1);
      this.allid = id;
      this.$fetch("/download-excels/junwang-goods-download").then(res => {
        // window.open(this.baseUrl+'/download-the-form/order/'+res+'/'+window.localStorage.getItem('company_id'))
        this.url =
          this.baseUrl +
          "/download-the-form/junwang-goods-download/" +
          res +
          "/" +
          window.localStorage.getItem("company_id") +
          "?gover_id=" +
          this.vuex.platmid +
          "&goods_id=" +
          this.allid;
        var that = this;
        setTimeout(function () {
          document.getElementById("download").click();
        }, 100);
      });
    }
  },
  computed: {
    vuex() {
      return this.$store.state.platForm;
    },
    bodyHeight() {
      return this.$store.state.bodyHeight;
    },
    rightWidth() {
      return this.$store.getters.stockNew;
    },
    vuexPages() {
      return this.$store.state.pages;
    },
    vuexBread() {
      return this.$store.state.bread;
    },
    baseUrl() {
      return this.$store.state.baseUrl;
    },
    vuexRoute() {
      return this.$store.state.route;
    },
    service_id() {
      return sessionStorage.getItem('service_id');
    },
  },

  created() {
    this.$postss("api/changsha/product/geSystemTypeList").then(res => {
      this.returnSystem = res
    });
    var query = {
      gover_id: 73,
      pid: 0
    };
    this.$postss("api/changsha/product/getArea", this.encode(query)).then(res => {
      this.returnProvince = res
    });
    this.$fetch("/cate-list/all").then(res => {
      if (res.success == "true") {
        this.cateList = res.result;
      }
    });
    this.$post("/tag-query").then(res => {
      if (res.success == "true") {
        this.returntag = res.result;
      }
    });
    var list = {
      type: "select"
    };
    this.$post("/company-list", this.encode(list)).then(res => {
      if (res.success == "true") {
        this.companyList = res.result;
      } else {
        this.companyList = [];
      }
    });
    this.$fetch(
      "/government-platform-list/list/" + 1
    ).then(res => {
      if (res.success == "true") {
        this.platform = res.result;
        this.$fetch("/government-cate-list/" + this.vuex.platmid).then(res => {
          if (res.success == "true") {
            this.options = res.result;
          } else {
            this.options = [];
          }
        });
        // this.$fetch("/government-goods-count/" + this.vuex.platmid).then(
        //   res => {
        //     if (res.success == "true") {
        //       this.total1 = res.result.count;
        //     } else {
        //       this.total1 = "";
        //     }
        //   }
        // );
        this.search_plat_good()
      } else {
        this.platform = [];
      }
    });
    if (this.vuex.platmid != '') {
      this.reset_good()
    }
  }
}
</script>

<style scoped lang="less">
.red {
  color: #f56c6c;
}

.m5 {
  margin: 0 2px;
}

.success {
  color: #67C23A
}

.danger {
  color: #F56C6C
}

.el-checkbox+.el-checkbox {
  margin-left: 5px !important;
}

.pagings {
  z-index: 99999;
}

.pagings .el-pagination {
  margin-right: 20px;
}

.commodity {
  padding: 20px;

  .el-pagination {
    position: relative;
    top: 0;
    transform: translate(0, 0);
    right: 0px !important;
  }

  .darkBoxs {
    width: 100%;
    height: 100%;
    position: fixed;
    left: 0;
    top: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;

    .main,
    .mains {
      width: 400px;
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
          font-size: 16px;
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

      .middle {
        height: 500px;
        overflow: auto;

        h3 {
          font-size: 14px;
          margin-top: 10px;
        }

        .el-tree {
          position: relative;
          top: 0;
          width: 100%;
          height: 450px;
        }
      }

      .bidding {
        padding: 10px 0;
        text-align: center;

        p {
          text-align: left;
          font-size: 14px;
          margin-bottom: 5px;

          span {
            color: red;
            font-weight: bolder;
            margin-right: 5px;
            font-size: 20px;
            vertical-align: middle;
          }
        }
      }

      .bottom {
        overflow: hidden;
        text-align: right;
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

    .mains {
      width: 562px;
      height: 150px;

      .middle {
        height: 50px;
      }
    }
  }
}

.zhengcai {
  width: 100%;
  height: 40px;
  line-height: 40px;

  >span {
    height: 28px;
    line-height: 28px;
    display: inline-block;
    margin-left: 15px;
  }

  /*.shop{
  		display: inline-block;
  	}*/
  .addbtn {
    width: 110px;
    height: 30px;
    margin-left: 9px;
    /*margin-bottom: 10px;*/
    padding: 0;
  }

  /*.input {
    width: 197px;
    margin-left: -20px;
    margin-top: 13px;
  }*/
  .btn {
    width: 117px;
    height: 30px;
    text-align: center;
    vertical-align: middle;
    padding: 0;
    margin-left: 93px;
  }

  .clearA {
    float: right;
    margin-right: 20px;
    margin-top: 5px;
  }

  .show {
    float: right;
    margin: 5px;
  }
}

#apps {
  font-family: "Avenir", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  margin-top: 5px;
  height: calc(100%);
  width: calc(100%);
  position: relative;
}

/* 左侧伸缩样式 */

.layout-left {
  width: 800px;
  height: 100%;
  float: left;
  transition: 1.5s;
  background: white;
}

/* 伸缩按钮部分 */
.layout-area {
  width: 5px;
  height: 100%;
  float: left;
  position: relative;
}

/* 伸缩按钮居中 */
.layout-area>div {
  border-radius: 0px 10px 10px 0px;
  position: absolute;
  left: 0px;
  right: 0px;
  top: 0px;
  bottom: 0px;
  /*background-color: #f0f000;*/
  margin: auto 0px;
  height: 30px;
  padding-top: 8px;
  /*cursor: pointer;*/
  z-index: 995;

  img {
    position: absolute;
    left: -12px;
    /*right: 0px;*/
    top: 0px;
    /*bottom: 20px;*/
    vertical-align: middle;
    width: 30px;
    height: 30px;
    display: inline-block;
    /*margin-left:10px;*/
  }
}

/* 拖拽div */
.layout-proxy {
  position: absolute;
  cursor: w-resize;
  opacity: 0;
  left: 800px;
  width: 5px;
  height: 100%;
  z-index: 998;
  background-color: blue;
}

/* 过渡类 */
.left-enter,
.left-leave-to {
  margin-left: -200px;
}

.left-enter-active,
.left-leave-active {
  transition: 1.5s;
}

/* 中间部分样式 */
.layout-center {
  float: right;
  background-color: gray;
  width: calc(100% - 230px);
  height: 100%;
  transition: 1.5s;
  /*border:1px solid gray;*/
}

.left {
  width: 100%;
  /*height:600px;*/
  /*float: left;*/
  overflow: auto;
  overflow-x: hidden;
  /*border: 2px solid #afafaf;*/
  /*padding: 5px 2px;*/
  position: relative;

  .search {
    line-height: 35px;
    background-color: #f2f2f2;

    >span {
      display: inline-block;
      width: 80px;
      color: rgba(16, 16, 16, 1);
      font-size: 16px;
      text-align: center;
      font-family: Microsoft Yahei;

      .el-icon-circle-plus {
        font-size: 18px;
      }
    }

    .list {
      display: inline-block;

      #goodList {
        position: absolute;
        top: 34px;
        z-index: 2;
        left: 82px;
      }

      #goodList ul {
        list-style: none;
        border: 1px solid #eaeaea;
        max-height: 502px;
        overflow: hidden;
      }

      #goodList ul .active {
        background-color: #1053be;
        color: white;
      }

      #goodList ul li {
        width: 400px;
        height: 25px;
        line-height: 25px;
        text-indent: 10px;
        background-color: white;
        overflow: hidden;
      }

      #goodList ul li:hover {
        background-color: #1053be;
        color: white;
      }

      .darkBox {
        .receive {
          width: 540px;
          height: 280px;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translateX(-50%) translateY(-50%);
          background-color: white;
          z-index: 40;

          h3 {
            width: 100%;
            height: 40px;
            background-color: #ffffff;
            font-size: 16px;
            padding: 0 10px;
            line-height: 40px;
            margin-bottom: 25px;
            font-size: 14px;
            border-bottom: 1px solid #c3c3c3;

            span {
              line-height: 20px;
              width: 20px;
              height: 20px;
              text-align: center;
              color: rgb(134, 134, 134);
              float: right;
              font-size: 23px;
              margin-top: 10px;
            }

            span:hover {
              cursor: pointer;
            }
          }

          .receivePart {
            margin: 20px;
            position: relative;

            .form_item {
              height: 30px;
              line-height: 30px;

              .width126 {
                width: 126px;
              }
            }
          }

          #brandList {
            position: absolute;
            top: 95px;
            left: 360px;
            z-index: 2;
          }

          #brandList ul {
            list-style: none;
            border: 1px solid #eaeaea;
            max-height: 160px;
            overflow: hidden;
            overflow: auto;
          }

          #brandList ul::-webkit-scrollbar {
            display: none;
          }

          #brandList ul .active {
            background-color: #1053be;
            color: white;
          }

          #brandList ul li {
            width: 280px;
            height: 25px;
            line-height: 25px;
            text-indent: 10px;
            background-color: white;
            overflow: hidden;
          }

          #brandList ul li:hover {
            background-color: #1053be;
            color: white;
          }

          .button {
            width: 100%;
            height: 50px;
            text-align: center;
            line-height: 50px;

            .sure {
              width: 123px;
              height: 35px;
              background: inherit;
              background-color: rgba(135, 206, 103, 1);
              border: none;
              border-radius: 5px;
              -moz-box-shadow: none;
              -webkit-box-shadow: none;
              box-shadow: none;
              font-size: 14px;
            }

            .delete {
              margin-left: 40px;
              width: 123px;
              height: 35px;
              background: inherit;
              background-color: rgba(228, 161, 70, 1);
              border: none;
              border-radius: 5px;
              -moz-box-shadow: none;
              -webkit-box-shadow: none;
              box-shadow: none;
              font-size: 14px;
            }
          }
        }
      }
    }

    .input0 {
      display: inline-block;
      width: 150px;
      border: none;
    }

    .pin {
      display: inline-block;
      position: relative;

      .input0 {
        display: inline-block;
        width: 150px;
        border: none;
      }

      #goodList0 {
        position: absolute;
        left: 0px;
        top: 40px;
        z-index: 2;
      }

      #goodList0 ul {
        list-style: none;
        border: 1px solid #eaeaea;
        max-height: 502px;
        overflow: hidden;
      }

      #goodList0 ul .active {
        background-color: #1053be;
        color: white;
      }

      #goodList0 ul li {
        width: 300px;
        height: 25px;
        line-height: 25px;
        text-indent: 10px;
        background-color: white;
        overflow: hidden;
      }

      #goodList0 ul li:hover {
        background-color: #1053be;
        color: white;
      }

      .brandlist {
        position: absolute;
        left: 0;
        top: 32px;
        z-index: 2;

        ul {
          list-style: none;
          border: 1px solid #eaeaea;
          max-height: 502px;
          overflow: hidden;

          li {
            width: 205px;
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

          .active {
            background-color: #1053be;
            color: white;
          }
        }
      }
    }
  }

  .btn1 {
    width: 161px;
    height: 28px;
    margin-left: 9px;
    /*margin-bottom: 10px;*/
    padding: 0;
    float: left;
    margin-bottom: 15px;
  }

  .input6 {
    width: 150px;
    height: 43px;
    margin-left: 100px;
    float: left;
  }

  .paging {
    padding-left: 10px;
    /*margin-top: 20px;*/
    width: 100%;
    background-color: #eeeeee;
    position: absolute;
    bottom: 0;
    left: 0px;

    /*right: 0;*/
    .el-pagination {
      float: right;
      margin-right: 20px;
    }
  }
}

.right {
  /*display: inline-block;*/
  /*float: left;*/
  /*margin-left: 10px;*/
  overflow: auto;
  overflow-x: hidden;
  position: relative;

  /*padding: 5px;*/
  /*border: 2px solid #afafaf;*/
  .search1 {
    line-height: 35px;
    background-color: #f2f2f2;

    .chi {
      display: inline-block;
      width: 80px;
      color: rgba(16, 16, 16, 1);
      font-size: 16px;
      text-align: center;
    }

    .lili {
      display: inline-block;
      width: 250px;
      position: relative;

      #goodList1 {
        position: absolute;
        top: 32px;
        z-index: 2;
      }

      #goodList1 ul {
        list-style: none;
        border: 1px solid #eaeaea;
        max-height: 502px;
        overflow: hidden;
      }

      #goodList1 ul .active {
        background-color: #1053be;
        color: white;
      }

      #goodList1 ul li {
        width: 400px;
        height: 25px;
        line-height: 25px;
        text-indent: 10px;
        background-color: white;
        overflow: hidden;
      }

      #goodList1 ul li:hover {
        background-color: #1053be;
        color: white;
      }
    }

    .mod {
      display: inline-block;
      text-align: center;
      vertical-align: middle;
      position: relative;

      .input0 {
        display: inline-block;
        width: 150px;
        border: none;
      }

      .el-tree {
        width: 200px;
        position: absolute;
        top: 32px;
        left: 125px;
        z-index: 9;
        height: 310px;
        overflow: auto;
      }
    }

    .num {
      display: inline-block;
      text-align: center;
      vertical-align: middle;

      span {
        width: 120px;
        height: 23px;
      }

      .btn3 {
        margin-left: 9px;
        margin-bottom: 10px;
      }

      .changeprice {
        display: inline-block;
        width: 105px;
        height: 30px;
        /*margin-left: 50px;*/
      }

      img {
        vertical-align: middle;
        width: 30px;
        height: 30px;
        display: inline-block;
        margin-left: 10px;
      }
    }
  }

  .paging1 {
    padding-left: 10px;
    /*margin-top: 20px;*/
    width: 100%;
    background-color: #eeeeee;
    position: absolute;
    bottom: 0;
    /*left: 845px;*/
    right: 0;

    .el-pagination {
      float: right;
      margin-right: 20px;
    }
  }
}

.el-tree {
  width: 200px;
  position: absolute;
  top: 32px;
  left: 0px;
  z-index: 9;
  height: 310px;
  overflow: auto;
}

#app2 {
  background: white;
  margin-top: 5px;
  position: relative;

  .top {
    position: relative;

    .search {
      line-height: 35px;
      background-color: #f2f2f2;

      >span {
        display: inline-block;
        width: 80px;
        color: rgba(16, 16, 16, 1);
        font-size: 16px;
        text-align: center;
        font-family: Microsoft Yahei;

        .el-icon-circle-plus {
          font-size: 18px;
        }
      }

      .list {
        display: inline-block;

        #goodList {
          position: absolute;
          top: 34px;
          z-index: 2;
          left: 82px;
        }

        #goodList ul {
          list-style: none;
          border: 1px solid #eaeaea;
          max-height: 502px;
          overflow: hidden;
        }

        #goodList ul .active {
          background-color: #1053be;
          color: white;
        }

        #goodList ul li {
          width: 400px;
          height: 25px;
          line-height: 25px;
          text-indent: 10px;
          background-color: white;
          overflow: hidden;
        }

        #goodList ul li:hover {
          background-color: #1053be;
          color: white;
        }

        .darkBox {
          .receive {
            width: 540px;
            height: 280px;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translateX(-50%) translateY(-50%);
            background-color: white;
            z-index: 40;

            h3 {
              width: 100%;
              height: 40px;
              background-color: #ffffff;
              font-size: 16px;
              padding: 0 10px;
              line-height: 40px;
              margin-bottom: 25px;
              font-size: 14px;
              border-bottom: 1px solid #c3c3c3;

              span {
                line-height: 20px;
                width: 20px;
                height: 20px;
                text-align: center;
                color: rgb(134, 134, 134);
                float: right;
                font-size: 23px;
                margin-top: 10px;
              }

              span:hover {
                cursor: pointer;
              }
            }

            .receivePart {
              margin: 20px;
              position: relative;

              .form_item {
                height: 30px;
                line-height: 30px;

                .width126 {
                  width: 126px;
                }
              }
            }

            #brandList {
              position: absolute;
              top: 95px;
              left: 360px;
              z-index: 2;
            }

            #brandList ul {
              list-style: none;
              border: 1px solid #eaeaea;
              max-height: 160px;
              overflow: hidden;
              overflow: auto;
            }

            #brandList ul::-webkit-scrollbar {
              display: none;
            }

            #brandList ul .active {
              background-color: #1053be;
              color: white;
            }

            #brandList ul li {
              width: 280px;
              height: 25px;
              line-height: 25px;
              text-indent: 10px;
              background-color: white;
              overflow: hidden;
            }

            #brandList ul li:hover {
              background-color: #1053be;
              color: white;
            }

            .button {
              width: 100%;
              height: 50px;
              text-align: center;
              line-height: 50px;

              .sure {
                width: 123px;
                height: 35px;
                background: inherit;
                background-color: rgba(135, 206, 103, 1);
                border: none;
                border-radius: 5px;
                -moz-box-shadow: none;
                -webkit-box-shadow: none;
                box-shadow: none;
                font-size: 14px;
              }

              .delete {
                margin-left: 40px;
                width: 123px;
                height: 35px;
                background: inherit;
                background-color: rgba(228, 161, 70, 1);
                border: none;
                border-radius: 5px;
                -moz-box-shadow: none;
                -webkit-box-shadow: none;
                box-shadow: none;
                font-size: 14px;
              }
            }
          }
        }
      }

      .input0 {
        display: inline-block;
        width: 150px;
        border: none;
      }

      .pin {
        display: inline-block;
        position: relative;

        .input0 {
          display: inline-block;
          width: 150px;
          border: none;
        }

        #goodList0 {
          position: absolute;
          left: 0px;
          top: 40px;
          z-index: 2;
        }

        #goodList0 ul {
          list-style: none;
          border: 1px solid #eaeaea;
          max-height: 502px;
          overflow: hidden;
        }

        #goodList0 ul .active {
          background-color: #1053be;
          color: white;
        }

        #goodList0 ul li {
          width: 300px;
          height: 25px;
          line-height: 25px;
          text-indent: 10px;
          background-color: white;
          overflow: hidden;
        }

        #goodList0 ul li:hover {
          background-color: #1053be;
          color: white;
        }

        .brandlist {
          position: absolute;
          left: 0;
          top: 32px;
          z-index: 2;

          ul {
            list-style: none;
            border: 1px solid #eaeaea;
            max-height: 502px;
            overflow: hidden;

            li {
              width: 205px;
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

            .active {
              background-color: #1053be;
              color: white;
            }
          }
        }
      }
    }

    .btn1 {
      width: 161px;
      height: 28px;
      margin-left: 9px;
      /*margin-bottom: 10px;*/
      padding: 0;
      float: left;
      margin-bottom: 15px;
    }

    .input6 {
      width: 150px;
      height: 43px;
      margin-left: 100px;
      float: left;
    }

    .paging {
      padding-left: 10px;
      /*margin-top: 20px;*/
      width: 100%;
      background-color: #eeeeee;
      position: absolute;
      bottom: 0;
      left: 0px;

      /*right: 0;*/
      .el-pagination {
        float: right;
        margin-right: 20px;
      }
    }
  }

  .bottom {
    margin-top: 5px;
    position: relative;

    .search1 {
      line-height: 35px;
      background-color: #f2f2f2;

      .chi {
        display: inline-block;
        width: 80px;
        color: rgba(16, 16, 16, 1);
        font-size: 16px;
        text-align: center;
      }

      .lili {
        display: inline-block;
        width: 250px;
        position: relative;

        #goodList1 {
          position: absolute;
          top: 32px;
          z-index: 2;
        }

        #goodList1 ul {
          list-style: none;
          border: 1px solid #eaeaea;
          max-height: 502px;
          overflow: hidden;
        }

        #goodList1 ul .active {
          background-color: #1053be;
          color: white;
        }

        #goodList1 ul li {
          width: 400px;
          height: 25px;
          line-height: 25px;
          text-indent: 10px;
          background-color: white;
          overflow: hidden;
        }

        #goodList1 ul li:hover {
          background-color: #1053be;
          color: white;
        }
      }

      .mod {
        display: inline-block;
        text-align: center;
        vertical-align: middle;
        position: relative;

        .input0 {
          display: inline-block;
          width: 150px;
          border: none;
        }

        .el-tree {
          width: 200px;
          position: absolute;
          top: 32px;
          left: 125px;
          z-index: 9;
          height: 310px;
          overflow: auto;
        }
      }

      .num {
        display: inline-block;
        text-align: center;
        vertical-align: middle;

        span {
          width: 120px;
          height: 23px;
        }

        .btn3 {
          margin-left: 9px;
          margin-bottom: 10px;
        }

        .changeprice {
          display: inline-block;
          width: 105px;
          height: 30px;
          /*margin-left: 50px;*/
        }

        img {
          vertical-align: middle;
          width: 30px;
          height: 30px;
          display: inline-block;
          margin-left: 10px;
        }
      }
    }

    .paging1 {
      padding-left: 10px;
      /*margin-top: 20px;*/
      width: 100%;
      background-color: #eeeeee;
      position: absolute;
      bottom: 0;
      /*left: 845px;*/
      right: 0;

      .el-pagination {
        float: right;
        margin-right: 20px;
      }
    }
  }
}
</style>
<style lang='less'>
.el-tree-node__expand-icon+span::before {
  display: inline-block;
  vertical-align: bottom;
  height: 18px;
  width: 18px;
}

.el-tree-node__content {
  .el-tree-node__expand-icon+span::before {
    content: url(../../../../assets/img/folder.png);
  }
}

.el-tree-node__content {
  .is-leaf+span::before {
    content: url(../../../../assets/img/Paper.png);
  }
}

.el-tree-node__children {
  .is-leaf+span::before {
    content: url(../../../../assets/img/Paper.png);
  }
}

.el-tree-node__label {
  font-size: 14px;
  line-height: 20px;
}

.el-checkbox+.el-checkbox {
  margin-left: 5px !important;
}</style>