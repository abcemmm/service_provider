<template>
    <div v-bind:style="'height:'+(bodyHeight-212)+'px'" class="service" v-if="serviceFlag">
        <div class="service_head">
            <span>Hi,   {{username}}</span>
            <span @click="close_service">×</span>
        </div>
        <div style="clear: both"></div>
        <p class="vice_title">以为您定制以下内容</p>
        <div class="service_content">
            <ul>
                <li>
                    <div class="box">
                        <img src="../../assets/img/图片_wps图片.png" alt="">
                    </div>
                    <div class="box">
                        <h3>怎么样就竞价标向{{TEXT.company_name_short}}报价？</h3>
                        <p>{{TEXT.company_name_short}}每天根据您所在省份向您定时推送竞价标信息，您可以选择您感兴趣的竞价标向{{TEXT.company_name_short}}提交您的报价，与{{TEXT.company_name_short}}一起服务军网平台客户。</p>
                    </div>
                    <div class="box">
                        <button @click="open_dialog(1)">点此演示</button>
                    </div>
                    <div style="clear: both"></div>
                </li>
                <li>
                    <div class="box">
                        <img src="../../assets/img/图片_wps图片.png" alt="">
                    </div>
                    <div class="box">
                        <h3>竞价成功了，怎样在系统由竞价标直接生成订单？</h3>
                        <p>“竞价成功”指的是{{TEXT.company_name_short}}根据您的报价在军网平台成为一竞价标的供应商，需要您备货并向客户提供配送等服务，{{TEXT.company_name_short}}系统提供订单管理等服务。</p>
                    </div>
                    <div class="box">
                        <button @click="open_dialog(2)">点此演示</button>
                    </div>
                    <div style="clear: both"></div>
                </li>
                <li>
                    <div class="box">
                        <img src="../../assets/img/图片_wps图片.png" alt="">
                    </div>
                    <div class="box">
                        <h3>怎样在系统修改订单信息、新建订单等具体操作？？</h3>
                        <p>关于修改订单信息步骤，点击按钮向您详细演示。</p>
                    </div>
                    <div class="box">
                        <button  @click="open_dialog(3)">点此演示</button>
                    </div>
                    <div style="clear: both"></div>
                </li>
                <li>
                    <div class="box">
                        <img src="../../assets/img/图片_wps图片.png" alt="">
                    </div>
                    <div class="box">
                        <h3>怎样对账开票收款？</h3>
                        <p>订单配送成功后，您与{{TEXT.company_name_short}}的对账、开票和收款等操作的系统操作步骤，具体包括怎样生成对账单？怎样提交开票申请？怎样进行系统认款？</p>
                    </div>
                    <div class="box">
                        <button @click="open_dialog(4)">点此演示</button>
                    </div>
                    <div style="clear: both"></div>
                </li>
                <li>
                    <div class="box">
                        <img src="../../assets/img/图片_wps图片.png" alt="">
                    </div>
                    <div class="box">
                        <h3>怎样开销售发票？</h3>
                        <p>向您演示提交开票申请后，接下来的开销售发票操作</p>
                    </div>
                    <div class="box">
                        <button @click="open_dialog(5)">点此演示</button>
                    </div>
                    <div style="clear: both"></div>
                </li>
            </ul>
        </div>
        <el-dialog
                style="margin-top: -5vh"
                append-to-body
                title="操作演示"
                :visible.sync="dialogVisible"
                width="80%"
                :before-close="handleClose">
            <el-carousel trigger="click" :height="bodyHeight - 330 + 'px'" :autoplay="false" arrow="always">
                <el-carousel-item v-for="item in img_number" :key="item">
<!--                    <h3 class="small">{{ item }}</h3>-->
                    <div v-if="img_flag === 1">
                        <img src="../../assets/img/1-1.png" alt="" v-show="item === 1">
                        <img src="../../assets/img/1-2.png" alt="" v-show="item === 2">
                        <img src="../../assets/img/1-3.png" alt="" v-show="item === 3">
                        <img src="../../assets/img/1-4.png" alt="" v-show="item === 4">
                        <img src="../../assets/img/1-5.png" alt="" v-show="item === 5">
                    </div>
                    <div v-if="img_flag === 2">
                        <img src="../../assets/img/2-1.png" alt="" v-show="item === 1">
                        <img src="../../assets/img/2-2.png" alt="" v-show="item === 2">
                        <img src="../../assets/img/2-3.png" alt="" v-show="item === 3">
                        <img src="../../assets/img/2-4.png" alt="" v-show="item === 4">
                        <img src="../../assets/img/2-5.png" alt="" v-show="item === 5">
                        <img src="../../assets/img/2-6.png" alt="" v-show="item === 6">
                        <img src="../../assets/img/2-7.png" alt="" v-show="item === 7">
                    </div>
                    <div v-if="img_flag === 3">
                        <img src="../../assets/img/3-1.png" alt="" v-show="item === 1">
                        <img src="../../assets/img/3-2.png" alt="" v-show="item === 2">
                        <img src="../../assets/img/3-3.png" alt="" v-show="item === 3">
                        <img src="../../assets/img/3-4.png" alt="" v-show="item === 4">
                        <img src="../../assets/img/3-5.png" alt="" v-show="item === 5">
                        <img src="../../assets/img/3-6.png" alt="" v-show="item === 6">
                        <img src="../../assets/img/3-7.png" alt="" v-show="item === 7">
                    </div>
                    <div v-if="img_flag === 4">
                        <img src="../../assets/img/4-1.png" alt="" v-show="item === 1">
                        <img src="../../assets/img/4-2.png" alt="" v-show="item === 2">
                        <img src="../../assets/img/4-3.png" alt="" v-show="item === 3">
                        <img src="../../assets/img/4-4.png" alt="" v-show="item === 4">
                        <img src="../../assets/img/4-5.png" alt="" v-show="item === 5">
                        <img src="../../assets/img/4-6.png" alt="" v-show="item === 6">
                        <img src="../../assets/img/4-7.png" alt="" v-show="item === 7">
                        <img src="../../assets/img/4-8.png" alt="" v-show="item === 8">
                    </div>
                    <div v-if="img_flag === 5">
                        <img src="../../assets/img/5-1.png" alt="" v-show="item === 1">
                        <img src="../../assets/img/5-2.png" alt="" v-show="item === 2">
                        <img src="../../assets/img/5-3.png" alt="" v-show="item === 3">
                    </div>
                </el-carousel-item>
            </el-carousel>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
    export default {
        name: "z-service",
        data () {
            return {
                dialogVisible: false,
                img_flag: '',
                img_number: null
            }
        },
        computed: {
            bodyHeight () {
                return this.$store.state.bodyHeight;
            },
            username () {
                return this.$store.state.username;
            },
            serviceFlag () {
                return this.$store.state.serviceFlag;
            }
        },
        created () {},
        methods: {
            handleClose () {
                this.dialogVisible = false
            },
            open_dialog (row) {
                this.img_flag = row
                if (row === 1) {
                    this.img_number = 5
                } else if (row === 2) {
                    this.img_number = 7
                } else if (row === 3) {
                    this.img_number = 7
                } else if (row === 4) {
                    this.img_number = 8
                } else if (row === 5) {
                    this.img_number = 3
                }
                this.dialogVisible = true
            },
            close_service () {
                this.$store.commit('show_serviceFlag', false)
            }
        }
    }
</script>

<style scoped lang="less">
.service {
    width: 698px;
    padding: 12px 20px 26px 26px;
    box-sizing: border-box;
    background-color: #FBFBFB;
    position: fixed;
    top: 158px;
    right: 15px;
    z-index: 1111111111;
    .service_head {
        span {
            color: #101010;
            font-size: 18px;
            font-family: 'SourceHanSansSC-bold';
            float: left;
        }
        span:nth-child(2) {
            float: right;
            font-size: 20px;
            cursor: pointer;
            box-sizing: border-box;
        }
    }
    .vice_title {
        font-size: 14px;
        font-family: 'SourceHanSansSC-regular';
        color: #101010;
    }
    .service_content {
        margin-top: 42px;
        @media screen and (max-width: 1300px) {
            height: 400px;
            overflow-y: scroll;
        }
        ul {
            li {
                list-style: none;
                height: 77px;
                border-bottom: 1px solid #BBBBBB;
                margin-bottom: 18px;
                .box {
                    float: left ;
                }
                .box:nth-child(2) {
                    width: 452px;
                    margin-left: 10px;
                    h3 {
                        font-size: 16px;
                        font-family: 'PingFangSC-regular';
                        color: #222222;
                    }
                    p {
                        font-size: 13px;
                        font-family: 'PingFangSC-regular';
                        color: #999999;
                        margin-top: 5px;
                    }
                }
                .box:nth-child(3) {
                    margin-left: 12px;
                    margin-top: 26px;
                    button {
                        border: none;
                        width: 94px;
                        height: 36px;
                        background-color: #5677FC;
                        color: #fff;
                        text-align: center;
                        line-height: 36px;
                        box-shadow: 0 8px 8px 0 rgba(0, 0, 0, 0.24);
                        cursor: pointer;
                    }
                }
            }
        }
    }
}
.el-carousel__item:nth-child(2n+1) {
    background-color: #d3dce6;
}
.el-carousel__arrow {
background-color:#5677FC ;
}
    .el-carousel {
        img {
            width: 100%;
        }
    }
</style>