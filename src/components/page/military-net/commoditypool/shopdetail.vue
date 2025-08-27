<template>
    <div class="receipt">
        <!-- <div class="find-box">
            <div style="display: flex;">
                <div style="position: absolute;right: 30px;">
                    <el-popover placement="top-start" class="pop" trigger="hover">
                        <div style="text-align:right;margin-bottom:5px" v-if="!this.gridData.length == 0">
                            <el-button size="mini" type="danger" round style="cursor:pointer" @click="toshopdetail">立即购买
                            </el-button>
                        </div>
                        <el-table :data="gridData" :height="300" show-summary :summary-method="getSummaries"
                            style="width: 100%" @selection-change="handleSelectionChange" ref="SelectTable">
                            <el-table-column type="selection" width="55">
                            </el-table-column>
                            <el-table-column width="250" property="full_name" label="商品名称" show-overflow-tooltip="true">
                            </el-table-column>
                            <el-table-column prop="unit" label="单位" width="100">
                            </el-table-column>
                            <el-table-column prop="quality.price" label="单价" width="100">
                            </el-table-column>
                            <el-table-column label="数量" width="140">
                                <template slot-scope="scope">
                                    <el-input-number v-model="scope.row.num" controls-position="right"
                                        @change="popChange" style="width:100px" :min="scope.row.moq" size="mini">
                                    </el-input-number>
                                </template>
                            </el-table-column>
                            <el-table-column prop="totalprice" label="总价" width="80">
                                <template slot-scope="scope">
                                    {{ totalprice(scope.row) }}
                                </template>
                            </el-table-column>
                            <el-table-column width="100" label="操作">
                                <template slot-scope="scope">
                                    <i style="font-size: 13px; cursor: pointer; color: #409eff"
                                        @click="delss(scope.row)">删除</i>
                                </template>
                            </el-table-column>
                        </el-table>
                        <el-button slot="reference" size="mini"
                            :icon="gridData.length == 0 ? 'el-icon-shopping-cart-2' : 'el-icon-shopping-cart-full'"
                            :type="gridData.length == 0 ? 'primary' : 'danger'" plain>已选商品 ({{ gridData.length }})
                        </el-button>
                    </el-popover>
                </div>
            </div>
        </div> -->
        <div class="main-liao" :style="'height:' + (bodyHeight - 90) + 'px'">
            <div class="shop-detail">
                <el-alert title="注:新疆西藏发货，费用或有差异，详询客服" type="warning" show-icon :closable="false">
                </el-alert>
                <div class="shop-detail-head">
                    <div class="detail-img" v-if="shopdetail.goods_picture.length > 0 > 0">
                        <img :src="shopdetail.goods_picture[0].img_url" alt="" srcset="">
                    </div>
                    <div class="detail-img" v-else>
                        <img src="../../../../assets/img/none.png" alt="" srcset="">
                    </div>

                    <div class="detail-title">
                        <p>商品名称：{{ shopdetail.full_name }}</p>
                        <p class="w150">sku：{{ shopdetail.sku }}</p>
                        <p v-if="shopdetail.quality.price != 0">商品价格：<span class="red fs">{{ shopdetail.quality.price == 0 ? '' : '￥' + shopdetail.quality.price }}</span></p>
                        <p>商品单位：{{ shopdetail.unit }}</p>
                        <p>平台商品编码: {{ shopdetail.goods.jw_goods ? shopdetail.goods.jw_goods.productcode : '' }}</p>
                        <!-- <p>购买数量：<el-input-number v-model="num" @change="handleChange" :min="shopdetail.moq" size="mini">
                            </el-input-number>
                        </p> -->
                        <div class="flx">
                            <p class="">采购联系方式: {{ shopdetail.responsible ? shopdetail.responsible.username : '' }}</p>
                            <p>{{ shopdetail.responsible ? shopdetail.responsible.phone : '' }}</p>
                        </div>
                        <div class="det-btn">
                            <!-- <el-button size="mini" type="primary" style="margin-right:15px" @click="Join(shopdetail)">
                                加入采购
                            </el-button> -->
                            <!-- <el-button size="mini" type="primary" @click="Buy">立即购买</el-button> -->
                        </div>
                    </div>

                </div>
                <div class="shop-detail-drawing" v-if="shopdetail.goods_picture_detail.length > 0">
                    <ul>
                        <li v-for="(item,index) in shopdetail.goods_picture_detail" :key="index">
                            <img :src="item.img_url" alt="" srcset="">
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
    import {
        mapState,
        mapMutations
    } from 'vuex'
    import myMixin from './mixin'
    export default {
        name: "shopdetail",
        mixins: [myMixin],
        data() {
            return {
                input: '',
                pagesize: 20,
                currentPage: 1,
                total: 0,
                shopdetail: {},
                gridData: [],
                totals: 0,
                multipleSelection: [],
                num: 1
            };
        },
        components: {},
        computed: {
            ...mapState(['bodyHeight'])
        },
        filters: {

        },
        watch: {
            gridData: {
                handler(val) {
                    console.log(val)
                    let total = 0;
                    for (let i = 0; i < val.length; i++) {
                        total += Number(val[i].quality.price) * Number(val[i].num)
                    }
                    this.totals = this.fixeds(total, 2)
                },
                deep: true
            }


        },
        created() {

            if (sessionStorage.getItem('shopdetail')) {
                this.shopdetail = JSON.parse(sessionStorage.getItem('shopdetail'))
                console.log(this.shopdetail);
            }
            if (sessionStorage.getItem('gridData')) {
                this.gridData = JSON.parse(sessionStorage.getItem('gridData'))
                console.log(this.gridData);
            }
        },
        methods: {
            Join(item) {
                item.num = this.num;
                if (this.gridData.length == 0) {
                    this.gridData.push(JSON.parse(JSON.stringify(item)));
                } else {
                    var flag = true;
                    for (var i = 0; i < this.gridData.length; i++) {
                        if (this.gridData[i].goods_id == item.goods_id) {
                            this.gridData[i].num += this.num;
                            flag = false;
                            break;
                        }
                    }
                    if (flag == true) {
                        this.gridData.push(JSON.parse(JSON.stringify(item)));
                    } else {}
                }
                this.$message({
                    message: '加入采购成功',
                    type: 'success'
                });
                sessionStorage.setItem('gridData', JSON.stringify(this.gridData))
            },
            handleChange(val) {},
            toshopdetail() {
                if (this.multipleSelection.length == 0) {
                    this.$notify.error({
                        title: '提示',
                        message: '请先进行商品勾选'
                    })
                    return
                }
                this.$router.push('/buy')
            },
            getMainimg(item) {
                let Mainimg = []
                if (item.goods_img.length > 0) {
                    for (let i = 0; i < item.goods_img.length; i++) {
                        const element = item.goods_img[i];
                        if (element.type == 0) {
                            Mainimg.push(element)
                            return Mainimg[0].img_url
                        }
                    }
                }
            },
            getdetailimg(item) {
                let detailimg = []
                if (item.goods_img.length > 0) {
                    for (let i = 0; i < item.goods_img.length; i++) {
                        const element = item.goods_img[i];
                        if (element.type == 1) {
                            detailimg.push(element)
                            return detailimg[0].img_url
                        }
                    }
                }
            },
            delss(row) {
                this.delones(row);
            },
            delones(row) {
                for (var i = 0; i < this.gridData.length; i++) {
                    if (row.goods_id == this.gridData[i].goods_id) {
                        this.gridData.splice(this.gridData.indexOf(this.gridData[i]), 1);
                    }
                }
                if (row.goods_id == this.shopdetail.goods_id) {
                    this.num = 1
                }
                sessionStorage.setItem('gridData', JSON.stringify(this.gridData))

            },
            getSummaries(param) {
                console.log(param);
                const {
                    columns,
                    data
                } = param;
                const sums = [];
                columns.forEach((column, index) => {
                    if (index === 0) {
                        sums[index] = '合计';
                        return;
                    }
                    const values = data.map(item => Number(item[column.property]));
                    if (column.property == 'totalprice') {
                        if (this.gridData.length) {
                            sums[index] = this.totals + ' 元'
                        } else {
                            sums[index] = '--';
                        }

                    } else {
                        sums[index] = '--';
                    }
                });

                return sums;
            },
            handleSelectionChange(val) {
                this.multipleSelection = val;

                sessionStorage.setItem('multipleSelection', JSON.stringify(this.multipleSelection))
            },
            totalprice(row) {
                return this.fixeds(Number(row.quality.price) * Number(row.num), 2)
            },
            popChange() {
                sessionStorage.setItem('gridData', JSON.stringify(this.gridData))

            }
        },
    };
</script>
<style lang="less"></style>
<style lang="less" scoped>
    li {
        list-style: none;
    }
    .receipt {
        padding: 20px;
    }

    .find-box {
        width: 100%;
        height: 50px;
        padding: 9px;
        background-color: #fff;
        margin-bottom: 15px;

    }

    .main-liao {
        width: 100%;
        background-color: #fff;
        padding: 20px;
        overflow: auto;

        .shop-detail {
            .remark {
                color: #ba2727;
                font-size: 12px;
            }

            .shop-detail-head {
                display: flex;
                width: 100%;
                height: 350px;

                .detail-img {
                    width: 200px;
                    height: 200px;
                    margin-right: 60px;

                    img {
                        width: 100%;
                        height: 100%;
                    }

                }

                .detail-title {
                    .flx {
                        display: flex;
                        p {
                            color: #ba2727;
                            font-weight: 600;
                        }
                        p:first-child {
                            margin-right: 20px;
                        }
                    }

                    p {
                        font-size: 15px;
                        line-height: 45px;
                        // font-weight: 600;
                    }

                    .w150 {
                        width: 150px;
                    }
                }

                .det-btn {
                    display: flex;
                    margin-top: 20px;
                }
            }

            .shop-detail-drawing {
                width: 70%;
                margin-top: 10px;

                img {
                    width: 100%;
                }
            }
        }

    }

    .pagination {
        position: relative;
        width: 100%;
        height: 50px;
        bottom: 5px;
        background-color: #fff;
        margin-top: 15px;

        .pop {
            position: absolute;
            left: 0;
            bottom: 10px;
        }
    }

    .red {
        color: #ba2727;
    }

    .blue {
        color: #1a43a9;
    }

    .fs {
        font-size: 16px;
        font-weight: 600;
    }
</style>