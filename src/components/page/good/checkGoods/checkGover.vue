<template>
  <div class="checkGover">
    <div class="left shadow_down white" v-bind:style="'height:' + (bodyHeight - 193) + 'px'">
      <el-button type="success" class="wid200" @click="add" v-if="$route.params.type == service_id">新建</el-button>
      <el-tag class="wid200" size="normal" style="text-align:center" v-if="gover.length == 0">暂未添加平台</el-tag>
      <el-button class="wid200" v-for="(item,index) in gover" :key="index" @click="detail(item)" :title="item.govers.name">
        {{item.govers.name}}</el-button>
    </div>
    <div class="right shadow_down white" v-bind:style="'height:' + (bodyHeight - 193) + 'px'" v-if="detail_flag"
      @click="treeFlag = false;brandFlag = false">
      <h3>
        {{gover_name}}
        <!-- <el-switch v-model="is_important" active-text="重点商品" inactive-text="自选商品" :active-value="1" :inactive-value="0"
          v-if="alias_name == 'shx_jw'">
        </el-switch> -->
        <el-select v-model="is_important" size="mini" v-if="alias_name == 'shx_jw'">
          <el-option :value="0" label="自选"></el-option>
          <el-option :value="1" label="重点"></el-option>
          <el-option :value="2" label="快速"></el-option>
        </el-select>
      </h3>
      <div class="search">
        平台品牌：
        <el-input @input="finds" size="mini" class="wid500" placeholder="选择平台品牌" v-model="brand_name" v-if="brandflag" @focus="clear">
        </el-input>
        <br>
        <br>
        平台分类：
        <el-input @click.stop.native="find" size="mini" class="wid500" placeholder="选择平台分类" v-model="cate_name">
        </el-input>
        <el-tree :data="options" :props="defaultProps" @node-click="handleNodeClick" node-key="id"
          :default-expanded-keys="[0]" :accordion="true" v-if="treeFlag" :filter-node-method="filterNode" ref="tree">
        </el-tree>
        <div class="brandlist" v-if="brandFlag">
          <ul>
            <li v-for="(item,index) in returnBrand" :key="index" @click="pointBrand(item)">{{item.brand_name}}</li>
          </ul>
        </div>
      </div>

      <div class="part" v-if="jwflag">
        <div>
          <div class="top">
            <span>分类属性</span>
          </div>
          <div class="middle" v-bind:style="'height:' + (bodyHeight - 390) + 'px'">
            <div class="bidding" v-for="(item,index) in shu1" :key="index">
              <p>
                <span v-if="is_important == 2">{{ item.isrequires == "true" ? "*" : "" }}</span>
                <span v-else>{{ item.isrequire == "true" ? "*" : "" }}</span> 
                {{item.param_name}}：{{item.input_type == 6 ? '( 链接 )':''}}
              </p>
              <el-input filterable style="width:100%;" size="mini" v-model="forms[item.param_id].value">
              </el-input>
            </div>
            <div class="bidding" v-for="(item,index) in num1" :key="index">
              <p>
                <span v-if="is_important == 2">{{ item.isrequires == "true" ? "*" : "" }}</span>
                <span v-else>{{ item.isrequire == "true" ? "*" : "" }}</span> 
                {{item.param_name}}：
              </p>
              <el-input type="number" filterable style="width:100%;" size="mini" v-model="forms[item.param_id].value">
              </el-input>
            </div>
            <div class="bidding" v-for="(item,index) in dan1" :key="index">
              <p>
                <span v-if="is_important == 2">{{ item.isrequires == "true" ? "*" : "" }}</span>
                <span v-else>{{ item.isrequire == "true" ? "*" : "" }}</span> 
                {{item.param_name}}：
              </p>
              <el-select filterable style="width:100%;" size="mini" v-model="forms[item.param_id].value">
                <el-option v-for="items in item.paramsvalues" :key="items.value_id" :label="items.value_text"
                  :value="items.value_id"></el-option>
              </el-select>
            </div>
            <div class="bidding" v-for="(item,index) in duo1" :key="index">
              <p>
                <span v-if="is_important == 2">{{ item.isrequires == "true" ? "*" : "" }}</span>
                <span v-else>{{ item.isrequire == "true" ? "*" : "" }}</span> 
                {{item.param_name}}：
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

      <div class="part" v-if="tjflag">
        <div>
          <div class="top" >
            <span>分类属性</span>
          </div>
          <div class="middle" v-bind:style="'height:' + (bodyHeight - 390) + 'px'">
            <div class="bidding" v-for="(item, index) in shu1" :key="index">
              <p>
                <span>{{ item.is_must == "true" ? "*" : "" }}</span>
                {{ item.name }}：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="forms[item.name].value">
              </el-input>
            </div>
            <div class="bidding" v-for="(item, index) in dan1" :key="index">
              <p>
                <span>{{ item.is_must == "true" ? "*" : "" }}</span>
                {{ item.name }}：
              </p>
              <el-select filterable style="width: 100%" size="mini" v-model="forms[item.name].value">
                <el-option v-for="items in item.values" :key="items.name" :label="items.name"
                  :value="items.name"></el-option>
              </el-select>
            </div>
            <div class="bidding" v-for="(item, index) in duo1" :key="index">
              <p>
                <span>{{ item.is_must == "true" ? "*" : "" }}</span>
                {{ item.name }}：
              </p>
              <el-select filterable style="width: 100%" size="mini" v-model="forms[item.name].value" multiple>
                <el-option v-for="items in item.values" :key="items.name" :label="items.name"
                  :value="items.name"></el-option>
              </el-select>
            </div>
          </div>
          <div class="bottom">
            <el-button size="mini" @click="closetj" type="primary">确认</el-button>
          </div>
        </div>
      </div>

      <div class="part" v-if="ycflag">
        <div>
          <div class="top">
            <span>分类属性</span>
          </div>
          <div class="middle" v-bind:style="'height:' + (bodyHeight - 390) + 'px'">
            <h3>销售属性</h3>
            <div class="bidding" v-for="(item,index) in dan1" :key="index">
              <p>
                <span>{{item.option_type == 1 ? '*':''}}</span>
                {{item.attr_name}}：
              </p>
              <el-select filterable style="width:100%;" size="mini" v-model="forms[item.category_attr_id].value">
                <el-option v-for="items in item.attr_values" :key="items.category_attr_value_id"
                  :label="items.attr_value_name" :value="items.category_attr_value_id"></el-option>
              </el-select>
            </div>
            <div class="bidding" v-for="(item,index) in duo1" :key="index">
              <p>
                <span>{{item.option_type == 1 ? '*':''}}</span>
                {{item.attr_name}}：
              </p>
              <el-select filterable style="width:100%;" size="mini" v-model="forms[item.category_attr_id].value"
                multiple>
                <el-option v-for="items in item.attr_values" :key="items.category_attr_value_id"
                  :label="items.attr_value_name" :value="items.category_attr_value_id"></el-option>
              </el-select>
            </div>
            <div class="bidding" v-for="(item,index) in shu1" :key="index">
              <p>
                <span>{{item.option_type == 1 ? '*':''}}</span>
                {{item.attr_name}}：
              </p>
              <el-input filterable style="width:100%;" size="mini" v-model="forms[item.attr_id].value">
              </el-input>
            </div>
            <h3>商品属性</h3>
            <div class="bidding" v-for="(item,index) in dan2" :key="index">
              <p>
                <span>{{item.option_type == 1 ? '*':''}}</span>
                {{item.attr_name}}：
              </p>
              <el-select filterable style="width:100%;" size="mini" v-model="forms[item.category_attr_id].value">
                <el-option v-for="items in item.attr_values" :key="items.category_attr_value_id"
                  :label="items.attr_value_name" :value="items.category_attr_value_id"></el-option>
              </el-select>
            </div>
            <div class="bidding" v-for="(item,index) in duo2" :key="index">
              <p>
                <span>{{item.option_type == 1 ? '*':''}}</span>
                {{item.attr_name}}：
              </p>
              <el-select filterable style="width:100%;" size="mini" v-model="forms[item.category_attr_id].value"
                multiple>
                <el-option v-for="items in item.attr_values" :key="items.category_attr_value_id"
                  :label="items.attr_value_name" :value="items.category_attr_value_id"></el-option>
              </el-select>
            </div>
            <div class="bidding" v-for="(item,index) in shu2" :key="index">
              <p>
                <span>{{item.option_type == 1 ? '*':''}}</span>
                {{item.attr_name}}：
              </p>
              <el-input style="width:100%;" size="mini" v-model="forms[item.attr_id].value">
              </el-input>
            </div>
          </div>

          <div class="bottom" v-if="$route.params.type == service_id">
            <el-button size="mini" @click="closeyc" type="primary">确认</el-button>
          </div>
        </div>
      </div>

      <div class="part" v-if="bbflag">
        <div>
          <div class="top">
            <span>分类属性</span>
          </div>
          <div class="middle" v-bind:style="'height:' + (bodyHeight - 390) + 'px'">
            <h3>商品属性</h3>
            <div class="bidding" v-for="(item,index) in shu1" :key="index">
              <p>
                <span>*</span>
                {{item.attr_name}}：
              </p>
              <el-input style="width:100%;" size="mini" v-model="forms[item.id].value"></el-input>
            </div>
          </div>
          <div class="bottom" v-if="$route.params.type == service_id">
            <el-button size="mini" @click="closebb" type="primary">确认</el-button>
          </div>
        </div>
      </div>

      <div class="part" v-if="whflag">
        <div>
          <div class="top">
            <span>分类属性</span>
          </div>
          <div class="middle" v-bind:style="'height:' + (bodyHeight - 390) + 'px'">
            <div class="bidding" v-for="(item,index) in dan1" :key="index">
              <p>
                <!-- <span>*</span> -->
                {{item.attr_name}}：
              </p>
              <el-input style="width:100%;" size="mini" v-model="forms[item.attr_name].value" clearable></el-input>
            </div>
          </div>
          <div class="bottom" v-if="$route.params.type == service_id">
            <el-button size="mini" @click="closewh" type="primary">确认</el-button>
          </div>
        </div>
      </div>
      <div class="part" v-if="otherflag && $route.params.type == service_id">
        <el-button size="mini" @click="close" type="primary">确认</el-button>
      </div>

      <div class="part parts" v-if="is_open_goodsexternalprice == 1">
        <div>
          <div class="top">
            <span>商品配置</span>
          </div>
          <div class="middle" v-bind:style="'height:' + (bodyHeight - 390) + 'px'">
            <div class="bidding" v-if="alias_name == 'hljzfcg'">
              <p>
                <span>*</span>
                类型：
              </p>
              <el-select filterable style="width: 100%" size="mini" v-model="type_code">
                <el-option label="其他参考平台" :value="1"></el-option>
                <el-option label="上传交易合同" :value="2"></el-option>
              </el-select>
            </div>
            <div class="bidding" v-if="type_code == 2">
              <p>
                <span>*</span>
                参考价格：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="reference_price">
              </el-input>
            </div>
            <h3 v-if="alias_name == 'hljzfcg'">平台价格链接</h3>
            <span style="color:#409EFF" v-if="alias_name == 'hljzfcg'">参考价格(其他参考平台时参考价格是四组价格的平均值，上传交易合同和发票的时候，参考价格就是传过来的)</span>
            <div class="bidding">
              <p>
                <span>{{ type_code == 1 ? "*" : "" }}</span>
                京东价格：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="jd_price">
              </el-input>
            </div>
            <div class="bidding">
              <p>
                <span></span>
                京东链接：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="jd_url">
              </el-input>
            </div>
            <div class="bidding">
              <p>
                <span>{{ type_code == 1 ? "*" : "" }}</span>
                苏宁价格：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="suning_price">
              </el-input>
            </div>
            <div class="bidding">
              <p>
                <span></span>
                苏宁链接：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="suning_url">
              </el-input>
            </div>
            <div class="bidding">
              <p>
                <span>{{ type_code == 1 ? "*" : "" }}</span>
                国美价格：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="gome_price">
              </el-input>
            </div>
            <div class="bidding">
              <p>
                <span></span>
                国美链接：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="gome_url">
              </el-input>
            </div>
            <div class="bidding">
              <p>
                <span>{{ type_code == 1 ? "*" : "" }}</span>
                其他省级政府采购网价格：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="other_gover_price">
              </el-input>
            </div>
            <div class="bidding">
              <p>
                <span></span>
                其他省级政府采购网链接：
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="other_gover_url">
              </el-input>
            </div>
            <div class="bidding" v-if="type_code == 2">
              <p>
                <span>*</span>
                附件：
              </p>
              <el-tag :key="tag" v-for="tag in appendix_urls" closable :disable-transitions="false"
                @close="handleClose(tag)">
                {{ tag }}
              </el-tag>
              <el-upload class="upload-demo" drag action="#" :show-file-list="false" :http-request="upload">
                <i class="el-icon-upload"></i>
                <div class="el-upload__text">
                  将文件拖到此处，或<em>点击上传</em>
                </div>
              </el-upload>
            </div>
            <span style="color:#409EFF" v-if="type_code == 2">附件地址(当上传交易合同和发票时，至少上传2个附件，包含合同和发票）</span>
            <h3 v-if="alias_name == 'hljzfcg'">节能环保</h3>
            <div class="bidding" v-if="alias_name == 'hljzfcg'">
              <p>
                <span></span>
                是否节能：
              </p>
              <el-select style="width: 100%" size="mini" v-model="is_energysav">
                <el-option label="否" :value="0"></el-option>
                <el-option label="是" :value="1"></el-option>
              </el-select>
            </div>
            <div class="bidding" v-if="is_energysav == 1">
              <p>
                <span>*</span>
                节能附件地址
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="jieneng_enclosure_address">
              </el-input>
            </div>
            <div class="bidding" v-if="alias_name == 'hljzfcg'">
              <p>
                <span></span>
                是否环保：
              </p>
              <el-select style="width: 100%" size="mini" v-model="is_environmental">
                <el-option label="否" :value="0"></el-option>
                <el-option label="是" :value="1"></el-option>
              </el-select>
            </div>
            <div class="bidding" v-if="is_environmental == 1">
              <p>
                <span>*</span>
                环保附件地址
              </p>
              <el-input filterable style="width: 100%" size="mini" v-model="huanbao_enclosure_address">
              </el-input>
            </div>
          </div>
          <div class="bottom" v-if="$route.params.type == service_id">
            <el-button size="mini" @click="savehlj" type="primary">保存</el-button>
          </div>
        </div>
      </div>

      <div class="part parts" v-if="alias_name == 'fujian_plat'">
        <div>
          <div class="top">
            <span>商品承诺</span>
          </div>
          <div class="middle" v-bind:style="'height:' + (bodyHeight - 390) + 'px'">
            <div class="bidding" v-for="(item, index) in rule" :key="index">
              <h6>{{item.promisename}}</h6>
              <p>
                <span v-if="item.isfile == 1">*</span>
                附件地址：
              </p>
              <el-input style="width: 80%;float:left" size="mini" v-model="item.promise_path" disabled></el-input>
              <el-button type="primary" size="mini" style="width: 20%;float:left" @click="sc(item)">上传</el-button>
              <p>
                <span v-if="item.isremark == 1">*</span>
                备注：
              </p>
              <el-input style="width: 100%" size="mini" v-model="item.remark"></el-input>
            </div>
          </div>
          <div class="bottom" v-if="$route.params.type == service_id">
            <el-button size="mini" @click="saverule" type="primary">保存</el-button>
          </div>
        </div>
      </div>
    </div>
    <el-dialog title="新增商品平台" :visible.sync="dialogFormVisible">
      <el-select v-model="gover_id" placeholder="请选择平台" style="width:100%" filterable>
        <el-option v-for="(item,index) in platform" :key="index" :label="item.name" :value="item.id"></el-option>
      </el-select>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="sure">确 定</el-button>
      </div>
    </el-dialog>
    <div class="darkBoxs" v-if="copyflag">
      <div class="main mainss">
        <div class="top">
          <span>上传</span>
          <i class="el-icon-close right" @click="copyflag = false"></i>
        </div>
        <div class="xuxian">
          <el-upload
            class="upload-demo"
            drag
            action="#"
            :http-request="beforeUpload"
            :show-file-list="false"
            style="margin: 50px 0 0 225px"
          >
            <i class="el-icon-upload"></i>
            <div class="el-upload__text">
              将文件拖到此处，或<em>点击上传</em>
            </div>
            <div class="el-upload__tip" slot="tip">
              只能上传jpg,png.gif,doc文件，不能超过5MB
            </div>
          </el-upload>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        service_id: sessionStorage.getItem("service_id"),
        dialogFormVisible: false,
        gover_id: '',
        gover_name: '',
        plat_code: '',
        is_open_goodsexternalprice: 0,
        platform: [],
        gover: [],
        detail_flag: false,
        cate_name: '',
        treeFlag: false,
        defaultProps: {
          children: "children",
          label: "cate_name"
        },
        options: [],
        cate_id: '',
        cate_num: '',


        jwflag: false,
        jwform: [],

        dan1: [],
        duo1: [],
        boo1: [],
        shu1: [],
        dan2: [],
        duo2: [],
        boo2: [],
        shu2: [],
        forms: {},
        ycflag: false,

        bbflag: false,

        whflag: false,
        otherflag: false,

        brandflag: false,
        brand_name: '',
        brand_num: '',
        brand_id: '',
        brandFlag: false,
        is_important: 1,
        
        tjflag: false,

        type_code: 1,
        reference_price: "",
        appendix_urls: [],
        jd_price: "",
        jd_url: "",
        suning_price: "",
        suning_url: "",
        gome_price: "",
        gome_url: "",
        other_gover_price: "",
        other_gover_url: "",
        cate_name: '',
        is_energysav: 0,
        is_environmental: 0,
        jieneng_enclosure_address: '',
        huanbao_enclosure_address: '',


        rule:null,
        copyflag:false,
        item:null,
        chooseGood:null
      };
    },
    methods: {
      sc(item){
        this.item = item
        this.copyflag = true
      },
      beforeUpload(file) {
        const loading = this.$loading({
          lock: true,
          text: "Loading",
          spinner: "el-icon-loading",
          background: "rgba(0, 0, 0, 0.7)",
        });
        let fd = new FormData();
        fd.append("file", file.file);
        fd.append('folder', 'gover/fujian')
        this.$posts("api/pcadmin/oss/upload", fd).then(
          (res) => {
              this.$notify({
                title: "成功",
                message: '上传成功',
                type: "success",
              });
              this.copyflag = false;
              this.item.promise_path = res.url
              loading.close();
          },
          (err) => {
            this.$notify.error({
              title: "提示",
              message: "上传失败",
            });
            loading.close();
          }
        );
        return false; // 返回false不会自动上传
      },
      getRuleInfo(){
        console.log(this.cate_num);
        
        var query = {
          gover_id:this.gover_ids,
          sku:this.goodSKU
        };
        this.$postss(
          "/api/yggc/getProductPromise",this.encode(query)
        ).then((res) => {
          if (res.status_code == 200) {
            // if(res.data.length != 0){
              var results = res.data
              var query = {
                cate_num: this.cate_num,
                gover_id: this.gover_ids,
              };
              this.$postss("api/yggc/getProductPromiseRule", this.encode(query)).then(
                (res) => {
                  if (res.status_code != 200) {
                    this.rule = null
                  } else {
                    if(res.data.length == 0){
                      this.rule = null
                      return
                    }
                    var result = res.data
                    var obj = []
                    for (let i = 0; i < result.length; i++) {
                      const element = result[i];
                      element.promise_path = ''
                      element.remark = ''
                      if(element.isdefault == 1){
                        obj.push(element)
                      }
                    }
                    for (let i = 0; i < obj.length; i++) {
                      const element = obj[i];
                      for (let j = 0; j < results.length; j++) {
                        const elements = results[j];
                        if(element.regionpromiseguid == elements.region_promise_guid){
                          if(elements.promise_path != ''){
                            element.promise_path = elements.promise_path
                          }
                          if(elements.remark != ''){
                            element.remark = elements.remark
                          }
                        }
                      }
                    }
                    this.rule = obj
                    this.ruleflag = true
                    this.ruleName = "修改承诺";
                  }
                }
              );
            // }
          }
        });
      },
      saverule(){
        for (let i = 0; i < this.rule.length; i++) {
          const element = this.rule[i];
          if(element.isfile == 1 && element.promise_path == ''){
            this.$notify.error({
              title: "提示",
              message: element.promisename+"附件不能为空",
            });
            this.ruleflag = true
            return
          }
          if(element.isremark == 1 && element.remark == ''){
            this.$notify.error({
              title: "提示",
              message: element.promisename+"备注不能为空",
            });
            this.ruleflag = true
            return
          }
        }
        var obj = []
        for (let i = 0; i < this.rule.length; i++) {
          const element = this.rule[i];
          obj.push({
            region_promise_guid:element.regionpromiseguid,
            promise_path:element.promise_path,
            remark:element.remark,
          })
        }
        const query = {
          gover_id: this.gover_ids,
          cate_num: this.cate_num,
          sku: this.goodSKU,
          promise: JSON.stringify(obj),
          // categoryAttrValIds: attr
        };
        this.$postss(
          "/api/yggc/saveProductPromise",
          this.encode(query)
        ).then((res) => {
          if (res.status_code == 200) {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success",
            });
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message,
            });
          }
        });
      },
      getHljInfo() {
        var url = ''
        if(this.alias_name == "hljzfcg"){
          url = "/api/hljzc/procurement/product/getGoodsDetail"
        }else{
          url = '/api/yggc/getGoodsDetail'
        }
        var query = {
          goods_id: this.goodId,
          supplierCode: this.plat_code,
        };
        this.$fetchss(
          url + "?" + this.encode(query)
        ).then((res) => {
          if (res.status_code == 200) {
            if (res.data != null) {
              this.type_code = res.data.type_code;
              this.jd_price = res.data.jd_price == 0 ? "" : res.data.jd_price;
              this.jd_url = res.data.jd_url;
              this.suning_price =
                res.data.suning_price == 0 ? "" : res.data.suning_price;
              this.suning_url = res.data.suning_url;
              this.gome_price =
                res.data.gome_price == 0 ? "" : res.data.gome_price;
              this.gome_url = res.data.gome_url;
              this.other_gover_price =
                res.data.other_gover_price == 0 ? "" : res.data.other_gover_price;
              this.other_gover_url = res.data.other_gover_url;
              if (res.data.type_code == 2) {
                this.reference_price = res.data.reference_price;
                this.appendix_urls = res.data.appendix_urls.split(",");
              } else {
                this.reference_price = "";
                this.appendix_urls = [];
              }
              this.is_energysav = res.data.is_energysav
              this.is_environmental = res.data.is_environmental
              this.jieneng_enclosure_address = res.data.jieneng_enclosure_address
              this.huanbao_enclosure_address = res.data.huanbao_enclosure_address
            } else {
              this.type_code = 1;
              this.jd_price = "";
              this.jd_url = "";
              this.suning_price = "";
              this.suning_url = "";
              this.gome_price = "";
              this.gome_url = "";
              this.other_gover_price = "";
              this.other_gover_url = "";
              this.reference_price = "";
              this.appendix_urls = [];
              this.is_energysav = 0
              this.is_environmental = 0
              this.jieneng_enclosure_address = ''
              this.huanbao_enclosure_address = ''
            }
          }
        });
      },
      savehlj() {
        if (this.type_code == 1) {
          if (
            this.jd_price == "" &&
            this.suning_price == "" &&
            this.gome_price == "" &&
            this.other_gover_price == ""
          ) {
            this.$notify.error({
              title: "提示",
              message: "京东苏宁国美其他省级政府采购网至少填写一个价格",
            });
            return;
          }
        }
        if (this.type_code == 2) {
          if (this.reference_price == "") {
            this.$notify.error({
              title: "提示",
              message: "参考价格不能为空",
            });
            return;
          }
          if (this.appendix_urls.length == 0) {
            this.$notify.error({
              title: "提示",
              message: "请上传附件",
            });
            return;
          }
        }
        if (this.is_energysav == 1 && this.jieneng_enclosure_address == '') {
          this.$notify.error({
            title: "提示",
            message: "节能必须填写节能附件地址",
          });
          return;
        }
        if (this.is_environmental == 1 && this.huanbao_enclosure_address == '') {
          this.$notify.error({
            title: "提示",
            message: "环保必须填写环保附件地址",
          });
          return;
        }
        var query = {
          goods_id: this.goodId,
          type_code: this.type_code,
          reference_price: this.reference_price,
          // appendix_urls:this.appendix_urls,
          jd_price: this.jd_price,
          jd_url: this.jd_url,
          suning_price: this.suning_price,
          suning_url: this.suning_url,
          gome_price: this.gome_price,
          gome_url: this.gome_url,
          other_gover_price: this.other_gover_price,
          other_gover_url: this.other_gover_url,
          supplierCode: this.plat_code,
          is_energysav: this.is_energysav,
          is_environmental: this.is_environmental,
          jieneng_enclosure_address: '',
          huanbao_enclosure_address: '',
        };
        if (this.is_energysav == 1) {
          query.jieneng_enclosure_address = this.jieneng_enclosure_address
        }
        if (this.is_environmental == 1) {
          query.huanbao_enclosure_address = this.huanbao_enclosure_address
        }
        if (this.type_code == 1) {
          var count = 0;
          var sum = 0;
          if (this.jd_price != "") {
            count += 1;
            sum += this.jd_price * 1;
          }
          if (this.suning_price != "") {
            count += 1;
            sum += this.suning_price * 1;
          }
          if (this.gome_price != "") {
            count += 1;
            sum += this.gome_price * 1;
          }
          if (this.other_gover_price != "") {
            count += 1;
            sum += this.other_gover_price * 1;
          }
          if(sum == 0){
            query.reference_price = 0
          }else{
            var reference_price = sum / count;
            reference_price = this.fixeds(reference_price);
            query.reference_price = reference_price;
          }
        }
        if (this.type_code == 2) {
          var appendix_urls = this.appendix_urls.join(",");
          query.appendix_urls = appendix_urls;
        }
        var url = ''
        if(this.alias_name == "hljzfcg"){
          url = "/api/hljzc/procurement/product/updateGoodsDetail"
        }else{
          url = '/api/yggc/updateGoodsDetail'
        }
        this.$postss(
          url,
          this.encode(query)
        ).then((res) => {
          if (res.status_code == 200) {
            this.$notify({
              title: "成功",
              message: res.message,
              type: "success",
            });
          } else {
            this.$notify.error({
              title: "提示",
              message: res.message,
            });
          }
        });
      },
      close() {
        if (this.brandflag == true) {
          if (this.brand_id == '') {
            this.$notify({
              title: "提示",
              message: '请选择品牌',
              type: "warning",
            });
            return
          }
        }
        const query = {
          sku: this.goodSKU,
          gover_id: this.gover_ids,
          param_values: [],
          cate_id: this.cate_id,
          cate_num: this.cate_num,
          cate_name: this.cate_name,
        };
        if (this.brandflag == true) {
          query.brand_id = this.brand_id
          query.brand_name = this.brand_name
          query.brand_num = this.brand_num
        }
        this.$posts(
          "api/service/good/saveCategoryParam",
          this.encode(query)
        ).then((res) => {
          if (res.status_code != 200) {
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
      },
      closewh() {
        if (this.brandflag == true) {
          if (this.brand_id == '') {
            this.$notify({
              title: "提示",
              message: '请选择品牌',
              type: "warning",
            });
            return
          }
        }
        for (var key in this.forms) {
          if (this.forms[key].value == "") {
            this.$notify.error({
              title: "提示",
              message: key + "不能为空",
            });
            return
          }
        }
        let obj = []
        for (var key in this.forms) {
          obj.push(this.forms[key])
        }
        const query = {
          sku: this.goodSKU,
          gover_id: this.gover_ids,
          param_values: JSON.stringify(obj),
          cate_id: this.cate_id,
          cate_num: this.cate_num,
          cate_name: this.cate_name,
        };
        if (this.brandflag == true) {
          query.brand_id = this.brand_id
          query.brand_name = this.brand_name
          query.brand_num = this.brand_num
        }
        this.$posts(
          "api/service/good/saveCategoryParam",
          this.encode(query)
        ).then((res) => {
          if (res.status_code != 200) {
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
      },
      closebb() {
        if (this.brandflag == true) {
          if (this.brand_id == '') {
            this.$notify({
              title: "提示",
              message: '请选择品牌',
              type: "warning",
            });
            return
          }
        }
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
        let obj = []
        for (var key in this.forms) {
          obj.push(this.forms[key])
        }
        const query = {
          sku: this.goodSKU,
          gover_id: this.gover_ids,
          param_values: JSON.stringify(obj),
          cate_id: this.cate_id,
          cate_num: this.cate_num,
          cate_name: this.cate_name,
          brand_id: '',
          brand_name: '',
          brand_num: '',
        };
        if (this.brandflag == true) {
          query.brand_id = this.brand_id
          query.brand_name = this.brand_name
          query.brand_num = this.brand_num
        }
        this.$posts(
          "api/service/good/saveCategoryParam",
          this.encode(query)
        ).then((res) => {
          if (res.status_code != 200) {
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
      },
      closeyc() {
        if (this.brandflag == true) {
          if (this.brand_id == '') {
            this.$notify({
              title: "提示",
              message: '请选择品牌',
              type: "warning",
            });
            return
          }
        }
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
        let obj = []
        for (var key in this.forms) {
          obj.push(this.forms[key])
        }
        const query = {
          sku: this.goodSKU,
          gover_id: this.gover_ids,
          param_values: JSON.stringify(obj),
          cate_id: this.cate_id,
          cate_num: this.cate_num,
          cate_name: this.cate_name,
        };
        if (this.brandflag == true) {
          query.brand_id = this.brand_id
          query.brand_name = this.brand_name
          query.brand_num = this.brand_num
        }
        this.$posts(
          "api/service/good/saveCategoryParam",
          this.encode(query)
        ).then((res) => {
          if (res.status_code != 200) {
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
      },
      closejw() {
        if (this.brandflag == true) {
          if (this.brand_id == '') {
            this.$notify({
              title: "提示",
              message: '请选择品牌',
              type: "warning",
            });
            return
          }
        }
        var param_values = []
        for (var key in this.forms) {
          const element = this.forms[key];
          if (element.value == '') {
            if (element.isrequire == "true" && this.is_important < 2) {
              this.$notify({
                title: "提示",
                message: element.name + "为必填项，不能为空",
                type: "warning",
              });
              this.jwsure = false;
              return;
            }
            if (element.isrequires == "true" && this.is_important == 2) {
              this.$notify({
                title: "提示",
                message: element.name + "为必填项，不能为空",
                type: "warning",
              });
              this.jwsure = false;
              return;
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
        const query = {
          sku: this.goodSKU,
          gover_id: this.gover_ids,
          param_values: JSON.stringify(param_values),
          cate_id: this.cate_id,
          cate_num: this.cate_num,
          cate_name: this.cate_name,
          is_important: this.is_important,
        };
        if (this.brandflag == true) {
          query.brand_id = this.brand_id
          query.brand_name = this.brand_name
          query.brand_num = this.brand_num
        }
        this.$posts(
          "api/service/good/saveCategoryParam",
          this.encode(query)
        ).then((res) => {
          if (res.status_code != 200) {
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
      },
      closetj() {
        if (this.brandflag == true) {
          if (this.brand_id == '') {
            this.$notify({
              title: "提示",
              message: '请选择品牌',
              type: "warning",
            });
            return
          }
        }
        var param_values = []
        for (var key in this.forms) {
          const element = this.forms[key];
          if (element.value == "") {
            if (element.isrequire == "true") {
              this.$notify({
                title: "提示",
                message: element.name + "为必填项，不能为空",
                type: "warning",
              });
              return;
            }
          } else {
            if (element.input_type == 7) {
              let value = element.value.join(",");
              param_values.push({
                attributeName: key,
                value: value,
                // ordernum: element.ordernum,
                // input_type: element.input_type,
                selectFlag: 1
              });
            } else {
              param_values.push({
                attributeName: key,
                value: element.value,
                // ordernum: element.ordernum,
                // input_type: element.input_type,
                selectFlag: element.input_type == 1 ? 1 : 0
              });
            }
          }
        }
        const query = {
          sku: this.goodSKU,
          gover_id: this.gover_ids,
          param_values: JSON.stringify(param_values),
          cate_id: this.cate_id,
          cate_num: this.cate_num,
          cate_name: this.cate_name,
        };
        if (this.brandflag == true) {
          query.brand_id = this.brand_id
          query.brand_name = this.brand_name
          query.brand_num = this.brand_num
        }
        this.$posts(
          "api/service/good/saveCategoryParam",
          this.encode(query)
        ).then((res) => {
          if (res.status_code != 200) {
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
      },
      handleNodeClick(data) {
        if (data.children == undefined) {
          this.cate_name = data.cate_name;
          this.cate_id = data.id;
          this.cate_num = data.cate_num;
          this.treeFlag = false;
          this.jwflag = false
          this.whflag = false
          this.bbflag = false
          this.ycflag = false
          this.otherflag = false
          if (this.alias_name == 'hubei_wuhan') {
            var shu = {
              id: data.id
            };
            this.$post("/hubei-query-goods-attr", this.encode(shu)).then(res => {
              if (res.success == 'false') {
                this.otherflag = true
              } else {
                this.forms = {};
                var forms = {};
                this.dan1 = [];
                for (var key in res.result) {
                  forms[res.result[key].attr_name] = {
                    id: key,
                    value: "",
                    name: res.result[key].attr_name
                  };
                  this.dan1.push(res.result[key]);
                }
                this.forms = forms;
                this.whflag = true;
              }
            });
          } else if (this.alias_name == 'yc_yangcai') {
            const query = {
              cate_num: data.cate_num,
              supplierCode: this.plat_code
            };
            this.$postss(
              "api/yc/procurement/category/getCateAttrs",
              this.encode(query)
            ).then(res => {
              if (res.length == 0) {
                this.otherflag = true
              } else {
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
                    let obj = res[i]
                    res[i].value = ''
                    forms[res[i].attr_id] = obj
                  } else {
                    let obj = res[i]
                    res[i].value = ''
                    forms[res[i].category_attr_id] = obj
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
                this.ycflag = true;
              }
            });
          } else if (this.alias_name == 'xt_bengbu') {
            var query = {
              cate_num: data.id,
              supplierCode: this.plat_code
            };
            this.$postss(
              "api/yc/procurement/category/getCateAttrs", this.encode(query)
            ).then((res) => {
              if (res.length == 0) {
                this.otherflag = true
              } else {
                this.forms = {};
                var forms = {};
                this.shu1 = [];
                for (var key in res) {
                  forms[res[key].id] = {
                    attr_name: res[key].attr_name,
                    value: "",
                    id: res[key].id,
                  };
                  this.shu1.push(res[key]);
                }
                this.forms = forms;
                this.bbflag = true;
              }
            });
          } else if (this.alias_name == 'shx_jw') {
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
                  if(res.result.is_fast == 1){
                    if(element.is_fast && element.is_fast == 1){
                      element.isrequires = "true"
                    }else{
                      element.isrequires = "false"
                    }
                  }else{
                    element.isrequires = element.isrequire
                  }
                  forms[element.param_id] = {
                    value: "",
                    name: element.param_name,
                    isrequire: element.isrequire,
                    isrequires: element.isrequires,
                    ordernum: element.ordernum,
                    input_type: element.input_type,
                  };
                  if (element.input_type == 3 || element.input_type == 9 || element.input_type == 10 || element.input_type == 4 || element.input_type == 6) {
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
                this.jwflag = true;
              }
            });
          } else if (this.alias_name == "yg_nmg" || this.alias_name == 'tianjin_plat' || this.alias_name == 'shanxi_plat' || this.alias_name == 'fujian_plat') {
            this.tjflag = false;
            const loading = this.$loading({
              lock: true,
              text: 'Loading',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            var query = {
              cate_num: data.cate_num,
              gover_id: this.gover_ids,
            };
            this.$postss("api/yggc/getCategoryParam", this.encode(query)).then(
              (res) => {
                if (res.status_code != 200) {
                  loading.close();
                } else {
                  loading.close();
                  this.forms = {};
                  var forms = {};
                  this.shu1 = [];
                  this.dan1 = [];
                  this.duo1 = [];
                  var result = res.data;
                  if (result.length == 0) {
                    this.$notify.error({
                      title: "提示",
                      message: '该分类暂无分类属性',
                      type: 'warning'
                    });
                    return;
                  }
                  for (let i = 0; i < result.length; i++) {
                    const element = result[i];
                    forms[element.name] = {
                      value: "",
                      name: element.name,
                      isrequire: element.is_must,
                      // ordernum: element.ordernum,
                      input_type: element.input_type,
                    };
                    if (
                      element.input_type == 0 ||
                      element.input_type == 6
                    ) {
                      this.shu1.push(element);
                    }
                    if (element.input_type == 1) {
                      this.dan1.push(element);
                    }
                    if (element.input_type == 7) {
                      this.duo1.push(element);
                    }
                  }
                  this.forms = forms;
                  this.tjflag = true;
                  this.tjtype = 1;
                }
              }
            );
            if(this.alias_name == 'fujian_plat'){
              var query = {
                cate_num: data.cate_num,
                gover_id: this.gover_ids,
              };
              this.$postss("api/yggc/getProductPromiseRule", this.encode(query)).then(
                (res) => {
                  if (res.status_code != 200) {
                    this.rule = null
                  } else {
                    if(res.data.length == 0){
                      this.rule = null
                      return
                    }
                    var result = res.data
                    var obj = []
                    for (let i = 0; i < result.length; i++) {
                      const element = result[i];
                      element.promise_path = ''
                      element.remark = ''
                      if(element.isdefault == 1){
                        obj.push(element)
                      }
                    }
                    this.rule = obj
                  }
                }
              );
            }
          }else {
            this.otherflag = true
          }
        }
      },
      filterNode(value, data) {
        if (!value) return true;
        return data.cate_name.indexOf(value) !== -1;
      },
      find() {
        this.$fetch("/government-cate-list/" + this.gover_ids).then(
          res => {
            if (res.success == "true") {
              this.options = res.result;
            } else {
              this.options = [];
            }
            this.treeFlag = true;
          }
        );
      },
      pointBrand(item) {
        this.brand_name = item.brand_name;
        this.brand_id = item.id;
        this.brand_num = item.y_brand_id;
        this.brandFlag = false;
      },
      clear(){
        this.brand_name = ''
        this.brand_id = ''
        this.brand_num = ''
      },
      finds() {
        if (this.brand_name == "") {
          this.brand_id = ''
          this.returnBrand = [];
          this.brandFlag = false;
        } else {
          if (this.alias_name == '内蒙古自治区电商' || this.alias_name == 'bs_gansu') {
            var brand = {
              bank_name: this.brand_name,
              gover_id: this.gover_ids
            };
            this.$post(
              "/government-bosi-brands-query",
              this.encode(brand)
            ).then(res => {
              if (res.success == "true") {
                this.returnBrand = res.result;
                this.brandFlag = true;
              } else {
                this.returnBrand = [];
                this.brandFlag = false;
              }
            });
          } else if (this.alias_name == 'yy_nygyyw') {
            if (this.cate_name == '') {
              this.$notify.error({
                title: "提示",
                message: '请先选择分类',
              });
              return
            }
            var brand = {
              cate_id: this.cate_id,
              keyword: this.brand_name,
              // gover_id: this.gover_ids,
            };
            this.$postss("/api/gyyw/get/brands/cate", this.encode(brand)).then(
              (res) => {
                if (res.returnCode == "00") {
                  this.returnBrand = res.returnData;
                  this.brandFlag = true;
                } else {
                  this.returnBrand = [];
                  this.brandFlag = false;
                }
              }
            );
          } else {
            var brand = {
              keyword: this.brand_name,
              gover_id: this.gover_ids
            };
            this.$post("/government-brands-request", this.encode(brand)).then(
              res => {
                if (res.success == "true") {
                  this.returnBrand = res.result;
                  this.brandFlag = true;
                } else {
                  this.returnBrand = [];
                  this.brandFlag = false;
                }
              }
            );
          }
        }
      },
      detail(row) {
        this.gover_ids = row.gover_id
        this.alias_name = row.govers.alias_name
        this.gover_name = row.govers.name
        this.plat_code = row.govers.plat_code
        this.is_open_goodsexternalprice = row.govers.is_open_goodsexternalprice
        if (this.alias_name == '内蒙古自治区电商' || this.alias_name == 'bs_gansu') {
          this.brandflag = true
        } else {
          if (row.govers.open_brand == 1) {
            this.brandflag = true
          } else {
            this.brandflag = false
          }
        }
        if(this.is_open_goodsexternalprice == 1){
          this.getHljInfo()
        }
        this.searchs()
      },
      search() {
        var query = {
          goods_id: this.goodId
        }
        this.$fetchs("api/service/good/getGoodsGover?" + this.encode(query)).then(
          (res) => {
            if (res.status_code == 200) {
              this.gover = res.data;
            } else {
              this.gover = []
            }
          }
        );
      },
      searchs() {
        var query = {
          sku: this.goodSKU,
          gover_id: this.gover_ids
        }
        this.detail_flag = true
        this.$fetchs("api/service/good/getCategoryParam?" + this.encode(query)).then(
          (res) => {
            if (res.status_code == 200) {
              this.detail_flag = true
              this.cate_name = res.data.cate.cate_name;
              this.cate_id = res.data.cate.cate_id;
              this.cate_num = res.data.cate.cate_num;
              this.brand_name = res.data.brand.brand_name;
              this.brand_id = res.data.brand.brand_id;
              this.brand_num = res.data.brand.brand_num;
              if (this.alias_name == 'shx_jw') {
                this.is_important = res.data.cate.is_important
              }
              this.jwflag = false
              this.whflag = false
              this.bbflag = false
              this.ycflag = false
              this.otherflag = false
              if (this.alias_name == 'xt_bengbu') {
                this.forms = {};
                var forms = {};
                this.shu1 = [];
                for (let i = 0; i < res.data.result.length; i++) {
                  const element = res.data.result[i];
                  let obj = {
                    attr_name: element.attr_name,
                    value: element.value,
                    id: element.id,
                  };
                  forms[element.id] = obj
                  this.shu1.push(obj);
                }
                this.forms = forms;
                this.bbflag = true;
              } else if (this.alias_name == 'hubei_wuhan') {
                this.forms = {};
                var forms = {};
                this.dan1 = [];
                for (let i = 0; i < res.data.result.length; i++) {
                  const element = res.data.result[i];
                  let obj = {
                    name: element.name,
                    value: element.value,
                    id: element.id,
                  };
                  forms[element.name] = obj
                  this.dan1.push({
                    attr_name: element.name,
                    value: element.value,
                    id: element.id,
                  });
                }
                this.forms = forms;
                this.whflag = true;
              } else if (this.alias_name == 'shx_jw') {
                var result = res.data.result
                var query = {
                  cate_num: this.cate_num,
                };
                this.$postss(
                  "api/jw/getCategoryParam", this.encode(query)
                ).then((res) => {
                  if (res.isSuccess != true) {

                  } else {
                    var results = res.result.paramList
                    this.forms = {};
                    var forms = {};
                    this.shu1 = []
                    this.num1 = []
                    this.dan1 = []
                    this.duo1 = []
                    if (result.length == 0) {
                      return
                    }

                    for (let i = 0; i < results.length; i++) {
                      const element = results[i];
                      if(res.result.is_fast == 1){
                        if(element.is_fast && element.is_fast == 1){
                          element.isrequires = "true"
                        }else{
                          element.isrequires = "false"
                        }
                      }else{
                        element.isrequires = element.isrequire
                      }
                      forms[element.param_id] = {
                        value: "",
                        name: element.param_name,
                        isrequire: element.isrequire,
                        isrequires: element.isrequires,
                        ordernum: element.ordernum,
                        input_type: element.input_type,
                      };
                      if (element.input_type == 3 || element.input_type == 9 || element.input_type == 10 || element.input_type == 4 || element.input_type == 6) {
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
                    for (let i = 0; i < result.length; i++) {
                      const element = result[i];
                      for (var key in forms) {
                        if (key == element.param_id) {
                          if (element.input_type == 2) {
                            let value = element.param_value.split(',')
                            forms[key].value = value
                          } else {
                            forms[key].value = element.param_value
                          }
                        }
                      }
                    }
                    this.forms = forms;
                    this.jwflag = true;
                    return

                    for (let i = 0; i < result.length; i++) {
                      const element = result[i];
                      for (let j = 0; j < results.length; j++) {
                        const elements = results[j];
                        if (element.param_id == elements.param_id) {
                          if (element.input_type == 2) {
                            let value = element.param_value.split(',')
                            forms[element.param_id] = {
                              value: value,
                              name: elements.param_name,
                              isrequire: elements.isrequire,
                              ordernum: element.ordernum,
                              input_type: element.input_type,
                            };
                          } else {
                            forms[element.param_id] = {
                              value: element.param_value,
                              name: elements.param_name,
                              isrequire: elements.isrequire,
                              ordernum: element.ordernum,
                              input_type: element.input_type,
                            };
                          }

                          if (element.input_type == 3 || element.input_type == 9 || element.input_type == 10 ||
                            element.input_type == 4) {
                            this.shu1.push(elements);
                          }
                          if (element.input_type == 7) {
                            this.num1.push(elements);
                          }
                          if (element.input_type == 1) {
                            this.dan1.push(elements);
                          }
                          if (element.input_type == 2) {
                            this.duo1.push(elements);
                          }
                        }
                      }

                    }
                    this.forms = forms;
                    this.jwflag = true;
                  }
                });
              } else if (this.alias_name == "yg_nmg" || this.alias_name == 'tianjin_plat' || this.alias_name == 'shanxi_plat' || this.alias_name == 'fujian_plat') {
                var result = res.data.result
                const loading = this.$loading({
                  lock: true,
                  text: 'Loading',
                  spinner: 'el-icon-loading',
                  background: 'rgba(0, 0, 0, 0.7)'
                });
                var query = {
                  cate_num: this.cate_num,
                  gover_id: this.gover_ids,
                };
                this.$postss("api/yggc/getCategoryParam", this.encode(query)).then(
                  (res) => {
                    if (res.status_code != 200) {
                      loading.close();
                    } else {
                      loading.close();
                      this.forms = {};
                      var forms = {};
                      this.shu1 = [];
                      this.dan1 = [];
                      this.duo1 = [];
                      var results = res.data;
                      if (results.length == 0) {
                        this.$notify.error({
                          title: "提示",
                          message: '该分类暂无分类属性',
                          type: 'warning'
                        });
                        return;
                      }
                      for (let i = 0; i < results.length; i++) {
                        const element = results[i];
                        forms[element.name] = {
                          value: "",
                          name: element.name,
                          isrequire: element.is_must,
                          // ordernum: element.ordernum,
                          input_type: element.input_type,
                        };
                        if (
                          element.input_type == 0 ||
                          element.input_type == 6
                        ) {
                          this.shu1.push(element);
                        }
                        if (element.input_type == 1) {
                          this.dan1.push(element);
                        }
                        if (element.input_type == 7) {
                          this.duo1.push(element);
                        }
                      }
                      if(result != null){
                        for (let i = 0; i < result.length; i++) {
                          const element = result[i];
                          for (var key in forms) {
                            if (key == element.attributeName) {
                              if (element.input_type == 7) {
                                let value = element.value.split(',')
                                forms[key].value = value
                              } else {
                                forms[key].value = element.value
                              }
                            }
                          }
                        }
                      }
                      this.forms = forms;
                      this.tjflag = true;
                      this.tjtype = 1;
                    }
                  }
                );
                if(this.alias_name == 'fujian_plat'){
                  this.getRuleInfo()
                }
              }else if (this.alias_name == 'yc_yangcai') {
                var result = res.data.result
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
                for (var i = 0; i < result.length; i++) {
                  if (result[i].select_type == 3) {
                    let obj = result[i]
                    // result[i].value = ''
                    forms[result[i].attr_id] = obj
                  } else {
                    let obj = result[i]
                    // result[i].value = ''
                    forms[result[i].category_attr_id] = obj
                  }
                  if (result[i].is_sale_attr == "1") {
                    if (result[i].select_type == 1) {
                      this.dan1.push(result[i]);
                    } else if (result[i].select_type == 2) {
                      this.duo1.push(result[i]);
                    } else if (result[i].select_type == 3) {
                      this.shu1.push(result[i]);
                    } else {
                      this.boo1.push(result[i]);
                    }
                  } else {
                    if (result[i].select_type == 1) {
                      this.dan2.push(result[i]);
                    } else if (result[i].select_type == 2) {
                      this.duo2.push(result[i]);
                    } else if (result[i].select_type == 3) {
                      this.shu2.push(result[i]);
                    } else {
                      this.boo2.push(result[i]);
                    }
                  }
                }
                this.forms = forms;
                this.ycflag = true;
              } else {
                this.otherflag = true
              }
            } else {
              this.detail_flag = true
              // this.$notify.error({
              //   title: "提示",
              //   message: res.message,
              // });
              this.jwflag = false
              this.whflag = false
              this.bbflag = false
              this.ycflag = false
              this.tjflag = false
              this.otherflag = false
              this.cate_name = '';
              this.cate_id = '';
              this.cate_num = '';
              this.brand_name = '';
              this.brand_id = '';
              this.brand_num = '';
              this.is_important = 1
            }
          }
        );
      },
      add() {
        this.dialogFormVisible = true
        this.gover_id = ''
      },
      sure() {
        if (this.gover_id == '') {
          this.$notify.error({
            title: "提示",
            message: '平台不能为空'
          })
        } else {
          var query = {
            goods_id: this.goodId,
            gover_id: this.gover_id
          }
          this.$posts("api/service/good/setGoodsGover", this.encode(query)).then(
            (res) => {
              if (res.status_code == 200) {
                this.$notify({
                  title: "成功",
                  type: 'success',
                  message: res.message
                })
                this.dialogFormVisible = false
                this.search()
              } else {
                this.$notify.error({
                  title: "提示",
                  message: res.message
                })
              }
            }
          );
        }
      }
    },
    computed: {
      goodId() {
        return this.$store.state.goodId;
      },
      bodyHeight() {
        return this.$store.state.bodyHeight;
      },
      goodCate() {
        return this.$store.state.goodCate;
      },
      goodSKU() {
        return this.$store.state.goodSKU
      },
    },
    watch: {
      cate_name(val) {
        if (val != '') {
          this.$refs.tree.filter(val);
        }
      },
    },
    created() {
      this.company_id = this.$route.params.type;
      this.search()
      this.$fetch("government-platform-list/list/1").then(
        (res) => {
          if (res.success == "true") {
            this.platform = res.result;
          }
        }
      );
    },
  };
</script>

<style scoped lang='less'>
  .checkGover {
    padding-top: 10px;
    display: flex;

    .el-tree {
      width: 500px;
      position: absolute;
      top: 72px;
      left: 62px;
      z-index: 9;
      max-height: 310px;
      overflow: auto;
    }

    .brandlist {
      position: absolute;
      top: 32px;
      left: 62px;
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

    .left {
      width: 200px;
      margin-right: 10px;
      padding: 10px 20px;
      overflow: auto;

      .wid200 {
        width: 150px;
        margin: 0 0 10px 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow:ellipsis;
      }
    }

    >.right {
      flex: 1;
      padding: 10px;
      min-width: 950px;
      overflow: auto;

      >h3 {
        font-size: 24px;
        font-weight: bold;
        line-height: 30px;
        margin-bottom: 10px;
      }

      .search {
        position: relative;
        margin-bottom: 10px;

        .wid500 {
          width: 650px;
        }
      }
      .parts{
        float: left;
        margin-left: 10px;
      }
      .part {
        width: 300px;
        position: relative;
        float: left;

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
          text-align: center;

          .sure {
            background: #3f51b5;
            color: white;
          }
        }
      }
    }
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
    .mainss{
      width: 850px;
      height: 400px;
    }
  }
</style>