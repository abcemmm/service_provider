<template>
    <div class="outform pd10">
        <div class="whole_head shadow" v-if="titleflag">
            <div class="whole_head_button" @click="back">
                <svg class="icon" aria-hidden="true">
                    <use xlink:href="#icon-chexiao" />
                </svg>
                返回上一级
            </div>
            <div class="whole_head_button" @click="download">
                <svg class="icon" aria-hidden="true">
                    <use xlink:href="#icon-download-1-copy" />
                </svg>
                导出
            </div>
            <!-- <i class="el-icon-question reset"></i> -->
        </div>
        <div class="info" id="pdfDom2">
            <div class="ts">扫码签收</div>
            <qriously :value="qrcode" :size="230" :backgroundAlpha="1" class="qrcode"/>
            <img src="../../../assets/img/logo@2x.png" alt="">
            <div class="head">{{TEXT.company_name_full}}</div>
            <div class="head">配&nbsp;&nbsp;&nbsp;&nbsp;送&nbsp;&nbsp;&nbsp;&nbsp;签&nbsp;&nbsp;&nbsp;&nbsp;收&nbsp;&nbsp;&nbsp;&nbsp;单</div>
            <div class="part wid50">订单发货时间：{{add_date}}</div>
            <div class="top">
                <!-- <div class="part wid25">
        {{timestampToTime(pick_date)}}
        </div>
        <div class="part wid25">订单号：{{admin_order_num}}</div> -->
                <el-descriptions class="margin-top" :column="2" border size="big">
                    <!-- <template slot="extra">
                        <el-button type="primary" size="small">操作</el-button>
                    </template> -->
                    <el-descriptions-item>
                        <template slot="label">
                            平台订单号
                        </template>
                        {{gp_order_num}}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template slot="label">
                            订单号
                        </template>
                        {{admin_order_num}}
                    </el-descriptions-item>
                    <el-descriptions-item v-if="user_order_num" span="2">
                        <template slot="label">
                            商城订单号
                        </template>
                        {{user_order_num}}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template slot="label">
                            单位名称
                        </template>
                        {{full_name}}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template slot="label">
                            发票抬头
                        </template>
                        
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template slot="label">
                            发票内容
                        </template>
                        
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template slot="label">
                            采购合同
                        </template>
                        需要&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;不需要
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template slot="label">
                            收货人
                        </template>
                        {{username}}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template slot="label">
                            电话
                        </template>
                        {{phone}}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template slot="label">
                            送货地址
                        </template>
                        {{address}}
                    </el-descriptions-item>
                </el-descriptions>
            </div>
            <div class="middle">
                <el-table :data="tableData" style="width: 100%" border show-summary :summary-method="getSummaries">
                    <el-table-column prop="sku" label="商品编号" width="150"></el-table-column>
                    <el-table-column prop="item[0].goods.full_name" label="商品名称">
                        <template slot-scope="scope">
                            <span v-if="gover_id == 90">{{scope.row.item[0].jw_goods.name}}</span>
                            <span v-else>{{scope.row.item[0].goods.full_name}}</span>
                        </template>
                    </el-table-column>
                    <!-- <el-table-column prop="goods.model" label="规格"></el-table-column> -->
                    <el-table-column prop="price" label="单价" width="250">
                        <template slot-scope="scope">
                            {{ fixeds(scope.row.item[0].price)}}
                        </template>
                    </el-table-column>
                    <el-table-column prop="count" label="数量" width="150">
                        <template slot-scope="scope">
                            {{ fixeds(scope.row.count)}}
                        </template>
                    </el-table-column>
                    <el-table-column prop="item[0].unit" label="单位" width="100"></el-table-column>
                    <el-table-column prop="amount" label="小计" width="250">
                        <template slot-scope="scope">
                            {{ fixeds(scope.row.item[0].price * scope.row.count)}}
                        </template>
                    </el-table-column>
                    <!-- <el-table-column prop="in_remark" label="备注"></el-table-column> -->
                </el-table>
            </div>
            <div class="part wid50">订单备注：{{remark}}</div>
            <div class="bottom">
                <div class="part wid50">{{TEXT.company_name_short}}（乙方）（盖章）：</div>
                <img src="../../../assets/img/fp.png" alt="" style="width:350px">
                <div class="part wid50">客户（收货人）签字或盖章：</div>
                <br>
                <div class="part wid50">
                    签字日期：&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;年&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;月&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;日
                </div>
                <div class="part wid50">
                    签字日期：&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;年&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;月&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;日
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    // import "../../iconfont.js";
    export default {
        data() {
            return {
                tableData: [],
                htmlTitle: "签收单",
                id: '',
                full_name: '',
                admin_order_num: '',
                gp_order_num:'',
                pick_date: null,
                admin: "",
                pickers: "",
                sellers: "",
                amount: 0,
                titleflag: true,

                add_date:'',
                admin_order_num:'',
                full_name:'',
                username:"",
                phone:'',
                address:'',
                remark:'',
                gover_id:'',
                qrcode:'',
                user_order_num: '',
            };
        },
        methods: {
            download() {
                this.titleflag = false
                var that = this
                setTimeout(function () {
                    that.getPdf('#pdfDom2')
                    that.titleflag = true
                }, 500)
            },
            getSummaries(param) {
                const {
                    columns,
                    data
                } = param;
                const sums = [];
                let values = [];
                columns.forEach((column, index) => {
                    if (index === 0) {
                        sums[index] = "合计";
                        return;
                    }
                    if (column.property == "count") {
                        const values = data.map(item => Number(item[column.property]));
                        sums[index] = values.reduce((prev, curr) => {
                            const value = Number(curr);
                            if (!isNaN(value)) {
                                return prev + curr;
                            } else {
                                return prev;
                            }
                        }, 0);
                        sums[index] = this.fixeds(sums[index], 2);
                    } else if (column.property == "amount") {
                        sums[index] = this.amount
                    } else {
                        sums[index] = "";
                    }
                });
                return sums;
            },
            back() {
                this.$router.go(-1)
            },
            search() {
                var id = this.$route.params.id
                this.$fetchs("/api/service/order/order/" + id +
                    "?include=orderItems,company,customer,customerDepartment,seller,employee,orderItems.invoicesNames,orderItems.goods,groupCustomer,orderItems.invoicesNames.cate"
                ).then((res) => {
                    // this.add_date = res.add_date
                    this.admin_order_num = res.admin_order_num
                    this.gp_order_num = res.gp_order_num
                    this.full_name = res.customer.full_name
                    this.username = res.gover_id == 103 ? res.customerDepartment.name : res.receiver
                    this.phone = res.phone
                    this.address = res.address
                    this.remark = res.remark
                    this.gover_id = res.gover_id
                    this.user_order_num = res.user_order_num
                    // this.tableData = res.orderItems.data
                    // this.amount = res.amount
                });
            }
        },
        computed: {
            vuexPages() {
                return this.$store.state.pages;
            },
            delivery(){
                return this.$store.state.delivery;
            },
            pda_url(){
                return this.$store.state.baseUrlpda;
            }
        },
        created() {
            this.id = this.$route.params.id;
            // 订单信息
            console.log(this.delivery)
            this.search()
            this.add_date = this.timestampToTime2(this.delivery.add_date)
            this.tableData = this.delivery.item
            var amount = 0
            for (let index = 0; index < this.tableData.length; index++) {
                const element = this.tableData[index];
                amount += element.item[0].price * element.count
            }
            amount = this.fixeds(amount)
            this.amount = amount
            this.qrcode = this.pda_url + "sign.html?order_id=" +
              this.id +
              "&order_delivery_id=" +
              this.delivery.order_delivery_id +
              "&type=1"
        },
        watch: {
            $route(newVal, oldVal) {
                this.id = this.$route.params.id;
                // 订单信息
                this.search()
            },
        },
    };
</script>

<style lang="less" scoped>
    .pd10 {
        padding: 20px;
    }

    .outform {
        .info {
            width: 1759px;
            border: 1px solid #eaeaea;
            background: white;
            margin-top: 5px;
            padding: 30px;
            position: relative;

            .head {
                font-size: 50px;
                text-align: center;
                text-decoration: underline;
            }

            .part {
                font-size: 30px;
                line-height: 60px;
                padding-left: 10px;

                span {
                    font-size: 16px;
                }
            }

            .top {
                margin-top: 10px;
                margin-bottom: 10px;
                overflow: hidden;

                .part {
                    float: left;
                    font-size: 16px;
                    line-height: 50px;
                    margin-left: 10px;

                    span {
                        font-size: 16px;
                    }
                }

                .wid25 {
                    width: 25%;
                }

                .wid50 {
                    width: 50%;
                }

                .six {
                    span {
                        width: 16%;
                        float: left;
                    }
                }
            }

            .middle {
                margin-top: 30px;
            }

            .bottom {
                margin-top: 30px;
                overflow: hidden;
                position: relative;
                padding: 50px 0;
                img{
                    position: absolute;
                    top: 0;
                    left: 360px;
                }

                .part {
                    float: left;
                    font-size: 30px;
                    line-height: 150px;
                }

                .wid50 {
                    width: 50%;
                }
            }
            .qrcode{
                position: absolute;
                top: 30px;
                right: 30px;
            }
            .ts{
                position: absolute;
                top: 55px;
                right: 270px;
                width: 12px;
                height: 200px;
                writing-mode: vertical-rl;//从右往左排 vertical-lr是从左往右排
                letter-spacing: 20px;//设置间距
                text-align: center;
                font-size: 25px;
                font-weight: bolder;
            }
        }
    }
</style>

<style lang="less">
    .outform .el-table th {
        background: white;
    }
    .outform .el-descriptions-item__label.is-bordered-label{
        font-size: 30px;
        font-weight: normal;
        color: #000;
    }
    .outform .el-descriptions-item__content{
         font-size: 30px;
        font-weight: normal;
        color: #000;
    }
    .outform .el-table .cell{
        font-size: 30px;
        font-weight: normal;
        color: #000;
        line-height: 35px;
    }
    .outform .el-table .cell span{
        font-size: 30px;
        font-weight: normal;
        color: #000;
        line-height: 35px;
    }
</style>