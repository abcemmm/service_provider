<template>
  <div class="goodInfor main-back" @click="hide">
    <!-- <div class="goodid">
			<span>商品编号：</span>
			<span>名称：</span>
		</div>
		<div class="menu">
			<a class="active">基本信息</a>
		</div> -->
    <div class="main shadow" v-bind:style="'height:'+(bodyHeight-102)+'px'">
      <el-form :model="ruleForm" :rules="rules" :inline="true" ref="ruleForm" label-width="121px" class="demo-ruleForm"
        size="mini" style="width:850px;">
        <el-form-item label="军网链接：">
          <el-checkbox v-model="link" @change="changes"></el-checkbox>
          <el-popover placement="top-start" title="提示" trigger="hover"
                  content="由于业务变动，供应商上架军网商品时需要填写3个其他平台销售链接，推送一个链接会直接审核不通过！">
                  <el-button icon="el-icon-question" type="text" slot="reference" style="font-size:16px"></el-button>
                </el-popover>
        </el-form-item><br />
        <el-form-item label="来源链接：" prop="ecurl" v-if="link">
          <el-input type="input" placeholder="最好用京东、苏宁或省级采购平台的链接" class="input5 input6" v-model="ruleForm.ecurl"
            size="mini"></el-input>
        </el-form-item>
        <el-form-item label="来源链接2：" v-if="link">
          <el-input type="input" placeholder="最好用京东、苏宁或省级采购平台的链接" class="input5 input6" v-model="ruleForm.ecurl2"
            size="mini"></el-input>
        </el-form-item>
        <el-form-item label="来源链接3：" v-if="link">
          <el-input type="input" placeholder="最好用京东、苏宁或省级采购平台的链接" class="input5 input6" v-model="ruleForm.ecurl3"
            size="mini"></el-input>
        </el-form-item>
        <el-form-item label="销售状态：" prop="status">
          <el-select v-model="ruleForm.status" placeholder="请选择" size="mini" class="input2 margin">
            <el-option v-for="item in saleState" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="可见状态：" prop="visibles">
          <el-select v-model="ruleForm.visibles" placeholder="请选择" size="mini" class="input2 margin">
            <el-option v-for="item in visible" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="TEXT.company_name_short+'分类：'" prop="selectedOption">
          <div style="width:250px;float:left;" class="type">
            <el-input placeholder="请选择" v-model="ruleForm.selectedOption" class="input-with-select" size="mini"
              @keyup.native="search1($event)" @keydown.up.native='selectUp1' @keydown.down.native='selectDown1'>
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
          <el-select v-model="ruleForm.combination" placeholder="请选择" size="mini" class="input2 margin">
            <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="商品品牌：" prop="brand">
          <div style="width:250px;float:left;" class="brand">
            <el-input placeholder="请输入内容" v-model="ruleForm.brand" class="input-with-select" size="mini"
              @keyup.native="search($event)" @keydown.up.native='selectUp' @keydown.down.native='selectDown'>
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
          <el-input placeholder="请输入内容" size="mini" class="input2 margin" style="width:250px;" v-model="ruleForm.sn">
          </el-input>
        </el-form-item>
        <el-form-item label='商品状态：' prop="goodStatus">
          <el-select v-model="ruleForm.goodStatus" size="mini" class="input2 margin">
            <el-option v-for="item in goodState" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label='上架状态：' prop="is_put">
          <el-select v-model="ruleForm.is_put" size="mini" class="input2 margin">
            <el-option value="1" label="上架"></el-option>
            <el-option value="0" label="下架"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label='标签：' v-if="is_admin == 1 ? true : false">
          <!--<el-select v-model="ruleForm.tag" size="mini" class="input2 margin">
                    <el-option
                    v-for="item in tagList"
                    :key="item.tag_id"
                    :label="item.tag_name"
                    :value="item.tag_id"
                    >
                </el-option>
              </el-select>       -->
          <el-button size='mini' type="primary" @click="modTag" v-if='labelTFlag'>编辑</el-button>
          <el-button size='mini' type="success" @click="modTag" v-if='labelFlag'>已编辑</el-button>
        </el-form-item>
        <el-form-item label="名称：" prop="name">
          <el-input placeholder="请输入内容" class="input5" size="mini" v-model="ruleForm.name"></el-input>
        </el-form-item>
        <el-form-item label="特点：">
          <el-input placeholder="请输入内容" class="input5" size="mini" v-model="ruleForm.characteristic"></el-input>
        </el-form-item>
        <el-form-item label="销售单位：" prop='company' style="margin-right:84px;">
          <el-input placeholder="请输入内容" class="input3" size="mini" v-model="ruleForm.company"></el-input>
        </el-form-item>
        <el-form-item label="商品码：">
          <el-input placeholder="请输入内容" class="input3" size="mini" v-model="ruleForm.smallbarcode"></el-input>
        </el-form-item>
        <el-form-item label="价格：">
          <el-input-number controls-position="right" placeholder="请输入内容" class="input3" size="mini" :min="0"
            v-model='ruleForm.smallprice'></el-input-number>
        </el-form-item>
        <br>
        <el-form-item label="中包装：" v-if="ruleForm.combination == 'mother'? false : true">
          <el-input-number controls-position="right" v-model="ruleForm.packageMiddle" @change="handleChange" :min="0"
            class="input3" size="mini"></el-input-number> -
          <el-input placeholder="盒" class="input4" size="mini" v-model="ruleForm.middleUnit"></el-input>
        </el-form-item>
        <el-form-item label="商品码：" v-if="ruleForm.combination == 'mother'? false : true">
          <el-input placeholder="请输入内容" class="input3" size="mini" v-model="ruleForm.centerbarcode"></el-input>
        </el-form-item>
        <el-form-item label="价格：" v-if="ruleForm.combination == 'mother'? false : true">
          <el-input-number controls-position="right" placeholder="请输入内容" class="input3" size="mini" :min="0"
            v-model='ruleForm.middleprice'></el-input-number>
        </el-form-item>
        <br v-if="ruleForm.combination == 'mother'? false : true">
        <el-form-item label="大包装：" v-if="ruleForm.combination == 'mother'? false : true">
          <el-input-number controls-position="right" v-model="ruleForm.packageBig" @change="handleChange" :min="0"
            class="input3" size="mini"
            :disabled="(ruleForm.middleUnit == '' || ruleForm.packageMiddle == 0) ? true : false"></el-input-number> -
          <el-input placeholder="箱" class="input4" size="mini" v-model="ruleForm.bigUnit"
            :disabled="(ruleForm.middleUnit == '' || ruleForm.packageMiddle == 0) ? true : false"></el-input>
        </el-form-item>
        <el-form-item label="商品码：" v-if="ruleForm.combination == 'mother'? false : true">
          <el-input placeholder="请输入内容" class="input3" size="mini" v-model="ruleForm.bigbarcode"></el-input>
        </el-form-item>
        <el-form-item label="价格：" v-if="ruleForm.combination == 'mother'? false : true">
          <el-input-number controls-position="right" placeholder="请输入内容" class="input3" size="mini" :min="0"
            v-model='ruleForm.bigprice'></el-input-number>
        </el-form-item>
        <br v-if="ruleForm.combination == 'mother'? false : true">
        <el-form-item label="售价(元)：" prop="price">
          <el-input-number controls-position="right" v-model="ruleForm.price" size="mini"></el-input-number>
        </el-form-item>
        <el-form-item label="进价(元)：" prop="purchase">
          <el-input-number controls-position="right" v-model="ruleForm.purchase" size="mini"></el-input-number>
        </el-form-item>
        <el-form-item label="价格比例：" prop="priceRatio">
          <el-input-number controls-position="right" v-model="ruleForm.priceRatio" size="mini"></el-input-number><i
            class="el-icon-mobile-phone" @click="handleChangeRatio"
            style="font-size:20px;color:#3a8ee6;vertical-align: middle;cursor:pointer"></i>
        </el-form-item>
        <el-form-item label="推荐度：">
          <el-select v-model="ruleForm.recommend" size="mini" class="input2 margin">
            <el-option v-for="item in recommend" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="积分比例：">
          <el-select v-model="ruleForm.ratio" size="mini" class="input2 margin">
            <el-option v-for="item in integral" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="尺寸(mm)：">
          长：
          <el-input-number controls-position="right" v-model="ruleForm.long" @change="handleChange" :min="0"
            class="input3" size="mini"></el-input-number>
          宽：
          <el-input-number controls-position="right" v-model="ruleForm.width" @change="handleChange" :min="0"
            class="input3" size="mini"></el-input-number>
          高：
          <el-input-number controls-position="right" v-model="ruleForm.high" @change="handleChange" :min="0"
            class="input3" size="mini"></el-input-number>
        </el-form-item>
        <el-form-item label="重量(kg)：">
          <el-input-number controls-position="right" v-model="ruleForm.weight" @change="handleChange" :min="0"
            class="input3" size="mini"></el-input-number>
        </el-form-item>
        <el-form-item label="资质：">
          <el-checkbox v-model="energy">节能</el-checkbox>
          <el-checkbox v-model="protection">环保</el-checkbox>
          <!-- <el-checkbox v-model="is_assemble">组合销售</el-checkbox> -->
        </el-form-item><br />
        <el-form-item label="税率：" prop="tax_rate">
          <el-input placeholder="请输入税率" class="input2 margin" size="mini" v-model="ruleForm.tax_rate"></el-input>
        </el-form-item>
        <el-form-item label="税收编码：" prop="duty">
          <el-input placeholder="请输入税收编码" class="input2 margin" size="mini" v-model="ruleForm.duty"></el-input>
        </el-form-item>
        <el-form-item label="条形码：" prop="upc">
          <el-input type="input" placeholder="请输入商品条形码" class="input2 margin" v-model="ruleForm.upc" size="mini">
          </el-input>
        </el-form-item>
        <el-form-item label="包装清单：">
          <el-input type="input" placeholder="请输入内容" class="input2 margin" v-model="ruleForm.packing" size="mini">
          </el-input>
        </el-form-item>
        <el-form-item label="服务条款：">
          <el-input type="input" placeholder="请输入内容" class="input5 input6" v-model="ruleForm.service" size="mini">
          </el-input>
        </el-form-item>
        <el-form-item label="销售规格：" prop="sale_specifications">
          <el-tooltip content="销售价格下可供应的商品规格，如1台、1包、1箱等" placement="top" effect="light">
            <el-input type="input" placeholder="请输入内容" class="input5 input6" v-model="ruleForm.sale_specifications" size="mini">
            </el-input>
          </el-tooltip>
        </el-form-item>
        <el-form-item label="标准计量单位：" prop="standard_unit">
          <el-tooltip content="标准包装下的商品数量，如1台、50个/包、500张/包、5包/箱等。如果有多层包装应当明确每层包装数量，如：一次性杯子、复印纸等类目按箱销售时，应当明确X个（张）/包、X包/箱" placement="top" effect="light">
            <el-input type="input" placeholder="请输入内容" class="input5 input6" v-model="ruleForm.standard_unit" size="mini">
            </el-input>
          </el-tooltip>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="input7" @click="submitForm('ruleForm')">保存商品</el-button>
          <el-button v-show="goodId == ''? false:true" @click='delGood' type="primary">删除商品</el-button>
        </el-form-item>
      </el-form>
      <el-button icon="el-icon-search" circle class="search" size="mini" @click="pointgood" type="info"></el-button>
      <el-select v-model="goodsid" size="mini" filterable class="searchinput" remote v-if="goodsflag" reserve-keyword
        @change="point" placeholder="请输入关键词或sku" :remote-method="remoteMethod" :loading="loading">
        <el-option v-for="item in goodslist" :key="item.goods_id" :label="item.goods_name" :value="item.goods_id">
        </el-option>
      </el-select>
      <div class="goodform" v-if="goodsflags">
        <table border="1px" bordercolor="#d3d3d3">
          <tr>
            <td colspan="2" style="overflow: hidden">名称：{{goodInfor.sku+' '+goodInfor.name}}</td>
          </tr>
          <tr>
            <td colspan="1">类别：{{goodInfor.cate_name}}</td>
            <td colspan="1">状态：{{goodInfor.sales_status == 1 ? '在售' : '停售'}}</td>
          </tr>
          <tr>
            <td colspan="1">可见性：{{goodInfor.is_visible == 1 ? '网站可见' : '后台可见'}}</td>
            <td colspan="1">推荐度：{{goodInfor.reco_degree}}</td>
          </tr>
          <tr>
            <td colspan="1">单位：{{goodInfor.unit}}</td>
            <td colspan="1">包装：{{goodInfor.mid_pack}}</td>
          </tr>
          <tr>
            <td colspan="1">网站售价：{{goodInfor.shop_price}}</td>
            <td></td>
          </tr>
          <tr>
            <td colspan="3">所属公司：{{company_name}}</td>
          </tr>
        </table>
      </div>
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
        <p class='inputPart'>
          <el-button type="primary" class="input9" @click="sureGood">确定</el-button>
          <el-button type="primary" class="input9" @click="delBrand">取消</el-button>
        </p>
      </div>
    </div>
    <div class="addTag_box" v-if="tagFlag">
      <div v-drag class="addTag" v-if="addTagFlag">
        <h3>编辑标签</h3>
        <el-transfer class='transfer' v-model="value1" :titles="['标签', '已选中']" :data="data" :props="{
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
}
export default {
  name: '/addGoods',
  data() {
    return {
      saleState: [{
        value: '1',
        label: '在售'
      }, {
        value: '0',
        label: '停售'
      }],
      status: '选项1',
      packageMiddle: 0,
      packageBig: 0,
      price: 0,
      purchase: 0,
      tagList: [],
      tagFlag: false,
      addTagFlag: false,
      labelTFlag: true,
      labelFlag: false,
      long: 0,
      width: 0,
      high: 0,
      weight: 0,
      energy: false,
      protection: false,
      link:false, // 军网链接
      visible: [{
        value: '1',
        label: '网站可见'
      }, {
        value: '0',
        label: '后台可见'
      }],
      type: [{
        value: 'single',
        label: '单一商品'
      }, {
        value: 'mother',
        label: '母商品'
      }],
      goodState: [{
        value: 'public',
        label: '公有状态'
      }, {
        value: 'private',
        label: '私有状态'
      }],
      recommend: [{
        value: '6',
        label: '6'
      }, {
        value: '5',
        label: '5'
      }, {
        value: '4',
        label: '4'
      }, {
        value: '3',
        label: '3'
      }, {
        value: '2',
        label: '2'
      }, {
        value: '1',
        label: '1'
      }],
      integral: [{
        value: '-1',
        label: '-1:根据类别'
      }, {
        value: '10',
        label: '100%'
      }, {
        value: '9',
        label: '90%'
      }, {
        value: '8',
        label: '80%'
      }, {
        value: '7',
        label: '70%'
      }, {
        value: '6',
        label: '60%'
      }, {
        value: '5',
        label: '50%'
      }, {
        value: '4',
        label: '40%'
      }, {
        value: '3',
        label: '30%'
      }, {
        value: '2',
        label: '20%'
      }, {
        value: '1',
        label: '10%'
      }, {
        value: '0',
        label: '不积分'
      }],
      brandFlag: false,
      addFlag: false,
      delFlag: true,
      combination: '单一商品',
      options: [],
      data: [],
      selectedOptions: [],
      value: '选项1',
      goodStatus: '选项1',
      ratio: '选项1',
      visibles: '选项1',
      brand: '',
      listFlag: false,
      defaultProps: {
        children: 'children',
        label: 'cate_name'
      },
      treeFlag: false,
      brandList: [],
      selectedId: '',
      name: '',
      company: '',
      brandId: '',
      confirmFlag: false,
      en_name: '',
      company: '',
      area: '',
      now: -1,
      now1: -1,
      enterFlag1: true,
      enterFlag: true,
      returnBrand: [],
      goodFlag: false,
      returnGood: [],
      ruleForm: {
        priceRatio: 1.2,
        status: '1',
        visibles: '1',
        selectedOption: "",
        combination: 'single',
        brand: "",
        keyWord: '',
        sn: "",
        goodStatus: "public",
        name: "",
        characteristic: '',
        company: "",
        packageMiddle: '',
        packageBig: "",
        price: "",
        purchase: "",
        middleUnit: '',
        bigUnit: '',
        recommend: '3',
        ratio: '-1',
        long: '',
        width: '',
        high: '',
        weight: '',
        packing: '',
        service: '',
        sale_specifications:'',
        standard_unit:'',
        duty: '',
        upc:'',
        tax_rate: '',
        tag: [],
        smallprice: '',
        middleprice: '',
        bigprice: '',
        smallbarcode: '',
        centerbarcode: '',
        bigbarcode: '',
        is_put: '1',
        ecurl: '',
        ecurl2: '',
        ecurl3: ''
      },
      rules: {
        status: [
          { required: true, message: '请选择销售状态', trigger: 'change' }
        ],
        visibles: [
          { required: true, message: '请选择可见状态', trigger: 'change' }
        ],
        selectedOption: [
          { required: true, message: '请选择商品分类', trigger: 'change' },
        ],
        combination: [
          { required: true, message: '请选择组合类型', trigger: 'change' }
        ],
        brand: [
          { required: true, message: '请选择商品品牌', trigger: 'blur' },
        ],
        goodStatus: [
          { required: true, message: '请选择商品状态', trigger: 'change' }
        ],
        is_put: [
          { required: true, message: '请选择上下架状态', trigger: 'change' }
        ],
        name: [
          { required: true, message: '请输入商品名称', trigger: 'blur' },
        ],
        duty: [
          { required: true, message: '请输入税收编码', trigger: 'blur' },
        ],
        upc: [
          { required: true, message: '请输入商品条形码', trigger: 'blur' },
          { min: 13, max: 13, message: '长度必须13个字符', trigger: 'blur' }
        ],
        sale_specifications: [
          { required: true, message: '请输入销售规格', trigger: 'blur' },
        ],
        standard_unit: [
          { required: true, message: '请输入标准计量单位', trigger: 'blur' },
        ],
        tax_rate: [
          { required: true, message: '请输入税率', trigger: 'blur' },
        ],
        ecurl: [
          { required: true, message: '请输入来源链接', trigger: 'blur' },
        ],
        // ecurl2: [
        //   { required: true, message: '请输入来源链接', trigger: 'blur' },
        // ],
        // ecurl3: [
        //   { required: true, message: '请输入来源链接', trigger: 'blur' },
        // ],
        price: [
          { required: true, message: '请输入售价', trigger: 'blur' },
          { pattern: /^(?!(0[0-9]{0,}$))[0-9]{1,}[.]{0,}[0-9]{0,}$/, message: '售价不能小于等于0' }
        ],
        purchase: [
          { required: true, message: '请输入进价', trigger: 'blur' },
          { pattern: /^(?!(0[0-9]{0,}$))[0-9]{1,}[.]{0,}[0-9]{0,}$/, message: '进价不能小于等于0' }
        ],
        priceRatio: [
          { required: true, message: '请输入价格比例', trigger: 'blur' },
          { pattern: /^(?!(0[0-9]{0,}$))[0-9]{1,}[.]{0,}[0-9]{0,}$/, message: '价格比例不能小于等于0' }
        ],
        company: [
          { required: true, message: '请输入单位', trigger: 'blur' },
        ],
        sn: [
          { required: true, message: '请输入商品型号', trigger: 'blur' },
        ],
      },
      value1: [],
      data: [],
      //  is_assemble:false,
      is_admin: 0,
      goodsid: '',
      goodslist: '',
      loading: false,
      goodsflag: false,
      goodInfor: {
        goods_name: '',
        cate_name: '',
        reco_degree: '',
        sales_status: 0,
        is_visible: 0,
        unit: '',
        mid_pack: '',
        cost_price: 0,
        shop_price: 0,
        goods_id: '',
        sku: '',
        name: '',
        company_id: 0
      },
      company_name: '',
      goodsflags: false
    }
  },
  methods: {
    changes() {
        if(this.link == false) {
          this.ruleForm.ecurl = ''
          this.ruleForm.ecurl2 = ''
          this.ruleForm.ecurl3 = ''
        }
    },
    point(val) {
      this.goodsflags = true
      let obj = {};
      obj = this.goodslist.find((item) => {
        return item.goods_id === val;
      });
      this.company_name = obj.company_name
      this.$fetch('/goods-basic-query/' + this.goodsid).then(res => {
        if (res.success == 'true') {
          this.goodInfor = res.result
        } else {
          this.goodInfor = null
        }
      })
    },
    pointgood() {
      this.goodsflag = !this.goodsflag
      this.goodsflags = false
      this.goodslist = []
      this.goodsid = ''
    },
    remoteMethod(query) {
      if (query !== '') {
        this.loading = true;
        setTimeout(() => {
          var good = {
            goods_name: query,
            type: 'goods'
          }
          this.$post('/goods-keyword', this.encode(good)).then(res => {
            if (res.success == 'true') {
              this.goodslist = res.result
            } else {
              this.goodslist = [
                {
                  goods_id: '',
                  goods_name: '没有匹配到的结果'
                }
              ]
            }
            this.loading = false;
          })
        }, 200);
      } else {
        this.goodslist = [];
      }
    },
    // 选择商品分类
    handleChange1(value) {
      this.selectedOptions = value
      if (this.selectedOptions.children == undefined) {
        this.ruleForm.selectedOption = this.selectedOptions.cate_name;
        this.selectedId = this.selectedOptions.cate_id;
        this.ruleForm.company = this.selectedOptions.unit;
        this.ruleForm.tax_rate = this.selectedOptions.tax_rate
        this.ruleForm.duty = this.selectedOptions.duty == 'null' ? '' : this.selectedOptions.duty
        this.treeFlag = false;
      }
    },
    handleChange(value) {
    },
    handleChangeRatio() {
      if (this.ruleForm.purchase * 1 <= 0 || this.ruleForm.priceRatio * 1 <= 0) {
        this.$notify.error({
          title: '提示',
          message: '进价或价格比例不能小于等于0'
        });
      } else {
        this.ruleForm.price = this.fixeds(this.ruleForm.priceRatio * this.ruleForm.purchase);
      }
    },
    showBrand() {

      this.brandFlag = true
      this.addFlag = true
      this.name = ''
      this.en_name = ''
      this.company = ''
      this.area = ''
    },
    showTree() {
      this.treeFlag = !this.treeFlag;
    },
    // 点击取消和×
    delBrand() {
      this.brandFlag = false
      this.addFlag = false
      this.confirmFlag = false
    },
    addBrand() {
      if (this.name == '') {
        this.$notify.error({
          title: '提示',
          message: '名称不能为空'
        });
      } else if (this.company == '') {
        this.$notify.error({
          title: '提示',
          message: '公司不能为空'
        });
      } else {
        var brand = {
          brand_name: encodeURIComponent(this.name),
          en_name: encodeURIComponent(this.en_name),
          full_name: this.en_name == '' ? encodeURIComponent(this.name) : encodeURIComponent(this.name + '(' + this.en_name + ')'),
          company: encodeURIComponent(this.company),
          origin: this.area,
          brand_type: 2,
        }
        this.$post('/brands-create', this.encode(brand))
          .then((res) => {
            if (res.success = 'true') {
              this.$notify({
                title: '成功',
                message: res.message,
                type: 'success'
              });
              this.addFlag = false;
              this.brandFlag = false;
              var brands = {
                name: brand.full_name
              }
              this.$post('/goods-brands-query', this.encode(brands))
                .then((res) => {
                  if (res.success == 'true') {
                    for (var i = 0; i < res.result.length; i++) {
                      if (encodeURIComponent(res.result[i].brand_name) == brand.full_name) {
                        this.ruleForm.brand = res.result[i].brand_name;
                        this.brandId = res.result[i].brand_id;
                      }
                    }
                  } else {

                  }
                })
            }
          })
      }
    },
    // 保存商品
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.selectedId == "") {
            this.$notify.error({
              title: '提示',
              message: '商品分类id为空，请选择'
            })
          } else if (this.brandId == '') {
            this.$notify.error({
              title: '提示',
              message: '商品品牌id为空，请选择'
            })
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
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$del('/goods-delete/' + this.goodId + '/' + this.ruleForm.combination)
          .then((res) => {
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
          })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });
      });
    },
    modTag() {
      this.tagFlag = true
      this.addTagFlag = true
    },
    sureTag() {
      this.tagFlag = false
      this.addTagFlag = false
      this.labelTFlag = false
      this.labelFlag = true
      this.ruleForm.tag = this.value1.toString()
    },
    delTag() {
      this.tagFlag = false
      this.addTagFlag = false
    },
    sureGood() {
      if (this.brandId == '') {
        this.$notify.error({
          title: '提示',
          message: '商品品牌id为空，请选择'
        })
      } else {
        //  拼接包装
        var pack_small = {}
        var pack_centre = {}
        var pack_big = {}
        if (this.ruleForm.combination == 'mother') {
          pack_small = {
            name: this.ruleForm.company,
            type: '小',
            count: 1,
            is_default: 1,
            price: this.ruleForm.smallprice,
            barcode: this.ruleForm.smallbarcode
          },

            pack_centre = {
              //                      name:'',
              //                      type:'中',
              //                      count:'',
              //                      is_default:0,
              //                        price:'',
              //                        barcode:''
            },
            pack_big = {
              //                      name:'',
              //                      type:'大',
              //                      count:'',
              //                      is_default:0,
              //                      price:'',
              //                      barcode:''
            }

        } else {
          if (this.ruleForm.middleUnit == '' && this.ruleForm.bigUnit == '') {

            pack_small = {
              name: this.ruleForm.company,
              type: '小',
              count: 1,
              is_default: 1,
              price: this.ruleForm.smallprice,
              barcode: this.ruleForm.smallbarcode
            },
              pack_centre = {
                //                          name:'',
                //                          type:'中',
                //                          count:'',
                //                          is_default:0,
                //                          price:'',
                //                          barcode:''
              },
              pack_big = {
                //                          name:'',
                //                          type:'大',
                //                          count:'',
                //                          is_default:0,
                //                          price:'',
                //                          barcode:''
              }


          } else if (this.ruleForm.bigUnit == '' && this.ruleForm.middleUnit != '') {

            pack_small = {
              name: this.ruleForm.company,
              type: '小',
              count: 1,
              is_default: 0,
              price: this.ruleForm.smallprice,
              barcode: this.ruleForm.smallbarcode
            },
              pack_centre = {
                name: this.ruleForm.middleUnit,
                type: '中',
                count: this.ruleForm.packageMiddle,
                is_default: 1,
                price: this.ruleForm.middleprice,
                barcode: this.ruleForm.centerbarcode
              },
              pack_big = {
                //                          name:'',
                //                          type:'大',
                //                          count:'',
                //                          is_default:0,
                //                           price:'',
                //                           barcode:""
              }


          } else if (this.ruleForm.bigUnit != '' && this.ruleForm.middleUnit != '') {

            pack_small = {
              name: this.ruleForm.company,
              type: '小',
              count: 1,
              is_default: 0,
              price: this.ruleForm.smallprice,
              barcode: this.ruleForm.smallbarcode
            },
              pack_centre = {
                name: this.ruleForm.middleUnit,
                type: '中',
                count: this.ruleForm.packageMiddle,
                is_default: 1,
                price: this.ruleForm.middleprice,
                barcode: this.ruleForm.centerbarcode
              },
              pack_big = {
                name: this.ruleForm.bigUnit,
                type: '大',
                count: this.ruleForm.packageBig,
                is_default: 0,
                price: this.ruleForm.bigprice,
                barcode: this.ruleForm.bigbarcode
              }

          } else if (this.ruleForm.bigUnit != '' && this.ruleForm.middleUnit == '') {

            pack_small = {
              name: this.ruleForm.company,
              type: '小',
              count: 1,
              is_default: 1,
              price: this.ruleForm.smallprice,
              barcode: this.ruleForm.smallbarcode
            },
              pack_centre = {
                //                          name:'',
                //                          type:'中',
                //                          count:'',
                //                          is_default:0,
                //                          price:'',
                //                          barcode:''
              },
              pack_big = {
                name: this.ruleForm.bigUnit,
                type: '大',
                count: this.ruleForm.packageBig,
                is_default: 0,
                price: this.ruleForm.bigprice,
                barcode: this.ruleForm.bigbarcode
              }

          }
        }
        pack_small = JSON.stringify(pack_small)
        pack_centre = JSON.stringify(pack_centre)
        pack_big = JSON.stringify(pack_big)
        if (this.ruleForm.ecurl2 == undefined) {
          this.ruleForm.ecurl2 = ''
        }
        if (this.ruleForm.ecurl3 == undefined) {
          this.ruleForm.ecurl3 = ''
        }
        var ecurlage = ''
        if (this.ruleForm.ecurl2.length < 1 && this.ruleForm.ecurl3.length < 1) {
          ecurlage = encodeURIComponent(this.ruleForm.ecurl)
        } else if (this.ruleForm.ecurl3.length < 1) {
          ecurlage = encodeURIComponent(this.ruleForm.ecurl) + ',' + encodeURIComponent(this.ruleForm.ecurl2)
        } else {
          ecurlage = encodeURIComponent(this.ruleForm.ecurl) + ',' + encodeURIComponent(this.ruleForm.ecurl2) + ',' + encodeURIComponent(this.ruleForm.ecurl3)
        }
        console.log(ecurlage, 'ecurlage');
        var good = {
          sales_status: this.ruleForm.status,
          is_visible: this.ruleForm.visibles,
          cate_id: this.selectedId,
          type: this.ruleForm.combination,
          brand_id: this.brandId,
          goods_status: this.ruleForm.goodStatus,
          goods_name: this.trim(encodeURIComponent(this.ruleForm.name)),
          unit: this.trim(this.ruleForm.company),
          shop_price: this.ruleForm.price,
          cost_price: this.ruleForm.purchase,
          model: this.trim(encodeURIComponent(this.ruleForm.sn)),
          features: this.trim(encodeURIComponent(this.ruleForm.characteristic)),
          pack_small: pack_small,
          pack_centre: pack_centre,
          pack_big: pack_big,
          reco_degree: this.ruleForm.recommend,
          integral_ratio: this.ruleForm.ratio,
          size: this.ruleForm.long + '/' + this.ruleForm.width + '/' + this.ruleForm.high,
          weight: this.ruleForm.weight,
          pack_list: this.trim(this.ruleForm.packing),
          service_terms: this.trim(this.ruleForm.service),
          is_energy: this.energy == true ? 1 : 0,
          is_envirno: this.protection == true ? 1 : 0,
          duty: this.trim(this.ruleForm.duty),
          upc: this.trim(this.ruleForm.upc),
          tax_rate: this.trim(this.ruleForm.tax_rate),
          sale_specifications:this.ruleForm.sale_specifications,
          standard_unit:this.ruleForm.standard_unit,
          tag_id: this.ruleForm.tag,
          is_put: this.ruleForm.is_put,
          // ecurl: this.ruleForm.ecurl + ',' + this.ruleForm.ecurl2 + ',' + this.ruleForm.ecurl3
          // ecurl: encodeURIComponent(this.ruleForm.ecurl) + ',' + encodeURIComponent(this.ruleForm.ecurl2) + ',' + encodeURIComponent(this.ruleForm.ecurl3)
          ecurl: ecurlage


          // is_assemble:this.is_assemble == true ? 1 : 0,
        }
        this.$post('/goods-create-basic', this.encode(good))
          .then((res) => {
            if (res.success == 'true') {
              this.$notify({
                title: '成功',
                message: res.message,
                type: 'success'
              });
              var clear = {
                status: '1',
                visibles: '1',
                selectedOption: "",
                combination: 'single',
                brand: "",
                sn: "",
                goodStatus: "public",
                name: "",
                characteristic: '',
                company: "",
                packageMiddle: '',
                packageBig: "",
                price: "",
                purchase: "",
                middleUnit: '',
                bigUnit: '',
                recommend: '3',
                ratio: '-1',
                long: '',
                width: '',
                high: '',
                weight: '',
                packing: '',
                service: '',
                tax_rate: '',
                sale_specifications:'',
                standard_unit:'',
                duty: '',
                upc: '',
                tag: '',
                smallprice: '',
                middleprice: '',
                bigprice: '',
                smallbarcode: '',
                centerbarcode: '',
                bigbarcode: '',
                is_put: '1',
                priceRatio: 1.2,
                ecurl: ''
              }
              this.ruleForm = clear
              this.energy = false
              this.dprotection = false
              this.brandFlag = false
              this.confirmFlag = false

              // for(var i=0;i<this.vuexPages.length;i++){
              //     if(this.vuexPages[i].n == '创建商品'){
              //         this.$store.commit('delPage',i)
              //     }
              // }
              // 如果保存的是母商品，显示sku分类
              if (res.result.type == 'mother') {
                const id = res.result.goods_id
                this.$router.push({ path: '/checkGoods/' + id + '/' + sessionStorage.service_id })
                this.$store.commit('addGoodType', res.result.type)
                this.$store.commit('addAptFlag', res.result.is_energy == 1 || res.result.is_envirno == 1 ? true : false)

              } else {
                const id = res.result.goods_id
                this.$router.push({ path: '/checkGoods/' + id + '/' + sessionStorage.service_id })
                this.$store.commit('addGoodType', res.result.type)
                this.$store.commit('addAptFlag', res.result.is_energy == 1 || res.result.is_envirno == 1 ? true : false)
              }
              // 显示删除按钮
              this.delFlag = true

              if (this.energy == true || this.protection == true) {
                this.$store.commit('addAptFlag', true)
              }
              // if(this.is_assemble == true){
              //   this.$store.commit('addAsbFlag',true)
              // }
            } else {
              this.$notify.error({
                title: '提示',
                message: res.message
              })
            }
          })
      }
    },
    //分类搜索
    search1() {
      if (event.keyCode == 38 || event.keyCode == 40) return;
      if (event.keyCode == 13) {
        this.goodFlag = false
        this.returnGood = []
        return
      }
      var good = {
        keyword: this.ruleForm.selectedOption
      }
      this.$post('/goods-cate-three', this.encode(good))
        .then((res) => {
          if (res.success == 'true') {
            this.returnGood = res.result
            this.goodFlag = true
          } else {
            this.returnGood = []
          }
        })
    },
    selectUp1: function () {
      if (this.returnGood.length != 0) {
        if (this.enterFlag1 == true) {
          this.now1--;
          if (this.now1 <= -1) this.now1 = this.returnGood.length - 1;
          this.ruleForm.selectedOption = this.returnGood[this.now1].cate_name
          this.selectedId = this.returnGood[this.now1].cate_id
          this.ruleForm.company = this.returnGood[this.now1].unit

        } else {
          this.now1 = -1
        }
      }
    },
    selectDown1: function () {
      if (this.returnGood.length != 0) {
        if (this.enterFlag1 == true) {
          this.now1++;
          if (this.now1 == this.returnGood.length) this.now1 = 0;
          this.ruleForm.selectedOption = this.returnGood[this.now1].cate_name
          this.selectedId = this.returnGood[this.now1].cate_id
          this.ruleForm.company = this.returnGood[this.now1].unit

        } else {
          this.now1 = -1
        }
      }
    },
    enter1() {
      this.enterFlag1 = false
      this.now1 = -1
    },
    out1() {
      this.enterFlag1 = true
      this.now1 = -1
    },
    //商品分类li
    pointGood(item) {
      this.ruleForm.selectedOption = item.cate_name
      this.selectedId = item.cate_id;
      this.ruleForm.tax_rate = item.tax_rate
      this.ruleForm.duty = item.duty == 'null' ? '' : item.duty
      this.ruleForm.company = item.unit;
    },
    //  检索品牌
    search(e) {
      e = e || event
      if (e.keyCode == 38 || e.keyCode == 40) return;
      if (e.keyCode == 13) {
        this.listFlag = false
        this.returnBrand = []
        return
      }
      var brand = {
        name: this.ruleForm.brand
      }
      this.$post('/goods-brands-query', this.encode(brand))
        .then((res) => {
          if (res.success == 'true') {
            this.returnBrand = res.result
            this.listFlag = true
          } else {
            this.returnBrand = []
          }
        })
    },
    selectUp: function () {
      if (this.returnBrand.length != 0) {
        if (this.enterFlag == true) {
          this.now--;
          if (this.now <= -1) this.now = this.returnBrand.length - 1;
          this.ruleForm.brand = this.returnBrand[this.now].brand_name
          this.brandId = this.returnBrand[this.now].brand_id
        } else {
          this.now = -1
        }
      }
    },
    selectDown: function () {
      if (this.returnBrand.length != 0) {
        if (this.enterFlag == true) {
          this.now++;
          if (this.now == this.returnBrand.length) this.now = 0;
          this.ruleForm.brand = this.returnBrand[this.now].brand_name
          this.brandId = this.returnBrand[this.now].brand_id
        } else {
          this.now = -1
        }
      }
    },
    enter() {
      this.enterFlag = false
      this.now = -1
    },
    out() {
      this.enterFlag = true
      this.now = -1
    },
    hide() {
      this.returnBrand = []
      this.listFlag = false
      this.goodFlag = false
      this.returnGood = []
      if (this.treeFlag == true) {
        this.treeFlag = false
      }

    },
    //   点击品牌行
    pointBrand(item) {
      this.ruleForm.brand = item.brand_name;
      this.brandId = item.brand_id;
      this.listFlag = false;
    },
  },
  computed: {
    goodId() {
      console.log(this.$store.state)
      return this.$store.state.goodId
    },
    bodyHeight() {
      return this.$store.state.bodyHeight
    },
    vuexPages() {
      return this.$store.state.pages
    },
    vuexRoute() {
      return this.$store.state.route
    },
  },
  created() {
    this.is_admin = localStorage.getItem('is_admin')
    this.$fetch('/cate-list/part')
      .then((res) => {
        this.options = res.result
      })
    this.$post('/tag-query')
      .then((res) => {
        if (res.success == 'true') {
          this.tagList = res.result
        }
      })
    this.$post('/tag-query')
      .then((res) => {
        if (res.success == 'true') {
          this.data = res.result
        }
      })
  },
  // beforeRouteEnter(to, from, next) {
  //     next(vm=>{
  //          var clear = {
  //             status:'1',
  //             visibles:'1',
  //             selectedOption:"",
  //             combination:'single',
  //             brand:"",
  //             sn:"",
  //             goodStatus:"public",
  //             name:"",
  //             characteristic:'',
  //             company:"",
  //             packageMiddle:'',
  //             packageBig:"",
  //             price:"",
  //             purchase:"",
  //             middleUnit:'',
  //             bigUnit:'',
  //             recommend:'3',
  //             ratio:'-1',
  //             long:'',
  //             width:'',
  //             high:'',
  //             weight:'',
  //             packing:'',
  //             service:'',
  //             tag:'',
  //             smallprice:'',
  // 	            middleprice:'',
  // 	            bigprice:'',
  // 	            smallbarcode:'',
  // 	            centerbarcode:'',
  // 	            bigbarcode:''
  //         }
  //         vm.$store.commit("clearGoodInfor",clear)
  //     })
  // }

}
</script>

<style scoped lang='less'>
.goodInfor {
  padding: 10px;
}
.goodInfor .main {
  padding: 10px;
  overflow: auto;
  position: relative;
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
      max-height: 400px;
      overflow: auto;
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
    width: 20px;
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
  .search {
    position: absolute;
    top: 10px;
    right: 10px;
  }
  .searchinput {
    width: 200px;
    position: absolute;
    top: 50px;
    right: 10px;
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
.goodInfor .main {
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
.goodid {
  width: 100%;
  height: 34px;
  background-color: black;
  span {
    height: 34px;
    line-height: 34px;
    display: inline-block;
    color: white;
    margin-right: 30px;
    padding-left: 30px;
  }
}
.menu {
  width: 100%;
  height: 33px;
  border-bottom: 1px solid #e0e0e0;
  a {
    width: 90px;
    height: 33px;
    display: inline-block;
    text-align: center;
    line-height: 33px;
    color: black;
  }
  .active {
    background-color: #dadada;
  }
}
.goodform {
  width: 500px;
  position: absolute;
  top: 80px;
  right: 10px;
  background: #fff;
}
.goodform table {
  margin-top: 6px;
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  text-indent: 20px;
  border: none;
}
table tr {
  height: 32px;
  border: none;
  color: #101010;
  display: flex;
  line-height: 32px;
}
table tr:nth-child(1) {
  background-color: #dddddd;
}
table td {
  flex: 1;
  border-left: none;
  border-right: none;
  border-top: none;
  border-bottom: 1px solid #dddddd;
}
</style>


