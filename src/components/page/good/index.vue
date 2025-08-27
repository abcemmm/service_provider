<template>
    <div class="advancedSearch main-back" @click="hide" v-if="showflag">
        <!-- <span>类别：</span>
        <el-input
          size="mini"
          v-model="vuex.goodType"
          class="width120"
          @focus="cateflag = true"
          placeholder="选择分类"
        ></el-input>
        <span>品牌：</span>
        <el-input
          size="mini"
          v-model="vuex.goodBrand"
          class="width120"
          @keyup.native="find($event)"
          @keydown.up.native="selectUp"
          @keydown.down.native="selectDown"
        ></el-input>
        <span>关键字：</span>
        <el-input
          size="mini"
          v-model="vuex.goodWord"
          class="width120"
        ></el-input>
        <span>SKU：</span>
        <el-input
          size="mini"
          v-model="vuex.goodSku"
          class="width120"
        ></el-input>

        <el-button
          size="mini"
          type="primary"
          icon="el-icon-search"
          @click="search"
          >查询</el-button
    >-->

        <div class="whole_head shadow">
            <!-- <div class="whole_head_button" @click="mores">
                <i class="el-icon-download"></i>
                <el-button size="mini" type="text">批量操作</el-button>
            </div> -->

            <div class="whole_head_button" @click="reset">
                <svg class="icon" aria-hidden="true">
                    <use xlink:href="#icon-shuaxin" />
                </svg>
				
                刷新
            </div>
			<!-- 参数 goods_type 1为申合信商品2为自建商品 -->
			<el-checkbox v-model="goodstypechecked" @change='getGoodslist'>自建商品</el-checkbox>
            <!-- <i class="el-icon-question reset"></i> -->
            <!-- <i class="el-icon-refresh reset" @click="reset"></i> -->

            <div class="filtration" @click="handleClose">
                <i></i>
                <a href="javascript:">{{ filtration }}</a>
            </div>
        </div>
        <!-- 弹窗 -->
        <div class="whole_box" v-bind:style="'height:' + (bodyHeight - 140) + 'px'" v-if="box_flag">
            <div class="box_title">
                <span>过滤</span>
                <i class="el-icon-close box_bj" @click="box_flag = false"></i>
            </div>
            <div style="clear: both;"></div>
            <div class="box_conter" v-bind:style="'height:' + (bodyHeight - 230) + 'px'">
                <!-- <div style="position:relative">
                    <p>供应商</p>
                    <el-input size="mini" style="width: 100%;" clearable v-model="vuex.supplier_name"
                        placeholder="检索供应商" @keyup.native="finds($event)"></el-input>

                    <div class="supplierList" v-if="supplierFlag">
                        <ul>
                            <li v-for="(item, index) in returnSupplier" :key="index" @click="pointSupplier(item)">
                                {{ item.full_name }}</li>
                        </ul>
                    </div>
                </div> -->
                <div>
                    <p>类别</p>
                    <el-input size="mini" v-model="vuex.goodType" style="width: 100%;" clearable
                        @focus="cateflag = true" placeholder="选择分类"></el-input>
                </div>
                <div style="position:relative">
                    <p>品牌</p>
                    <el-input size="mini" v-model="vuex.goodBrand" style="width: 100%;" clearable
                        @keyup.native="find($event)" @keydown.up.native="selectUp" @keydown.down.native="selectDown">
                    </el-input>
                    <div class="brandlist" v-if="listFlag" @mousemove="enter" @mouseout="out">
                        <ul>
                            <li v-for="(item, index) in returnBrand" :key="item.index" @click="pointBrand(item)"
                                :class="index == now ? 'active' : ''">{{ item.brand_name }}</li>
                        </ul>
                    </div>
                </div>
                <div>
                    <p>关键字</p>
                    <el-input size="mini" v-model="vuex.goodWord" style="width: 100%;" clearable></el-input>
                </div>
                <div>
                    <p>SKU</p>
                    <el-input size="mini" v-model="vuex.goodSku" style="width: 100%;" clearable></el-input>
                </div>
                <!-- <div>
                    <p>操作员</p>
                    <el-select v-model="vuex.operator" placeholder="操作员" size="mini" style="width: 100%;" clearable>
                        <el-option label="操作员不限" value=" "></el-option>
                        <el-option v-for="item in person0" :key="item.admin_id" :label="item.username"
                            :value="item.admin_id"></el-option>
                    </el-select>
                </div>
                <div>
                    <p>预警数</p>
                    <el-input size="mini" style="width: 100%;" clearable v-model="vuex.warn"></el-input>
                </div>
                <div>
                    <p>停售状态</p>
                    <el-select size="mini" style="width: 100%;" clearable v-model="vuex.saleType" placeholder="选择停售状态">
                        <el-option label="停售状态不限" value=" "></el-option>
                        <el-option label="停售" value="2"></el-option>
                        <el-option label="在售" value="1"></el-option>
                    </el-select>
                </div> -->
                <!-- <div>
                    <p>进价</p>
                    <el-select size="mini" style="width: 100%;" clearable v-model="vuex.price0" placeholder="选择进价">
                        <el-option label="进价不限" value=" "></el-option>
                        <el-option label="进价为0" value="1"></el-option>
                        <el-option label="进价不为0" value="2"></el-option>
                    </el-select>
                </div>
                <div>
                    <p>售价</p>
                    <el-select size="mini" style="width: 100%;" clearable v-model="vuex.shop_price" placeholder="选择售价">
                        <el-option label="售价不限" value="1"></el-option>
                        <el-option label="售价为0" value="0"></el-option>
                    </el-select>
                </div>
                <div>
                    <p>参数</p>
                    <el-select size="mini" style="width: 100%;" clearable v-model="vuex.noPac" placeholder="选择参数">
                        <el-option label="参数不限" value=" "></el-option>
                        <el-option label="无参数" value="1"></el-option>
                        <el-option label="有参数" value="2"></el-option>
                    </el-select>
                </div>
                <div>
                    <p>型号</p>
                    <el-select size="mini" style="width: 100%;" clearable v-model="vuex.is_model" placeholder="选择型号">
                        <el-option label="型号不限" value=" "></el-option>
                        <el-option label="无型号" value="1"></el-option>
                        <el-option label="有型号" value="2"></el-option>
                    </el-select>
                </div>
                <div style="padding: 15px 0 5px 0;">
                    <el-checkbox v-model="vuex.noMainPic"></el-checkbox>
                    <span style="width:90px;display:inline-block">无主图</span>
                    <el-checkbox v-model="vuex.noPic"></el-checkbox>
                    <span style="width:90px;display:inline-block">无详图</span>
                    <el-checkbox v-model="vuex.isHead"></el-checkbox>
                    <span style="width:90px;display:inline-block">本公司商品</span>
                    <el-checkbox v-model="vuex.stock"></el-checkbox>
                    <span style="width:90px;display:inline-block">有库存</span>
                    <el-checkbox v-model="vuex.is_effective"></el-checkbox>
                    <span style="width:90px;display:inline-block">有效商品</span>
                    <el-checkbox v-model="vuex.is_stop_produce"></el-checkbox>
                    <span style="width:90px;display:inline-block">停产商品</span>
                    <el-checkbox v-model="vuex.claim_date"></el-checkbox>
                    <span style="width:90px;display:inline-block">认领商品</span>
                </div>
                <div>
                    <p>所属公司</p>
                    <el-select size="mini" style="width: 100%;" clearable v-model="vuex.company_id" placeholder="请选择">
                        <el-option label="所属公司不限" value></el-option>
                        <el-option v-for="item in company_list" :key="item.company_id" :label="item.company_name"
                            :value="item.company_id"></el-option>
                    </el-select>
                </div> -->
                <div>
                    <p>商品类型</p>
                    <el-select size="mini" style="width: 100%;" v-model="vuex.type" placeholder="选择商品类型" clearable>
                        <el-option label="子商品" value="child"></el-option>
                        <el-option label="单一商品" value="single"></el-option>
                        <el-option label="母商品" value="mother"></el-option>
                    </el-select>
                </div>
                <!-- <div>
                    <p>标签</p>
                    <el-select size="mini" style="width: 100%;" v-model="vuex.tag" placeholder="选择标签" clearable>
                        <el-option v-for="item in tag_list" :key="item.tag_id" :label="item.tag_name"
                            :value="item.tag_id"></el-option>
                    </el-select>
                </div> -->
            </div>
            <div class="box_button">
                <button @click="reset">重置</button>
                <button @click="find1">过滤</button>
            </div>
        </div>
        <!-- 弹窗 -->

        <!-- <i class="el-icon-refresh reset" @click="reset"></i> -->
        <a v-show="false" v-bind:href="url" id="download"></a>
        <div class="left shadow" v-if="cateflag">
            <!-- v-bind:style="{ left: cateflag == true ? '5px' : '-230px' }" -->
            <!-- <div class="img shadow" @click="cateflag = !cateflag">
                <img src="../../../../static/img/year_left.png" alt="" v-if="cateflag == true">
                <img src="../../../../static/img/year_right.png" alt="" v-if="cateflag == false">
      </div>-->
            <!-- v-bind:style="{ height: bodyHeight - 135 + 'px' }" -->
            <el-input size="mini" class="search1" style="width: 150px;" placeholder="输入关键字进行过滤" v-model="filterText">
            </el-input>
            <el-tree :data="type" :props="defaultProps" @node-click="handleNodeClick" node-key="id"
                :default-expanded-keys="[1]" :accordion="true" :filter-node-method="filterNode" ref="tree2"
                class="tree"></el-tree>
        </div>
        <div class="right shadow" v-bind:style="{ height: bodyHeight - 143 + 'px' }" @click="
        treesFlag = false;
        cateflag = false;">
            <div class="form">
                <el-table :data="tableData" v-loading="loading" :max-height="bodyHeight - 175" style="width: 100%;"
                    ref="multipleTable" @select-all="allcheck = !allcheck" @selection-change="handleSelectionChange"
                    size="mini">
                    <el-table-column type="selection" width="55"></el-table-column>
                    <el-table-column prop="type" label="类型" align="center" width="80" :formatter="formatState">
                    </el-table-column>
                    <el-table-column label="商品编号" align="center" width="90">
                        <template slot-scope="scope">
                            <el-button size="mini" type="text" @click="checkGood(scope.row)">{{ scope.row.sku }}</el-button>
                        </template>
                    </el-table-column>
                    <el-table-column prop="category_one.cate_name" label="分类" :show-overflow-tooltip="true" align="center"
                        width="140"></el-table-column>
                    <el-table-column prop="goods_name" label="名称" :show-overflow-tooltip="true" min-width="400">
                        <template slot-scope="scope">
                            <span><label
                                    style="color:red">{{scope.row.is_stop_produce == 1 ? '(停产) ' : ''}}</label>{{scope.row.goods_name}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="unit" label="单位" align="center" width="50"></el-table-column>
                    <el-table-column prop="shop_price" label="售价" align="center" width="100">
                        <template slot-scope="scope">
                            <span style="color: #ff9900;">
                                {{
                fixed(scope.row.shop_price)
                }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="cost_price" label="进价" align="center" width="100" v-if="goodstypechecked == true">
                        <template slot-scope="scope">
                            <span style="color: #ff9900;">
                                {{
                fixed(scope.row.cost_price)
                }}
                            </span>
                        </template>
                    </el-table-column>
                    <!-- <el-table-column
              prop="mainPic"
              label="主图"
              width="70">
            </el-table-column>
            <el-table-column
              prop="pic"
              label="详图"
              width="70">
          </el-table-column>-->
                    <!-- <el-table-column prop="stock" label="库存" align="center" width="70"></el-table-column>
                    <el-table-column prop="sales_num" label="销售数量" align="center" width="80"></el-table-column>
                    <el-table-column prop="sales_count" label="销售次数" align="center" width="80"></el-table-column>
                    <el-table-column prop="username" label="操作员" :show-overflow-tooltip="true" align="center"
                        width="100"></el-table-column>
                    <el-table-column prop="supplier_id" label="是否有效" :show-overflow-tooltip="true" width="100">
                        <template slot-scope="scope">
                            <span>{{ scope.row.supplier_id == 0 ? '无效' : '有效'}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="full_name" label="供应商" :show-overflow-tooltip="true" min-width="200">
                    </el-table-column>
                    <el-table-column prop="company_name" label="所属公司" :show-overflow-tooltip="true" min-width="200">
                    </el-table-column> -->
                    <!-- <el-table-column prop="edit_date" label="操作时间" align="center" width="100">
                        <template slot-scope="scope">
                            <span>{{ timestampToTime(scope.row.edit_date) }}</span>
                        </template>
                    </el-table-column> -->
                </el-table>
                <div class="pagings">
                    <!-- <el-checkbox class="allcheck" v-model="allcheck" @change="allchecks"></el-checkbox> -->
                    <!-- <el-button size="mini" type="text" @click="getExcel">批量导出</el-button> -->
                    <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
                        :current-page="currentPage" :page-sizes="[20, 50, 100]" :page-size="pagesize"
                        layout="total, sizes, prev, pager, next, jumper" :total="total"></el-pagination>
                </div>
            </div>
        </div>
        <div class="clear"></div>
        <!-- <el-dialog
      title="高级搜索"
      :visible.sync="dialogFormVisible"
      class="dialog"
    >
      <div class="search">
        <span>操作员：</span>
        <el-select
          v-model="vuex.operator"
          placeholder="操作员"
          size="mini"
          class="width120"
        >
          <el-option label="操作员不限" value=" "></el-option>
          <el-option
            v-for="item in person0"
            :key="item.admin_id"
            :label="item.username"
            :value="item.admin_id"
          ></el-option>
        </el-select>
        <span>预警数：</span>
        <el-input size="mini" v-model="vuex.warn" class="width120"></el-input>
        <span>停售状态：</span>
        <el-select
          size="mini"
          v-model="vuex.saleType"
          placeholder="选择停售状态"
          class="width120"
        >
          <el-option label="停售状态不限" value=" "></el-option>
          <el-option label="停售" value="2"></el-option>
          <el-option label="在售" value="1"></el-option>
        </el-select>
        <span>进价：</span>
        <el-select
          size="mini"
          v-model="vuex.price0"
          placeholder="选择进价"
          class="width120"
        >
          <el-option label="进价不限" value=" "></el-option>
          <el-option label="进价为0" value="1"></el-option>
          <el-option label="进价不为0" value="2"></el-option>
        </el-select>
        <span>参数：</span>
        <el-select
          size="mini"
          v-model="vuex.noPac"
          placeholder="选择参数"
          class="width120"
        >
          <el-option label="参数不限" value=" "></el-option>
          <el-option label="无参数" value="1"></el-option>
          <el-option label="有参数" value="2"></el-option>
        </el-select>
        <span>型号：</span>
        <el-select
          size="mini"
          v-model="vuex.is_model"
          placeholder="选择型号"
          class="width120"
        >
          <el-option label="型号不限" value=" "></el-option>
          <el-option label="无型号" value="1"></el-option>
          <el-option label="有型号" value="2"></el-option>
        </el-select>
        <br />
        <el-checkbox v-model="vuex.noMainPic"></el-checkbox>
        <span>无主图</span>
        <el-checkbox v-model="vuex.noPic"></el-checkbox>
        <span>无详图</span>

        <el-checkbox v-model="vuex.isHead"></el-checkbox>
        <span>本公司商品</span>
        <el-checkbox v-model="vuex.stock"></el-checkbox>
        <span>有库存</span>
        <br />
        <span>所属公司：</span>
        <el-select
          size="mini"
          v-model="vuex.company_id"
          placeholder="请选择"
          style="width: 330px;"
        >
          <el-option label="所属公司不限" value=""></el-option>
          <el-option
            v-for="item in company_list"
            :key="item.company_id"
            :label="item.company_name"
            :value="item.company_id"
          ></el-option>
        </el-select>
        <br />
        <span>供应商：</span>
        <el-input
          size="mini"
          v-model="vuex.supplier_name"
          placeholder="检索供应商"
          style="width: 330px;"
          @keyup.native="finds($event)"
        ></el-input>
        <br />
        <span>商品类型：</span>
        <el-select
          size="mini"
          v-model="vuex.type"
          placeholder="选择商品类型"
          class="width120"
          clearable
        >
          <el-option label="子商品" value="child"></el-option>
          <el-option label="单一商品" value="single"></el-option>
          <el-option label="母商品" value="mother"></el-option>
        </el-select>
        <span>标签：</span>
        <el-select
          size="mini"
          v-model="vuex.tag"
          placeholder="选择标签"
          class="width120"
          clearable
        >
          <el-option
            v-for="item in tag_list"
            :key="item.tag_id"
            :label="item.tag_name"
            :value="item.tag_id"
          ></el-option>
        </el-select>
        <div class="supplierList" v-if="supplierFlag">
          <ul>
            <li
              v-for="(item, index) in returnSupplier"
              :key="index"
              @click="pointSupplier(item)"
            >
              {{ item.full_name }}
            </li>
          </ul>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="search">确 定</el-button>
      </div>
    </el-dialog>-->
        <el-dialog title="批量操作" :visible.sync="dialogFormVisibles" class="dialogs">
            <div class="search">
                <el-select size="mini" v-model="batchType" placeholder="选择批量修改类型" class="width200">
                    <el-option label="批量在售" value="batchSales"></el-option>
                    <el-option label="批量停售" value="batchStop"></el-option>
                    <el-option label="批量网站可见" value="batchWeb"></el-option>
                    <el-option label="批量后台可见" value="batchPlat"></el-option>
                </el-select>
                <el-button size="mini" type="primary" @click="BatchMod">批量修改状态</el-button>
                <br />
                <el-input size="mini" class="width200" @focus="showTrees" v-model="mod_cate_name" placeholder="选择修改分类">
                </el-input>
                <el-button size="mini" type="primary" @click="modCates">批量修改分类</el-button>
                <div class="trees shadow" v-if="treesFlag">
                    <el-input size="mini" class="search1" style="width: 200px;" placeholder="输入关键字进行过滤"
                        v-model="filterTexts"></el-input>
                    <el-tree :data="type" :props="defaultProps" @node-click="handleNodeClicks" node-key="id"
                        :default-expanded-keys="[1]" :accordion="true" :filter-node-method="filterNodes" ref="tree"
                        style="max-height: 400px; overflow: auto;"></el-tree>
                </div>
                <br />
                <el-button size="mini" type="primary" @click="copy">批量复制</el-button>
                <br />
                <el-button size="mini" type="primary" @click="addTag">批量修改标签</el-button>
                <br />
                <el-button size="mini" type="info" @click="clearTag">批量清空标签</el-button>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibles = false">取 消</el-button>
            </div>
        </el-dialog>
        <div class="addTag_box" v-if="tagFlag">
            <div v-drag class="addTag">
                <h3>添加标签</h3>
                <h6>标签商品统计</h6>
                <div class="taglist">
                    <p v-for="(item, index) in taglist" :key="index">
                        <span>{{ item.name }}</span>
                        <label>（{{ item.count }}）个</label>
                    </p>
                    <p>
                        <span v-if="taglist.length == 0">没有绑定标签</span>
                    </p>
                </div>
                <el-transfer class="transfer" :titles="['标签', '已选中']" v-model="value1" :data="tag_list" :props="{
            key: 'tag_id',
            label: 'tag_name',
          }"></el-transfer>
                <el-button type="primary" class="input9 first" @click="sureTag" size="mini">确定</el-button>
                <el-button type="primary" class="input9" @click="delTag" size="mini">取消</el-button>
            </div>
        </div>
    </div>
</template>

<script>
    import "./iconfont.js";
    export default {
        name: "goodlist",
        data() {
            return {
				goodstypechecked:true,
                cateflag: false, //品类的显示隐藏
                filtration: "过滤",
                box_flag: false,
                company_list: [],
                type: [],
                defaultProps: {
                    children: "children",
                    label: "cate_name",
                },
                goodType: "",
                goodBrand: "",
                goodWord: "",
                goodSku: "",
                noMainPic: false,
                noPic: false,
                price0: false,
                operator: "",
                warn: "",
                isHead: false,
                tableData: [],
                companyId: 0,
                pagesize: 20,
                currentPage: 1,
                level: 0,
                cateId: 0,
                total: 0,
                isAdmin: 1,
                returnBrand: [],
                listFlag: false,
                brandId: "",
                person0: [],
                loading: true,
                now: -1,
                enterFlag: true,
                url: "",
                filterText: "",
                filterTexts: "",
                multipleSelection: [],
                batchType: "",
                treesFlag: false,
                mod_cate_id: "",
                mod_cate_name: "",
                dialogFormVisible: false,
                dialogFormVisibles: false,
                cateflag: false,
                allcheck: false,
                is_admin: "",
                tag_list: [],
                tagFlag: false,
                value1: [],
                supplierFlag: false,
                returnSupplier: [],
                taglist: [],
                vuex: {
                    cateId: "",
                    brandId: "",
                    goodWord: "",
                    goodSku: "",
                    onMainPic: false,
                    noPic: false,
                    noPac: "",
                    price0: "",
                    operator: "",
                    warm: "",
                    isHead: false,
                    stock: false,
                    goodType: "",
                    goodBrand: "",
                    saleType: "",
                    is_model: "",
                    company_id: "",
                    type: "",
                    tag: "",
                    supplier_name: "",
                    supplier_id: "",
                    is_effective: false,
                    shop_price: "1",
                    is_stop_produce: false,
                    claim_date: false,
                },
                showflag:false
            };
        },
        methods: {
			//查看自建商品事件
			getGoodslist(){
				console.log(this.goodstypechecked)
				this.search()
			},
            handleClose(done) {
                if (this.box_flag) {
                    this.box_flag = false;
                } else {
                    this.box_flag = true;
                }
            },
            find1() {
                this.currentPage = 1;
                this.search();
            },
            finds(e) {
                e = e || event;
                if (e.keyCode == 38 || e.keyCode === 40) return;
                if (this.vuex.supplier_name != "") {
                    var supplier = {
                        name: this.vuex.supplier_name,
                        type: "supplies",
                    };
                    this.$post("/supplies-dim-query", this.encode(supplier)).then((res) => {
                        if (res.success == "true") {
                            this.supplierFlag = true;
                            this.returnSupplier = res.result;
                        } else {
                            this.returnSupplier = [];
                        }
                    });
                } else {
                    this.supplierFlag = false;
                    this.returnSupplier = [];
                    this.vuex.supplier_id = "";
                }
            },
            pointSupplier(item) {
                this.vuex.supplier_name = item.full_name;
                this.vuex.supplier_id = item.supplier_id;
                this.supplierFlag = false;
            },
            clearTag() {
                this.$confirm("是否确认清空已选商品标签?", "提示", {
                        confirmButtonText: "确定",
                        cancelButtonText: "取消",
                        type: "warning",
                    })
                    .then(() => {
                        var id = "";
                        for (var i = 0; i < this.multipleSelection.length; i++) {
                            id += this.multipleSelection[i].goods_id + ",";
                        }
                        id = id.substring(0, id.length - 1);
                        var query = {
                            goods_id: id,
                            type: "tag",
                            tag_id: "",
                            status: 1,
                        };
                        this.$post("/goods-status-update ", this.encode(query)).then(
                            (res) => {
                                if (res.success == "true") {
                                    this.$notify({
                                        title: "提示",
                                        message: res.message,
                                        type: "success",
                                    });
                                    this.dialogFormVisibles = false;
                                    this.search();
                                } else {
                                    this.$notify.error({
                                        message: res.message,
                                        title: "提示",
                                    });
                                }
                            }
                        );
                    })
                    .catch(() => {
                        this.$message({
                            type: "info",
                            message: "已取消清空",
                        });
                    });
            },
            sureTag() {
                console.log(this.value1);
                if (this.value1.length == 0) {
                    this.$notify.error({
                        title: "提示",
                        message: "请选择标签",
                    });
                } else {
                    var id = "";
                    var tag = this.value1.join(",");
                    for (var i = 0; i < this.multipleSelection.length; i++) {
                        id += this.multipleSelection[i].goods_id + ",";
                    }
                    id = id.substring(0, id.length - 1);
                    var query = {
                        goods_id: id,
                        type: "tag",
                        tag_id: tag,
                        status: 1,
                    };
                    this.$post("/goods-status-update ", this.encode(query)).then((res) => {
                        if (res.success == "true") {
                            this.$notify({
                                title: "提示",
                                message: res.message,
                                type: "success",
                            });
                            this.tagFlag = false;
                            this.search();
                        } else {
                            this.$notify.error({
                                message: res.message,
                                title: "提示",
                            });
                        }
                    });
                }
            },
            delTag() {
                this.tagFlag = false;
            },
            allchecks() {
                if (this.allcheck == true) {
                    for (var i = 0; i < this.tableData.length; i++) {
                        this.$refs.multipleTable.toggleRowSelection(this.tableData[i], true);
                    }
                } else {
                    this.$refs.multipleTable.clearSelection();
                }
            },
            more() {
                this.dialogFormVisible = true;
                this.$post(
                    "/company-list",
                    this.encode({
                        type: "select",
                    })
                ).then((res) => {
                    if (res.success) {
                        this.company_list = res.result;
                    } else {
                        this.$message.error("拉取公司列表失败");
                    }
                });
            },
            mores() {
                if (this.multipleSelection.length == 0) {
                    this.$notify.error({
                        title: "提示",
                        message: "请选择商品",
                    });
                } else {
                    this.dialogFormVisibles = true;
                    this.treesFlag = false;
                    this.batchType = "";
                    this.mod_cate_name = "";
                }
            },
            // 点击分类 加载该分类下的商品信息
            handleNodeClick(data) {
                this.cateflag = false;
                this.vuex.goodType = data.cate_name;
                this.currentPage = 1;
                this.level = data.level;
                this.vuex.cateId = data.cate_id;

                this.search();
            },
            handleNodeClicks(data) {
                if (data.level == 3) {
                    this.mod_cate_name = data.cate_name;
                    this.mod_cate_id = data.cate_id;
                    this.treesFlag = false;
                }
            },
            // 点击商品编号 跳转详情页
            checkGood(row) {
                const sku = row.sku;
                const id = row.goods_id;
                this.$router.push({
                    path: "/checkGoods/" + id +'/'+ row.company_id,
                });
            },
            // 列表类型判断渲染
            formatState: function (row, column, cellValue) {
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
                this.search();
            },
            handleCurrentChange(val) {
                this.currentPage = val;
                this.search();
            },
            // 搜索
            search() {
                this.box_flag = false;
                this.dialogFormVisible = false;
                this.loading = true;
				
				// 自建商品与申和信商品
				let goodstype = 1
				if(this.goodstypechecked == true){
					goodstype = 2
				}else{
					goodstype = 1
				}
				
                var goods = {
					goods_type:goodstype,
                    cate_id: this.vuex.cateId,
                    page: this.currentPage,
                    count: this.pagesize,
                    brand_id: this.vuex.brandId,
                    name: this.trim(this.vuex.goodWord),
                    // no_main: this.vuex.noMainPic == true ? 1 : "",
                    // no_details: this.vuex.noPic == true ? 1 : "",
                    // user: this.vuex.operator,
                    // is_parent: this.vuex.isHead == true ? 1 : "",
                    // have_stock: this.vuex.stock == true ? 1 : "",
                    // is_effective: this.vuex.is_effective == true ? 1 : "",
                    // no_cost_price: this.vuex.price0,
                    // no_param: this.vuex.noPac,
                    sku: this.vuex.goodSku,
                    // sales_status: this.vuex.saleType,
                    // is_model: this.vuex.is_model,
                    // search_company_id: this.vuex.company_id,
                    type: this.vuex.type,
                    // tag: this.vuex.tag,
                    // supplier_id: this.vuex.supplier_id,
                    // is_stop_produce: this.vuex.is_stop_produce == true ? 1 : 0,
                    // claim_date: this.vuex.claim_date == true ? 1 : 0,
                };
                // if (this.vuex.shop_price == 0) {
                //     goods.shop_price = this.vuex.shop_price;
                // }
                this.$fetchs("api/service/good/goodsList?"+this.encode(goods)).then((res) => {
                    if (res.data.data.length != 0) {
                        this.tableData = res.data.data;
                        this.total = res.data.total;
                        this.loading = false;
                    } else {
                        this.$notify({
                            title: "提示",
                            message: res.message,
                            type: "warning",
                        });
                        this.tableData = [];
                        this.loading = false;
                    }
                });
            },
            // 搜索品牌
            find(e) {
                e = e || event;
                if (e.keyCode == 38 || e.keyCode == 40) return;
                if (e.keyCode == 13) {
                    this.listFlag = false;
                    this.returnBrand = [];
                    return;
                }
                var brand = {
                    name: this.vuex.goodBrand,
                };
                this.$post("/goods-brands-query", this.encode(brand)).then((res) => {
                    if (res.success == "true") {
                        this.returnBrand = res.result;
                        this.listFlag = true;
                    } else {
                        this.returnBrand = [];
                        this.vuex.brandId = "";
                    }
                });
            },
            //   点击品牌行
            pointBrand(item) {
                this.vuex.goodBrand = item.brand_name;
                this.vuex.brandId = item.brand_id;
                this.listFlag = false;
            },
            // 重置
            reset() {
                this.box_flag = false;
                this.vuex.company_id = "";
                this.vuex.goodSku = "";
                this.vuex.goodType = "";
                this.vuex.cateId = "";
                this.vuex.goodBrand = "";
                this.vuex.brandId = "";
                this.vuex.goodWord = "";
                this.vuex.noMainPic = false;
                this.vuex.noPic = false;
                this.vuex.noPac = "";
                this.vuex.price0 = "";
                this.vuex.operator = "";
                this.vuex.warn = "";
                this.vuex.isHead = false;
                this.vuex.stock = false;
                this.vuex.is_effective = false;
                this.vuex.is_stop_produce = false;
                this.vuex.claim_date = false;
                this.vuex.shop_price = "";
                this.vuex.saleType = "";
                this.vuex.is_model = "";
                this.vuex.type = "";
                this.vuex.tag = "";
                this.vuex.supplier_name = "";
                this.vuex.supplier_id = "";
                this.currentPage = 1;
                this.search();
            },
            selectUp: function () {
                if (this.returnBrand.length != 0) {
                    if (this.enterFlag == true) {
                        this.now--;
                        if (this.now <= -1) this.now = this.returnBrand.length - 1;
                        this.vuex.goodBrand = this.returnBrand[this.now].brand_name;
                        this.vuex.brandId = this.returnBrand[this.now].brand_id;
                    } else {
                        this.now = -1;
                    }
                }
            },
            selectDown: function () {
                if (this.returnBrand.length != 0) {
                    if (this.enterFlag == true) {
                        this.now++;
                        if (this.now == this.returnBrand.length) this.now = 0;
                        this.vuex.goodBrand = this.returnBrand[this.now].brand_name;
                        this.vuex.brandId = this.returnBrand[this.now].brand_id;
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
            hide() {
                this.returnBrand = [];
                this.listFlag = false;
            },
            getExcel() {
                const loading = this.$loading({
                    lock: true,
                    text: "Loading",
                    spinner: "el-icon-loading",
                    background: "rgba(0, 0, 0, 0.7)",
                });
                this.$fetch("/download-excels/goods").then((res) => {
                    // window.open(this.baseUrl+'/download-the-form/order/'+res+'/'+window.localStorage.getItem('company_id'))+'?company_id='+this.value+'&pattern='+this.time+'&customer_id='+this.customerId+'&start_time='+this.start+'&over_time='+this.end
                    var query = {
                        cate_id: this.vuex.cateId,
                        brands_id: this.vuex.brandId,
                        name: this.trim(this.vuex.goodWord),
                        no_main: this.vuex.noMainPic == true ? 1 : "",
                        no_details: this.vuex.noPic == true ? 1 : "",
                        user: this.vuex.operator,
                        is_parent: this.vuex.isHead == true ? 1 : "",
                        have_stock: this.vuex.stock == true ? 1 : "",
                        is_effective: this.vuex.is_effective == true ? 1 : "",
                        no_cost_price: this.vuex.price0,
                        no_param: this.vuex.noPac,
                        sku: this.vuex.goodSku,
                        sales_status: this.vuex.saleType,
                        is_model: this.vuex.is_model,
                        search_company_id: this.vuex.company_id,
                        type: this.vuex.type,
                        tag: this.vuex.tag,
                        supplier_id: this.vuex.supplier_id,
                        is_stop_produce: this.vuex.is_stop_produce == true ? 1 : 0,
                        claim_date: this.vuex.claim_date == true ? 1 : 0,
                    };
                    if (this.vuex.shop_price == 0) {
                        query.shop_price = this.vuex.shop_price;
                    }
                    this.$fetch(
                        "/download-the-form/goods/" +
                        res +
                        "/" +
                        window.localStorage.getItem("company_id") +
                        "?is_admin=" +
                        window.localStorage.getItem("is_admin") +
                        "&" +
                        this.encode(query)
                    ).then(
                        (res) => {
                            loading.close();
                            if (res.success == "true") {
                                this.$fetchs("/api/pcadmin/oss/getAcl?url=" + res.result).then(
                                    (res) => {
                                        var url = res.data.url;
                                        window.open(url);
                                    }
                                );
                            } else {
                                this.$notify({
                                    title: "提示",
                                    message: "生成文件失败",
                                    type: "warning",
                                });
                            }
                        },
                        (err) => {
                            loading.close();
                            this.$notify({
                                title: "提示",
                                message: "请求超时",
                                type: "warning",
                            });
                        }
                    );
                });
            },
            filterNode(value, data) {
                if (!value) return true;
                return data.cate_name.indexOf(value) !== -1;
            },
            filterNodes(value, data) {
                if (!value) return true;
                return data.cate_name.indexOf(value) !== -1;
            },
            handleSelectionChange(val) {
                this.multipleSelection = val;
            },
            BatchMod() {
                if (this.multipleSelection.length == 0) {
                    this.$notify({
                        title: "提示",
                        message: "请选择明细",
                        type: "warning",
                    });
                } else {
                    // 拼接结果
                    var orderList = "";
                    for (var i = 0; i < this.multipleSelection.length; i++) {
                        orderList += this.multipleSelection[i].goods_id + ",";
                    }
                    orderList = orderList.substring(0, orderList.length - 1);
                    if (this.batchType == "batchSales") {
                        var insert = {
                            type: "sales",
                            status: 1,
                            goods_id: orderList,
                        };
                    } else if (this.batchType == "batchStop") {
                        var insert = {
                            type: "sales",
                            status: 0,
                            goods_id: orderList,
                        };
                    } else if (this.batchType == "batchWeb") {
                        var insert = {
                            type: "visible",
                            status: 1,
                            goods_id: orderList,
                        };
                    } else {
                        var insert = {
                            type: "visible",
                            status: 0,
                            goods_id: orderList,
                        };
                    }
                    this.$post("/goods-status-update", this.encode(insert)).then((res) => {
                        if (res.success == "true") {
                            this.$notify({
                                title: "提示",
                                message: res.message,
                                type: "success",
                            });
                            this.dialogFormVisibles = false;
                            this.search();
                        } else {
                            this.$notify.error({
                                message: res.message,
                                title: "提示",
                            });
                        }
                    });
                }
            },
            showTrees() {
                this.treesFlag = true;
            },
            modCates() {
                if (this.multipleSelection.length == 0) {
                    this.$notify.error({
                        title: "提示",
                        message: "请选择商品",
                    });
                } else {
                    if (this.mod_cate_id == "") {
                        this.$notify.error({
                            title: "提示",
                            message: "请选择要修改的分类",
                        });
                    } else {
                        var orderList = "";
                        for (var i = 0; i < this.multipleSelection.length; i++) {
                            orderList += this.multipleSelection[i].goods_id + ",";
                        }
                        orderList = orderList.substring(0, orderList.length - 1);
                        var info = {
                            cate_id: this.mod_cate_id,
                            goods_id: orderList,
                        };
                        var goods = {
                            info: JSON.stringify(info),
                            method: "goods.move.category",
                        };
                        this.$post("/v2/Goods", this.encode(goods)).then((res) => {
                            if (res.success == "true") {
                                this.$notify({
                                    title: "提示",
                                    message: res.message,
                                    type: "success",
                                });
                                this.dialogFormVisibles = false;
                                this.search();
                            } else {
                                this.$notify.error({
                                    title: "提示",
                                    message: res.message,
                                });
                            }
                        });
                    }
                }
            },
            addTag() {
                if (this.multipleSelection.length == 0) {
                    this.$notify.error({
                        title: "提示",
                        message: "请选择商品",
                    });
                } else {
                    this.tagFlag = true;
                    this.dialogFormVisibles = false;
                    this.value1 = [];
                    var id = "";
                    for (var i = 0; i < this.multipleSelection.length; i++) {
                        id += this.multipleSelection[i].goods_id + ",";
                    }
                    id = id.substring(0, id.length - 1);
                    var query = {
                        goods_ids: id,
                    };
                    this.$posts("api/pcadmin/goods/tag/map", this.encode(query)).then(
                        (res) => {
                            if (res.data.length == 0) {
                                this.taglist = [];
                            } else {
                                var result = res.data;
                                this.taglist = [];
                                for (var key in result) {
                                    this.taglist.push({
                                        name: key,
                                        count: result[key].length,
                                    });
                                }
                            }
                        }
                    );
                }
            },
            copy() {
                if (this.multipleSelection.length == 0) {
                    this.$notify.error({
                        title: "提示",
                        message: "请选择商品",
                    });
                } else {
                    const loading = this.$loading({
                        lock: true,
                        text: "Loading",
                        spinner: "el-icon-loading",
                        background: "rgba(0, 0, 0, 0.7)",
                    });
                    var orderList = "";
                    for (var i = 0; i < this.multipleSelection.length; i++) {
                        orderList += this.multipleSelection[i].goods_id + ",";
                    }
                    orderList = orderList.substring(0, orderList.length - 1);
                    var goods = {
                        goods_id: orderList,
                    };
                    this.$posts("api/pcadmin/goods/copy", this.encode(goods)).then(
                        (res) => {
                            this.$notify({
                                title: "成功",
                                message: res.msg,
                                type: "success",
                            });
                            loading.close();
                            this.dialogFormVisibles = false;
                            this.search();
                        },
                        (err) => {
                            this.$notify.error({
                                title: "提示",
                                message: "复制失败",
                            });
                            loading.close();
                        }
                    );
                }
            },
        },
        watch: {
            filterText(val) {
                this.$refs.tree2.filter(val);
            },
            filterTexts(val) {
                this.$refs.tree.filter(val);
            },
        },
        computed: {
            rightWidth() {
                return this.$store.getters.stockNew;
            },
            vuexPages: function () {
                return this.$store.state.pages;
            },
            bodyHeight() {
                return this.$store.state.bodyHeight;
            },
            // vuex() {
            //     return this.$store.state.advancedSearch;
            // },
            baseUrl() {
                return this.$store.state.baseUrl;
            },
            vuexBread() {
                return this.$store.state.bread;
            },
            vuexRoute() {
                return this.$store.state.route;
            },
        },
        created() {
            this.more();
            this.is_admin = window.localStorage.getItem("is_admin");
            this.$fetch("/cate-list/all").then((res) => {
                this.type = res.result;
            });
            var admin = {
                type: "auth",
            };
            this.$post("/admin-list", this.encode(admin)).then((res) => {
                if (res.success == "true") {
                    this.person0 = res.result;
                } else {
                    this.person0 = [];
                }
            });
            this.$post("/tag-query").then((res) => {
                if (res.success == "true") {
                    this.tag_list = res.result;
                } else {
                    this.tag_list = [];
                }
            });
            if (
                localStorage.getItem("good_supplier_name") == null &&
                localStorage.getItem("good_supplier_id") == null
            ) {
                this.search();
            }
            this.companyId = window.localStorage.getItem("company_id");
        },
        beforeRouteEnter(to, from, next) {
            next((vm) => {
                if (
                    localStorage.getItem("good_supplier_name") != null &&
                    localStorage.getItem("good_supplier_id") != null
                ) {
                    console.log(111)
                    vm.vuex.supplier_name = localStorage.getItem("good_supplier_name");
                    vm.vuex.supplier_id = localStorage.getItem("good_supplier_id");
                    vm.vuex.claim_date = true;
                    vm.currentPage = 1;
                    vm.search();
                    localStorage.removeItem("good_supplier_name");
                    localStorage.removeItem("good_supplier_id");
                }
                var query = {
                    company_id:sessionStorage.getItem('service_id')
                }
                vm.$fetchs("/api/service/good/entitle?"+vm.encode(query)).then((res) => {
                    vm.showflag = res.data.is_display_goods == 0 ? false : true
                    if(vm.showflag == false){
                        vm.$confirm('您暂时没有查看商品列表的权限，是否提交申请?', '提示', {
                            confirmButtonText: '确定',
                            cancelButtonText: '取消',
                            type: 'warning'
                        }).then(() => {
                            var querys = {
                                name:sessionStorage.getItem('username'),
                                company:sessionStorage.getItem('service_name'),
                                company_id:sessionStorage.getItem('service_id'),
                            }
                            vm.$fetchs("/api/service/good/taskCard?"+vm.encode(querys)).then((res) => {
                                if(res.message == '成功'){
                                    vm.$notify({
                                        title: "成功",
                                        message: '提交成功，请等待审核通过',
                                        type: "success",
                                    });
                                }else{
                                     vm.$notify.error({
                                        title: "提示",
                                        message: '提交失败，请退出重试',
                                    });
                                }
                            });
                        }).catch(() => {
                            vm.$message({
                                type: 'info',
                                message: '已取消删除'
                            });          
                        });
                    }
                });
            });
        },
        activated() {
            this.goodstypechecked = true;
            this.search();
        }
    };
</script>

<style scoped lang="less">
    .advancedSearch {
        padding: 20px;
        position: relative;

        .head {
            position: relative;

            .search {
                line-height: 40px;
                position: relative;
                padding-left: 10px;

                .reset {
                    margin: 5px;
                }

                .width120 {
                    width: 120px;
                }

                .width200 {
                    width: 200px;
                }

                .width100 {
                    width: 100px;
                }

                .width80 {
                    width: 80px;
                }

                .brandlist {
                    position: absolute;
                    left: 213px;
                    top: 35px;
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

                .trees {
                    position: absolute;
                    left: 469px;
                    top: 67px;
                    z-index: 2;
                }
            }
        }

        .left {
            min-width: 170px;
            // border: 1px solid #e1e1e1;
            background: white;
            position: absolute;
            // top: 5px;
            // left: -210px;
            overflow: auto;
            width: 600px;
            height: 500px;
            top: 5px;
            left: 0;
            right: 0;
            bottom: 0;
            margin: auto;
            z-index: 9;

            .img {
                position: absolute;
                top: 50%;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                transform: translateY(-50%);
                right: -21px;
                z-index: 10;
                background: white;
                cursor: pointer;

                img {
                    width: 20px;
                    height: 20px;
                }
            }

            h3 {
                height: 32px;
                line-height: 32px;
                border-bottom: 1px solid #e1e1e1;
                background-color: #eeeeee;
                text-align: left;
                padding-left: 20px;
            }

            .search1 {
                margin: 5px 0 0px 10px;
            }

            .tree {
                overflow: auto;
                margin: 5px;
            }

            .tree::-webkit-scrollbar {
                display: none;
            }
        }

        .right {
            margin-top: 5px;
            position: relative;

            h3 {
                height: 32px;
                line-height: 32px;
                border-bottom: 1px solid #e1e1e1;
                background-color: #eeeeee;
                text-align: left;
                padding-left: 20px;
            }

            .pagings {

                .allcheck {
                    line-height: 32px;
                    padding-left: 14px;
                    margin-right: 10px;
                }
            }
        }

        .clear {
            clear: both;
            content: "";
            overflow: hidden;
        }
    }

    .paging {
        padding-left: 20px;
        width: 100%;
        background-color: #eeeeee;
        position: fixed;
        bottom: 0;
        left: 140px;
        right: 0;
    }

    .dialog {
        .search {
            line-height: 45px;
            position: relative;
            width: 650px;
            margin: 0 auto;

            >span {
                width: 80px;
                display: inline-block;
            }

            .reset {
                margin-bottom: 10px;
                margin-top: 0;
            }

            .width120 {
                width: 120px;
            }

            .width200 {
                width: 200px;
            }

            .width300 {
                width: 300px;
            }

            .width100 {
                width: 100px;
            }

            .width80 {
                width: 80px;
            }

            .brandlist {
                position: absolute;
                left: 212px;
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

            .trees {
                position: absolute;
                left: 469px;
                top: 67px;
                z-index: 2;
            }
        }
    }

    .supplierList {
        position: absolute;
        left: 0px;
        top: 55px;
        z-index: 2;

        ul {
            list-style: none;
            border: 1px solid #eaeaea;
            max-height: 502px;
            overflow: hidden;

            .active {
                background-color: #1053be;
                color: white;
            }

            li {
                width: 336px;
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
        }
    }

    .dialogs {
        .search {
            line-height: 45px;
            position: relative;
            margin: 0 auto;
            width: 400px;

            >span {
                width: 80px;
                display: inline-block;
            }

            .reset {
                margin-bottom: 10px;
                margin-top: 0;
            }

            .width120 {
                width: 120px;
            }

            .width200 {
                width: 200px;
            }

            .width100 {
                width: 100px;
            }

            .width80 {
                width: 80px;
            }

            .brandlist {
                position: absolute;
                left: 212px;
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

            .trees {
                position: absolute;
                left: 0;
                top: 45px;
                z-index: 2;
            }
        }
    }

    .addTag_box {
        position: fixed;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: 99;

        .addTag {
            width: 800px;
            height: 550px;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translateX(-50%) translateY(-50%);
            background-color: white;

            h3 {
                width: 100%;
                height: 40px;
                background-color: #eeeeee;
                line-height: 40px;
                text-align: center;
                font-size: 16px;
                font-weight: bold;
            }

            h6 {
                text-align: center;
                margin: 5px 0;
            }

            .taglist {
                overflow: auto;
                height: 100px;
                margin-bottom: 20px;
                padding: 5px 40px;

                p {
                    line-height: 25px;
                }
            }

            .input9 {
                width: 56px;
                height: 28px;
                background-color: #1053be;
                padding: 0;
                border-color: #1053be;
                border-radius: 0;
            }

            .first {
                margin-left: 340px;
            }

            .inputPart {
                padding-left: 170px;
                margin-top: 30px;
            }

            .transfer {
                margin-left: 150px;
                margin-bottom: 20px;
            }
        }
    }

    .brandlist {
        position: absolute;
        left: 0;
        top: 55px;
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
    .shadow {
    border: 1px solid #DCDFE6;
    border-radius: 2px;
    background: white;
    }
    .shadow .el-table th {
    background: white !important;
    color: black;
    font-size: large;
    border-bottom: 1px solid #ccc !important;
    }
</style>
<style lang="less">
    .el-tree-node__expand-icon+span::before {
        display: inline-block;
        vertical-align: bottom;
        height: 18px;
        width: 18px;
    }

    // .el-tree-node__content {
    //   .el-tree-node__expand-icon + span::before {
    //     content: url(../../../../static/img/folder.png);
    //   }
    // }
    // .el-tree-node__children {
    //   .is-leaf + span::before {
    //     content: url(../../../../static/img/Paper.png);
    //   }
    // }
    .el-tree-node__label {
        line-height: 20px;
    }

    .el-dialog {
        width: 632px;
    }
</style>