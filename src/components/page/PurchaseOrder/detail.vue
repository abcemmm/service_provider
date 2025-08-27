<template>
    <div class="approval_box">
        <div class="orderTop">
            <span class="guanli">采购管理 /</span>
            <span> 采购单详情</span>
        </div>
        <div class="main-liao">
            <div class="basedetails icon-buju">
            </div>
            <div>
                <el-table ref="commodityList" :data="commodityList" style="width: 100%" v-loading="loading"
                    :max-height="bodyHeight - 127">
                    <el-table-column type="index" label="序号" width="55">
                    </el-table-column>
                    <el-table-column prop="sku" label="商品编号" width="150" align="center">
                    </el-table-column>
                    <el-table-column prop="p_goods_name" label="商品名称" align="center">
                    </el-table-column>
                    <el-table-column prop="unit" label="单位" align="center" width="120">
                    </el-table-column>
                    <el-table-column prop="purchase_num" label="数量" align="center" width="120">
                    </el-table-column>
                    <el-table-column prop="purchase_price" label="单价" align="center" width="150">
                    </el-table-column>
                    <el-table-column prop="count" label="小计" align="center" width="150">
                    </el-table-column>
                </el-table>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                loading: false,
                commodityList: [],
                id: "",
                Height: '',
            }
        },
        created() {
            this.id = this.$route.params.id;
            this.search();
            this.Height = document.body.clientHeight;
        },
        computed: {
            bodyHeight() {
                return this.$store.state.bodyHeight
            }
        },
        methods: {
            find() {
                this.currentPage = 1;
                this.search();
            },
            currentChange(val) {
                this.currentPage = val;
                this.search(); //调用收款单列表数据方法
            },
            handleSizeChange(val) {
                this.pagesize = val;
                this.currentPage = 1;
                this.search();
            },
            search() {
                this.loading = true;
                this.$fetch("/purchase-detailed-list-query/"+ this.id).then((res) => {
                    // console.log(res)
                    this.loading = false;
                    if (res.success == 'true') {
                        this.commodityList = res.result;
                    } else {
                        this.commodityList = [];
                    }
                }).catch(err => {
                    this.loading = false;
                });
            }
        }
    }
</script>

<style lang="less" scoped>
    .approval_box {
        padding: 20px;
        height: 100%;
    }

    // 文字
    .orderTop span {
        color: #0430a0;
        font-size: 14px;
    }

    .orderTop .guanli {
        color: #333435;
    }

    .find-box {
        width: 100%;
        background-color: #fff;
        margin-top: 20px;
        margin-bottom: 10px;
    }

    .font {
        font-size: 14px;
    }

    //文字
    .bule-font {
        color: #1a43a9;
        font-size: 12px;
    }

    .ml140 {
        margin-left: 120px;
    }

    .creatbutton {
        margin: 10px 0 0 10px;
        width: 74px;
        height: 28px;
        background-color: #1943a9;
        color: #fff;
        text-align: center;
        line-height: 28px;
        cursor: pointer;
        display: inline-block;
        border-radius: 4px;
        vertical-align: middle;
    }

    .basedetails {
        padding: 0 15px;
        line-height: 35px;

        i {
            font-size: 25px;
            float: right;
            margin-top: 5px;
            cursor: pointer;
        }
    }

    .main-liao {
        width: 100%;
        background-color: #fff;
        position: relative;
        margin-top: 10px;
    }
</style>