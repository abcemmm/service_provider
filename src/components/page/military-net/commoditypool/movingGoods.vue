<template>
    <div class="movingGoods">
        <el-tabs type="border-card" v-model="activeName">
            <el-tab-pane label="军网商品" name="first">
                <el-input size="mini" style="width:200px;margin-right:5px" placeholder="平台商品编码" v-model="jw_sku">
                </el-input>
                <el-input size="mini" style="width:200px;margin-right:5px" placeholder="平台商品名称" v-model="goods_name">
                </el-input>
                <el-button size="mini" @click="find" type="primary">搜索</el-button>
                <el-button size="mini" @click="import_goods" type="primary" class="fl-r">批量导入平台商品</el-button>
                <div :style="'height:' + (bodyHeight - 198) + 'px'">
                    <el-table :data="tableData" style="margin-top:10px" :height="bodyHeight - 218"
                        v-loading="tableloading">
                        <!-- <el-table-column type="selection" width="55">
                        </el-table-column> -->
                        <el-table-column property="goods_name" label="商品图片" width="120" key="2">
                            <template slot-scope="scope">
                                <div style="width:60px;height:60px" @click="showDetail(scope.row)">
                                    <img :src="scope.row.goods_img[0].img_url" alt="" srcset=""
                                        style="width:100%;height:100%"
                                        v-if="scope.row.goods_img && scope.row.goods_img.length > 0">
                                    <img src="../../../../img/none.png" alt="" srcset="" style="width:100%;height:100%"
                                        v-else>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column label="军网商品编号" width="150">
                            <template slot-scope="scope">
                                <el-button type="text" @click="showDetail(scope.row)">
                                    {{ scope.row.jw_goods ? scope.row.jw_goods.productcode : '' }}</el-button>
                            </template>
                        </el-table-column>
                        <el-table-column property="full_name" label="商品名称"></el-table-column>
                        <el-table-column label="品牌">
                            <template slot-scope="scope">
                                {{scope.row.brand && scope.row.brand.full_name ? scope.row.brand.full_name : ''}}
                            </template>
                        </el-table-column>
                        <el-table-column property="price" label="类名">
                            <template slot-scope="scope">
                                {{scope.row.category_one && scope.row.category_one.cate_name ? scope.row.category_one.cate_name : ''}}
                            </template>
                        </el-table-column>
                        <el-table-column property="model" label="型号"></el-table-column>
                        <el-table-column fixed="right" label="操作" width="150">
                            <template slot-scope="scope">
                                <el-button type="text" size="small" @click="handleClick(scope.row,1)">推送集采商品池
                                </el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                    <div class="pagings">
                        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
                            :current-page="currentPage" :page-sizes="[20,50,100]" :page-size="pagesize"
                            layout="total, sizes, prev, pager, next, jumper" :total="total">
                        </el-pagination>
                    </div>
                </div>
            </el-tab-pane>
        </el-tabs>
        <el-drawer size="60%" custom-class="drawerstyle" :title="rowdetail.full_name" :visible.sync="drawerisshow"
            direction="rtl">
            <div style="padding: 0 20px;">
                <h3 style="line-height: 80px;font-size: 16px;color: #606266; font-weight: 400;">
                    基本信息：
                </h3>
                <div class="flx">
                    <div style="display: flex;flex-wrap: wrap;color: #999;width: 60%;">
                        <div style="width: 100%; line-height: 30px;display: flex;">
                            <span style="display: block;width: 200px;text-align: center;">军网sku：</span>
                            <span style="flex: 1;">{{ rowdetail.jw_goods ? rowdetail.jw_goods.productcode : '' }}</span>
                        </div>
                        <div style="width: 100%; line-height: 30px;display: flex;">
                            <span style="display: block;width: 200px;text-align: center;">系统sku：</span>
                            <span style="flex: 1;">{{ rowdetail.sku }}</span>
                        </div>
                        <div style="width: 100%; line-height: 30px;display: flex;">
                            <span style="display: block;width: 200px;text-align: center;">上下架状态：</span>
                            <span style="flex: 1;">{{
                rowdetail.state == 1 ? "上架" : "下架"
              }}</span>
                        </div>
                        <div style="width: 100%; line-height: 30px;display: flex;">
                            <span style="display: block;width: 200px;text-align: center;">报价：</span>
                            <span style="flex: 1;">{{ rowdetail.jw_goods ? rowdetail.jw_goods.shop_price : '' }}</span>
                        </div>
                    </div>
                    <div class="block" arrow="always">
                        <el-carousel v-if="Mainimg.length > 0" height="300px">
                            <el-carousel-item v-for="(item,index) in Mainimg" :key="index">
                                <img :src="item" alt="主图" srcset="" />
                            </el-carousel-item>
                        </el-carousel>
                        <el-empty v-else :image-size="100" description="暂无图片"></el-empty>
                    </div>
                </div>
                <h3 style="line-height: 80px;font-size: 16px;color: #606266; font-weight: 400;">
                    商品属性：
                </h3>
                <div style="display: flex;flex-wrap: wrap;color: #999;">
                    <div v-for="(item, index) in productParam" :key="index"
                        style="width: 50%; line-height: 30px;display: flex;">
                        <span style="display: block;width: 200px;text-align: center;">{{ item.paramname }}:</span>
                        <span style="flex: 1;">{{ item.paramvalue }}</span>
                    </div>
                </div>
                <h3 style="line-height: 80px;font-size: 16px;color: #606266; font-weight: 400;">
                    商品详情：
                </h3>
                <div class="drawerimg">
                    <div v-html="introduction"></div>
                </div>
            </div>
        </el-drawer>
        <el-dialog title="输入必填信息" :visible.sync="dialogFormVisible" @close="dialogClose('form')" width="550px">
            <el-form :model="form" :rules="rules" ref="form">
                <el-form-item label="商品报价" :label-width="formLabelWidth">
                    <el-input v-model="form.supplier_price" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="最小起订量" :label-width="formLabelWidth" prop="moq">
                    <el-input v-model="form.moq" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="商品单位" :label-width="formLabelWidth" prop="unit">
                    <el-input v-model="form.unit" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="备注" :label-width="formLabelWidth">
                    <el-input v-model="form.remarks" autocomplete="off"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取 消</el-button>
                <el-button type="primary" @click="formSure('form')">保 存</el-button>
            </div>
        </el-dialog>
        <el-dialog title="批量导入平台商品" :visible.sync="importDialogFormVisible">
            <el-link type="primary" href="https://shxerp.oss-cn-beijing.aliyuncs.com/fws-goods-quality.xlsx">点击下载导入模板
            </el-link>
            <div class="upload_wrap">
                <el-upload class="upload-demo" drag :file-list="fileList" :auto-upload="false" action="#"
                    :on-change="handleChange" :limit="1">
                    <i class="el-icon-upload"></i>
                    <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
                    <div class="el-upload__tip" slot="tip">只能上传xlsx文件，请使用专用模板导入文件</div>
                </el-upload>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="importSure('form')">提 交</el-button>
            </div>
        </el-dialog>
        <el-dialog :visible.sync="importResult">
            <div slot="title">
                <span style="font-size: 20px;font-weight: 600;">批量导入结果提示</span>
                <span style="font-size: 12px;color: red;">( {{ importMsg }} )</span>
            </div>
            <div style="height: 210px; overflow: auto">
                <p v-for="(item, index) in importData" :key="index"
                    style="line-height: 25px;text-align: left;font-weight: 600;">
                    {{ item }}
                </p>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="importResult = false">关 闭</el-button>
            </div>
        </el-dialog>

    </div>
</template>

<script>
    export default {
        data() {
            return {
                goods_name: '',
                jw_sku: '',
                sku: '',
                tableData: [],
                currentPage: 1,
                pagesize: 20,
                total: 0,
                multipleSelection: [],
                gridData: [],
                activeName: 'first',
                dialogFormVisible: false,
                form: {
                    goods_id: '',
                    sku: '',
                    supplier_price: '',
                    moq: '',
                    unit: '',
                    remarks: '',
                },
                formLabelWidth: '120px',
                drawerisshow: false,
                numflag: false,
                tableloading: false,
                rules: {
                    supplier_price: [{
                        required: true,
                        message: '请输入商品报价',
                        trigger: 'blur'
                    }],
                    moq: [{
                        required: true,
                        message: '请输入最小起订量',
                        trigger: 'blur'
                    }],
                    unit: [{
                        required: true,
                        message: '请输入商品单位',
                    }]
                },
                importDialogFormVisible: false,
                fileList: [],
                rowdetail: {}, //商品详情
                Mainimg: [], //商品详情轮播
                introduction: '', //商品详情图
                productParam: [],
                importResult: false,
                importMsg: '', //导入结果提示
                importData: [],
            }
        },
        created() {
            this.find();
        },
        methods: {
            showDetail(row) {
                if (row.jw_goods && row.jw_goods.introduction == "") {
                    this.$notify({
                        title: "提示",
                        message: "商品暂无详情图片",
                        type: "warning",
                    });
                }
                if (row.jw_goods) {
                    this.introduction = row.jw_goods.introduction ? row.jw_goods.introduction : '';
                    let param = JSON.parse(row.jw_goods.param);
                    this.productParam = param;
                } else {
                    this.introduction = '';
                    this.productParam = [];
                }
                this.Mainimg = row.jw_goods ? row.jw_goods.images.split(",") : [];
                this.rowdetail = row;
                this.drawerisshow = true;

            },
            importSure() {
                const loading = this.$loading({
                    lock: true,
                    text: 'Loading',
                    spinner: 'el-icon-loading',
                    background: 'rgba(0, 0, 0, 0.7)',
                });
                if (this.fileList.length == 0) {
                    this.$notify({
                        title: "提示",
                        message: "请选择文件",
                        type: "warning",
                    });
                    loading.close();
                    return;
                }
                let fd = new FormData();
                this.fileList.forEach(item => {
                    fd.append('file', item.raw);
                });
                this.$posts('/api/service/good/excelAddQualityGoods', fd).then((res) => {
                    
                    loading.close();
                    if (res.success == true) {
                        this.fileList = [];
                        this.$notify.success({
                            title: "提示",
                            message: res.msg,
                            duration: 1000
                        })
                        this.importDialogFormVisible = false;
                        setTimeout(() => {
                            this.$notify.success({
                                title: "提示",
                                message: "请到我的集采商品里上传商品授权，避免审核失败！",
                                duration: 5000
                            })
                        }, 1000);
                    }else {
                        this.importMsg = res.msg;
                        this.importData = res.data;
                        this.importResult = true;
                    }
                });
            },
            handleChange(file, fileList) {
                this.fileList = fileList;
            },
            import_goods() {
                this.importDialogFormVisible = true;
            },
            dialogClose(formName) {
                for (const key in this.form) {
                    this.form[key] = '';
                }
                this.$refs[formName].resetFields();
            },
            handleClick(row, val) {
                this.form.goods_id = row.goods_id;
                this.form.sku = row.sku;
                this.dialogFormVisible = true;
            },
            formSure(formName) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        let {
                            goods_id,
                            sku,
                            supplier_price,
                            moq,
                            unit,
                            remarks
                        } = this.form;
                        let params = [];
                        params.push({
                            goods_id,
                            sku,
                            supplier_price,
                            moq,
                            unit,
                            remarks,
                        });
                        let query = {
                            data: JSON.stringify(params)
                        }
                        this.$posts("/api/service/good/addQualityGoods", this.encode(query)).then(
                            res => {
                                if (res.success == true) {
                                    this.$notify({
                                        title: "提示",
                                        message: res.msg,
                                        type: 'success'
                                    });
                                    this.find();
                                    this.dialogFormVisible = false;
                                    setTimeout(() => {
                                        this.$notify.info({
                                            message: '请到我的集采商品里上传商品授权，避免审核失败！',
                                            duration: 5000
                                        })
                                    },1000)
                                } else {
                                    let errmsg = '';
                                    if(Array.isArray(res.data)) {
                                        res.data.forEach(item => {
                                            errmsg += item;
                                        })
                                    }else {
                                        errmsg = res.msg
                                    }
                                    
                                    this.$notify({
                                        title: "错误",
                                        message: errmsg,
                                        type: 'error'
                                    });
                                }
                            });

                    } else {
                        return false;
                    }
                });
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
            find() {
                this.currentPage = 1;
                this.search();
            },
            search() {
                this.tableloading = true;
                let query = {
                    type: this.activeName == 'first' ? 1 : 3,
                    page: this.currentPage,
                    count: this.pagesize,
                    goods_name: this.goods_name,
                    jw_sku: this.jw_sku,
                }
                if (this.activeName == 'first') {
                    query.jw_sku = this.jw_sku;
                } else {
                    query.sku = this.sku;
                }
                this.$fetchs("/api/service/good/JwGoodsList?" + this.encode(query)).then(res => {
                    this.tableData = res.data;
                    this.total = res.total;
                    this.tableloading = false;
                }).catch(err => {
                    this.tableloading = false;
                })
            },
        },
        computed: {
            order_id() {
                return this.$store.state.quality_order_id
            },
            good() {
                return this.$store.state.quality_good
            },
            bodyHeight() {
                return this.$store.state.bodyHeight;
            },
            type() {
                return this.$store.state.quality_type
            },
            receiver() {
                return this.$store.state.receiver
            },
            phone() {
                return this.$store.state.phone
            },
            address() {
                return this.$store.state.address
            },
        }
    }
</script>

<style lang="less" scoped>
    .movingGoods {
        padding: 20px;
        height: 100%;

        .fl-r {
            float: right;
        }

        .flx {
            display: flex;
        }

        .upload_wrap {
            margin-top: 20px;
        }

        .block {
            width: 280px;
            margin: 0 0 0 10px;

            img {
                width: 100%;
                height: 100%;
            }
        }


    }

    .orderTop {
        margin-bottom: 10px;
    }

    // 文字
    .orderTop span {
        color: #0430a0;
        font-size: 14px;
    }

    .orderTop .guanli {
        color: #333435;
    }

    .pagings {
        width: 100%;
        position: absolute;
        bottom: 18px;
        left: 0;

        .el-pagination {
            float: right;
            margin-right: 0px;
        }
    }
</style>
<style lang="less">
    .movingGoods {
        .drawerstyle {
            .el-drawer__header {
                >span {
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

        .el-dialog__body {
            text-align: center;
        }

    }
</style>