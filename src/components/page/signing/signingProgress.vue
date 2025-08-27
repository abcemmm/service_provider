<template>
    <div class="signingProgress">
        <div class="no fix" @mouseenter="suoflag = false" @mouseleave="suoflag = true" @click="signing">
            <img src="../../../assets/img/suo.png" alt="" v-if="suoflag">
            <img src="../../../assets/img/suozi.png" alt="" v-else>
            <p class="big_text">还没有参加挑战</p>
            <p class="big_text">点击参加</p>
        </div>
        <div class="fix signing" v-if="signing_flag">
            <div class="head">
                签约(挑战)
                <i class="el-icon-circle-close" @click="signing_flag = false"></i>
            </div>
            <p class="date">合约期限 : {{timestampToTime(start)}} —— {{timestampToTime(end)}}</p>
            <el-radio-group v-model="contract_type" style="width:200px;text-align:center;margin-left:100px"
                @change="radiochange">
                <div v-for="(item,index) in contractType" :key="index" style="line-height:50px">
                    <el-radio :label="item.id">{{item.sing_content}}</el-radio>
                </div>
            </el-radio-group>
            <el-button type="primary" class="but" size="normal" @click="sure_signing">立即签约</el-button>
        </div>
    </div>
</template>
<script>
    export default {
        name: "signingProgress",
        data() {
            return {
                suoflag: true,
                contractType: [],
                start: '',
                end: '',
                contract_type: '',
                signing_flag: false,
                target_amount: 0
            };
        },
        methods: {
            radiochange() {
                let obj = {};
                obj = this.contractType.find(item => {
                    return item.id === this.contract_type; //筛选出匹配数据
                });
                console.log(obj)
                this.target_amount = obj.target_amount * 1
            },
            signing() {
                var day = new Date().getDate()
                if (day <= 18) {
                    this.signing_flag = true
                } else {
                    this.$notify.error({
                        title: "提示",
                        message: '很抱歉，每月10号之后不可以签约，请您下月准时参加'
                    });
                }
            },
            sure_signing() {
                if (this.contract_type == '') {
                    this.$notify.error({
                        title: "提示",
                        message: '请选择一档签约类型'
                    });
                } else {
                    this.$confirm('是否确定签约?', '提示', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }).then(() => {
                        var query = {
                            contract_type: this.contract_type,
                            target_price: this.target_amount,
                            contract_start: this.start,
                            contract_end: this.end - 1
                        }
                        this.$posts(
                            "/api/service/challengeContract/makeContract", this.encode(query)
                        ).then((res) => {
                            if (res.success == true) {
                                this.$notify({
                                    title: '成功',
                                    type: "success",
                                    message: res.data
                                })
                                this.signing_flag = false
                            } else {
                                this.$notify.error({
                                    title: "提示",
                                    message: res.data
                                });
                            }
                        });
                    }).catch(() => {
                        this.$message({
                            type: 'info',
                            message: '已取消签约'
                        });
                    });
                }
            }
        },
        computed: {
            bodyHeight() {
                return this.$store.state.bodyHeight;
            },
        },
        created() {
            this.$fetchs(
                "/api/service/challengeContract/contractType"
            ).then((res) => {
                if (res.data.data.length != 0) {
                    this.contractType = res.data.data
                } else {
                    this.contractType = []
                }
            });
            var year = new Date().getFullYear()
            var mouth = new Date().getMonth()
            var start = new Date(year, mouth, 1)
            var end = new Date((mouth == 11 ? year + 1 : year), (mouth == 11 ? 0 : mouth + 1), 1)
            start = start.setHours(0, 0, 0, 0) / 1000
            end = end.setHours(0, 0, 0, 0) / 1000
            this.start = start
            this.end = end
        }
    };
</script>
<style lang="less" scoped>
    .signingProgress {
        padding: 20px;

        .fix {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);

            img {
                width: 250px;
                height: 250px;
                margin-left: 25px;
            }

            .big_text {
                font-size: 30px;
                font-weight: bold;
                width: 100%;
                text-align: center;
                line-height: 60px;
            }
        }

        .no {
            border: 1px solid #e3e3e3;
            width: 300px;
            height: 450px;
            cursor: pointer;
        }

        .signing {
            border: 1px solid #e3e3e3;
            width: 400px;
            height: 500px;
            background: white;

            .head {
                font-size: 20px;
                line-height: 50px;
                padding: 0 10px;
                font-weight: bold;
                border-bottom: 1px solid #999;

                i {
                    font-size: 30px;
                    float: right;
                    margin-top: 10.5px;
                    cursor: pointer;
                }
            }

            .date {
                font-size: 14px;
                line-height: 100px;
                text-align: center;
            }

            .but {
                width: 150px;
                margin-left: 125px;
                margin-top: 50px;
            }
        }
    }
</style>