<template>
  <div class="goodInfor shadow_down white" @click="hide" v-bind:style="'height:'+(bodyHeight-183)+'px'">
    <div class="mains">
      <el-form :model="vuex" :rules="rules" :inline="true" ref="ruleForm" label-width="121px" class="demo-ruleForm"
        size="mini">
         <el-form-item label="军网链接：">
          <el-checkbox v-model="link" @change="changes"></el-checkbox>
          <el-popover placement="top-start" title="提示" trigger="hover"
                  content="由于业务变动，供应商上架军网商品时需要填写3个其他平台销售链接，推送一个链接会直接审核不通过！">
                  <el-button icon="el-icon-question" type="text" slot="reference" style="font-size:16px"></el-button>
                </el-popover>
        </el-form-item><br />
        <el-form-item label="来源链接：" prop="ecurl" v-if="link">
          <el-input type="input" placeholder="最好用京东、苏宁或省级采购平台的链接" class="input5 input6" v-model="vuex.ecurl"
            size="mini"></el-input>
        </el-form-item>
        <el-form-item label="来源链接2：" v-if="link">
          <el-input type="input" placeholder="最好用京东、苏宁或省级采购平台的链接" class="input5 input6" v-model="vuex.ecurl2"
            size="mini"></el-input>
        </el-form-item>
        <el-form-item label="来源链接3：" v-if="link">
          <el-input type="input" placeholder="最好用京东、苏宁或省级采购平台的链接" class="input5 input6" v-model="vuex.ecurl3"
            size="mini"></el-input>
        </el-form-item>
        <el-form-item label="销售状态：" prop="status">
          <el-select v-model="vuex.status" placeholder="请选择" size="mini" class="input2 margin">
            <el-option v-for="item in saleState" :key="item.value" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="可见状态：" prop="visibles">
          <el-select v-model="vuex.visibles" placeholder="请选择" size="mini" class="input2 margin">
            <el-option v-for="item in visible" :key="item.value" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="TEXT.company_name_short+'分类：'" prop="selectedOption">
          <div style="width:250px;float:left;" class="type">
            <el-input placeholder="请选择" v-model="vuex.selectedOption" class="input-with-select" size="mini"
              @keyup.native="search1($event)" @keydown.up.native="selectUp1" @keydown.down.native="selectDown1">
              <el-button slot="append" icon="el-icon-search" size="mini" @click.stop="showTree"></el-button>
            </el-input>
            <el-tree :data="options" :props="defaultProps" @node-click="handleChange1" node-key="id"
              :default-expanded-keys="[0]" v-if="treeFlag" class="tree" :accordion="true"></el-tree>
            <div class="goodlist" v-if="goodFlag" @mousemove="enter1" @mouseout="out1">
              <ul>
                <li v-for="(item,index) in returnGood" :title="item.cate_name" :key="item.index"
                  @click="pointGood(item)" :class="index == now1?'active':''">{{item.cate_name}}</li>
              </ul>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="组合类型：" prop="combination">
          <el-select v-model="vuex.combination" placeholder="请选择" size="mini" class="input2 margin" disabled="disabled">
            <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="商品品牌：" prop="brand">
          <div style="width:250px;float:left;" class="brand">
            <el-input placeholder="请输入内容" v-model="vuex.brand" class="input-with-select" size="mini"
              @keyup.native="search($event)" @keydown.up.native="selectUp" @keydown.down.native="selectDown">
              <el-button slot="append" icon="el-icon-edit" size="mini" @click="showBrand"></el-button>
            </el-input>
            <div class="brandlist" v-if="listFlag" @mousemove="enter" @mouseout="out">
              <ul>
                <li v-for="(item,index) in returnBrand" :title="item.brand_name" :key="item.index"
                  @click="pointBrand(item)" :class="index == now?'active':''">{{item.brand_name}}</li>
              </ul>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="型号：" prop="sn">
          <el-input placeholder="请输入内容" size="mini" class="input2 margin" style="width:250px;" v-model="vuex.sn">
          </el-input>
        </el-form-item>
        <el-form-item label="商品状态：" prop="goodStatus">
          <el-select v-model="vuex.goodStatus" size="mini" class="input2 margin">
            <el-option v-for="item in goodState" :key="item.value" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="上架状态：" prop="is_put">
          <el-select v-model="vuex.is_put" size="mini" class="input2 margin">
            <el-option value="1" label="上架"></el-option>
            <el-option value="0" label="下架"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="标签：" v-if="is_admin == 1 ? true : false">
          <!-- <el-select v-model="vuex.tag" size="mini" class="input2 margin">
                    <el-option
                    v-for="item in tagList"
                    :key="item.tag_id"
                    :label="item.tag_name"
                    :value="item.tag_id"
                    >
                </el-option>
          </el-select>-->
          <el-button size="mini" :type="value1 == '' ? 'success' : 'primary'" @click="modTag">
            {{value1 == '' ? '新建' : '编辑（'+value1.length+')'}}</el-button>
        </el-form-item>
        <el-form-item label="停产商品：">
          <el-checkbox v-model="vuex.is_stop_produce"></el-checkbox>
        </el-form-item>
        <el-form-item label="名称：" prop="name">
          <el-input placeholder="请输入内容" class="input5" size="mini" v-model="vuex.name"></el-input>
        </el-form-item>
        <el-form-item label="特点：">
          <el-input placeholder="请输入内容" class="input5" size="mini" v-model="vuex.characteristic"></el-input>
        </el-form-item>
        <el-form-item label="销售单位：" prop="company" style="margin-right:84px;">
          <el-input placeholder="请输入内容" class="input3" size="mini" v-model="vuex.company"></el-input>
        </el-form-item>
        <el-form-item label="商品码：">
          <el-input placeholder="请输入内容" class="input3" size="mini" v-model="vuex.smallbarcode"></el-input>
        </el-form-item>
        <el-form-item label="价格：">
          <el-input-number controls-position="right" placeholder="请输入内容" class="input3" size="mini" :min="0"
            v-model="vuex.smallprice"></el-input-number>
          <!--<el-input  placeholder="请输入内容" class="input3" size="mini" v-model='vuex.smallprice'></el-input>-->
        </el-form-item>
        <br />
        <el-form-item label="中包装：" v-if="vuex.combination == 'mother' ? false : true">
          <el-input-number controls-position="right" v-model="vuex.packageMiddle" @change="handleChange" :min="0"
            class="input3" size="mini"></el-input-number>-
          <el-input placeholder="盒" class="input4" size="mini" v-model="vuex.middleUnit"></el-input>
        </el-form-item>
        <el-form-item label="商品码：" v-if="vuex.combination == 'mother'? false : true">
          <el-input placeholder="请输入内容" class="input3" size="mini" v-model="vuex.centerbarcode"></el-input>
        </el-form-item>
        <el-form-item label="价格：" v-if="vuex.combination == 'mother'? false : true">
          <el-input-number controls-position="right" placeholder="请输入内容" class="input3" size="mini" :min="0"
            v-model="vuex.middleprice"></el-input-number>
        </el-form-item>
        <br v-if="vuex.combination == 'mother'? false : true" />
        <el-form-item label="大包装：" v-if="vuex.combination == 'mother'? false : true">
          <el-input-number controls-position="right" v-model="vuex.packageBig" @change="handleChange" :min="0"
            class="input3" size="mini" :disabled="(vuex.middleUnit == '' || vuex.packageMiddle == 0) ? true : false">
          </el-input-number>-
          <el-input placeholder="箱" class="input4" size="mini" v-model="vuex.bigUnit"
            :disabled="(vuex.middleUnit == '' || vuex.packageMiddle == 0) ? true : false"></el-input>
        </el-form-item>
        <el-form-item label="商品码：" v-if="vuex.combination == 'mother'? false : true">
          <el-input placeholder="请输入内容" class="input3" size="mini" v-model="vuex.bigbarcode"></el-input>
        </el-form-item>
        <el-form-item label="价格：" v-if="vuex.combination == 'mother'? false : true">
          <el-input-number controls-position="right" placeholder="请输入内容" class="input3" size="mini" :min="0"
            v-model="vuex.bigprice"></el-input-number>
        </el-form-item>
        <br v-if="vuex.combination == 'mother'? false : true" />
        <el-form-item label="售价(元)：" prop="price">
          <el-input-number controls-position="right" v-model="vuex.price" @change="handleChangeRatio2" size="mini">
          </el-input-number>
        </el-form-item>
        <el-form-item label="进价(元)：" prop="purchase" v-if="company_id == user_id">
          <el-input-number controls-position="right" v-model="vuex.purchase" @change="handleChangeRatio2" size="mini">
          </el-input-number>
        </el-form-item>
        <el-form-item label="价格比例：" prop="priceRatio">
          <el-input-number controls-position="right" v-model="vuex.priceRatio" size="mini" @change="handleChangeRatio">
          </el-input-number>
          <!-- <i
            class="el-icon-mobile-phone"
            @click="handleChangeRatio"
            style="font-size:20px;color:#3a8ee6;vertical-align: middle;cursor:pointer"
          ></i> -->
        </el-form-item>
        <el-form-item label="市场价(元)：">
          <el-input-number controls-position="right" v-model="vuex.mkt_price" size="mini"></el-input-number>
        </el-form-item>
        <br>
        <el-form-item label="推荐度：">
          <el-select v-model="vuex.recommend" size="mini" class="input2 margin">
            <el-option v-for="item in recommend" :key="item.value" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="积分比例：">
          <el-select v-model="vuex.ratio" size="mini" class="input2 margin">
            <el-option v-for="item in integral" :key="item.value" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="尺寸(mm)：">
          长：
          <el-input-number controls-position="right" v-model="vuex.long" @change="handleChangeRatio2" :min="0"
            class="input3" size="mini"></el-input-number>宽：
          <el-input-number controls-position="right" v-model="vuex.width" @change="handleChange" :min="0" class="input3"
            size="mini"></el-input-number>高：
          <el-input-number controls-position="right" v-model="vuex.high" @change="handleChange" :min="0" class="input3"
            size="mini"></el-input-number>
        </el-form-item>
        <el-form-item label="重量(kg)：">
          <el-input-number controls-position="right" v-model="vuex.weight" @change="handleChange" :min="0"
            class="input3" size="mini"></el-input-number>
        </el-form-item>
        <el-form-item label="资质：">
          <el-checkbox v-model="energy">节能</el-checkbox>
          <el-checkbox v-model="protection">环保</el-checkbox>
          <!-- <el-checkbox v-model="is_assemble">组合销售</el-checkbox> -->
        </el-form-item>
        <br />
        <el-form-item label="税率：" prop="tax_rate">
          <el-input placeholder="请输入税率" class="input2 margin" size="mini" v-model="vuex.tax_rate"></el-input>
        </el-form-item>
        <el-form-item label="税收编码：" prop="duty">
          <el-input placeholder="请输入税收编码" class="input2 margin" size="mini" v-model="vuex.duty"></el-input>
        </el-form-item>
        <el-form-item label="条形码：" prop="upc">
          <el-input type="input" placeholder="请输入商品条形码" class="input2 margin" v-model="vuex.upc" size="mini">
          </el-input>
        </el-form-item>
        <el-form-item label="包装清单：">
          <el-input type="input" placeholder="请输入内容" class="input2 margin" v-model="vuex.packing" size="mini">
          </el-input>
        </el-form-item>
        <el-form-item label="服务条款：">
          <el-input type="input" placeholder="请输入内容" class="input5 input6" v-model="vuex.service" size="mini">
          </el-input>
        </el-form-item>
        <el-form-item label="销售规格：" prop="sale_specifications">
          <el-tooltip content="销售价格下可供应的商品规格，如1台、1包、1箱等" placement="top" effect="light">
            <el-input type="input" placeholder="请输入内容" class="input5 input6" v-model="vuex.sale_specifications" size="mini">
            </el-input>
          </el-tooltip>
        </el-form-item>
        <el-form-item label="标准计量单位：" prop="standard_unit">
          <el-tooltip content="标准包装下的商品数量，如1台、50个/包、500张/包、5包/箱等。如果有多层包装应当明确每层包装数量，如：一次性杯子、复印纸等类目按箱销售时，应当明确X个（张）/包、X包/箱" placement="top" effect="light">
            <el-input type="input" placeholder="请输入内容" class="input5 input6" v-model="vuex.standard_unit" size="mini">
            </el-input>
          </el-tooltip>
        </el-form-item>
        <el-form-item>
          <!-- 自建商品传参 进来的可以修改 -->
          <el-button v-if='service_id == company_id' type="primary" class="input7" @click="submitForm('ruleForm')">保存商品
          </el-button>
          <el-button v-if='service_id == company_id' @click="delGood" type="primary">删除商品</el-button>
          <!-- <el-button v-if="showMom" type="primary" class="input7" @click="pushMother">跳转母商品</el-button> -->
        </el-form-item>
      </el-form>
    </div>
    <div class="addBrands_box" v-if="brandFlag">
      <div v-drag class="addBrands" v-if="addFlag">
        <h3>新增品牌</h3>
        <p>
          <span>名称</span>
          <el-input placeholder="必填项" size="mini" class="input8" v-model="name"></el-input>
          <span>英文名</span>
          <el-input placeholder="请输入" size="mini" class="input8" v-model="en_name"></el-input>
        </p>
        <p>
          <span>公司</span>
          <el-input placeholder="必填项" size="mini" class="input8" v-model="company"></el-input>
          <span>产地</span>
          <el-input placeholder="请输入" size="mini" class="input8" v-model="area"></el-input>
        </p>
        <p class="inputPart">
          <el-button type="primary" class="input9" @click="addBrand">确定</el-button>
          <el-button type="primary" class="input9" @click="delBrand">取消</el-button>
        </p>
      </div>
      <div class="confirm" v-if="confirmFlag">
        <h3>保存</h3>
        <p class="text">确定要保存商品信息么？</p>
        <p class="inputPart">
          <el-button type="primary" class="input9" @click="sureGood">确定</el-button>
          <el-button type="primary" class="input9" @click="delBrand">取消</el-button>
        </p>
      </div>
    </div>
    <div class="addTag_box" v-if="tagFlag">
      <div v-drag class="addTag" v-if="addTagFlag">
        <h3>编辑标签</h3>
        <el-transfer class="transfer" :titles="['标签', '已选中']" v-model="value1" :data="data" :props="{
                key: 'tag_id',
                label: 'tag_name'
                }"></el-transfer>
        <el-button type="primary" class="input9 first" @click="sureTag" size="mini">确定</el-button>
        <el-button type="primary" class="input9" @click="delTag" size="mini">取消</el-button>
      </div>
    </div>
  </div>
</template>

<script>
var isContains = function (str, substr) {
  return new RegExp(substr).test(str);
};
export default {
  data() {
    //  	  const generateData = _ => {
    //      const data1 = [];
    //      for (let i = 0; i < this.data.length; i++) {
    //        data1.push({
    //          key: this.data[i].tag_id,
    //          label:this.data[i].tag_name,
    //        });
    //      }
    //      return data1;
    //    };
    return {
      service_id: '',   //账号id
      company_id: '',  //接口返回id
      old_cost_price: 0,
      old_shop_price: 0,  //缓存的旧的价格
      priceRatio: "",
      saleState: [
        {
          value: "1",
          label: "在售",
        },
        {
          value: "0",
          label: "停售",
        },
      ],
      status: "选项1",
      packageMiddle: 0,
      link:false,
      packageBig: 0,
      price: 0,
      purchase: 0,
      long: 0,
      width: 0,
      tagList: [],
      high: 0,
      weight: 0,
      energy: false,
      protection: false,
      visible: [
        {
          value: "1",
          label: "网站可见",
        },
        {
          value: "0",
          label: "后台可见",
        },
      ],
      type: [
        {
          value: "child",
          label: "子商品",
        },
        {
          value: "mother",
          label: "母商品",
        },
        {
          value: "single",
          label: "单一商品",
        },
      ],
      goodState: [
        {
          value: "public",
          label: "公有状态",
        },
        {
          value: "private",
          label: "私有状态",
        },
      ],
      recommend: [
        {
          value: "6",
          label: "6",
        },
        {
          value: "5",
          label: "5",
        },
        {
          value: "4",
          label: "4",
        },
        {
          value: "3",
          label: "3",
        },
        {
          value: "2",
          label: "2",
        },
        {
          value: "1",
          label: "1",
        },
      ],
      integral: [
        {
          value: "-1",
          label: "-1:根据类别",
        },
        {
          value: "10",
          label: "100%",
        },
        {
          value: "9",
          label: "90%",
        },
        {
          value: "8",
          label: "80%",
        },
        {
          value: "7",
          label: "70%",
        },
        {
          value: "6",
          label: "60%",
        },
        {
          value: "5",
          label: "50%",
        },
        {
          value: "4",
          label: "40%",
        },
        {
          value: "3",
          label: "30%",
        },
        {
          value: "2",
          label: "20%",
        },
        {
          value: "1",
          label: "10%",
        },
        {
          value: "0",
          label: "不积分",
        },
      ],
      brandFlag: false,
      addFlag: false,
      delFlag: true,
      showMom: false,
      tagFlag: false,
      addTagFlag: false,
      combination: "单一商品",
      options: [],
      selectedOptions: [],
      value: "选项1",
      goodStatus: "选项1",
      ratio: "选项1",
      visibles: "选项1",
      brand: "",
      listFlag: false,
      defaultProps: {
        children: "children",
        label: "cate_name",
      },
      treeFlag: false,
      brandList: [],
      selectedId: "",
      cor_cate_id: "",
      name: "",
      company: "",
      brandId: "",
      confirmFlag: false,
      en_name: "",
      company: "",
      area: "",
      returnBrand: [],
      now: -1,
      enterFlag: true,
      now1: -1,
      enterFlag1: true,
      goodFlag: false,
      returnGood: [],
      motherInfo: {},
      rules: {
        status: [
          { required: true, message: "请选择销售状态", trigger: "change" },
        ],
        visibles: [
          { required: true, message: "请选择可见状态", trigger: "change" },
        ],
        selectedOption: [
          { required: true, message: "请选择商品分类", trigger: "change" },
        ],
        combination: [
          { required: true, message: "请选择组合类型", trigger: "change" },
        ],
        brand: [{ required: true, message: "请选择商品品牌", trigger: "blur" }],
        goodStatus: [
          { required: true, message: "请选择商品状态", trigger: "change" },
        ],
        is_put: [
          { required: true, message: "请选择上下架状态", trigger: "change" },
        ],
        name: [{ required: true, message: "请输入商品名称", trigger: "blur" }],
        tax_rate: [{ required: true, message: "请输入税率", trigger: "blur" }],
        ecurl: [
          { required: true, message: '请输入来源链接', trigger: 'blur' },
        ],
        // ecurl2: [
        //   { required: true, message: '请输入来源链接2', trigger: 'blur' },
        // ],
        // ecurl3: [
        //   { required: true, message: '请输入来源链接3', trigger: 'blur' },
        // ],
        duty: [
          { required: true, message: "请输入税收编码", trigger: "blur" }
        ],
        upc: [
          { required: true, message: "请输入商品条形码", trigger: "blur" },
          { min: 13, max: 13, message: '长度必须13个字符', trigger: 'blur' }
        ],
        sale_specifications: [
          { required: true, message: '请输入销售规格', trigger: 'blur' },
        ],
        standard_unit: [
          { required: true, message: '请输入标准计量单位', trigger: 'blur' },
        ],
        price: [
          { required: true, message: "请输入售价", trigger: "blur" },
          {
            pattern: /^(?!(0[0-9]{0,}$))[0-9]{1,}[.]{0,}[0-9]{0,}$/,
            message: "售价不能小于等于0",
          },
        ],
        purchase: [
          { required: true, message: "请输入进价", trigger: "blur" },
          {
            pattern: /^(?!(0[0-9]{0,}$))[0-9]{1,}[.]{0,}[0-9]{0,}$/,
            message: "进价不能小于等于0",
          },
        ],
        priceRatio: [
          { required: true, message: '请输入价格比例', trigger: 'blur' },
          { pattern: /^(?!(0[0-9]{0,}$))[0-9]{1,}[.]{0,}[0-9]{0,}$/, message: '价格比例不能小于等于0' }
        ],
        sn: [{ required: true, message: "请输入货号sn", trigger: "blur" }],
        company: [{ required: true, message: "请输入单位", trigger: "blur" }],
        sn: [
          { required: true, message: '请输入商品型号', trigger: 'blur' },
        ],

      },

      value1: [],
      data: [],
      // is_assemble: false,
      is_admin: 0,
      user_id: "",// 登录人id
    };
  },
  methods: {
    handleChangeRatio() {
      if (this.vuex.purchase * 1 <= 0 || this.vuex.priceRatio * 1 <= 0) {
        this.$notify.error({
          title: '提示',
          message: '进价或价格比例不能小于等于0'
        });
      } else {
        this.vuex.price = this.fixeds(this.vuex.priceRatio * this.vuex.purchase);
      }
    },
    handleChangeRatio2() {
      if (this.vuex.purchase * 1 <= 0 || this.vuex.price * 1 <= 0) {
        this.$notify.error({
          title: '提示',
          message: '进价或售价不能小于等于0'
        });
      } else {
        this.vuex.priceRatio = this.fixeds(this.vuex.price / this.vuex.purchase);
      }
    },
    handleChange1(value) {
      this.selectedOptions = value;
      if (this.selectedOptions.unit != "") {
        this.vuex.selectedOption = this.selectedOptions.cate_name;
        this.selectedId = this.selectedOptions.cate_id;
        this.vuex.company = this.selectedOptions.unit;
        this.vuex.tax_rate = this.selectedOptions.tax_rate;
        this.vuex.duty =
          this.selectedOptions.duty == "null" ? "" : this.selectedOptions.duty;
        this.treeFlag = false;
      }
    },
    handleChange(value) { },
    showBrand() {
      this.brandFlag = true;
      this.addFlag = true;
      this.name = "";
      this.en_name = "";
      this.company = "";
      this.area = "";
    },
    showTree() {
      this.treeFlag = true;
    },
    // 点击取消和×
    delBrand() {
      this.brandFlag = false;
      this.addFlag = false;
      this.confirmFlag = false;
    },
    addBrand() {
      if (this.name == "") {
        this.$notify.error({
          title: "提示",
          message: "名称不能为空",
        });
      } else if (this.company == "") {
        this.$notify.error({
          title: "提示",
          message: "公司不能为空",
        });
      } else {
        var brand = {
          brand_name: this.name,
          en_name: this.en_name,
          full_name:
            this.en_name == ""
              ? this.name
              : this.name + "(" + this.en_name + ")",
          company: this.company,
          origin: this.area,
          brand_type: 2,
        };
        this.$post("/brands-create", this.encode(brand)).then((res) => {
          if ((res.success = "true")) {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success",
            });
            this.addFlag = false;
            this.brandFlag = false;
          }
        });
      }
    },
    // 保存商品
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.selectedId == "") {
            this.$notify.error({
              title: "提示",
              message: "商品分类id为空，请选择",
            });
          } else if (this.brandId == "") {
            this.$notify.error({
              title: "提示",
              message: "商品品牌id为空，请选择",
            });
          } else {
            this.brandFlag = true;
            this.confirmFlag = true;
          }
        } else {
          return false;
        }
      });
    },
    // 删除商品
    delGood() {
      this.$confirm("是否删除该商品?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$del("/goods-delete/" + this.goodId + "/" + this.goodType).then(
            (res) => {
              if (res.success == "true") {
                this.$notify({
                  title: "成功",
                  message: res.message,
                  type: "success",
                });
                this.$router.push({ path: "/newProduct" });
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message,
                });
              }
            }
          );
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    sureGood() {
      var pack_small = {};
      var pack_centre = {};
      var pack_big = {};
      if (this.vuex.combination == "mother") {
        (pack_small = {
          package_id: this.vuex.smallId,
          name: this.vuex.company,
          type: "小",
          count: 1,
          is_default: 1,
          price: this.vuex.smallprice,
          barcode: this.vuex.smallbarcode,
        }),
          (pack_centre = {
            //                      name:'',
            //                      type:'中',
            //                      count:'',
            //                      is_default:0,
            //                        price:''
          }),
          (pack_big = {
            //                      name:'',
            //                      type:'大',
            //                      count:'',
            //                      is_default:0,
            //                      price:''
          });
      } else {
        if (this.vuex.middleUnit == "" && this.vuex.bigUnit == "") {
          (pack_small = {
            package_id: this.vuex.smallId,
            name: this.vuex.company,
            type: "小",
            count: 1,
            is_default: 1,
            price: this.vuex.smallprice,
            barcode: this.vuex.smallbarcode,
          }),
            (pack_centre = {
              //                          name:'',
              //                          type:'中',
              //                          count:'',
              //                          is_default:0,
              //                          price:''
            }),
            (pack_big = {
              //                          name:'',
              //                          type:'大',
              //                          count:'',
              //                          is_default:0,
              //                          price:''
            });
        } else if (this.vuex.bigUnit == "" && this.vuex.middleUnit != "") {
          (pack_small = {
            package_id: this.vuex.smallId,
            name: this.vuex.company,
            type: "小",
            count: 1,
            is_default: 0,
            price: this.vuex.smallprice,
            barcode: this.vuex.smallbarcode,
          }),
            (pack_centre = {
              package_id: this.vuex.middleId,
              name: this.vuex.middleUnit,
              type: "中",
              count: this.vuex.packageMiddle,
              is_default: 1,
              price: this.vuex.middleprice,
              barcode: this.vuex.centerbarcode,
            }),
            (pack_big = {
              //                          name:'',
              //                          type:'大',
              //                          count:'',
              //                          is_default:0,
              //                           price:''
            });
        } else if (this.vuex.bigUnit != "" && this.vuex.middleUnit != "") {
          (pack_small = {
            package_id: this.vuex.smallId,
            name: this.vuex.company,
            type: "小",
            count: 1,
            is_default: 0,
            price: this.vuex.smallprice,
            barcode: this.vuex.smallbarcode,
          }),
            (pack_centre = {
              package_id: this.vuex.middleId,
              name: this.vuex.middleUnit,
              type: "中",
              count: this.vuex.packageMiddle,
              is_default: 1,
              price: this.vuex.middleprice,
              barcode: this.vuex.centerbarcode,
            }),
            (pack_big = {
              package_id: this.vuex.bigId,
              name: this.vuex.bigUnit,
              type: "大",
              count: this.vuex.packageBig,
              is_default: 0,
              price: this.vuex.bigprice,
              barcode: this.vuex.bigbarcode,
            });
        } else if (this.vuex.bigUnit != "" && this.vuex.middleUnit == "") {
          (pack_small = {
            package_id: this.vuex.smallId,
            name: this.vuex.company,
            type: "小",
            count: 1,
            is_default: 1,
            price: this.vuex.smallprice,
            barcode: this.vuex.smallbarcode,
          }),
            (pack_centre = {
              //                          name:'',
              //                          type:'中',
              //                          count:'',
              //                          is_default:0,
              //                          price:''
            }),
            (pack_big = {
              package_id: this.vuex.bigId,
              name: this.vuex.bigUnit,
              type: "大",
              count: this.vuex.packageBig,
              is_default: 0,
              price: this.vuex.bigprice,
              barcode: this.vuex.bigbarcode,
            });
        }
      }
      pack_small = JSON.stringify(pack_small);
      pack_centre = JSON.stringify(pack_centre);
      pack_big = JSON.stringify(pack_big);
      if (this.vuex.ecurl2 == undefined) {
        this.vuex.ecurl2 = ''
      }
      if (this.vuex.ecurl3 == undefined) {
        this.vuex.ecurl3 = ''
      }
      var ecurlage = ''
      if (this.vuex.ecurl2 == '' && this.vuex.ecurl3 == '') {
        ecurlage = encodeURIComponent(this.vuex.ecurl)
      } else if (this.vuex.ecurl3 == '') {
        ecurlage = encodeURIComponent(this.vuex.ecurl) + ',' + encodeURIComponent(this.vuex.ecurl2)
      } else {
        ecurlage = encodeURIComponent(this.vuex.ecurl) + ',' + encodeURIComponent(this.vuex.ecurl2) + ',' + encodeURIComponent(this.vuex.ecurl3)
      }
      console.log(ecurlage, 'ecurlage');
      var good = {
        goods_id: this.goodId,
        sales_status: this.vuex.status,
        is_visible: this.vuex.visibles,
        cate_id: this.selectedId,
        type: this.vuex.combination,
        brand_id: this.brandId,
        goods_status: this.vuex.goodStatus,
        goods_name: this.trim(encodeURIComponent(this.vuex.name)),
        unit: this.trim(this.vuex.company),
        shop_price: this.vuex.price,
        cost_price: this.vuex.purchase,
        model: this.trim(encodeURIComponent(this.vuex.sn)),
        features: this.trim(encodeURIComponent(this.vuex.characteristic)),
        pack_small: pack_small,
        pack_centre: pack_centre,
        pack_big: pack_big,
        reco_degree: this.vuex.recommend,
        integral_ratio: this.vuex.ratio,
        size: this.vuex.long + "/" + this.vuex.width + "/" + this.vuex.high,
        weight: this.vuex.weight,
        pack_list: this.trim(this.vuex.packing),
        service_terms: this.trim(this.vuex.service),
        sale_specifications:this.vuex.sale_specifications,
        standard_unit:this.vuex.standard_unit,
        is_energy: this.energy == true ? 1 : 0,
        is_envirno: this.protection == true ? 1 : 0,
        duty: this.trim(this.vuex.duty),
        upc: this.trim(this.vuex.upc),
        tax_rate: this.trim(this.vuex.tax_rate),
        tag_id: this.vuex.tag,
        is_put: this.vuex.is_put,
        is_stop_produce: this.vuex.is_stop_produce == true ? 1 : 0,
        // is_assemble: this.is_assemble == true ? 1 : 0,
        sales_ratio: this.vuex.priceRatio,
        // ecurl: this.vuex.ecurl,
        // ecurl: encodeURIComponent(this.vuex.ecurl) + ',' + encodeURIComponent(this.vuex.ecurl2) + ',' + encodeURIComponent(this.vuex.ecurl3)
        ecurl: ecurlage

      };
      if (this.selectedId != this.cor_cate_id) {
        good.cor_cate_id = this.cor_cate_id;
      }
      console.log(good)
      this.$patch("/goods-update-basic", this.encode(good)).then((res) => {
        if (res.success == "true") {
          this.$notify({
            title: "成功",
            message: res.message,
            type: "success",
          });
          this.brandFlag = false;
          this.confirmFlag = false;
          // 更新商品金额
          //this.old_shop_price , this.old_cost_price

          console.log(this.vuex.is_pack)
          if (this.vuex.is_pack == 0) {

            if (this.old_shop_price != good.shop_price || this.old_cost_price != good.cost_price) {
              // console.log(this.old_shop_price , good.shop_price , this.old_cost_price , good.cost_price)
              // this.cachePrice(good.goods_id,good.shop_price,good.cost_price)
            }
          }


          this.update();

        } else {
          this.$notify.error({
            title: "提示",
            message: res.message,
          });
        }
      });
    },

    //缓存商品金额（配合组合商品接口）
    cachePrice(goods_id, shop_price, cost_price) {
      //传递的价格为差额
      //type 0等于 1加   2减
      let shop_type = ''  //售价type
      let cost_type = ''  //进价type
      // this.vuex.purchase
      // console.log(shop_price , this.old_shop_price)
      if (shop_price == this.old_shop_price) {
        shop_price = 0
        shop_type = 0
      } else if (shop_price > this.old_shop_price) {
        shop_price = (shop_price - this.old_shop_price).toFixed(2)
        shop_type = 1
      } else {
        shop_price = (this.old_shop_price - shop_price).toFixed(2)
        shop_type = 2
      }
      if (cost_price == this.old_cost_price) {
        cost_price = 0
        cost_type = 0
      } else if (cost_price > this.old_cost_price) {
        cost_price = (cost_price - this.old_cost_price).toFixed(2)
        cost_type = 1
      } else {
        cost_price = (this.old_cost_price - cost_price).toFixed(2)
        cost_type = 2
      }

      let query = {
        goods_id: goods_id,
        shop_price: shop_price,   //售价
        cost_price: cost_price,   //进价
        shop_type: shop_type,
        cost_type: cost_type,
      }
      console.log(query)
      this.$posts(
        "api/pcadmin/goods/cache/goods/price", this.encode(query)
      ).then(
        (res) => {
          if (res.status_code == 200) {

          } else {

          }
        }
      );
    },
    //分类搜索
    search1() {
      if (event.keyCode == 38 || event.keyCode == 40) return;
      if (event.keyCode == 13) {
        this.goodFlag = false;
        this.returnGood = [];
        return;
      }
      var good = {
        keyword: this.vuex.selectedOption,
      };
      this.$post("/goods-cate-three", this.encode(good)).then((res) => {
        if (res.success == "true") {
          this.returnGood = res.result;
          this.goodFlag = true;
        } else {
          this.returnGood = [];
        }
      });
    },
    selectUp1: function () {
      if (this.returnGood.length != 0) {
        if (this.enterFlag1 == true) {
          this.now1--;
          if (this.now1 <= -1) this.now1 = this.returnGood.length - 1;
          this.vuex.selectedOption = this.returnGood[this.now1].cate_name;
          this.selectedId = this.returnGood[this.now1].cate_id;
          this.vuex.company = this.returnGood[this.now1].unit;
        } else {
          this.now1 = -1;
        }
      }
    },
    selectDown1: function () {
      if (this.returnGood.length != 0) {
        if (this.enterFlag1 == true) {
          this.now1++;
          if (this.now1 == this.returnGood.length) this.now1 = 0;
          this.vuex.selectedOption = this.returnGood[this.now1].cate_name;
          this.selectedId = this.returnGood[this.now1].cate_id;
          this.vuex.company = this.returnGood[this.now1].unit;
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
    //商品分类li
    pointGood(item) {
      this.vuex.selectedOption = item.cate_name;
      this.selectedId = item.cate_id;
      this.vuex.company = item.unit;
      this.vuex.tax_rate = item.tax_rate;
      this.vuex.duty = item.duty == "null" ? "" : item.duty;
    },
    //  检索品牌
    search(e) {
      if (event.keyCode == 38 || event.keyCode == 40) return;
      if (event.keyCode == 13) {
        this.listFlag = false;
        this.returnBrand = [];
        return;
      }
      var brand = {
        name: this.vuex.brand,
      };
      this.$post("/goods-brands-query", this.encode(brand)).then((res) => {
        if (res.success == "true") {
          this.returnBrand = res.result;
          this.listFlag = true;
        } else {
          this.returnBrand = [];
        }
      });
    },
    selectUp: function () {
      if (this.returnBrand.length != 0) {
        if (this.enterFlag == true) {
          this.now--;
          if (this.now <= -1) this.now = this.returnBrand.length - 1;
          this.vuex.brand = this.returnBrand[this.now].brand_name;
          this.brandId = this.returnBrand[this.now].brand_id;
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
          this.vuex.brand = this.returnBrand[this.now].brand_name;
          this.brandId = this.returnBrand[this.now].brand_id;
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
    //   点击品牌行
    pointBrand(item) {
      this.vuex.brand = item.brand_name;
      this.brandId = item.brand_id;
      this.listFlag = false;
    },
    update() {
      this.$fetch("/goods-basic-query/" + this.goodId).then((res) => {
        if(res.result.ecurl == '') {
            this.link = false
          } else {
            this.link = true
          }

        this.company_id = res.result.company_id   //判断是否可修改 显示修改按钮

        this.vuex.is_pack = res.result.is_pack;
        this.vuex.status = res.result.sales_status.toString();
        this.vuex.visibles = res.result.is_visible.toString();
        this.vuex.selectedOption = res.result.cate_name;
        this.vuex.combination = res.result.type;
        this.vuex.brand = res.result.brand_name;
        this.vuex.sn = res.result.model;
        this.vuex.goodStatus = res.result.goods_status;
        this.vuex.name = res.result.goods_name;
        this.vuex.characteristic = res.result.features;
        this.vuex.company = res.result.unit;
        this.vuex.price = res.result.shop_price;
        this.vuex.mkt_price = res.result.mkt_price;
        this.vuex.purchase = res.result.cost_price;
        this.vuex.recommend = res.result.reco_degree.toString();
        this.vuex.ratio = res.result.integral_ratio.toString();
        this.vuex.weight = res.result.weight;
        this.vuex.packing = res.result.pack_list;
        this.vuex.tax_rate = res.result.tax_rate;
        this.vuex.duty = res.result.duty;
        this.vuex.upc = res.result.upc;
        this.vuex.sale_specifications = res.result.sale_specifications;
        this.vuex.standard_unit = res.result.standard_unit;
        // this.vuex.ecurl = res.result.ecurl.split(',');
        this.vuex.ecurl = res.result.ecurl.split(',')[0];
        this.vuex.ecurl2 = res.result.ecurl.split(',')[1];
        this.vuex.ecurl3 = res.result.ecurl.split(',')[2];
        this.vuex.service = res.result.service_terms;
        this.vuex.long = res.result.size.split("/")[0];
        this.vuex.width = res.result.size.split("/")[1];
        this.vuex.high = res.result.size.split("/")[2];
        this.selectedId = res.result.cate_id;
        this.cor_cate_id = res.result.cate_id;
        this.brandId = res.result.brand_id;
        this.vuex.is_put = res.result.is_put.toString();
        this.vuex.is_stop_produce = res.result.is_stop_produce == 1 ? true : false;
        (this.energy = res.result.is_energy == 1 ? true : false),
          (this.protection = res.result.is_envirno == 1 ? true : false),
          // (this.is_assemble = res.result.is_assemble == 1 ? true : false),
          this.$store.commit("addGoodType", res.result.type);
        this.$store.commit("addGoodCate", res.result.cate_id);
        this.$store.commit(
          "addAptFlag",
          res.result.is_energy == 1 || res.result.is_envirno == 1 ? true : false
        );
        // this.$store.commit(
        //   "addAsbFlag",
        //   res.result.is_assemble == 1 ? true : false
        // );
        this.$store.commit("addGoodName", res.result.full_name);
        this.$store.commit("addGoodSKU", res.result.sku);
        // if (this.vuex.price == 0 || this.vuex.purchase == 0) {
        //   this.vuex.priceRatio = 1.2;
        // } else {
        //   this.vuex.priceRatio = this.fixeds(this.vuex.price / this.vuex.purchase);
        // }
        this.vuex.priceRatio = this.fixeds(res.result.sales_ratio);
        for (var i = 0; i < res.result.pack.length; i++) {
          if (res.result.pack[2] == undefined) {
            this.vuex.packageBig = "";
            this.vuex.bigUnit = "";
            this.vuex.bigId = "";
            this.vuex.bigprice = "";
            this.vuex.bigbarcode = "";
          }
          if (res.result.pack[1] == undefined) {
            this.vuex.packageMiddle = "";
            this.vuex.middleUnit = "";
            this.vuex.middleId = "";
            this.vuex.middleprice = "";
            this.vuex.centerbarcode = "";
          }

          if (res.result.pack[i].type == "中") {
            this.vuex.packageMiddle = res.result.pack[i].count;
            this.vuex.middleUnit = res.result.pack[i].name;
            this.vuex.middleId = res.result.pack[i].package_id;
            this.vuex.middleprice = res.result.pack[i].price;
            this.vuex.centerbarcode = res.result.pack[i].barcode;
          } else if (res.result.pack[i].type == "大") {
            this.vuex.packageBig = res.result.pack[i].count;
            this.vuex.bigUnit = res.result.pack[i].name;
            this.vuex.bigId = res.result.pack[i].package_id;
            this.vuex.bigprice = res.result.pack[i].price;
            this.vuex.bigbarcode = res.result.pack[i].barcode;
          } else if (res.result.pack[i].type == "小") {
            this.vuex.smallId = res.result.pack[i].package_id;
            this.vuex.smallprice = res.result.pack[i].price;
            this.vuex.smallbarcode = res.result.pack[i].barcode;
          }
        }
        if (this.vuex.combination == "child") {
          this.showMom = true;
          var query = {
            goods_id: this.goodId,
          };
          this.$post("/goods-child-mother-query", this.encode(query)).then(
            (res) => {
              if (res.success == "true") {
                this.motherInfo = res.result;
              }
            }
          );
        } else {
          this.showMom = false;
        }
        this.vuex.tag = res.result.tag;
        this.value1 = this.vuex.tag;

        console.log(this.vuex)
        //缓存金额接口的 计算差额
        this.old_shop_price = Number(this.vuex.price)
        this.old_cost_price = Number(this.vuex.purchase)
        console.log(this.old_shop_price, this.old_cost_price)
      });

    },
    hide() {
      this.returnBrand = [];
      this.listFlag = false;
      this.returnGoodd = [];
      this.goodFlag = false;
      if (this.treeFlag == true) {
        this.treeFlag = false;
      }
    },
    pushMother() {
      const sku = this.motherInfo.sku;
      const id = this.motherInfo.goods_id;
      this.$router.push({ path: "/checkGoods/" + id });
    },
    modTag() {
      this.tagFlag = true;
      this.addTagFlag = true;
    },
    sureTag() {
      this.tagFlag = false;
      this.addTagFlag = false;
      this.vuex.tag = this.value1.toString();
    },
    delTag() {
      this.tagFlag = false;
      this.addTagFlag = false;
    },
    handleChange(value, direction, movedKeys) { },
  },
  computed: {
    selectedOption() {
      return this.selectedOptions[2];
    },
    vuex() {
      return this.$store.state.checkInfor.ruleForm;
    },
    vuexPages: function () {
      return this.$store.state.pages;
    },
    vuexRoute() {
      return this.$store.state.route;
    },
    goodId() {
      return this.$store.state.goodId;
    },
    goodType() {
      return this.$store.state.goodType;
    },
    goodSKU() {
      return this.$store.state.goodSKU;
    },
    bodyHeight() {
      return this.$store.state.bodyHeight;
    },
  },
  created() {
    this.is_admin = localStorage.getItem('is_admin');
    this.user_id = sessionStorage.getItem("service_id");
    // if (this.vuex.price == 0 || this.vuex.purchase == 0) {
    //   this.vuex.priceRatio = 1.2;
    // } else {
    //   this.vuex.priceRatio = this.fixeds(this.vuex.price / this.vuex.purchase);
    // }
    this.$fetch("/cate-list/part").then((res) => {
      this.options = res.result;
    });
    this.$fetch("/brands-list/1").then((res) => {
      this.brandList = res.result;
    });
    this.update();
    this.$post("/tag-query").then((res) => {
      if (res.success == "true") {
        this.data = res.result;
      }
    });

    this.service_id = sessionStorage.getItem('service_id')
  },
  watch: {
    goodId(curVal, oldVal) {
      this.$fetch("/goods-basic-query/" + curVal).then((res) => {
        if(this.result.ecurl == '') {
          this.link = false
        }else {
          this.link = true
        }
        this.company_id = res.result.company_id   //判断是否可修改 显示修改按钮
        this.vuex.status = res.result.sales_status.toString();
        this.vuex.visibles = res.result.is_visible.toString();
        this.vuex.selectedOption = res.result.cate_name;
        this.vuex.combination = res.result.type;
        this.vuex.brand = res.result.brand_name;
        this.vuex.sn = res.result.model;
        this.vuex.goodStatus = res.result.goods_status;
        this.vuex.name = res.result.goods_name;
        this.vuex.characteristic = res.result.features;
        this.vuex.company = res.result.unit;
        this.vuex.price = res.result.shop_price;
        this.vuex.mkt_price = res.result.mkt_price;
        this.vuex.purchase = res.result.cost_price;
        this.vuex.recommend = res.result.reco_degree.toString();
        this.vuex.ratio = res.result.integral_ratio.toString();
        this.vuex.weight = res.result.weight;
        this.vuex.packing = res.result.pack_list;
        this.vuex.service = res.result.service_terms;
        this.vuex.sale_specifications = res.result.sale_specifications;
        this.vuex.standard_unit = res.result.standard_unit;
        this.vuex.tax_rate = res.result.tax_rate;
        this.vuex.duty = res.result.duty;
        this.vuex.upc = res.result.upc;
        this.vuex.ecurl = res.result.ecurl.split(',')[0];
        this.vuex.ecurl2 = res.result.ecurl.split(',')[1];
        this.vuex.ecurl3 = res.result.ecurl.split(',')[2];
        // var ecurl = res.result.ecurl.split(',');
        // this.vuex.ecurl = ecurl[0]
        // this.vuex.ecurl2 = ecurl[1]
        // this.vuex.ecurl3 = ecurl[2]
        this.vuex.is_put = res.result.is_put.toString();
        this.vuex.is_stop_produce = res.result.is_stop_produce == 1 ? true : false;
        this.vuex.long = res.result.size.split("/")[0];
        this.vuex.width = res.result.size.split("/")[1];
        this.vuex.high = res.result.size.split("/")[2];
        this.selectedId = res.result.cate_id;
        this.cor_cate_id = res.result.cate_id;
        this.brandId = res.result.brand_id;
        // if (this.vuex.price == 0 || this.vuex.purchase == 0) {
        //   this.vuex.priceRatio = 1.2;
        // } else {
        //   this.vuex.priceRatio = this.fixeds(this.vuex.price / this.vuex.purchase);
        // }
        this.vuex.priceRatio = this.fixeds(res.result.sales_ratio);
        (this.energy = res.result.is_energy == 1 ? true : false),
          (this.protection = res.result.is_envirno == 1 ? true : false),
          // (this.is_assemble = res.result.is_assemble == 1 ? true : false),
          this.$store.commit("addGoodType", res.result.type);
        this.$store.commit("addGoodCate", res.result.cate_id);
        this.$store.commit(
          "addAptFlag",
          res.result.is_energy == 1 || res.result.is_envirno == 1 ? true : false
        );
        // this.$store.commit(
        //   "addAsbFlag",
        //   res.result.is_assemble == 1 ? true : false
        // );
        this.$store.commit("addGoodName", res.result.full_name);
        this.$store.commit("addGoodSKU", res.result.sku);
        for (var i = 0; i < res.result.pack.length; i++) {
          if (res.result.pack[2] == undefined) {
            this.vuex.packageBig = "";
            this.vuex.bigUnit = "";
            this.vuex.bigId = "";
            this.vuex.bigprice = "";
            this.vuex.bigbarcode = "";
          }
          if (res.result.pack[1] == undefined) {
            this.vuex.packageMiddle = "";
            this.vuex.middleUnit = "";
            this.vuex.middleId = "";
            this.vuex.middleprice = "";
            this.vuex.centerbarcode = "";
          }

          if (res.result.pack[i].type == "中") {
            this.vuex.packageMiddle = res.result.pack[i].count;
            this.vuex.middleUnit = res.result.pack[i].name;
            this.vuex.middleId = res.result.pack[i].package_id;
            this.vuex.middleprice = res.result.pack[i].price;
            this.vuex.centerbarcode = res.result.pack[i].barcode;
          } else if (res.result.pack[i].type == "大") {
            this.vuex.packageBig = res.result.pack[i].count;
            this.vuex.bigUnit = res.result.pack[i].name;
            this.vuex.bigId = res.result.pack[i].package_id;
            this.vuex.bigprice = res.result.pack[i].price;
            this.vuex.bigbarcode = res.result.pack[i].barcode;
          } else if (res.result.pack[i].type == "小") {
            this.vuex.smallId = res.result.pack[i].package_id;
            this.vuex.smallprice = res.result.pack[i].price;
            this.vuex.smallbarcode = res.result.pack[i].barcode;
          }
        }
        if (this.vuex.combination == "child") {
          this.showMom = true;
          var query = {
            goods_id: this.goodId,
          };
          this.$post("/goods-child-mother-query", this.encode(query)).then(
            (res) => {
              if (res.success == "true") {
                this.motherInfo = res.result;
              }
            }
          );
        } else {
          this.showMom = false;
        }
        this.vuex.tag = res.result.tag;
        this.value1 = this.vuex.tag;
      });
    },
  },
};
</script>

<style scoped lang='less'>
.goodInfor {
  overflow: auto;
}
.goodInfor .mains {
  padding: 10px;
  width: 850px;
  .type {
    position: relative;
    .tree {
      position: absolute;
      width: 200px;
      background-color: white;
      top: 7px;
      left: 100%;
      z-index: 10;
      border: 1px solid #eaeaea;
      line-height: 18px;
    }
    .goodlist {
      position: absolute;
      left: 0;
      top: 30px;
      z-index: 2;
      ul {
        list-style: none;
        border: 1px solid #eaeaea;
        max-height: 502px;
        overflow: hidden;
        li {
          width: 455px;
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
  .input2 {
    width: 250px;
    margin-right: 80px;
  }
  .margin {
    margin-right: 0;
  }
  .input3 {
    width: 100px;
  }
  .input4 {
    width: 60px;
  }
  .input5 {
    width: 635px;
  }
  .input6 {
    vertical-align: top;
  }
  .input7 {
    margin-left: 85px;
  }

  span {
    // width: 80px;
    display: inline-block;
    text-align: right;
  }
  .but {
    margin-top: 30px;
  }
  > div {
    margin-bottom: 10px;
    > div {
      margin-left: 3px;
      margin-right: 80px;
    }
    .margin {
      margin-right: 0;
    }
  }
  .selected {
    width: 40px;
    > div {
      input {
        background-color: black;
      }
    }
  }
}
.addBrands_box {
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 2;
  .addBrands,
  .confirm {
    width: 460px;
    height: 224px;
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
      margin-bottom: 40px;
    }
    p {
      margin-bottom: 10px;
      .input8 {
        width: 130px;
        height: 24px;
      }
      span {
        width: 70px;
        display: inline-block;
        text-align: right;
        padding-right: 5px;
      }
      .input9 {
        width: 56px;
        height: 28px;
        background-color: #1053be;
        padding: 0;
        border-color: #1053be;
        border-radius: 0;
      }
    }
    .text {
      text-align: center;
      height: 30px;
      line-height: 30px;
      font-size: 16px;
      margin-bottom: 50px;
    }
    .inputPart {
      padding-left: 170px;
      margin-top: 30px;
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
  z-index: 2;
  .addTag {
    width: 800px;
    height: 600px;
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
      margin-bottom: 40px;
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
.goodInfor .mains {
  .brand {
    position: relative;
    .brandlist {
      position: absolute;
      left: 0;
      top: 30px;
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
</style>

<style lang='less'>
.el-cascader__label {
  display: none;
}
.el-tree-node__expand-icon + span::before {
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
// .el-tree-node__children .el-tree-node__children {
//   .is-leaf + span::before {
//     content: url(../../../../static/img/Paper.png);
//   }
// }
</style>
