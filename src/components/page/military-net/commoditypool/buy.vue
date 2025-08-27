<template>
    <div class="receipt">
        <div class="main-liao" :style="'height:'+(bodyHeight-110)+'px'">
            <div class="title">确认订单</div>
            <el-card class="mt20" shadow="never">
                <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="108px" class="buy-ruleForm"
                    label-position="left">
                    <el-form-item style="margin-bottom:0">
                        <span slot="label">
                            <i style="color: rgb(245,108,108);margin-right: 4px;">*</i>收货地址：
                        </span>
                        <el-form-item prop="province">
                            <el-select v-model="ruleForm.province" placeholder="请选择" clearable>
                                <el-option v-for="(item,index) in options" :key="index" :label="item.name"
                                    :value="item.address_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item prop="city">
                            <el-select v-model="ruleForm.city" placeholder="请选择" clearable>
                                <el-option v-for="(item,index) in options2" :key="index" :label="item.name"
                                    :value="item.address_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item prop="district">
                            <el-select v-model="ruleForm.district" placeholder="请选择" clearable>
                                <el-option v-for="(item,index) in options3" :key="index" :label="item.name"
                                    :value="item.address_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-form-item>
                    <el-form-item label="详细地址：" prop="address">
                        <el-input type="text" v-model="ruleForm.address" class="w445" placeholder="请输入详细地址"></el-input>
                    </el-form-item>
                    <el-form-item label="收货人：" prop="name">
                        <el-input type="text" v-model="ruleForm.name" class="w445" placeholder="请输入收货人"></el-input>
                    </el-form-item>
                    <el-form-item label="收货人电话：" prop="phone">
                        <el-input type="text" v-model="ruleForm.phone" class="w445" placeholder="请输入收货人电话"></el-input>
                    </el-form-item>
                </el-form>
            </el-card>
            <div class="mt20">
                <el-table :data="multipleSelection" :height="300" :summary-method="getSummarie" style="width: 100%"
                    show-summary>
                    <el-table-column property="full_name" width="350" label="商品名称" show-overflow-tooltip="true">
                    </el-table-column>
                    <el-table-column prop="unit" label="单位">
                    </el-table-column>
                    <el-table-column prop="quality.price" label="单价">
                    </el-table-column>
                    <el-table-column prop="num" label="数量">
                    </el-table-column>
                    <el-table-column prop="totalprice" label="总价">
                        <template slot-scope="scope">
                            {{totalprice(scope.row)}}
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="mt20">
                <el-button size="mini" type="primary" @click="BuyNow('ruleForm')">立即提交</el-button>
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
        name: "buy",
        mixins: [myMixin],

        data() {
            return {
                input: '',
                pagesize: 20,
                currentPage: 1,
                total: 0,
                ruleForm: {
                    province: '',
                    city: '',
                    district: '',
                    address: '',
                    name: '',
                    phone: ''
                },
                rules: {
                    province: [{
                        required: true,
                        message: '请选择省',
                        trigger: 'change'
                    }],
                    city: [{
                        required: true,
                        message: '请选择市',
                        trigger: 'change'
                    }],
                    district: [{
                        required: true,
                        message: '请选择区',
                        trigger: 'change'
                    }],
                    address: [{
                        required: true,
                        message: '请输入详细地址',
                        trigger: 'blur'
                    }],
                    name: [{
                        required: true,
                        message: '请输入收货人',
                        trigger: 'blur'
                    }],
                    phone: [{
                        required: true,
                        message: '请输入收货人电话',
                        trigger: 'blur'
                    }]

                },
                options: [],
                options2: [],
                options3: [],
                provinceName: '',
                cityName: '',
                districtName: '',
                multipleSelection: [],
                totals: 0
            };
        },
        components: {},
        computed: {
            ...mapState(['bodyHeight'])
        },
        filters: {

        },
        created() {
            this.$fetch('/address')
                .then((res) => {
                    this.options = res.result
                })
            if (sessionStorage.getItem('multipleSelection')) {
                this.multipleSelection = JSON.parse(sessionStorage.getItem('multipleSelection'))
            }
        },
        methods: {

            BuyNow(formName) {

                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        this.$confirm('是否确认提交订单?', '提示', {
                            confirmButtonText: '确定',
                            cancelButtonText: '取消',
                            type: 'warning'
                        }).then(() => {
                            const loading = this.$loading({
                                lock: true,
                                text: 'Loading',
                                spinner: 'el-icon-loading',
                                background: 'rgba(0, 0, 0, 0.7)'
                            });
                            let goods = []
                            for (let i = 0; i < this.multipleSelection.length; i++) {
                                let obj = {}
                                obj.id = this.multipleSelection[i].id
                                obj.count = this.multipleSelection[i].num
                                goods.push(obj)
                            }
                            let query = {
                                goods: JSON.stringify(goods),
                                receiver: this.ruleForm.name,
                                phone: this.ruleForm.phone,
                                address: `${this.provinceName}${this.cityName}${this.districtName}`
                            }
                            this.$posts(
                                "api/service/order/order/order",
                                this.encode(query)
                            ).then(res => {
                                 loading.close();
                                if (res.success == true) {
                                    this.$notify.success({
                                        title: '成功',
                                        message: res.message
                                    });
                                    this.$refs.ruleForm.resetFields()
                                    this.multipleSelection = []
                                    sessionStorage.setItem('multipleSelection', JSON.stringify(
                                        []))
                                    sessionStorage.setItem('gridData', JSON.stringify([]))
                                    setTimeout(() => {
                                        this.$store.commit("add_quality_type", 1);
                                        this.$router.push('/ddhz')
                                    }, 1500);
                                } else {
                                    this.$notify.error({
                                        title: '错误',
                                        message: res.message
                                    });
                                }
                            })
                        }).catch(() => {
                             loading.close();
                        });

                    } else {
                        return false;
                    }
                });

            },
            getSummarie(param) {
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
                        if (this.multipleSelection.length) {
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
            totalprice(row) {
                return this.fixeds(Number(row.quality.price) * Number(row.num), 2)
            },

        },

        watch: {
            multipleSelection: {
                handler(val) {
                    console.log(val)
                    let total = 0;
                    for (let i = 0; i < val.length; i++) {
                        total += Number(val[i].quality.price) * Number(val[i].num)
                    }
                    this.totals = this.fixeds(total, 2)
                },
                deep: true
            },
            'ruleForm.province'(newVal, oldVal) {
                this.ruleForm.city = ''
                for (let i = 0; i < this.options.length; i++) {
                    if (this.options[i].address_id == newVal) {
                        if (this.options[i].children == null) {
                            this.ruleForm.city = ''
                            this.ruleForm.district = ''
                        } else {
                            this.options2 = this.options[i].children
                        }
                        this.provinceName = this.options[i].name
                    }
                }

            },
            'ruleForm.city'(newVal, oldVal) {
                this.ruleForm.district = ''
                for (let i = 0; i < this.options2.length; i++) {
                    if (this.options2[i].address_id == newVal) {
                        if (this.options2[i].children == null) {
                            this.ruleForm.district = ''
                        } else {
                            this.options3 = this.options2[i].children
                        }
                        this.cityName = this.options2[i].name
                    }
                }
            },
            'ruleForm.district'(newVal, oldVal) {
                for (let i = 0; i < this.options3.length; i++) {
                    if (this.options3[i].address_id == newVal) {
                        this.districtName = this.options3[i].name
                    }
                }
            },

        },
    };
</script>
<style lang="less">
    .buy-ruleForm {
        .el-form-item__content {
            display: flex;

            .el-form-item {
                margin-right: 15px;
            }
        }
    }
</style>
<style lang="less" scoped>
    .receipt {
        padding: 20px;
    }

    .main-liao {
        width: 100%;
        background-color: #fff;
        padding: 20px;
        overflow: auto;

        .title {
            font-size: 26px;

        }

    }

    .pagination {
        position: relative;
        width: 100%;
        height: 50px;
        bottom: 5px;

        // float: right;
        .pop {
            position: absolute;
            left: 0;
            bottom: 5px;
        }
    }

    .buy-ruleForm {
        margin-top: 20px;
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

    .w680 {
        width: 680px;
    }

    .w250 {
        width: 250px;
    }

    .mt20 {
        margin-top: 20px;
    }

    .w445 {
        width: 445px;
    }
</style>