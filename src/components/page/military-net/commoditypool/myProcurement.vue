<template>
    <div class="formExample pd10 main-back" id="">
        <div class="whole_head shadow">
            <div class="whole_head_button">
                <el-input size="mini" placeholder="商品名称" v-model="goods_name" class="width150 mr10"></el-input>
                <el-input size="mini" placeholder="sku" v-model="sku" class="width150 mr10"></el-input>
                <el-select v-model="brandId" filterable remote reserve-keyword placeholder="品牌" size="mini" clearable
                    class="mr10 width150" :remote-method="remoteMethod" :loading="brandLoading">
                    <el-option v-for="item in brandArr" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                </el-select>
                <!-- <el-select size="mini" placeholder="是否上传授权" v-model="sku" class="width150 mr10">
                    <el-option key="1" label="是" value="1"></el-option>
                    <el-option key="0" label="否" value="0"></el-option>
                </el-select>
                <el-select size="mini" placeholder="上下架状态" v-model="sku" class="width150 mr10">
                    <el-option key="1" label="上架" value="1"></el-option>
                    <el-option key="0" label="下架" value="0"></el-option>
                </el-select> -->
                <el-button type="primary" size="mini" @click="search">搜索</el-button>
                <el-button type="primary" size="mini" @click="reset">重置</el-button>
            </div>
            <div class="operate">
                <el-button size="mini" type="primary" plain @click="showBrandDrawer">品牌授权维护</el-button>
                <el-button size="mini">
                    <a href="https://shxerp.oss-cn-beijing.aliyuncs.com/shx-sqs.docx">授权模版下载</a>
                </el-button>
                <el-button size="mini" @click="MoreUpDown('up')">批量上架</el-button>
                <el-button size="mini" @click="MoreUpDown('down')">批量下架</el-button>
            </div>

        </div>
        <div class="form shadow" :style="'height:'+(bodyHeight-164)+'px'">
            <el-table :data="tableData" v-loading="loading" size="mini" :height="bodyHeight - 194" style="width:100%"
                @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55">
                </el-table-column>
                <el-table-column type="index" width="55" label="序号"></el-table-column>
                <el-table-column label="商品图片" width="150">
                    <template slot-scope="scope">
                        <div v-if="scope.row.goods_img.length" style="width:60px;height:60px">
                            <img :src="scope.row.goods_img[0].img_url" alt="" srcset="" width="100%" height="100%">
                        </div>
                        <div v-else style="width:60px;height:60px">
                            <img src="../../../../img/none.png" alt="" srcset="" width="100%" height="100%">
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="full_name" label="商品名称" min-width="300" show-overflow-tooltip>
                </el-table-column>
                <!-- <el-table-column label="上下架状态" width="150">
                    <template slot-scope="scope">
                        <el-switch v-model="scope.row.upDownStatus" active-color="#13ce66" inactive-color="#ff4949" active-text="启用"
                        inactive-text="停用" :active-value="1" :inactive-value="0" @change="upDownChange(scope.row)"></el-switch>
                    </template>
                </el-table-column> -->
                <el-table-column prop="unit" label="商品单位">
                </el-table-column>
                <el-table-column prop="sku" label="sku">
                </el-table-column>
                <el-table-column prop="sku" label="报价">
                    <template slot-scope="scope">
                        <span>{{scope.row.supplier_price}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="moq" label="最小起订量"></el-table-column>
                <el-table-column prop="brand_name" label="商品品牌"></el-table-column>
                <el-table-column label="是否上传授权" width="150">
                    <template slot-scope="scope">
                        <el-button type="text" v-if="scope.row.gq_file_url" class="C_green"
                            @click="seeBrand(scope.row)">已上传</el-button>
                        <el-button type="text" class="C_red" v-else @click="showBrandDrawer">未上传</el-button>
                    </template>
                </el-table-column>
                <el-table-column label="审核状态">
                    <template slot-scope="scope">
                        <span v-if="scope.row.status == 0" class="C_red">下架</span>
                        <span v-else-if="scope.row.status == 1" class="C_green">上架</span>
                        <span v-else-if="scope.row.status == 2" class="C_info">审核中</span>
                        <span v-else-if="scope.row.status == 3" class="C_red">未通过</span>
                    </template>
                </el-table-column>
                <el-table-column label="备注" prop="approval_remarks">

                </el-table-column>
                <el-table-column label="操作" width="120" fixed="right">
                    <template slot-scope="scope">
                        <el-button type="text" size="mini" @click="Edit(scope.row)">编辑</el-button>
                        <!-- <el-button type="text" size="mini" @click="uploadFile(scope.row)">上传授权</el-button> -->
                    </template>
                </el-table-column>
            </el-table>
            <div class="pagings">
                <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
                    :current-page="currentPage" :page-sizes="[20,50,100]" :page-size="pagesize"
                    layout="total, sizes, prev, pager, next, jumper" :total="total"></el-pagination>
            </div>
        </div>

        <el-dialog title="商品编辑" :visible.sync="dialogVisible" width="550px">
            <el-form ref="form" label-width="120px" :rules="rules" :model="form">
                <el-form-item label="最小起订量:" prop="moq">
                    <el-input size="mini" placeholder="最小起订量" v-model="form.moq"></el-input>
                </el-form-item>
                <el-form-item label="报价:">
                    <el-input size="mini" placeholder="报价" v-model="form.supplier_price"></el-input>
                </el-form-item>

            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="submitForm('form')">确 定</el-button>
            </span>
        </el-dialog>

        <el-dialog title="上传授权" :visible.sync="uploadFileVisible" width="550px">
            <div class="upload_wrap" style="text-align: center;">
                <el-upload class="upload-demo" drag :file-list="fileList" :auto-upload="false" action="#"
                    :on-change="handleChange" :limit="1">
                    <i class="el-icon-upload"></i>
                    <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
                    <!-- <div class="el-upload__tip" slot="tip">只能上传xlsx文件，请使用专用模板导入文件</div> -->
                </el-upload>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="uploadSure">提 交</el-button>
            </div>
        </el-dialog>

        <!-- 品牌列表 -->
        <el-drawer title="品牌列表" size="60%" :visible.sync="brandDrawer">
            <div style="margin-bottom: 10px;">
                <el-input placeholder="品牌名称" v-model="full_name" class="width150 mr10" size="mini"></el-input>
                <el-button type="primary" size="mini" @click="getBrandLists" class="mr10">搜索</el-button>
                <el-button type="primary" size="mini" @click="resetBrandLists">重置</el-button>
            </div>
            <el-table :data="brandList" :loading="brandListLoading" :height="bodyHeight - 174">
                <el-table-column property="full_name" label="品牌名称"></el-table-column>
                <el-table-column label="是否授权" width="180">
                    <template slot-scope="scope">
                        <span v-if="scope.row.goods_quality_brands.length > 0" class="C_green">已授权</span>
                        <span v-else class="C_red">未授权</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="120">
                    <template slot-scope="scope">
                        <el-button type="text" size="mini" @click="brandDetail(scope.row)"
                            v-if="scope.row.goods_quality_brands.length > 0">查看</el-button>
                        <el-button type="text" size="mini" @click="uploadFile(scope.row)" v-else>上传授权文件</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="pagings">
                <el-pagination @size-change="handleSizeChange1" @current-change="handleCurrentChange1"
                    :current-page="currentPage1" :page-sizes="[20,50,100]" :page-size="pagesize1"
                    layout="total, sizes, prev, pager, next, jumper" :total="total1"></el-pagination>
            </div>
        </el-drawer>

        <!-- 品牌授权文件查看 -->
        <el-drawer title="授权文件查看" :visible.sync="fileVisible" size="950px">
            <div class="file_wrap">
                <div v-for="(i, index) in file_doc_list" :key="index">
                    <iframe :src="'https://view.officeapps.live.com/op/view.aspx?src=' + i" width="100%" height="800px"
                        frameborder="0">
                    </iframe>
                </div>
                <div v-for="(i, index) in file_img_list" :key="index">
                    <img :src="i" style="width: 100%" />
                </div>
                <div v-for="(i, index) in file_pdf_list" :key="index">
                    <embed :src="i" type="application/pdf" width="90%" height="800" />
                </div>
            </div>
        </el-drawer>

    </div>
</template>

<script>
    export default {
        name: "/formExample",
        data() {
            return {
                tableData: [],
                currentPage: 1,
                pagesize: 20,
                total: 0,
                loading: false,
                count: 0,
                goods_name: '',
                sku: '',
                dialogVisible: false,
                rules: {
                    moq: [{
                        required: true,
                        message: '请输入最小起订量',
                        trigger: 'blur'
                    }],
                    supplier_price: [{
                        required: true,
                        message: '请输入报价',
                        trigger: 'blur'
                    }],
                },
                form: {
                    unit: '',
                    moq: '',
                    supplier_price: '',
                    status: 1,
                    id: '',
                },
                brandId: '',
                brandArr: [],
                brandLoading: false,
                uploadFileVisible: false,
                fileList: [],
                currentPage1: 1,
                pagesize1: 20,
                total1: 0,
                brandDrawer: false,
                brandList: [],
                brandListLoading: false,
                fileVisible: false,
                file_img_list: [],
                file_pdf_list: [],
                file_doc_list: [],
                row_brandId: '',
                mutipleSelection: [],
                full_name: '',
            };
        },
        methods: {
            resetBrandLists() {
                this.full_name = '';
                this.getBrandLists();
            },
            MoreUpDown(val) {
                if (this.mutipleSelection.length == 0) {
                    this.$notify.error({
                        message: '请先勾选商品'
                    })
                    return
                }
                let query = {
                    id: this.mutipleSelection.map(item => item.id),
                    type: val,
                }
                this.functionGoodsUpDown(query);

            },
            functionGoodsUpDown(params) {
                this.$confirm('是否确认修改状态?', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(res => {
                    this.$posts("/api/service/good/qualityGoodsUpDown", this.encode(params)).then(res => {
                        if (res.success == true) {
                            this.$notify.success({
                                message: res.msg,
                            })
                        } else {
                            this.$notify.error({
                                message: res.msg,
                            })
                        }
                        this.search();
                    })
                })

            },
            upDownChange(row) {
                let query = {
                    id: row.id,
                    type: row.upDownStatus == 0 ? 'down' : 'up'
                }
                this.functionGoodsUpDown(query);
            },
            handleSelectionChange(val) {
                this.mutipleSelection = val;
            },
            brandDetail(row) {
                this.file_img_list = [];
                this.file_pdf_list = [];
                this.file_doc_list = [];
                this.file_list = row.goods_quality_brands;
                this.file_list.forEach(item => {
                    if (item.file_url.endsWith('.pdf')) {
                        this.file_pdf_list.push(item.file_url);
                    } else if (item.file_url.endsWith('.doc') || item.file_url.endsWith('.docx')) {
                        this.file_doc_list.push(item.file_url);
                    } else if (item.file_url.endsWith('.png') || item.file_url.endsWith('.jpg') || item.file_url
                        .endsWith('.jpeg')) {
                        this.file_img_list.push(item.file_url);
                    }
                })
                this.fileVisible = true;
            },
            seeBrand(row) {
                this.file_img_list = [];
                this.file_pdf_list = [];
                this.file_doc_list = [];
                this.file_list = row.gq_file_url.split(',');
                this.file_list.forEach(item => {
                    if (item.endsWith('.pdf')) {
                        this.file_pdf_list.push(item);
                    } else if (item.endsWith('.doc') || item.endsWith('.docx')) {
                        this.file_doc_list.push(item);
                    } else if (item.endsWith('.png') || item.endsWith('.jpg') || item
                        .endsWith('.jpeg')) {
                        this.file_img_list.push(item);
                    }
                })
                this.fileVisible = true;
            },
            showBrandDrawer() {
                this.brandDrawer = true;
                this.getBrandList();
            },
            getBrandList() {
                this.brandListLoading = true;
                let query = {
                    page: this.currentPage1,
                    count: this.pagesize1,
                    full_name: this.full_name,
                }
                this.$posts("/api/service/good/brandsGoodsQuality", this.encode(query)).then(res => {
                    if (res.success == true) {
                        this.brandList = res.data.data;
                        this.total1 = res.data.total;
                    } else {
                        this.$notify.error(res.msg);
                    }
                    this.brandListLoading = false;
                })
            },
            getBrandLists() {
                this.currentPage1 = 1;
                this.getBrandList();
            },
            uploadSure() {
                const loading = this.$loading({
                    lock: true,
                    text: '上传中',
                    spinner: 'el-icon-loading',
                    background: 'rgba(0, 0, 0, 0.7)',
                    customClass: 'loading'
                });
                if (this.fileList.length == 0) {
                    this.$message.error('请选择文件');
                    loading.close();
                    return;
                }
                let fd = new FormData();
                fd.append('file', this.fileList[0].raw);
                fd.append('brand_id', this.row_brandId);
                this.$posts('/api/service/good/uploadBrandAuthFile', fd).then((res) => {
                    if (res.success == true) {
                        this.$notify.success({
                            message: res.msg,
                            type: 'success'
                        })
                        loading.close();
                        this.fileList = [];
                        this.uploadFileVisible = false;
                        this.getBrandList();
                    } else {
                        this.$notify.error({
                            message: res.msg,
                            type: 'error'
                        })
                    }
                });
            },
            handleChange(file, fileList) {
                this.fileList = fileList;
            },
            uploadFile(row) {
                this.uploadFileVisible = true;
                this.row_brandId = row.brand_id;
            },
            close(formName) {
                this.$refs[formName].resetFields();
                this.dialogVisible = false;
            },
            Edit(row) {
                this.form.moq = row.moq;
                this.form.supplier_price = row.supplier_price;
                this.form.status = row.status;
                this.form.id = row.id;
                // console.log(this.form);
                this.dialogVisible = true;
            },
            submitForm(formName) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        let {
                            id,
                            supplier_price,
                            moq
                        } = this.form;
                        let query = {
                            id,
                            moq,
                            supplier_price,
                        }
                        this.$posts("api/service/good/modifyQualityGoodsPrice", this.encode(query)).then((
                            res) => {
                            if (res.success == true) {
                                this.$notify({
                                    message: res.msg,
                                    type: 'success'
                                });
                                this.dialogVisible = false;
                                this.find();
                            } else {
                                this.$notify({
                                    message: res.msg,
                                    type: 'error'
                                });
                            }
                        })
                    } else {
                        return false
                    }
                });
            },
            handleSizeChange(val) {
                this.pagesize = val;
                this.currentPage = 1;
                this.search();
            },
            handleSizeChange1(val) {
                this.pagesize1 = val;
                this.currentPage1 = 1;
                this.getBrandList();
            },
            handleCurrentChange1(val) {
                this.currentPage1 = val;
                this.getBrandList();
            },
            handleCurrentChange(val) {
                this.currentPage = val;
                this.search();
            },
            search() {
                this.loading = true;
                var query = {
                    page: this.currentPage,
                    count: this.pagesize,
                    type: "1",
                    keyword: this.goods_name ? this.goods_name : this.sku ? this.sku : "",
                    brand_id: this.brandId
                };

                this.$fetchs("api/service/good/qualityGoodsLists?" + this.encode(query)).then((res) => {
                    if (res.status_code == 200) {
                        if(res.data) {
                            for (let i = 0; i < res.data.data.length; i++) {
                                const element = res.data.data[i];
                                element.upDownStatus = element.status;
                            }
                            this.tableData = res.data.data;
                            this.total = res.data.total;
                        }else {
                            this.tableData = [];
                            this.total = 0;
                            this.$notify({
                                message: res.message,
                                type: 'error'
                            });
                        }
                        
                        
                    } else {
                        this.tableData = [];
                        this.total = 0
                    }
                    this.loading = false;
                });
            },

            find() {
                this.goods_name = "";
                this.sku = "";
                this.currentPage = 1;
                this.brandId = "";
                this.search();
            },
            reset() {
                this.find();
            },
            remoteMethod(query) {
                console.log(query);
                if (query !== '') {
                    this.brandLoading = true;
                    let params = {
                        name: query,
                    }
                    console.log(query);
                    this.$post("/goods-brands-query", this.encode(params)).then((res) => {
                        if (res.success == "true") {
                            this.brandArr = res.result.map(item => {
                                return {
                                    value: item.brand_id,
                                    label: item.brand_name
                                };
                            });
                        } else {
                            this.brandArr = [];
                        }
                        this.brandLoading = false;
                    });
                } else {
                    this.options = [];
                }
            },
        },
        computed: {
            bodyHeight() {
                return this.$store.state.bodyHeight;
            },
            baseUrl() {
                return this.$store.state.baseUrl;
            }
        },
        created() {
            this.find();
        }
    };
</script>
<style lang="less">
    .formExample {
        .el-drawer__body {
            padding: 10px;
        }
    }
</style>
<style scoped lang="less">
    .formExample {
        padding: 10px 10px 10px 10px;

        .whole_head {
            height: auto;
        }

        .operate {
            text-align: right;
        }

        .form {
            position: relative;
            margin-top: 5px;
        }

        .width150 {
            width: 150px;
        }

        .mr10 {
            margin-right: 10px;
        }

        .C_red {
            color: #ba2727;
        }

        .C_green {
            color: #09ba07;
        }

        .C_info {
            color: #e6a23c;
        }

    }
</style>