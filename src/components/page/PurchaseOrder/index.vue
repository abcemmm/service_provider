<template>
    <div class="approval_box">
        <div class="orderTop">
            <span class="guanli">采购管理 /</span>
            <span> 采购单列表</span>
        </div>
        <div class="find-box">
            <div style="padding: 10px;display: flex; line-height: 28px;">
                <div style="width: 80px;height:28px;padding-left: 10px;overflow:hidden">采购单号: </div>
                <el-input style="width: 200px;" size="mini" placeholder="请输入编号" v-model="productcode" clearable>
                </el-input>
                <el-button style="margin-left: 10px;" size="mini" type="primary" @click='find'>查 询</el-button>
            </div>
        </div>
        <div class="main-liao">
            <div class="basedetails icon-buju">
            </div>
            <div>
                <el-table ref="commodityList" :data="commodityList" style="width: 100%" v-loading="loading"
                    :max-height="bodyHeight - 227">
                    <el-table-column type="index" label="序号" width="55">
                    </el-table-column>
                    <el-table-column prop="purchase_num" label="采购单号" width="100" align="center">
                        <template slot-scope="scope">
                            <el-button type="text" @click="showDetail(scope.row)">{{ scope.row.purchase_num }}</el-button>
                        </template>
                    </el-table-column>
                    <el-table-column prop="buyer_name" label="采购员" width="100" align="center">
                    </el-table-column>
                    <el-table-column label="下单时间" align="center">
                        <template slot-scope="scope">
                            {{timestampToTime2(scope.row.add_date)}}
                        </template>
                    </el-table-column>
                    <el-table-column prop="full_name" label="供应商名称" align="center">
                    </el-table-column>
                    <el-table-column prop="account" label="金额" align="center">
                    </el-table-column>
                </el-table>
            </div>
            <!-- 分页 -->
            <div style="position: relative; width: 100%;height: 50px;">
                <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-sizes="[20, 50, 100]" :page-size="pageSize" :current-page="currentPage"
                    @current-change="currentChange" @size-change="handleSizeChange">
                </el-pagination>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                gover_sku: '',
                goods_name: '',
                loading: false,
                pageSize: 20,
                currentPage: 1,
                total: 0,
                commodityList: [],
                Height: '',
                productcode: ''
            }
        },
        created() {
            this.search()
            this.Height = document.body.clientHeight
        },
        computed: {
            bodyHeight() {
                return this.$store.state.bodyHeight
            }
        },
        methods: {
            showDetail(row) {
                this.$router.push({
                    path: '/PurchaseOrderDetail/' + row.p_basic_id,
                })
            },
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
                let query = {
                    num: this.currentPage,
                    count: this.pageSize,
                    purchase_num: this.productcode
                }
                this.$post("/order-purchase-list-complete-query", this.encode(query)).then((res) => {
                    // console.log(res)
                    this.loading = false;
                    if (res.success == 'true') {
                        this.commodityList = res.result.info;
                        this.total = res.result.sum;
                    } else {
                        this.commodityList = [];
                        this.total = 0
                    }
                }, err => {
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
    }
</style>