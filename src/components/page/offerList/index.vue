<template>
  <div class="offerList">
    <div class="head">
      <div class="head_left">
        <div @click="addNew" v-show="showNum == 1">
          <span class="sign">+</span>
          <span>新建询价单</span>
        </div>
        <!-- <div class="push" @click="enquiry_push" v-show="showNum == 1">
          <span class="sign">+</span>
          <span>批量推送</span>
        </div> -->
        <!-- <div @click="enquiry_center_push" v-show="showNum == 2">
          <span class="sign">+</span>
          <span>批量提醒报价</span>
        </div>
        <div @click="enquiry_push" v-show="showNum == 3">
          <span class="sign">+</span>
          <span>批量修改期限</span>
        </div> -->
        <!-- <div @click="enquiry_push" v-show="showNum == 3" style="margin-left: 20px">
          <span class="sign">+</span>
          <span>批量留作备案</span>
        </div> -->
      </div>
      <div class="head_right" v-show="showNum == 1">
        <div>
          <!-- <el-dropdown class="pull">
            <span class="el-dropdown-link">
              最近更新在前
              <i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>最近更新在前</el-dropdown-item>
              <el-dropdown-item>最近到期在前</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>-->
        </div>
        <div class="filtration" @click="drawer = true">
          <span class="sign">+</span>
          <span>过滤</span>
        </div>
      </div>
      <div class="head_right" v-show="showNum == 2">
        <div>
          <!-- <el-dropdown class="pull">
            <span class="el-dropdown-link">
              最近更新在前
              <i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>最近更新在前</el-dropdown-item>
              <el-dropdown-item>最近到期在前</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>-->
        </div>
        <div class="filtration" @click="drawer = true">
          <span class="sign">+</span>
          <span>过滤</span>
        </div>
      </div>
      <div class="head_right" v-show="showNum == 3">
        <div>
          <!-- <el-dropdown class="pull">
            <span class="el-dropdown-link">
              未完成采纳
              <i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>未完成采纳</el-dropdown-item>
              <el-dropdown-item>全部</el-dropdown-item>
              <el-dropdown-item>已完成采纳未生单</el-dropdown-item>
              <el-dropdown-item>已生成采购单</el-dropdown-item>
              <el-dropdown-item>已生成订单</el-dropdown-item>
              <el-dropdown-item>已生成采购单和订单</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>-->
        </div>
        <div class="filtration" @click="drawer = true">
          <span class="sign">+</span>
          <span>过滤</span>
        </div>
      </div>
      <div class="head_right" v-show="showNum == 4">
        <div>
          <!-- <el-dropdown class="pull">
            <span class="el-dropdown-link">
              未完成采纳
              <i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>未完成采纳</el-dropdown-item>
              <el-dropdown-item>全部</el-dropdown-item>
              <el-dropdown-item>已完成采纳未生单</el-dropdown-item>
              <el-dropdown-item>已生成采购单</el-dropdown-item>
              <el-dropdown-item>已生成订单</el-dropdown-item>
              <el-dropdown-item>已生成采购单和订单</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>-->
        </div>
        <div class="filtration" @click="drawer = true">
          <span class="sign">+</span>
          <span>过滤</span>
        </div>
      </div>
      <div class="head_tab">
        <div
          v-for="(item, index) in menu"
          :key="index"
          class="part"
          v-bind:class="item.flag == true ? 'active' : ''"
          @click="point(item, index)"
        >
          {{ item.name }}
          <span v-show="item.num == 0 ? false : true">{{ item.num }}</span>
        </div>
      </div>
    </div>
    <div class="main" v-bind:style="{ height: bodyHeight - 140 + 'px' }" v-if="showNum == 0">
      <div class="bidding" v-bind:style="{ height: (bodyHeight - 140) / 2 + 'px' }">
        <p class="titles">1.竞价标列表</p>
        <div class="buts">
          <el-button size="mini" type="primary" plain @click="toLead_open">导入竞价标列表</el-button>
          <!--          <form id="form" name="form" v-show="false">-->
          <!--            <input type="hidden" name="method" v-bind:value="method">-->
          <!--            <input type="hidden" name="info" v-bind:value="JSON.stringify({})">-->
          <!--            <input type="file" name="bidding_goods" id="business_license" @change="toLead">-->
          <!--          </form>-->

          <el-button size="mini" type="primary" plain @click="drawer_bidding = true">条件筛选</el-button>
          <el-button size="mini" type="primary" plain @click="bidding_mark">批量标记采购优势</el-button>
          <el-form
            v-show="false"
            :model="vuex"
            :inline="true"
            ref="ruleForm"
            label-width="100px"
            class="demo-ruleForm"
            size="mini"
          >
            <el-form-item label="上传文件">
              <form id="form" name="form">
                <input type="hidden" name="method" v-bind:value="method" />
                <input type="hidden" name="info" v-bind:value="JSON.stringify({})" />
                <input type="file" name="bidding_goods" id="business_license" @change="toLead" />
              </form>
            </el-form-item>
          </el-form>
        </div>
        <el-table
          ref="multipleTable"
          :data="tableData1"
          :max-height="(bodyHeight - 140) / 2 - 100"
          tooltip-effect="dark"
          style="width: 100%"
          @selection-change="pidding_Change"
        >
          <el-table-column type="selection" width="45"></el-table-column>
          <el-table-column width="45">
            <template slot-scope="scope">
              <i
                class="el-icon-document-checked"
                style="font-size:18px;vertical-align:middle;cursor: pointer;color:#409eff"
                @click="check(scope.row)"
              ></i>
            </template>
          </el-table-column>
          <el-table-column prop="bidding_num" label="竞价编号" width="130">
            <template slot-scope="scope">
              <a
                style="color:#007BFD;text-decoration:underline;"
                href="javascript:"
                @click="open_dialog(scope.row,$event)"
              >{{ scope.row.bidding_num }}</a>
            </template>
          </el-table-column>
          <el-table-column prop="bidding_name" label="竞价名称" width="350" show-overflow-tooltip></el-table-column>
          <el-table-column label="竞价时间" width="150">
            <template slot-scope="scope">{{ time(scope.row.bidding_time) }}</template>
          </el-table-column>
          <el-table-column label="送货日期" width="150">
            <template slot-scope="scope">{{ time(scope.row.delivery_date) }}</template>
          </el-table-column>
          <el-table-column prop="phone" label="联系电话" width="150" show-overflow-tooltip></el-table-column>
          <el-table-column prop="delivery_address" label="送货地址" show-overflow-tooltip></el-table-column>
        </el-table>
        <div class="paging_bidding">
          <el-pagination
            @size-change="biddingSizeChange1"
            @current-change="biddingCurrentChange1"
            :current-page="currentPage1"
            :page-sizes="[20]"
            :page-size="pagesize1"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total1"
          ></el-pagination>
        </div>
      </div>
      <div class="bidding" v-bind:style="{ height: (bodyHeight - 140) / 2 + 'px' }">
        <p class="titles">2.采购优势竞价标列表</p>
        <div class="buts">
          <el-button size="mini" type="primary" plain @click="upload">导入采购优势竞价标列表</el-button>
          <el-button size="mini" type="primary" plain @click="cancel">批量取消采购优势</el-button>
          <el-button size="mini" type="primary" plain @click="generate_bidding">批量生成询价单</el-button>
          <input id="up_input" type="file" style="display: none" />
        </div>
        <el-table
          ref="multipleTable"
          :data="tableData2"
          :max-height="(bodyHeight - 140) / 2 - 100"
          tooltip-effect="dark"
          style="width: 100%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" width="45"></el-table-column>
          <el-table-column width="45">
            <template slot-scope="scope">
              <i
                class="el-icon-document-remove"
                style="font-size:18px;vertical-align:middle;cursor: pointer;color:#409eff"
                @click="remove(scope.row)"
              ></i>
            </template>
          </el-table-column>
          <el-table-column prop="bidding_num" label="竞价编号" width="130">
            <template slot-scope="scope">
              <a
                style="color:#007BFD;text-decoration:underline;"
                href="javascript:"
                @click="open_dialog(scope.row,$event)"
              >{{ scope.row.bidding_num }}</a>
            </template>
          </el-table-column>
          <el-table-column prop="bidding_name" label="竞价名称" width="350" show-overflow-tooltip></el-table-column>
          <el-table-column label="竞价时间" width="150">
            <template slot-scope="scope">{{ time(scope.row.bidding_time) }}</template>
          </el-table-column>
          <el-table-column label="送货日期" width="150">
            <template slot-scope="scope">{{ time(scope.row.delivery_date) }}</template>
          </el-table-column>
          <el-table-column prop="phone" label="联系电话" width="150" show-overflow-tooltip></el-table-column>
          <el-table-column prop="delivery_address" label="送货地址" show-overflow-tooltip></el-table-column>
        </el-table>
        <div class="paging_bidding">
          <el-pagination
            @size-change="biddingSizeChange2"
            @current-change="biddingCurrentChange2"
            :current-page="currentPage2"
            :page-sizes="[20]"
            :page-size="pagesize2"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total2"
          ></el-pagination>
        </div>
      </div>
    </div>
    <!--    询价单制作-->
    <div class="main" v-bind:style="{ height: bodyHeight - 140 + 'px' }" v-if="showNum == 1">
      <div
        class="enquiry"
        v-bind:style="{ height: bodyHeight - 180 + 'px' }"
        @click="close_del($event)"
      >
        <ul>
          <li v-for="(item, index) in enquiry_list" @click="toInfo($event, item)" :key="index">
            <div class="title">
              <span :title="item.enquiry_name">{{ item.enquiry_name }}</span>
              <span>{{item.enquiry_num}}</span>
            </div>
            <div style="clear: both"></div>
            <p class="serial" @click="clickNum(item,$event)">
              <span v-if="item.bidding_num == null ? false : true">竞价编号：</span>
              <a href="javascript:">{{ item.bidding_num }}</a>
            </p>
            <div class="urgency">
              <span>紧急程度：</span>
              <span :class="active_tab(item.priority)">{{ active_text(item.priority) }}</span>
            </div>
            <p>
              <span>所属战区：</span>
              <span>北京</span>
            </p>
            <p>
              <span>询价人员：</span>
              <span class="user_name">{{ item.enquiry_user }}</span>
            </p>
            <div class="deadline">
              <span>报价期限：</span>
              <span>{{ time(item.deadline) }}</span>
              <input
                name="enquiry_push"
                type="checkbox"
                class="checkbox"
                :id="'menu' + item.enquiry_id"
                @click="clickInput($event)"
              />
              <span @click="open_box(index, $event)">···</span>
              <div class="deadline_box">
                <!-- <p @click="push_deadline(item.enquiry_id, index, 1, $event)">推送询价单</p> -->
                <p @click="del_deadline(item.enquiry_id, index, 1, $event)">删除</p>
              </div>
            </div>
          </li>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </ul>
      </div>
      <div class="pagings">
        <div class="left" @click="recycle">
          <el-badge value :max="99" class="item">
            <i class="el-icon-delete"></i>
          </el-badge>
          <span class="recycle">回收站</span>
        </div>
        <el-pagination
          @size-change="handleSizeChange_enquiry"
          @current-change="handleCurrentChange_enquiry"
          :current-page="enquiry_currentPage"
          :page-sizes="[20, 50, 100]"
          :page-size="enquiry_pagesize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="enquiry_total"
        ></el-pagination>
      </div>
    </div>
    <div class="dialog" v-if="dialog_recycle">
      <h3>
        询价单回收站
        <i
          class="el-icon-circle-close"
          style="float:right;font-size:20px;cursor: pointer;"
          @click="dialog_recycle = false"
        ></i>
      </h3>
      <p>删除的询价单会在回收站保留14天，之后将会彻底删除</p>
      <!-- <ul class="recycle_list">
        <li v-for="(item, index) in recycle_list" :key="index">
          <span :title="item.enquiry_name">{{ item.enquiry_name }}</span>
          <input class="whole_input" type="checkbox" />
          <span class="color">{{ time(item.deadline) }}</span>
          <span class="color">{{ item.customer_name }}</span>
          <div style="clear: both"></div>
        </li>
      </ul>-->
      <div class="button">
        <!-- <el-button @click="cancel_button" size="mini">取消</el-button> -->
        <el-button size="mini" type="primary" @click="recovery">恢复</el-button>
      </div>
      <el-table
        ref="multiplerecycle"
        :data="recycle_list"
        height="340"
        :show-header="false"
        style="width: 100%;margin-top:10px"
        @selection-change="recycle_Change"
      >
        <el-table-column type="selection" width="45"></el-table-column>
        <el-table-column prop="enquiry_name" label="名称" show-overflow-tooltip></el-table-column>
        <el-table-column prop="customer_name" label="送货地址"></el-table-column>
        <el-table-column prop="delivery_address" label="送货地址">
          <template slot-scope="scope">
            <span class="color">{{ timestampToTime(scope.row.deadline) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagings">
        <el-pagination
          @current-change="biddingCurrentChangerecycle"
          :current-page="currentPagerecycle"
          :page-sizes="[10]"
          :page-size="pagesizerecycle"
          layout="total, sizes, prev, pager, next, jumper"
          :total="totalrecycle"
        ></el-pagination>
      </div>
    </div>
    <div class="dialog_shade" v-if="dialog_recycle" @click="cancel_button"></div>
    <div class="main" v-bind:style="{ height: bodyHeight - 140 + 'px' }" v-if="showNum == 2">
      <div
        class="enquiry"
        v-bind:style="{ height: bodyHeight - 180 + 'px' }"
        @click="close_del($event)"
      >
        <ul>
          <li
            class="enquiry_center"
            v-for="(item, index) in enquiry_list_center"
            :key="index"
            v-bind:class="times(item.deadline)"
            @click="toInfos($event, item)"
          >
            <div class="title">
              <span :title="item.enquiry_name">{{ item.enquiry_name }}</span>
              <span>{{item.enquiry_num}}</span>
            </div>
            <div style="clear: both"></div>
            <p class="serial" @click="clickNum(item,$event)">
              <span v-if="item.bidding_num == null ? false : true">竞价编号：</span>
              <a href="javascript:">{{ item.bidding_num }}</a>
            </p>
            <div>
              <span>紧急程度：</span>
              <span :class="active_tab(item.priority)">{{ active_text(item.priority) }}</span>
            </div>
            <div>
              <span>报价进度:</span>
              <el-progress
                style="width: 170px;float: right;margin-top:3px"
                :percentage="item.schedule"
                :color="customColor"
              ></el-progress>
            </div>
            <p>
              <span>所属战区：</span>
              <span>北京</span>
            </p>
            <p>
              <span>询价人员：</span>
              <span class="user_name">{{ item.enquiry_user }}</span>
            </p>
            <div class="deadline">
              <span>报价期限：</span>
              <span v-bind:class="times(item.deadline)">{{ time2(item.deadline) }}</span>
              <input
                type="checkbox"
                class="checkbox"
                name="enquiry_center_push"
                :id="'menu' + item.enquiry_id"
                @click="clickInput($event)"
              />
              <span @click="open_box(index, $event)">···</span>
              <div class="deadline_box">
                <p @click="push_deadline(item.enquiry_id, index, 2, $event)">提醒报价</p>
              </div>
            </div>
          </li>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </ul>
      </div>
      <div class="pagings">
        <el-pagination
          @size-change="enquiry_center_SizeChange"
          @current-change="enquiry_center_Change"
          :current-page="enquiry_center_currentPage"
          :page-sizes="[20, 50, 100]"
          :page-size="enquiry_center_pagesize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="enquiry_center_total"
        ></el-pagination>
      </div>
    </div>
    <div class="main" v-bind:style="{ height: bodyHeight - 140 + 'px' }" v-if="showNum == 3">
      <div
        class="enquiry"
        v-bind:style="{ height: bodyHeight - 180 + 'px' }"
        @click="close_del($event)"
      >
        <ul>
          <li
            class="enquiry_center"
            v-for="(item, index) in enquiry_finish_list"
            :key="index"
            @click="toInfoss($event, item)"
          >
            <div class="title">
              <span :title="item.enquiry_name">{{ item.enquiry_name }}</span>
              <span>{{item.enquiry_num}}</span>
            </div>
            <div style="clear: both"></div>
            <p class="serial" @click="clickNum(item,$event)">
              <span v-if="item.bidding_num == null ? false : true">竞价编号：</span>
              <a href="javascript:">{{ item.bidding_num }}</a>
            </p>
            <div>
              <span>紧急程度：</span>
              <span :class="active_tab(item.priority)">High</span>
            </div>
            <div>
              <span>报价进度:</span>
              <el-progress
                style="width: 170px;float: right;margin-top:3px"
                :percentage="item.schedule"
                :color="customColor"
              ></el-progress>
            </div>
            <p>
              <span>所属战区：</span>
              <span>北京</span>
            </p>
            <p>
              <span>询价人员：</span>
              <span class="user_name">{{ item.enquiry_user }}</span>
            </p>
            <div class="deadline">
              <span>报价期限：</span>
              <span>{{ time(item.deadline) }}</span>
              <input
                name="enquiry_push"
                type="checkbox"
                class="checkbox"
                :id="'menu' + item.enquiry_id"
                @click="clickInput($event)"
              />
              <span @click="open_box(index)">···</span>
              <div class="deadline_box">
                <p @click="push_deadline(item.enquiry_id, index, 3, $event)">导出PDF</p>
                <!-- <p @click="push_deadline(item.enquiry_id, index, 4, $event)">修改报价期限</p>
                <p @click="del_deadline(item.enquiry_id, index, 3, $event)">删除</p>
                <p @click="push_deadline(item.enquiry_id, index, 5, $event)">留做备案</p>-->
              </div>
            </div>
          </li>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </ul>
      </div>
      <div class="pagings">
        <div class="left" @click="recycle">
          <el-badge value :max="99" class="item">
            <i class="el-icon-delete"></i>
          </el-badge>
          <span class="recycle">回收站</span>
        </div>
        <el-pagination
          @size-change="enquiry_finishSizeChange"
          @current-change="enquiry_finishChange"
          :current-page="enquiry_finish_currentPage"
          :page-sizes="[20, 50, 100]"
          :page-size="enquiry_finish_pagesize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="enquiry_finish_total"
        ></el-pagination>
      </div>
    </div>
    <div class="main" v-bind:style="{ height: bodyHeight - 140 + 'px' }" v-if="showNum == 4">
      <div
        class="enquiry"
        v-bind:style="{ height: bodyHeight - 180 + 'px' }"
        @click="close_del($event)"
      >
        <ul>
          <li
            class="enquiry_center"
            v-for="(item, index) in enquiry_list_centers"
            :key="index"
            @click="toInfossss($event, item)"
          >
            <div class="title">
              <span :title="item.enquiry_name">{{ item.enquiry_name }}</span>
              <span>{{item.enquiry_num}}</span>
            </div>
            <div style="clear: both"></div>
            <p class="serial" @click="clickNum(item,$event)">
              <span v-if="item.bidding_num == null ? false : true">竞价编号：</span>
              <a href="javascript:">{{ item.bidding_num }}</a>
            </p>
            <div>
              <span>紧急程度：</span>
              <span :class="active_tab(item.priority)">{{ active_text(item.priority) }}</span>
            </div>
            <div>
              <span>报价进度:</span>
              <el-progress
                style="width: 170px;float: right;margin-top:3px"
                :percentage="item.schedule"
                :color="customColor"
              ></el-progress>
            </div>
            <p>
              <span>所属战区：</span>
              <span>北京</span>
            </p>
            <p>
              <span>询价人员：</span>
              <span class="user_name">{{ item.enquiry_user }}</span>
            </p>
            <div class="deadline">
              <span>报价期限：</span>
              <span>{{ time(item.deadline) }}</span>
              <input
                type="checkbox"
                class="checkbox"
                name="enquiry_center_push"
                :id="'menu' + item.enquiry_id"
                @click="clickInput($event)"
              />
              <span @click="open_box(index, $event)">···</span>
              <div class="deadline_box">
                <!-- <p @click="push_deadline(item.enquiry_id, index, 2, $event)">提醒报价</p> -->
                <p @click="del_deadline(item.enquiry_id, index, 4, $event)">删除</p>
              </div>
            </div>
          </li>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </ul>
      </div>
      <div class="pagings">
        <el-pagination
          @size-change="enquiry_center_SizeChanges"
          @current-change="enquiry_center_Changes"
          :current-page="enquiry_center_currentPages"
          :page-sizes="[20, 50, 100]"
          :page-size="enquiry_center_pagesizes"
          layout="total, sizes, prev, pager, next, jumper"
          :total="enquiry_center_totals"
        ></el-pagination>
      </div>
    </div>
    <div class="main" v-bind:style="{ height: bodyHeight - 140 + 'px' }" v-if="showNum == 5">
      <div class="enquiry" v-bind:style="{ height: bodyHeight - 180 + 'px' }">
        <ul>
          <li
            class="enquiry_center"
            v-for="(item, index) in enquiry_down_list"
            @click="toInfosss($event, item)"
            :key="index"
          >
            <div class="title">
              <span :title="item.enquiry_name">{{ item.enquiry_name }}</span>
              <span>{{item.enquiry_num}}</span>
            </div>
            <div style="clear: both"></div>
            <p class="serial" @click="clickNum(item,$event)">
              <span v-if="item.bidding_num == null ? false : true">竞价编号：</span>
              <a href="javascript:">{{ item.bidding_num }}</a>
            </p>
            <div>
              <span>紧急程度：</span>
              <span :class="active_tab(item.priority)">High</span>
            </div>
            <div style="margin-top: 3px;">
              <span>报价进度:</span>
              <el-progress
                style="width: 170px;float: right;margin-top:3px"
                :percentage="item.schedule"
                :color="customColor"
              ></el-progress>
            </div>
            <p>
              <span>所属战区：</span>
              <span>北京</span>
            </p>
            <p>
              <span>询价人员：</span>
              <span class="user_name">{{ item.enquiry_user }}</span>
            </p>
            <div class="deadline">
              <span>报价期限：</span>
              <span>{{ time(item.deadline) }}</span>
              <input
                name="enquiry_push"
                type="checkbox"
                class="checkbox"
                :id="'menu' + item.enquiry_id"
                @click="clickInput($event)"
              />
              <span @click="open_box(index)">···</span>
              <span class="deadline_box" @click="del_deadline(item.enquiry_id, index)">删除</span>
            </div>
          </li>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </ul>
      </div>
      <div class="pagings">
        <div class="left">
          <el-badge value :max="99" class="item">
            <i class="el-icon-delete"></i>
          </el-badge>
          <span class="recycle">回收站</span>
        </div>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="enquiry_currentPage"
          :page-sizes="[20, 50, 100]"
          :page-size="enquiry_pagesize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="enquiry_total"
        ></el-pagination>
      </div>
    </div>
    <!--    竞价列表抽屉-->

    <div v-if="drawer_bidding" class="darkBox" @click="drawer_bidding = false"></div>
    <div
      class="whole_box"
      v-bind:style="'height:' + (bodyHeight) + 'px'"
      v-if="drawer_bidding"
    >
      <div class="box_title">
        <span>条件过滤</span>
        <i class="el-icon-close box_bj" @click="drawer_bidding = false"></i>
      </div>
      <div style="clear: both"></div>
      <div class="box_conter" v-bind:style="'height:' + (bodyHeight - 84) + 'px'">
        <div class="drawer">
          <div class="drawer_size">
            <p>所属战区</p>
            <el-row>
              <button
                v-for="(item, index) in button_list2"
                v-bind:class="item.flag === true ? 'active_button' : ''"
                class="button"
                size="mini"
                @click="button_for2(item, index)"
                :key="index"
              >{{ item.name }}</button>
            </el-row>
            <p>规格型号</p>
            <el-input v-model="model" size="mini"></el-input>
            <p>品牌</p>
            <el-input v-model="brand" size="mini"></el-input>
            <p>品目</p>
            <el-input v-model="cate_name" size="mini"></el-input>
            <p>产品名称</p>
            <el-input v-model="product_name" size="mini"></el-input>
            <p>其他关键字</p>
            <el-input v-model="keywords" size="mini"></el-input>
          </div>
        </div>
      </div>
      <div class="box_button">
        <button @click="bidding_reset">重置</button>
        <button @click="bidding_search">过滤</button>
      </div>
    </div>
    <!--    抽屉-->

    <div v-if="drawer" class="darkBox" @click="biddingflag = false"></div>
    <div class="whole_box" v-bind:style="'height:' + (bodyHeight) + 'px'" v-if="drawer">
      <div class="box_title">
        <span>条件过滤</span>
        <i class="el-icon-close box_bj" @click="drawer = false"></i>
      </div>
      <div style="clear: both"></div>
      <div class="box_conter" v-bind:style="'height:' + (bodyHeight - 84) + 'px'">
        <div class="drawer">
          <div class="drawer_size">
            <p>询价单来源</p>
            <el-row>
              <button
                v-for="(item, index) in button_list1"
                v-bind:class="item.flag === true ? 'active_button' : ''"
                class="button"
                size="mini"
                @click="button_for(item, index)"
                :key="index"
              >{{ item.name }}</button>
            </el-row>
            <p>所属战区</p>
            <el-row>
              <button
                v-for="(item, index) in button_list2"
                v-bind:class="item.flag === true ? 'active_button' : ''"
                class="button"
                size="mini"
                @click="button_for2(item, index)"
                :key="index"
              >{{ item.name }}</button>
            </el-row>
            <p>询价人员</p>
            <el-input size="mini" v-model="enquiry_user"></el-input>
            <p>询价单号</p>
            <el-input size="mini" v-model="enquiry_num"></el-input>
            <p>询价单名称</p>
            <el-input size="mini" v-model="enquiry_name"></el-input>
            <p>竞价编号</p>
            <el-input size="mini" v-model="bidding_num"></el-input>
          </div>
        </div>
      </div>
      <div class="box_button">
        <button @click="bidding_reset2">重置</button>
        <button @click="bidding_search2">过滤</button>
      </div>
    </div>
    <div class="darkBoxs" v-if="biddingflag">
      <div class="main">
        <div class="top">
          <span>竞价明细</span>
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
              <label>{{timestampToTime(delivery_date)}}</label>
              <span>联系电话：</span>
              <label>{{bidding_phone}}</label>
              <span>送货地址：</span>
              <label>{{delivery_address}}</label>
            </p>
          </div>
          <div class="bidding_bottom">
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
              <el-table-column label="单价" width="100" prop="unit_price">
                <template slot-scope="scope">
                  <span class="money_color">{{ scope.row.unit_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="小计" width="100" prop="unit_price">
                <template slot-scope="scope">
                  <span
                    class="money_color"
                  >{{ fixed(scope.row.unit_price * scope.row.quantity) }}</span>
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
import $ from "jquery";

export default {
  name: "/offerList",
  data() {
    return {
      menu: [
        // {
        //   name: "询价导入",
        //   flag: true,
        //   num: 0
        // },
        {
          name: "审批中",
          flag: true,
          num: 0
        },
        {
          name: "询价中",
          flag: false,
          num: 0
        },
        {
          name: "询价结束",
          flag: false,
          num: 0
        },
        {
          name: "审批未通过",
          flag: false,
          num: 0
        },
        // {
        //   name: "留做备案",
        //   flag: false,
        //   num: 0
        // }
      ],
      button_list1: [
        // 抽屉按钮组1
        {
          name: "全部",
          flag: true
        },
        {
          name: "军网询价",
          flag: false
        },
        {
          name: "一般询价",
          flag: false
        }
      ],
      button_list2: [
        // 抽屉按钮组2
        {
          name: "全部",
          flag: true
        },
        {
          name: "东部",
          flag: false
        },
        {
          name: "西部",
          flag: false
        },
        {
          name: "南部",
          flag: false
        },
        {
          name: "北部",
          flag: false
        },
        {
          name: "中部",
          flag: false
        },
        {
          name: "北京",
          flag: false
        }
      ],
      options: [], // 询价单品牌数组
      showNum: 1,
      tableData1: [], // 竞价标列表
      currentPage1: "", // 竞价标列表当前页码
      total1: "", // 竞价标列表总条数
      drawer_bidding: false, // 竞价列表抽屉
      area: "", // 竞价列表战区
      model: "", // 竞价列表型号
      brand: "", // 竞价列表品牌
      product_name: "", // 竞价列表产品名称
      cate_name: "", // 竞价列表品目
      keywords: "", // 竞价列表其他关键字
      pagesize1: "",
      currentPage2: "", // 优势竞价标列表当前页码
      pagesize2: "",
      total2: "", // 优势竞价标总条数
      bidding_id_1: [], // 优势竞价标id
      bidding_id_2: [], // 竞价表列表id
      tableData2: [],
      drawer: false,
      direction: "rtl",
      dialogVisible: false, // 询价单弹窗
      add_flag: true, // 添加询价商品
      value: "", // 申合信品类级联选择器
      enquiry_list: [], // 询价单列表
      enquiry_list_center: [],
      enquiry_currentPage: 1, // 询价单当前页码
      enquiry_pagesize: 20, // 询价单每页条数
      enquiry_total: "", // 询价单总条数
      deadline_flag: false,
      dialog_recycle: false,
      recycle_list: [], //  回收站列表
      bid_goods_table: "",
      dialog: false,
      method: "bidding.import",
      percentage: 20,
      customColor: [
        { color: "#f56c6c", percentage: 20 },
        { color: "#e6a23c", percentage: 40 },
        { color: "#5cb87a", percentage: 60 },
        { color: "#1989fa", percentage: 80 },
        { color: "#6f7ad3", percentage: 100 }
      ],
      enquiry_center_currentPage: 1, // 询价中当前页数
      enquiry_center_pagesize: 20, // 询价中每页显示条数
      enquiry_center_total: 0, // 询价中总条数
      enquiry_finish_currentPage: 1, // 询价结束当前页数
      enquiry_finish_pagesize: 20, // 询价结束每页显示条数
      enquiry_finish_total: 0, // 询价结束总条数
      enquiry_finish_list: [], // 询价结束列表
      belong: "", // 询价单来源
      enquiry_user: "", //询价单人员
      enquiry_num: "", //询价单号
      enquiry_name: "", //询价单名称
      bidding_num: "", //竞价编号
      tableData4: [],
      bidding_name: "",
      bidding_time: "",
      delivery_date: "",
      bidding_phone: "",
      delivery_address: "",
      biddingflag: false,
      enquiry_down_list: [],
      enquiry_list_centers: [],
      enquiry_center_totals: 0,
      enquiry_center_currentPages: 1,
      enquiry_center_pagesizes: 20,
      currentPagerecycle: 1,
      pagesizerecycle: 10,
      totalrecycle: 0,
      multiplerecycle: []
    };
  },
  created() {
    // this.get_bidding_list(); // 获取竞价标列表数据
    // this.get_advantage_bidding(); // 优势竞价标列表
    this.enquiry_currentPage = 1;
    this.get_enquiry_list(); // 获取询价单列表
  },
  beforeRouteEnter(to, from, next) {
    next(vm => {
      if (vm.showNum === 0) {
        vm.get_bidding_list(); // 获取竞价标列表数据
        vm.get_advantage_bidding(); // 优势竞价标列表
      } else if (vm.showNum === 1) {
        vm.get_enquiry_list(); // 获取询价单列表
      } else if (vm.showNum === 2) {
        vm.get_enquiry_centre(); // 获取询价中
      } else if (vm.showNum === 3) {
        vm.get_enquiry_finish(); // 获取询价结束
      } else if (vm.showNum === 4) {
        vm.get_enquiry_centres(); // 获取询价过期
      }
    });
  },
  watch: {
    showNum() {
      this.enquiry_num = "";
      this.belong = "";
      this.bidding_num = "";
      this.enquiry_user = "";
      this.enquiry_name = "";
      this.area = "";
      for (let i = 0; i < this.button_list2.length; i++) {
        this.button_list2[i].flag = false;
      }
      this.button_list2[0].flag = true;
      for (let i = 0; i < this.button_list1.length; i++) {
        this.button_list1[i].flag = false;
      }
      this.button_list1[0].flag = true;
      if (this.showNum === 0) {
        this.currentPage1 = 1;
        this.currentPage2 = 1;
        this.get_bidding_list(); // 获取竞价标列表数据
        this.get_advantage_bidding(); // 优势竞价标列表
      } else if (this.showNum === 1) {
        this.enquiry_currentPage = 1;
        this.get_enquiry_list(); // 获取询价单列表
      } else if (this.showNum === 2) {
        this.enquiry_center_currentPage = 1;
        this.get_enquiry_centre(); // 获取询价中
      } else if (this.showNum === 3) {
        this.enquiry_finish_currentPage = 1;
        this.get_enquiry_finish(); // 获取询价结束
      } else if (this.showNum === 4) {
        this.enquiry_finish_currentPage = 1;
        this.get_enquiry_centres(); // 获取询价结束
      }
    }
  },
  methods: {
    // 询价结束分页
    enquiry_finishSizeChange(val) {
      this.enquiry_finish_pagesize = val;
      this.get_enquiry_finish();
    },
    enquiry_finishChange(val) {
      this.enquiry_finish_currentPage = val;
      this.get_enquiry_finish();
    },
    // 获取询价结束列表
    get_enquiry_finish() {
      let enquiry_num = "",
        belong = "",
        bidding_num = "",
        enquiry_user = "",
        enquiry_name = "",
        area = "";
      if (this.enquiry_num !== "") {
        enquiry_num = "&enquiry_num=" + this.enquiry_num;
      }
      if (this.belong !== "") {
        belong = "&belong=" + this.belong;
      }
      if (this.bidding_num !== "") {
        // eslint-disable-next-line camelcase
        bidding_num = "&bidding_num=" + this.bidding_num;
      }
      if (this.enquiry_user !== "") {
        // eslint-disable-next-line camelcase
        enquiry_user = "&enquiry_user=" + this.enquiry_user;
      }
      if (this.enquiry_name !== "") {
        enquiry_name = "&enquiry_name=" + this.enquiry_name;
      }
      if (this.area !== "") {
        area = "&area=" + this.area;
      }
      this.$fetchs(
        "api/service/inquiry/enquiries?add_type=2&page=" +
          this.enquiry_center_currentPage +
          "&num=" +
          this.enquiry_center_pagesize +
          "&status=2" +
          "&is_delete=0&sale_approval=1" +
          enquiry_num +
          belong +
          bidding_num +
          enquiry_user +
          enquiry_name +
          area
      ).then(res => {
        this.enquiry_finish_list = res.data;
        this.enquiry_finish_total = res.meta.pagination.total;
      });
    },
    // 关闭回收站
    cancel_button() {
      this.dialog_recycle = false;
      this.recycle_list = [];
    },
    toLead_open() {
      document.getElementById("business_license").click();
    },
    toLead() {
      var form = document.getElementById("form");
      var fd = new FormData(form);
      this.$post("v2/bidding", fd)
        .then(res => {
          if (res.success == "false") {
            this.$notify.error({
              title: "错误",
              message: res.result
            });
          } else {
            this.$notify({
              title: "成功",
              message: "导入成功",
              type: "success"
            });
          }
        })
        .catch(error => {});
    },
    Close() {
      this.dialog = false;
    },
    formatState(row) {
      if (row.status === 1) {
        return "未报价";
      } else if (row.status === 2) {
        if (row.confirm_status == 0) {
          return "待确认报价";
        } else if (row.confirm_status == 1) {
          return "已确认报价";
        } else if (row.confirm_status == 2) {
          return "报价已驳回";
        }
      } else if (row.status === 3) {
        return "竞价失败";
      } else if (row.status === 4) {
        return "竞价成功";
      } else if (row.status === 5) {
        return "废标";
      }
    },
    color(row) {
      if (row.status === 1) {
        return "info_border";
      } else if (row.status === 2) {
        if (row.confirm_status == 0) {
          return "primary_border";
        } else if (row.confirm_status == 1) {
          return "warning_border";
        } else if (row.confirm_status == 2) {
          return "danger_border";
        }
      } else if (row.status === 3) {
        return "danger_border";
      } else if (row.status === 4) {
        return "success_border";
      } else if (row.status === 5) {
        return "info_border";
      }
    },
    // 竞价编号详情
    open_dialog(row, e) {
      if (e && e.stopPropagation) {
        e.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      if (row.bidding_num != "" && row.bidding_num != null) {
        this.biddingflag = true;
        var list = {
          bidding_num: row.bidding_num,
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
              if (row.bidding_num == res.result.data[i].bidding_num) {
                this.tableData4 = res.result.data[i].bid_goods;
                this.bidding_name = res.result.data[i].bidding_name;
                this.bidding_time = res.result.data[i].bidding_time;
                this.delivery_date = res.result.data[i].delivery_date;
                this.bidding_phone = res.result.data[i].phone;
                this.delivery_address = res.result.data[i].delivery_address;
              }
            }
          } else {
          }
        });
      }
    },
    clickInput(e) {
      if (e && e.stopPropagation) {
        e.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
    },
    // 询价单制作跳转详情
    toInfo(e, row) {
      if (e && e.stopPropagation) {
        e.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      this.$router.push("/offerInfo/" + row.enquiry_id);
    },
    toInfos(e, row) {
      if (e && e.stopPropagation) {
        e.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      this.$router.push("/offerDetail/" + row.enquiry_id + "/" + 2);
    },
    toInfoss(e, row) {
      if (e && e.stopPropagation) {
        e.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      this.$router.push("/offerDetail/" + row.enquiry_id + "/" + 3);
    },
    toInfosss(e, row) {
      if (e && e.stopPropagation) {
        e.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      this.$router.push("/offerDetail/" + row.enquiry_id + "/" + 4);
    },
    toInfossss(e, row) {
      if (e && e.stopPropagation) {
        e.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      this.$router.push("/offerInfo/" + row.enquiry_id);
    },
    // 批量推送询价中
    enquiry_center_push() {
      var keys = [];
      var objs = $("input[name='enquiry_center_push']:checked");
      for (let i = 0; i < objs.length; i++) {
        let id = objs[i].id;
        id = parseInt(id.substring(4));
        keys.push(id); // 保存选中菜单id
      }
      if (keys.length !== 0) {
        let query = {
          enquiry_id: keys
        };
        this.$posts(
          "api/service/inquiry/quotes/message",
          this.encode(query)
        ).then(res => {
          this.get_enquiry_centre();
          this.$message({
            message: res.msg,
            type: "success"
          });
        });
      } else {
        this.$notify.error({
          title: "错误",
          message: "请先选择询价单,再点击推送"
        });
      }
    },
    // 批量推送询价单
    enquiry_push() {
      var keys = [];
      var objs = $("input[name='enquiry_push']:checked");
      for (let i = 0; i < objs.length; i++) {
        let id = objs[i].id;
        id = parseInt(id.substring(4));
        keys.push(id); // 保存选中菜单id
      }
      if (keys.length !== 0) {
        let query = {
          enquiry_id: keys
        };
        this.$posts(
          "api/service/inquiry/push/enquiries",
          this.encode(query)
        ).then(res => {
          this.get_enquiry_list();
          if (res.hasOwnProperty("msg")) {
            this.$message({
              message: res.msg,
              type: "success"
            });
          } else {
            this.$message.error(res.message);
          }
        });
      } else {
        this.$notify.error({
          title: "错误",
          message: "请先选择询价单,再点击推送"
        });
      }
    },
    get_enquiry_centre() {
      let enquiry_num = "",
        belong = "",
        bidding_num = "",
        enquiry_user = "",
        enquiry_name = "",
        area = "";
      if (this.enquiry_num !== "") {
        enquiry_num = "&enquiry_num=" + this.enquiry_num;
      }
      if (this.belong !== "") {
        belong = "&belong=" + this.belong;
      }
      if (this.bidding_num !== "") {
        // eslint-disable-next-line camelcase
        bidding_num = "&bidding_num=" + this.bidding_num;
      }
      if (this.enquiry_user !== "") {
        // eslint-disable-next-line camelcase
        enquiry_user = "&enquiry_user=" + this.enquiry_user;
      }
      if (this.enquiry_name !== "") {
        enquiry_name = "&enquiry_name=" + this.enquiry_name;
      }
      if (this.area !== "") {
        area = "&area=" + this.area;
      }
      this.$fetchs(
        "api/service/inquiry/enquiries?add_type=2&page=" +
          this.enquiry_center_currentPage +
          "&num=" +
          this.enquiry_center_pagesize +
          "&status=0,1" +
          "&is_delete=0&sale_approval=1" +
          enquiry_num +
          belong +
          bidding_num +
          enquiry_user +
          enquiry_name +
          area
      ).then(res => {
        this.enquiry_list_center = res.data;
        this.enquiry_center_total = res.meta.pagination.total;
      });
    },
    get_enquiry_centres() {
      let enquiry_num = "",
        belong = "",
        bidding_num = "",
        enquiry_user = "",
        enquiry_name = "",
        area = "";
      if (this.enquiry_num !== "") {
        enquiry_num = "&enquiry_num=" + this.enquiry_num;
      }
      if (this.belong !== "") {
        belong = "&belong=" + this.belong;
      }
      if (this.bidding_num !== "") {
        // eslint-disable-next-line camelcase
        bidding_num = "&bidding_num=" + this.bidding_num;
      }
      if (this.enquiry_user !== "") {
        // eslint-disable-next-line camelcase
        enquiry_user = "&enquiry_user=" + this.enquiry_user;
      }
      if (this.enquiry_name !== "") {
        enquiry_name = "&enquiry_name=" + this.enquiry_name;
      }
      if (this.area !== "") {
        area = "&area=" + this.area;
      }
      this.$fetchs(
        "api/service/inquiry/enquiries?add_type=2&page=" +
          this.enquiry_center_currentPage +
          "&num=" +
          this.enquiry_center_pagesize +
          "&status=&sale_approval=2" +
          enquiry_num +
          belong +
          bidding_num +
          enquiry_user +
          enquiry_name +
          area
      ).then(res => {
        this.enquiry_list_centers = res.data;
        this.enquiry_center_totals = res.meta.pagination.total;
      });
    },
    recycleClose() {
      this.dialog_recycle = false;
    },
    // 打开回收站
    recycle() {
      this.currentPagerecycle = 1;
      if (this.showNum === 1) {
        this.dialog_recycle = true;
        this.$fetchs(
          "api/service/inquiry/enquiries?add_type=2&page=" +
            this.currentPagerecycle +
            "&num=10" +
            "&status=0" +
            "&is_del=1"
        ).then(res => {
          this.recycle_list = res.data;
          this.totalrecycle = res.meta.pagination.total;
        });
      } else if (this.showNum === 3) {
        this.dialog_recycle = true;
        this.$fetchs(
          "api/service/inquiry/enquiries?add_type=2&page=" +
            this.currentPagerecycle +
            "&num=10" +
            "&status=2" +
            "&is_del=1"
        ).then(res => {
          this.recycle_list = res.data;
          this.totalrecycle = res.meta.pagination.total;
        });
      }
    },
    recovery() {
      if (this.multiplerecycle.length == 1) {
        var query = {
          is_del: 1
        };
        this.$posts(
          "api/service/inquiry/enquiries/" + this.multiplerecycle[0].enquiry_id,
          this.encode(query)
        ).then(res => {
          this.$notify({
            title: "成功",
            message: "更新成功",
            type: "success"
          });
          this.recycle();
        });
      } else {
        this.$notify.error({
          title: "提示",
          message: "请选择明细"
        });
      }
    },
    recycle_Change(val) {
      if (val.length > 1) {
        this.$refs.multiplerecycle.clearSelection();
        let array = val.pop();
        this.$refs.multiplerecycle.toggleRowSelection(array);
        this.multiplerecycle = array;
      } else {
        this.multiplerecycle = val;
      }
    },
    biddingCurrentChangerecycle(val) {
      this.currentPagerecycle = val;
      if (this.showNum === 1) {
        this.dialog_recycle = true;
        this.$fetchs(
          "api/service/inquiry/enquiries?add_type=2&page=" +
            this.currentPagerecycle +
            "&num=10" +
            "&status=0" +
            "&is_del=1"
        ).then(res => {
          this.recycle_list = res.data;
          this.totalrecycle = res.meta.pagination.total;
        });
      } else if (this.showNum === 3) {
        this.dialog_recycle = true;
        this.$fetchs(
          "api/service/inquiry/enquiries?add_type=2&page=" +
            this.currentPagerecycle +
            "&num=10" +
            "&status=2" +
            "&is_del=1"
        ).then(res => {
          this.recycle_list = res.data;
          this.totalrecycle = res.meta.pagination.total;
        });
      }
    },
    //  推送询价单
    push_deadline(e, indexes, n, dom) {
      if (dom && dom.stopPropagation) {
        dom.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      if (dom.target.localName === "p") {
        if (n === 1) {
          let query = {
            enquiry_id: e
          };
          this.$posts(
            "api/service/inquiry/push/enquiries",
            this.encode(query)
          ).then(res => {
            this.get_enquiry_list();
            if (res.hasOwnProperty("msg")) {
              this.$message({
                message: res.msg,
                type: "success"
              });
            } else {
              this.$message.error(res.message);
            }
            document.getElementsByClassName("deadline_box")[
              indexes
            ].style.display = "none";
          });
        } else if (n === 2) {
          let query = {
            enquiry_id: e
          };
          this.$posts(
            "api/service/inquiry/quotes/message",
            this.encode(query)
          ).then(res => {
            this.get_enquiry_centre();
            this.$message({
              message: res.msg,
              type: "success"
            });
            document.getElementsByClassName("deadline_box")[
              indexes
            ].style.display = "none";
          });
        } else if (n === 3) {
          this.axios({
            method: "get",
            url: this.baseUrls + "api/service/inquiry/export?enquiry_id=" + e,
            responseType: "blob"
          })
            .then(response => {
              const content = response.data;
              const blob = new Blob([content]);
              const time = this.timestampToTime(new Date().getTime() / 1000);
              const fileName = time + "询价导出" + ".pdf";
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
            })
            .catch(error => {});
        }
      }
    },
    // 询价单删除
    del_deadline(e, indexes, n, dom) {
      if (dom && dom.stopPropagation) {
        dom.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      if (dom.target.localName === "p") {
        if (n === 1) {
          this.$dels("api/service/inquiry/enquiries/" + e).then(res => {
            this.get_enquiry_list();
            this.$message({
              message: res.msg,
              type: "success"
            });
            document.getElementsByClassName("deadline_box")[
              indexes
            ].style.display = "none";
          });
        } else if (n === 2) {
          this.$dels("api/service/inquiry/enquiries/" + e).then(res => {
            this.get_enquiry_centre();
            this.$message({
              message: res.msg,
              type: "success"
            });
            document.getElementsByClassName("deadline_box")[
              indexes
            ].style.display = "none";
          });
        } else if (n === 3) {
          this.$dels("api/service/inquiry/enquiries/" + e).then(res => {
            this.get_enquiry_finish();
            this.$message({
              message: res.msg,
              type: "success"
            });
            document.getElementsByClassName("deadline_box")[
              indexes
            ].style.display = "none";
          });
        } else if (n === 4) {
          this.$dels("api/service/inquiry/enquiries/" + e).then(res => {
            this.get_enquiry_centres();
            this.$message({
              message: res.msg,
              type: "success"
            });
            document.getElementsByClassName("deadline_box")[
              indexes
            ].style.display = "none";
          });
        }
      }
    },
    // 点击空白关闭删除
    close_del(e) {
      if (e.target.localName === "ul" || e.target.className === "enquiry") {
        let dom = document.getElementsByClassName("deadline_box");
        for (let i = 0; i < dom.length; i++) {
          dom[i].style.display = "none";
        }
      }
    },
    open_box(indexes, e) {
      if (e && e.stopPropagation) {
        e.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      var obj = document.getElementsByClassName("deadline_box");
      for (var i = 0; i < obj.length; i++) {
        obj[i].style.display = "none";
      }
      setTimeout(function() {
        document.getElementsByClassName("deadline_box")[indexes].style.display =
          "block";
      }, 100);
    },
    clickNum(row, e) {
      if (e && e.stopPropagation) {
        e.stopPropagation();
      } else {
        window.event.cancelBubble = true;
      }
      if (row.bidding_num != "" && row.bidding_num != null) {
        this.biddingflag = true;
        var list = {
          bidding_num: row.bidding_num,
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
              if (row.bidding_num == res.result.data[i].bidding_num) {
                this.tableData4 = res.result.data[i].bid_goods;
                this.bidding_name = res.result.data[i].bidding_name;
                this.bidding_time = res.result.data[i].bidding_time;
                this.delivery_date = res.result.data[i].delivery_date;
                this.bidding_phone = res.result.data[i].phone;
                this.delivery_address = res.result.data[i].delivery_address;
              }
            }
          } else {
          }
        });
      } else {
        if (this.showNum == 1) {
          this.$router.push("/offerInfo/" + row.enquiry_id);
        } else {
          this.$router.push(
            "/offerDetail/" + row.enquiry_id + "/" + this.showNum
          );
        }
      }
    },
    // 批量生成竞价标
    generate_bidding() {
      if (this.bidding_id_1.length === 0) {
        this.$notify.error({
          title: "错误",
          message: "请先选择竞价标"
        });
        return false;
      }
      let query = {
        bidding_id: this.bidding_id_1
      };
      this.$posts("api/service/inquiry/enquiries", this.encode(query)).then(
        res => {
          this.get_advantage_bidding();
          this.$message({
            message: res.msg,
            type: "success"
          });
        }
      );
    },
    // 批量标记竞价标
    bidding_mark() {
      if (this.bidding_id_2.length === 0) {
        this.$notify.error({
          title: "错误",
          message: "请先选择竞价标"
        });
        return false;
      }
      let query = {
        mark: 1,
        bidding_id: this.bidding_id_2
      };
      this.$patchs("api/service/inquiry/biddings", this.encode(query)).then(
        res => {
          this.get_bidding_list(); // 获取竞价标列表数据
          this.get_advantage_bidding(); // 优势竞价标列表
          this.$message({
            message: res.msg,
            type: "success"
          });
        }
      );
    },
    check(row) {
      let query = {
        mark: 1,
        bidding_id: row.bidding_id
      };
      this.$patchs("api/service/inquiry/biddings", this.encode(query)).then(
        res => {
          this.get_bidding_list(); // 获取竞价标列表数据
          this.get_advantage_bidding(); // 优势竞价标列表
          this.$message({
            message: res.msg,
            type: "success"
          });
        }
      );
    },
    remove(row) {
      let query = {
        mark: 0,
        bidding_id: row.bidding_id
      };
      this.$patchs("api/service/inquiry/biddings", this.encode(query)).then(
        res => {
          this.get_bidding_list(); // 获取竞价标列表数据
          this.get_advantage_bidding(); // 优势竞价标列表
          this.$message({
            message: res.msg,
            type: "success"
          });
        }
      );
    },
    pidding_Change(val) {
      this.bidding_id_2 = [];
      if (Array.isArray(val) && val.length !== 0) {
        val.forEach(item => {
          this.bidding_id_2.push(item.bidding_id);
        });
      }
    },
    // 批量取消采购优势标
    cancel() {
      if (this.bidding_id_1.length === 0) {
        this.$notify.error({
          title: "错误",
          message: "请先选择竞价标"
        });
        return false;
      }
      let query = {
        mark: 0,
        bidding_id: this.bidding_id_1
      };
      this.$patchs("api/service/inquiry/biddings", this.encode(query)).then(
        res => {
          this.get_bidding_list(); // 获取竞价标列表数据
          this.get_advantage_bidding(); // 优势竞价标列表
          this.$message({
            message: res.msg,
            type: "success"
          });
        }
      );
    },
    handleSelectionChange(val) {
      this.bidding_id_1 = [];
      if (Array.isArray(val) && val.length !== 0) {
        val.forEach(item => {
          this.bidding_id_1.push(item.bidding_id);
        });
      }
    },
    // 优势标文件上传
    upload() {
      let that = this;
      let fs = document.getElementById("up_input");
      fs.click();
      fs.onchange = function() {
        let param = new FormData();
        param.append("file", fs.files[0]);
        let query = {
          bidding: param
        };
        that
          .$posts("api/service/inquiry/biddings/improt", that.encode(query))
          .then(res => {
            that.$notify({
              title: "成功",
              message: res.msg,
              type: "success"
            });
          });
      };
    },
    // 询价单列表
    get_enquiry_list() {
      let enquiry_num = "",
        belong = "",
        bidding_num = "",
        enquiry_user = "",
        enquiry_name = "",
        area = "";
      if (this.enquiry_num !== "") {
        enquiry_num = "&enquiry_num=" + this.enquiry_num;
      }
      if (this.belong !== "") {
        belong = "&belong=" + this.belong;
      }
      if (this.bidding_num !== "") {
        // eslint-disable-next-line camelcase
        bidding_num = "&bidding_num=" + this.bidding_num;
      }
      if (this.enquiry_user !== "") {
        // eslint-disable-next-line camelcase
        enquiry_user = "&enquiry_user=" + this.enquiry_user;
      }
      if (this.enquiry_name !== "") {
        enquiry_name = "&enquiry_name=" + this.enquiry_name;
      }
      if (this.area !== "") {
        area = "&area=" + this.area;
      }
      this.$fetchs(
        "api/service/inquiry/enquiries?add_type=2&page=" +
          this.enquiry_currentPage +
          "&num=" +
          this.enquiry_pagesize +
          "&is_delete=0&sale_approval=0&status=" +
          enquiry_num +
          belong +
          bidding_num +
          enquiry_user +
          enquiry_name +
          area
      ).then(res => {
        this.enquiry_list = res.data;
        this.enquiry_total = res.meta.pagination.total;
      });
    },
    // 重置过滤
    bidding_reset() {
      this.model = "";
      this.brand = "";
      this.cate_name = "";
      this.product_name = "";
      this.keywords = "";
      this.area = "";
      for (let i = 0; i < this.button_list2.length; i++) {
        this.button_list2[i].flag = false;
      }
      this.button_list2[0].flag = true;
      this.bidding_search();
    },
    bidding_reset2() {
      this.enquiry_num = "";
      this.belong = "";
      this.bidding_num = "";
      this.enquiry_user = "";
      this.enquiry_name = "";
      this.area = "";
      for (let i = 0; i < this.button_list2.length; i++) {
        this.button_list2[i].flag = false;
      }
      this.button_list2[0].flag = true;
      for (let i = 0; i < this.button_list1.length; i++) {
        this.button_list1[i].flag = false;
      }
      this.button_list1[0].flag = true;
      this.bidding_search2();
    },
    // 竞价俩表过滤
    bidding_search() {
      // eslint-disable-next-line one-var,no-unused-vars,camelcase
      let model = "",
        brand = "",
        cate_name = "",
        product_name = "",
        keywords = "",
        area = "";
      if (this.model !== "") {
        model = "&model=" + this.model;
      }
      if (this.brand !== "") {
        brand = "&brand=" + this.brand;
      }
      if (this.cate_name !== "") {
        // eslint-disable-next-line camelcase
        cate_name = "&cate_name=" + this.cate_name;
      }
      if (this.product_name !== "") {
        // eslint-disable-next-line camelcase
        product_name = "&product_name=" + this.product_name;
      }
      if (this.keywords !== "") {
        keywords = "&keywords=" + this.keywords;
      }
      if (this.area !== "") {
        area = "&area=" + this.area;
      }
      this.$fetchs(
        "api/service/inquiry/biddings?mark=0" +
          area +
          model +
          brand +
          // eslint-disable-next-line camelcase
          cate_name +
          // eslint-disable-next-line camelcase
          product_name +
          keywords
      ).then(data => {
        this.drawer_bidding = false;
        this.tableData1 = data.data;
        if (data.hasOwnProperty("meta")) {
          this.total1 = data.meta.pagination.total;
        }
      });
    },
    bidding_search2() {
      if (this.showNum === 1) {
        this.enquiry_currentPage = 1;
        this.get_enquiry_list(); // 获取询价单列表
      } else if (this.showNum === 2) {
        this.enquiry_center_currentPage = 1;
        this.get_enquiry_centre(); // 获取询价中
      } else if (this.showNum === 3) {
        this.enquiry_finish_currentPage = 1;
        this.get_enquiry_finish(); // 获取询价结束
      } else if (this.showNum === 4) {
        this.enquiry_finish_currentPage = 1;
        this.get_enquiry_centres(); // 获取询价结束
      }
      this.drawer = false;
    },
    handleClose() {
      this.drawer_bidding = false;
    },
    enquiry_hand() {
      this.drawer = false;
    },
    biddingSizeChange1() {},
    async biddingCurrentChange1(val) {
      let data = await this.$fetchs(
        "api/service/inquiry/biddings?mark=0&page=" + val + "&num=20"
      ).catch(err => {});
      this.tableData1 = data.data;
      if (data.hasOwnProperty("meta")) {
        this.total1 = data.meta.pagination.total;
      }
    },
    biddingSizeChange2() {},
    async biddingCurrentChange2(val) {
      let data = await this.$fetchs(
        "api/service/inquiry/biddings?mark=1&page=" +
          val +
          "&num=20&sort=advantage_date"
      ).catch(err => {});
      this.tableData2 = data.data;
      if (data.hasOwnProperty("meta")) {
        this.total2 = data.meta.pagination.total;
      }
    },
    // 时间处理
    time(e) {
      if (e !== "" && e !== null && e !== undefined) {
        return this.timestampToTime2(e);
      }
    },
    // 时间处理
    time2(e) {
      var now = parseInt(new Date().getTime() / 1000)
      if (e !== "" && e !== null && e !== undefined) {
        if(e >= now){
          return this.timestampToTime2(e);
        }else{
          var time = (now - e)
          var dd = Math.floor(time / 60 / 60 / 24);
          var hh = Math.floor((time / 60 / 60) % 24);
          return '已过期 ' + dd + '天' + hh + '时'
        }
      }
    },
    times(e) {
      var now = parseInt(new Date().getTime() / 1000);
      if(e >= now){
        var between = e * 1 - now * 1;
        if (between > 0 && between < 3600 * 24) {
          return "red";
        } else {
          return "";
        }
      }else{
        return 'passed'
      }
    },
    async get_bidding_list() {
      // 竞价标列表
      let data = await this.$fetchs(
        "api/service/inquiry/biddings?mark=0"
      ).catch(err => {});
      this.tableData1 = data.data;
      if (data.hasOwnProperty("meta")) {
        this.total1 = data.meta.pagination.total;
      }
    },
    async get_advantage_bidding() {
      // 优势竞价标列表
      let data = await this.$fetchs(
        "api/service/inquiry/biddings?mark=1&sort=advantage_date"
      ).catch(err => {});
      this.tableData2 = data.data;
      if (data.hasOwnProperty("meta")) {
        this.total2 = data.meta.pagination.total;
      }
    },
    addNew() {
      this.$router.push("/offerNew");
      // this.$router.push('/offerDetail')
    },
    point(row, idx) {
      let dom = document.getElementsByClassName("deadline_box");
      for (let i = 0; i < dom.length; i++) {
        dom[i].style.display = "none";
      }
      for (var i = 0; i < this.menu.length; i++) {
        this.menu[i].flag = false;
      }
      row.flag = true;
      this.showNum = idx + 1;
    },
    button_for(row, index) {
      for (let i = 0; i < this.button_list1.length; i++) {
        this.button_list1[i].flag = false;
      }
      row.flag = true;
      if (index === 0) {
        this.belong = "";
      } else {
        this.belong = index;
      }
    },
    button_for2(row, index) {
      for (let i = 0; i < this.button_list2.length; i++) {
        this.button_list2[i].flag = false;
      }
      row.flag = true;
      if (index === 0) {
        this.area = "";
      } else {
        this.area = index;
      }
    },
    handleSizeChange_enquiry(val) {
      this.enquiry_pagesize = val;
      this.get_enquiry_list();
    },
    // 询价单分页
    handleCurrentChange_enquiry(val) {
      this.enquiry_currentPage = val;
      this.get_enquiry_list();
    },
    enquiry_center_SizeChange(val) {
      this.enquiry_center_pagesize = val;
      this.get_enquiry_centre();
    },
    enquiry_center_SizeChanges() {
      this.enquiry_center_pagesizes = val;
      this.get_enquiry_centre();
    },
    // 询价中分页
    enquiry_center_Change(val) {
      this.enquiry_center_currentPage = val;
      this.get_enquiry_centres();
    },
    enquiry_center_Changes(val) {
      this.enquiry_center_currentPages = val;
      this.get_enquiry_centres();
    },
    // 添加询价商品输入框切换
    tab_add() {
      if (this.add_flag) {
        this.add_flag = false;
      } else {
        this.add_flag = true;
      }
    },
    // 申合信品类
    handleChange() {},
    active_text(e) {
      if (e === 1 || e === 0) {
        return "Low";
      } else if (e === 2) {
        return "Middle";
      } else if (e === 3) {
        return "High";
      }
    },
    active_tab(e) {
      if (e === 1 || e === 0) {
        return "active_low";
      } else if (e === 2) {
        return "active_middle";
      } else if (e === 3) {
        return "active_high";
      }
    }
  },
  computed: {
    bodyHeight() {
      return this.$store.state.bodyHeight;
    },
    baseUrl() {
      return this.$store.state.baseUrl;
    },
    baseUrls() {
      return this.$store.state.baseUrls;
    },
    vuex() {
      return this.$store.state.custom;
    }
  }
};
</script>

<style lang="less" scoped>
.user_name {
  display: inline-block;
  width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  height: 16px;
  line-height: 16px;
  vertical-align: text-bottom;
}

.info_border {
  color: #606266;
  border: 1px solid #606266;
  border-radius: 12.5px;
  height: 25px;
  line-height: 24px;
  display: inline-block;
  padding: 0px 10px;
  vertical-align: middle;
}

.primary_border {
  color: #2585eb;
  border: 1px solid #2585eb;
  border-radius: 12.5px;
  height: 25px;
  line-height: 24px;
  display: inline-block;
  padding: 0px 10px;
  vertical-align: middle;
}

.warning_border {
  color: #f67d2c;
  border: 1px solid #f67d2c;
  border-radius: 12.5px;
  height: 25px;
  line-height: 24px;
  display: inline-block;
  padding: 0px 10px;
  vertical-align: middle;
}

.success_border {
  color: #45c090;
  border: 1px solid #45c090;
  border-radius: 12.5px;
  height: 25px;
  line-height: 24px;
  display: inline-block;
  padding: 0px 10px;
  vertical-align: middle;
}

.danger_border {
  color: #eb1f1f;
  border: 1px solid #eb1f1f;
  border-radius: 12.5px;
  height: 25px;
  line-height: 24px;
  display: inline-block;
  padding: 0px 10px;
  vertical-align: middle;
}
// 回收站遮罩
.dialog_shade {
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  background: #000;
  opacity: 0.5;
  z-index: 2020;
}
/*回收站弹窗*/
.dialog {
  z-index: 2021;
  position: fixed;
  width: 600px;
  height: 485px;
  left: 50%;
  top: 50%;
  transform: translate(-50%;-50%);
  line-height: 20px;
  border-radius: 3px;
  background: #fff;
  color: rgba(16, 16, 16, 1);
  font-size: 14px;
  box-shadow: 0px 19px 38px 0px rgba(0, 0, 0, 0.17);
  font-family: Roboto;
  padding: 15px 20px;

  h3 {
    font-weight: 400;
    color: rgba(16, 16, 16, 1);
    font-size: 18px;
    text-align: left;
    font-family: SourceHanSansSC-regular;
  }

  p {
    color: rgba(140, 140, 140, 1);
    font-size: 12px;
    text-align: left;
    font-family: SourceHanSansSC-regular;
    margin-top: 8px;
  }

  ul {
    li {
      span:nth-child(1) {
        float: left;
        width: 200px;
        margin-right: 10px;
        overflow: hidden; //超出的文本隐藏
        text-overflow: ellipsis; //溢出用省略号显示
        white-space: nowrap; //溢出不换行
      }

      span:nth-child(2) {
        float: right;
        width: 100px;
        margin-right: 10px;
        overflow: hidden; //超出的文本隐藏
        text-overflow: ellipsis; //溢出用省略号显示
        white-space: nowrap; //溢出不换行
      }

      span:nth-child(3) {
        float: right;
        width: 150px;
        margin-right: 10px;
        overflow: hidden; //超出的文本隐藏
        text-overflow: ellipsis; //溢出用省略号显示
        white-space: nowrap; //溢出不换行
      }

      input:nth-child(2) {
        float: right;
      }
    }
  }

  .button {
  }
}

.checkbox[disabled="disabled"] {
  background: #f2f6fc;
  color: #d6dae1;
  cursor: not-allowed;
}

.checkbox {
  width: 16px;
  height: 16px;
  margin-top: 3px;
  background-color: #fff;
  border: 1px solid #c9c9c9;
  border-radius: 50%;
  color: #fff;
  text-align: center;
  line-height: 15px;
  -webkit-appearance: none;
  -moz-appearance: none;
  -ms-appearance: none;
  -o-appearance: none;
  appearance: none;
  outline: none;
  float: right;
}

.checkbox:hover {
  border-color: #43adea;
}

.checkbox:checked {
  color: #fff;
  background-color: rgb(41, 141, 248);
  border: 1px solid rgb(41, 141, 248);
}

.checkbox:after {
  content: "✔";
}

.recycle_list {
  margin-top: 27px;
  height: 320px;
  overflow-y: auto;

  li {
    list-style: none;
    color: rgba(16, 16, 16, 1);
    font-size: 12px;
    text-align: left;
    font-family: SourceHanSansSC-regular;
    margin-bottom: 8px;

    span:nth-child(1) {
      margin-right: 160px;
    }

    span:nth-child(2) {
      margin-right: 13px;
    }

    span:nth-child(3) {
      margin-right: 13px;
    }

    .color {
      color: rgba(145, 145, 145, 1);
      font-size: 12px;
      text-align: left;
      font-family: SourceHanSansSC-regular;
    }
  }
}

.active_high {
  display: inline-block;
  width: 50px;
  height: 18px;
  line-height: 18px;
  border-radius: 2px;
  background-color: rgba(255, 58, 48, 1);
  color: rgba(255, 255, 255, 1);
  font-size: 12px;
  text-align: center;
  font-family: Roboto;
}

.active_middle {
  display: inline-block;
  width: 50px;
  height: 18px;
  line-height: 18px;
  border-radius: 2px;
  background-color: rgba(255, 149, 2, 1);
  color: rgba(255, 255, 255, 1);
  font-size: 12px;
  text-align: center;
  font-family: Roboto;
}

.active_low {
  display: inline-block;
  width: 50px;
  height: 18px;
  line-height: 17px;
  border-radius: 2px;
  background-color: #5ac8fa;
  color: rgba(255, 255, 255, 1);
  font-size: 12px;
  text-align: center;
  font-family: Roboto;
}

.bidding {
  position: relative;

  .paging_bidding {
    width: 100%;
    right: 0;
    bottom: 2px;
    position: absolute;
  }
}

@keyframes jelly {
  0%,
  100% {
    transform: scale(1, 1);
  }

  25%,
  75% {
    transform: scale(0.9, 1.1);
  }

  50% {
    transform: scale(1.1, 0.9);
  }
}

/*抽屉样式*/
.drawer {
  position: relative;
  p {
    color: rgba(16, 16, 16, 1);
    font-size: 12px;
    text-align: left;
    font-family: SourceHanSansSC-regular;
    margin: 20px 0 10px 0;
  }

  .button {
    width: 60px;
    height: 30px;
    border-radius: 4px;
    background-color: rgba(229, 229, 234, 1);
    color: rgba(16, 16, 16, 1);
    font-size: 14px;
    text-align: center;
    font-family: Microsoft Yahei;
    border: 1px solid rgba(255, 255, 255, 0);
    outline: none;
    margin-right: 13px;
    margin-top: 5px;
  }

  .button:hover {
    cursor: pointer;
    animation: jelly 0.5s;
  }

  .active_button {
    background-color: rgba(255, 149, 2, 1);
    color: #fff;
  }

  .el-select {
    margin-top: 0px;
    width: 100%;
  }

  .el-input {
    margin-top: 0px;
  }

  .bottom {
    position: absolute;
    bottom: 35px;
    right: 17px;

    button {
      width: 95px;
      height: 40px;
      line-height: 20px;
      border-radius: 4px 4px 4px 4px;
      background-color: rgba(230, 241, 252, 1);
      text-align: center;
      border: 1px solid rgba(163, 208, 253, 1);
      color: #007aff;
      outline: none;
    }

    button:nth-child(1) {
      margin-right: 16px;
    }
  }
}

/*新建询价单弹窗*/
.inquiry_list {
  padding-left: 30px;

  .inquiry_head {
    > div {
      width: 406px;
      height: 170px;

      .text_style {
        color: rgba(16, 16, 16, 1);
        font-size: 14px;
        text-align: left;
        font-family: "SourceHanSansSC-regular";
      }

      .text_top {
        margin-top: 16px;
      }

      .hint {
        font-size: 12px;
        color: #c7c7cc;
        margin-left: 15px;
      }

      .text_top2 {
        margin-top: 32px;
      }

      .inquiry_bottom {
        > div {
          float: left;
        }

        > div:nth-child(2) {
          margin-left: 140px;
        }
      }
    }

    .box {
      float: left;
    }

    .center {
      .center_box {
        float: left;
      }

      .examine {
        color: #c7c7cc;
        font-size: 12px;
        margin-top: 32px;
      }

      .center_style {
        margin-top: 32px;
        color: rgba(16, 16, 16, 1);
        font-size: 14px;
        text-align: left;
        font-family: SourceHanSansSC-regular;
      }
    }

    .box_right {
      .title {
        .left {
          color: rgba(16, 16, 16, 1);
          font-size: 14px;
          text-align: left;
          font-family: SourceHanSansSC-regular;
        }

        .right {
          margin-left: 10px;
          color: #c7c7cc;
        }
      }

      .middle {
        margin-top: 18px;
        font-size: 14px;

        span:nth-child(1) {
          color: #007aff;
          margin-left: 13px;
        }
      }

      .bottom {
        margin-top: 32px;

        > div {
          float: left;
        }

        .left {
          color: rgba(16, 16, 16, 1);
          font-size: 14px;
          text-align: left;
          font-family: SourceHanSansSC-regular;
        }

        .right {
          color: rgba(16, 16, 16, 1);
          font-size: 14px;
          text-align: left;
          font-family: SourceHanSansSC-regular;
          margin-left: 242px;
        }
      }
    }
  }

  h4 {
    font-weight: normal;
    color: rgba(16, 16, 16, 1);
    font-size: 18px;
    text-align: left;
    font-family: SourceHanSansSC-regular;
  }

  .inquiry_title {
    margin-top: 22px;

    li {
      list-style: none;
      float: left;
      color: rgba(144, 147, 153, 1);
      font-size: 14px;
      text-align: left;
      font-family: Helvetica-regular;
      margin-left: 15px;
    }

    li:nth-child(2) {
      margin-left: 295px;
    }

    li:nth-child(3) {
      margin-left: 53px;
    }

    li:nth-child(4) {
      margin-left: 35px;
    }

    li:nth-child(12) {
      margin-left: 38px;
    }
  }

  .inquiry_add_commodity {
    margin-top: 26px;
    width: 100%;
    height: 40px;
    line-height: 40px;
    background-color: #e6f1fb;
    position: relative;
    cursor: pointer;

    span:nth-child(1) {
      display: inline-block;
      width: 28px;
      height: 28px;
      background: url("/static/img/offerList_add.png") no-repeat;
      position: absolute;
      top: 50%;
      left: 19px;
      transform: translate(0, -50%);
    }

    span:nth-child(2) {
      position: absolute;
      top: 50%;
      left: 53px;
      transform: translate(0, -50%);
      color: rgba(36, 138, 247, 1);
      font-size: 16px;
      text-align: left;
      font-family: SourceHanSansSC-regular;
    }
  }

  .inquiry_edit_commodity {
    margin-top: 26px;
    width: 100%;
    height: 40px;
    line-height: 40px;
    background-color: #e6f1fb;
    position: relative;

    .el-input {
      margin-left: 19px;
    }

    .edit_img {
      position: absolute;
      top: 65%;
      left: 277px;
      transform: translate(0, -50%);

      span:nth-child(1) {
        width: 22px;
        height: 22px;
        display: inline-block;
        background: url("/static/img/16过滤.png");
      }

      span:nth-child(2) {
        display: inline-block;
        width: 1px;
        height: 18px;
        border: 1px solid rgba(187, 187, 187, 0.65);
      }

      span:nth-child(3) {
        width: 22px;
        height: 22px;
        display: inline-block;
        background: url("/static/img/走势.png");
      }
    }

    .confirm {
      border: none;
      width: 80px;
      height: 30px;
      border-radius: 34px;
      background-color: rgba(0, 122, 255, 1);
      color: rgba(255, 255, 255, 1);
      font-size: 14px;
      text-align: center;
      font-family: Microsoft Yahei;
      border: 1px solid rgba(187, 187, 187, 1);
      outline: none;
    }

    .cancel {
      width: 78px;
      height: 30px;
      border-radius: 34px;
      background-color: rgba(255, 255, 255, 0);
      color: rgba(0, 122, 255, 1);
      font-size: 14px;
      text-align: center;
      font-family: Microsoft Yahei;
      border: 1px solid rgba(0, 122, 255, 1);
    }
  }
}

.offerList {
  padding: 10px;
  box-sizing: border-box;
  background: #f5f5f5;

  .head {
    overflow: hidden;
    position: relative;
    height: 32px;
    .head_tab {
      width: 600px;
      position: absolute;
      left: 50%;
      transform: translate(-50%, 0);
    }
    .head_left {
      float: left;
      color: #007aff;
      font-size: 16px;
      font-family: "SourceHanSansSC-regular";
      cursor: pointer;

      div {
        float: left;
        span{
          font-size: 12px;
        }
        .sign {
          vertical-align: sub;
          font-weight: 700;
          font-size: 26px;
        }
      }

      .push {
        margin-left: 28px;
      }
    }

    .head_right {
      float: right;
      color: #007aff;
      font-size: 16px;
      font-family: "SourceHanSansSC-regular";

      div {
        float: left;

        .sign {
          vertical-align: sub;
          font-weight: 700;
          font-size: 26px;
        }

        .pull {
          margin-top: 8px;
          margin-right: 28px;
        }
      }

      .filtration {
        margin-right: 26px;
        cursor: pointer;
        span{
          font-size: 12px;
        }
        .sign {
          vertical-align: sub;
          font-weight: 700;
          font-size: 26px;
        }
      }

      .push {
        margin-left: 28px;
      }
    }

    .part {
      line-height: 30px;
      border-bottom: 1px solid #eaeaea;
      display: inline-block;
      padding: 0 20px;
      cursor: pointer;
      position: relative;
      font-size: 14px;

      span {
        position: absolute;
        top: 0;
        right: -5px;
        display: block;
        width: 20px;
        height: 20px;
        line-height: 20px;
        text-align: center;
        border-radius: 50%;
        background: #ff7171;
        color: white;
      }
    }

    .active {
      color: #ff9502;
      border-bottom: 2px solid #ff9502;
    }
  }

  .main {
    width: 100%;
    margin-top: 5px;
    position: relative;

    .bidding {
      padding: 5px;

      p {
        font-size: 14px;
        line-height: 30px;
      }
      .titles {
        padding-left: 55px;
      }
      .buts {
        padding-left: 55px;
      }
    }

    .enquiry {
      padding-top: 10px;
      width: 100%;
      overflow-y: auto;

      ul {
        display: flex;
        display: -webkit-flex; /* Safari */
        flex-wrap: wrap;
        justify-content: space-between;
        flex-direction: row;

        li {
          list-style: none;
          width: 258px;
          height: 162px;
          background-color: #fff;
          margin-bottom: 26px;
          line-height: 20px;
          color: #919191;
          font-size: 12px;
          text-align: left;
          box-shadow: 0 2px 6px 0 rgba(0, 0, 0, 0.15);
          transition: box-shadow 0.3s ease-in-out;
          font-family: "Roboto";
          padding: 10px 10px 0 10px;
          border-radius: 4px;
          p {
            height: 20px;
            line-height: 20px;
          }
          .urgency {
            height: 20px;
            line-height: 20px;
          }

          .title {
            font-size: 14px;
            color: #101010;
            font-family: "SourceHanSansSC-regular";
            font-weight: 700;
            overflow: hidden;

            span:nth-child(1) {
              display: inline-block;
              width: 180px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              float: left;
            }

            span:nth-child(2) {
              float: right;
              color: #c7c7cc;
              font-size: 12px;
              cursor: pointer;
            }
          }

          .serial {
            margin-top: 20px;

            a {
              color: #007aff;
              text-decoration: underline;
            }
          }

          .deadline {
            position: relative;
            .red {
              color: red;
              font-weight: bolder;
            }
            .passed{
              color: black;
              font-weight: bolder;
            }
            span:nth-child(4) {
              float: right;
              font-size: 20px;
              font-weight: 700;
              cursor: pointer;
              margin-right: 10px;
            }

            .deadline_box {
              position: absolute;
              top: 0;
              right: 58px;
              display: inline-block;
              background: #fff;
              width: 170px;
              line-height: 20px;
              display: none;
              color: #888;
              cursor: pointer;
              padding: 20px 0;
              box-shadow: 0 19px 36px 0 rgba(0, 0, 0, 0.17);
              .hr {
                width: 100%;
                height: 1px;
                margin-top: 15px;
                margin-bottom: 15px;
                background-color: #aeaeae;
              }
              p {
                padding: 0 15px;
                height: 30px;
                line-height: 30px;
              }
              p:hover {
                background-color: rgba(97, 96, 96, 0.17);
              }
            }
          }
        }
        >.passed{
          border:1px solid #999;
        }
        li:hover {
          box-shadow: 0 19px 38px 0 rgba(0, 0, 0, 0.17);
        }

        i {
          width: 258px;
        }
      }

      ul::after {
        content: "";
        flex: auto;
      }
    }

    .pagings {
      width: 100%;
      position: absolute;
      bottom: 0px;

      .left {
        float: left;
        cursor: pointer;
        margin-top: 10px;
      }

      .item {
        margin-right: 5px;

        i {
          font-size: 20px;
          color: #007aff;
        }
      }

      .recycle {
        color: #007aff;
        font-size: 16px;
        // vertical-align: sub;
      }
    }
  }
}

.enquiry_center {
  height: 190px !important;
}
.offerList {
  .darkBox {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 9;
  }
  .whole_box {
    top: -5px;
    right: 0;
    z-index: 33;
  }
}
.darkBoxs {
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
          font-size: 14px;
          color: #888;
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
</style>
<style>
.el-drawer .el-drawer__header > :first-child {
  font-size: 18px;
  color: #101010;
}

.bidding .el-pagination {
  margin-right: 20px;
}
.offerList .el-table th {
  background: #f5f5f5;
}
.offerList .el-table td {
  border-bottom: none;
  background: #f5f5f5;
}
.offerList .el-pagination button {
  background: #f5f5f5;
}
.offerList .el-pager li {
  background: #f5f5f5;
}
.offerList .el-pagination .el-select .el-input .el-input__inner {
  background: #f5f5f5;
}
.offerList .el-pagination__editor.el-input .el-input__inner {
  background: #f5f5f5;
}
.offerList .dialog td {
  border-bottom: none;
  background: #fff;
}
.offerList .dialog .el-pagination button {
  background: #fff;
}
.offerList .dialog .el-pager li {
  background: #fff;
}
.offerList .dialog .el-pagination .el-select .el-input .el-input__inner {
  background: #fff;
}
.offerList .dialog .el-pagination__editor.el-input .el-input__inner {
  background: #fff;
}
</style>
