<template>
    <div class="ddhz">
        <div class="orderTop">
            <span class="guanli">订单管理 /</span>
            <span> 订单汇总</span>
        </div>
        <el-tabs type="border-card" v-model="activeName">
            <el-tab-pane label="采购汇总" name="采购汇总" v-if="type == 2">
                <el-button size="mini" @click="hz" type="primary">订单汇总</el-button>
                <el-table :data="tableData1" style="width: 100%;margin-top:10px" :height="bodyHeight - 231"
                    @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" :selectable="disableCheckbox">
                    </el-table-column>
                    <el-table-column property="name" label="商品名称"></el-table-column>
                    <el-table-column property="goods.sku" label="商品编号" width="100"></el-table-column>
                    <el-table-column property="unit" label="单位" width="100"></el-table-column>
                    <el-table-column property="price" label="单价" width="100"></el-table-column>
                    <el-table-column property="count" label="数量" width="100"></el-table-column>
                    <el-table-column property="amount" label="商品总价" width="100"></el-table-column>
                    <el-table-column property="address" label="集采供应商单价" width="150">
                        <template slot-scope="scope">
                            <span>{{scope.row.price == null ? '' : (scope.row.goods_quality == null ? '' : scope.row.goods_quality.price)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column property="already_purchase_num" label="已采购数量" width="100">
                        <template slot-scope="scope">
                            <span v-if="scope.row.goods_quality == null"></span>
                            <span v-else>{{scope.row.already_purchase_num}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column property="address" label="采购数量" width="150">
                        <template slot-scope="scope">
                            <span v-if="scope.row.goods_quality == null"></span>
                            <el-input size="mini" v-model="scope.row.purchase_num" v-else></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column property="address" label="采购总金额" width="100">
                        <template slot-scope="scope">
                            <span v-if="scope.row.goods_quality == null"></span>
                            <span v-else>{{fixeds(scope.row.purchase_num * scope.row.goods_quality.price)}}</span>
                        </template>
                    </el-table-column>
                </el-table>
            </el-tab-pane>
            <el-tab-pane label="采购订单" name="采购订单">
                <el-input size="mini" style="width:200px;margin-right:5px" placeholder="采购单号" v-model="purchase_num">
                </el-input>
                <el-button size="mini" @click="find2">查询</el-button>
                <div v-bind:style="'height:'+(bodyHeight-231)+'px'" style="position:relative">
                    <el-table :data="tableData2" style="width: 100%;margin-top:10px" :height="bodyHeight - 256">
                        <el-table-column prop="purchase_num" label="采购单号">
                        </el-table-column>
                        <el-table-column prop="account" label="采购总金额">
                        </el-table-column>
                        <el-table-column prop="address" label="采购明细">
                            <template slot-scope="scope">
                                <el-button type="text" @click="see(scope.row)">查看</el-button>
                            </template>
                        </el-table-column>
                        <el-table-column prop="add_date" label="下单时间">
                            <template slot-scope="scope">
                                <span>{{timestampToTime2(scope.row.add_date)}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="" label="订单状态">
                            <template slot-scope="scope">
                                <span>{{platform_delivery_status(scope.row)}}</span>
                            </template>
                        </el-table-column>
                        <!-- <el-table-column prop="" label="操作">
                            <template slot-scope="scope">
                                <el-button type="text" @click="showdrawer(scope.row)"
                                    :disabled="Number(scope.row.account) < 0">申请退货</el-button>
                            </template>
                        </el-table-column> -->
                    </el-table>
                    <div class="pagings">
                        <el-pagination @size-change="handleSizeChange2" @current-change="handleCurrentChange2"
                            :current-page="currentPage2" :page-sizes="[20,50,100]" :page-size="pagesize2"
                            layout="total, sizes, prev, pager, next, jumper" :total="total2">
                        </el-pagination>
                    </div>
                </div>
            </el-tab-pane>
        </el-tabs>
        <el-drawer title="商品明细" :visible.sync="table" direction="rtl" size="70%" @close='tableclose'>
            <div v-bind:style="'height:'+(bodyHeight-100)+'px'" style="position:relative">
                <div v-if="numflag">
                    <el-popover placement="top-start" style="margin:2px 5px;position:absolute" trigger="hover">
                        <h3 style="text-align:center">
                            已选中明细
                            <!-- <i class="el-icon-refresh" style="float:right;font-size:16px;cursor: pointer;"></i> -->
                        </h3>
                        <el-table :data="gridDatas" :height="300">
                            <el-table-column property="goods_name" label="商品图片" width="80">
                                <template slot-scope="scope">
                                    <div style="width:60px;height:60px">
                                        <img :src="getimg(scope.row)" alt="" srcset="" style="width:100%;height:100%">
                                    </div>
                                </template>
                            </el-table-column>
                            <el-table-column property="goods_name" label="商品名称" align="center" width="200"
                                show-overflow-tooltip></el-table-column>
                            <el-table-column property="goods.sku" label="商品编号" align="center" width="100">
                            </el-table-column>
                            <el-table-column property="address" label="采购数量" align="center" width="100">
                                <template slot-scope="scope">
                                    <span v-if="scope.row.goods_quality == null"></span>
                                    <span v-else>{{scope.row.purchase_num}}</span>
                                </template>
                            </el-table-column>
                            <el-table-column property="address" label="退货数量" width="80" v-if="numflag" align="center">
                                <template slot-scope="scope">
                                    <el-input size="mini" v-model="scope.row.num" @change="numchange(scope.row)">
                                    </el-input>
                                </template>
                            </el-table-column>
                        </el-table>
                        <el-button slot="reference" size="mini" icon="el-icon-s-cooperation"
                            :type="gridDatas.length == 0 ? 'primary':'success'" plain>已选中明细 ({{gridDatas.length}})
                        </el-button>
                    </el-popover>
                    <el-button size="mini" type="primary" @click="Confirmreturn"
                        style="float:right;margin: 0 10px 5px 0;">确认退货</el-button>
                </div>
                <el-table :data="gridData" :height="bodyHeight - 160" @select="handleSelectChange"
                    @selection-change="handleSelectionChanges" @select-all="handleSelectAllChange" ref="gridDatastable"
                    v-loading="tableloading">
                    <el-table-column type="selection" width="55" v-if="numflag" key="1">
                    </el-table-column>
                    <el-table-column property="goods_name" label="商品图片" width="80" key="2">
                        <template slot-scope="scope">
                            <div style="width:60px;height:60px">
                                <img :src="getimg(scope.row)" alt="" srcset="" style="width:100%;height:100%" v-if="scope.row.goods.goods_imgone && scope.row.goods.goods_imgone.img_url">
                                <img src="../../../img/none.png" alt="" srcset="" style="width:100%;height:100%" v-else>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column property="goods_name" label="商品名称" align="center" key="3"></el-table-column>
                    <el-table-column property="goods.sku" label="商品编号" align="center" width="100" key="4">
                    </el-table-column>
                    <el-table-column property="unit" label="单位" width="50" align="center" key="5"></el-table-column>
                    <el-table-column property="address" label="集采供应商单价" align="center" key="6">
                        <template slot-scope="scope">
                            <!-- <span>{{scope.row.goods_quality == null ? '' : scope.row.goods_quality.price}}</span> -->
                            {{scope.row.price}}
                        </template>
                    </el-table-column>
                    <el-table-column property="address" label="采购数量" align="center" width="80" key="7">
                        <template slot-scope="scope">
                            <span v-if="scope.row.goods_quality == null"></span>
                            <span v-else>{{scope.row.purchase_num}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column property="address" label="采购总金额" align="center" key="8">
                        <template slot-scope="scope">
                            <!-- <span v-if="scope.row.goods_quality == null"></span> -->
                            <span>{{scope.row.purchase_num * scope.row.price}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column property="address" label="退货数量" align="center" width="100" key="9">
                        <template slot-scope="scope">
                            <span>{{scope.row.retreat_count}}</span>
                        </template>
                    </el-table-column>
                </el-table>
                <div class="pagings">
                    <el-pagination @size-change="handleSizeChange3" @current-change="handleCurrentChange3"
                        :current-page="currentPage3" :page-sizes="[20,50,100]" :page-size="pagesize3"
                        layout="total, sizes, prev, pager, next, jumper" :total="total3">
                    </el-pagination>
                </div>
            </div>
        </el-drawer>
        <el-dialog title="收货信息" :visible.sync="dialogFormVisible">
            <el-form :model="form">
                <el-form-item label="收货人" :label-width="formLabelWidth" required>
                    <el-input v-model="form.receiver" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="电话" :label-width="formLabelWidth" required>
                    <el-input v-model="form.phone" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="地址" :label-width="formLabelWidth" required>
                    <el-input v-model="form.address" autocomplete="off"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取 消</el-button>
                <el-button type="primary" @click="sure">确 定</el-button>
            </div>
        </el-dialog>

    </div>
</template>

<script>
    export default {
        data() {
            return {
                tableData1: [],
                currentPage2: 1,
                pagesize2: 20,
                total2: 0,
                tableData2: [],
                multipleSelection: [],
                table: false,
                p_basic_id: '',
                gridData: [],
                gridDatas: [],
                currentPage3: 1,
                pagesize3: 20,
                total3: 0,
                activeName: '采购汇总',
                purchase_num: '',
                dialogFormVisible: false,
                form: {
                    receiver: '',
                    phone: '',
                    address: '',
                },
                formLabelWidth: '120px',
                drawerisshow: false,
                rowdetail: [],
                numflag: false,
                multipleSelections: [],
                tableloading: false
            }
        },
        created() {
            this.search2()
            if (this.type == 1) {
                this.activeName = '采购订单'
                return
            } else {
                this.activeName = '采购汇总'
                this.form.receiver = this.receiver
                this.form.phone = this.phone
                this.form.address = this.address
            }
            var good = JSON.parse(JSON.stringify(this.good))
            for (let i = 0; i < good.length; i++) {
                const element = good[i];
                element.purchase_num = element.count * 1
                element.already_purchase_num = 0
            }
            this.tableData1 = good
        },
        methods: {
            getimg(row) {
                if (row.goods.goods_imgone && row.goods.goods_imgone.img_url && row.goods.goods_imgone.img_url.substr(0, 4) != 'http') {
                    row.goods.goods_imgone.img_url = "https://updown.shenhexin.com/" + row.goods.goods_imgone.img_url
                }
                return row.goods.goods_imgone.img_url
            },
            platform_delivery_status(row) {
                if (row.purchases_detail_one == null) {
                    return ''
                } else {
                    if (row.purchases_detail_one.order == null) {
                        return ''
                    } else {
                        if (row.purchases_detail_one.order.platform_delivery_status == 1) {
                            return '未发货'
                        } else if (row.purchases_detail_one.order.platform_delivery_status == 2) {
                            return '部分发货'
                        } else if (row.purchases_detail_one.order.platform_delivery_status == 3) {
                            return '已发货'
                        } else {
                            return '未发货'
                        }
                    }
                }
            },
            see(row) {
                this.numflag = false
                this.p_basic_id = row.p_basic_id
                this.currentPage3 = 1
                this.search3()
            },
            search3() {
                this.tableloading = true
                var query = {
                    p_basic_id: this.p_basic_id,
                    page: this.currentPage3,
                    count: this.pagesize3
                };
                this.$posts("api/service/order/order/purchasesDetail", this.encode(query)).then((res) => {
                    if (res.success == true) {
                        this.tableloading = false
                        for (let i = 0; i < res.data.data.length; i++) {
                            const element = res.data.data[i];
                            element.num = Number(element.purchase_num) - Number(element.retreat_count)
                        }
                        this.gridData = res.data.data
                        this.total3 = res.data.total
                        this.table = true
                        if (this.numflag) {
                            this.$nextTick(function () {
                                this.show();
                            });
                        }
                    } else {
                        this.gridData = []
                        this.total3 = 0
                    }
                });
            },
            handleSizeChange3(row) {
                this.pagesize3 = row
                this.currentPage3 = 1
                this.search3()
            },
            handleCurrentChange3(row) {
                this.currentPage3 = row
                this.search3()
            },
            handleSizeChange2(row) {
                this.pagesize2 = row
                this.currentPage2 = 1
                this.search2()
            },
            handleCurrentChange2(row) {
                this.currentPage2 = row
                this.search2()
            },
            reset2() {
                this.purchase_num = ''
                this.currentPage2 = 1
                this.search2()
            },
            disableCheckbox(row, rowIndex) {
                if (row.goods_quality != null) {
                    return true;
                } else {
                    return false;
                }
            },
            handleSelectionChange(val) {
                this.multipleSelection = val;
            },
            handleSelectionChanges(val) {
                this.multipleSelections = val;
            },
            sure() {
                if (this.form.receiver == '') {
                    this.$notify.error({
                        title: "提示",
                        message: '收货人不能为空',
                    });
                    return
                }
                if (this.form.phone == '') {
                    this.$notify.error({
                        title: "提示",
                        message: '电话不能为空',
                    });
                    return
                }
                if (this.form.address == '') {
                    this.$notify.error({
                        title: "提示",
                        message: '地址不能为空',
                    });
                    return
                }
                var obj = []
                for (let i = 0; i < this.multipleSelection.length; i++) {
                    const element = this.multipleSelection[i];
                    if (element.purchase_num == '') {
                        this.$notify.error({
                            title: "提示",
                            message: '采购数量不能为空',
                        });
                        return
                    }
                    // if (element.purchase_num > element.count) {
                    //     this.$notify.error({
                    //         title: "提示",
                    //         message: '采购数量不能大于明细原有数量',
                    //     });
                    //     return
                    // }
                    obj.push({
                        goods_id: element.goods_id,
                        count: element.purchase_num
                    })
                }
                const loading = this.$loading({
                    lock: true,
                    text: 'Loading',
                    spinner: 'el-icon-loading',
                    background: 'rgba(0, 0, 0, 0.7)'
                });
                var query = {
                    goods: JSON.stringify(obj),
                    order_id: this.order_id,
                    receiver: this.form.receiver,
                    phone: this.form.phone,
                    address: this.form.address,
                };
                this.$posts("api/service/order/order/order", this.encode(query)).then((res) => {
                    if (res.success == true) {
                        loading.close();
                        this.$notify({
                            title: "成功",
                            message: res.message,
                            type: 'success'
                        });
                        this.dialogFormVisible = false
                        this.reset2()
                        this.activeName = '采购订单'
                        for (let i = 0; i < this.multipleSelection.length; i++) {
                            const element = this.multipleSelection[i];
                            element.already_purchase_num += element.purchase_num * 1
                            element.purchase_num = element.count - element.already_purchase_num
                        }
                    } else {
                        loading.close();
                        this.$notify.error({
                            title: "提示",
                            message: res.message,
                        });
                    }
                });
            },
            hz() {
                if (this.multipleSelection.length == 0) {
                    this.$notify.error({
                        title: "提示",
                        message: '请选择明细',
                    });
                } else {
                    var html = ''
                    for (let i = 0; i < this.multipleSelection.length; i++) {
                        const element = this.multipleSelection[i];
                        if (element.purchase_num == '' || element.purchase_num == 0) {
                            this.$notify.error({
                                title: "提示",
                                message: '采购数量不能为空或0',
                            });
                            return
                        }
                        // if (element.purchase_num > element.count) {
                        //     this.$notify.error({
                        //         title: "提示",
                        //         message: '采购数量不能大于明细原有数量',
                        //     });
                        //     return
                        // }
                        var yc = element.count - element.already_purchase_num
                        if (element.purchase_num != element.count - element.already_purchase_num) {
                            if (element.already_purchase_num == 0) {
                                html += '商品编号 ' + element.goods.sku + ' 数量为 ' + element.count + ' ' + element.unit +
                                    ' , 现采购数量为 ' + element
                                    .purchase_num + ' ' + element.unit + '<br>'
                            } else if (element.already_purchase_num < element.count) {
                                html += '商品编号 ' + element.goods.sku + ' 已采购 ' + element.already_purchase_num + ' ' +
                                    element.unit + ' , 现采购数量为 ' + element
                                    .purchase_num + ' ' + element.unit + '<br>'
                            } else if (element.already_purchase_num >= element.count) {
                                html += '商品编号 ' + element.goods.sku + ' 已采购<br>'
                            }
                        }
                    }
                    if (html != '') {
                        this.$confirm(html + '是否确认采购?', '提示', {
                            confirmButtonText: '确定',
                            cancelButtonText: '取消',
                            type: 'warning',
                            dangerouslyUseHTMLString: true
                        }).then(() => {
                            this.dialogFormVisible = true
                        }).catch(() => {
                            this.$message({
                                type: 'info',
                                message: '已取消'
                            });
                        });
                    } else {
                        this.dialogFormVisible = true
                    }
                }
            },
            find2() {
                this.currentPage2 = 1
                this.search2()
            },
            search2() {
                var query = {
                    page: this.currentPage2,
                    count: this.pagesize2,
                    purchase_num: this.purchase_num
                };
                this.$posts("api/service/order/order/purchaseOrder", this.encode(query)).then((res) => {
                    if (res.success == true) {
                        this.tableData2 = res.data.data
                        this.total2 = res.data.total
                    } else {
                        this.tableData2 = []
                        this.total2 = 0
                    }
                });
            },
            showdrawer(row) {
                this.see(row)
                this.numflag = true
            },
            tableclose() {
                this.numflag = false
                this.gridDatas = []
            },
            Confirmreturn() {
                if (this.gridDatas.length == 0) {
                    this.$notify.error({
                        title: '提示',
                        message: '请先勾选明细'
                    })
                    return
                }
                let items = []
                for (let i = 0; i < this.gridDatas.length; i++) {
                    const item = this.gridDatas[i];
                    console.log(item);
                    if (item.num == '') {
                        this.$notify.error({
                            title: '提示',
                            message: '退货数量不能为空'
                        })
                        return
                    }
                    console.log(item.num);
                    if (item.num == "0") {
                        this.$notify.error({
                            title: '提示',
                            message: '退货数量不能为0'
                        })
                        return
                    }
                    if (Number(item.num) > Number(item.purchase_num)) {
                        this.$notify.error({
                            title: '提示',
                            message: '退货数量不能大于采购数量'
                        })
                        return
                    }
                    items.push({
                        p_detail_id: item.p_detail_id,
                        retreat_count: item.num
                    })
                }
                this.$confirm('请先核对已选中明细数量，是否确认退货?', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                }).then(() => {
                    const loading = this.$loading({
                        lock: true,
                        text: 'Loading',
                        spinner: 'el-icon-loading',
                        background: 'rgba(0, 0, 0, 0.7)'
                    });
                    let query = {
                        items: JSON.stringify(items),
                        p_basic_id: this.p_basic_id
                    }
                    this.$posts("api/service/order/applyGoBack", this.encode(query)).then(res => {
                        if (res.success == true) {
                            this.$notify.success({
                                title: '成功',
                                message: res.msg
                            })
                            this.table = false
                            this.gridDatas = []
                        } else {
                            this.$notify.error({
                                title: '失败',
                                message: res.msg
                            })
                        }
                        loading.close();
                    }).catch(err => {
                        loading.close();
                    })
                }).catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消'
                    });
                });

            },
            numchange(row) {
                if (Number(row.num) > Number(row.purchase_num)) {
                    this.$notify.error({
                        title: '提示',
                        message: '退货数量不能大于采购数量'
                    })
                    // row.num = ''
                } else {

                }

            },
            handleSelectChange(val, obj) {
                console.log(val, obj);
                let selected = val.length && val.indexOf(obj) !== -1;
                if (selected == true) {
                    if (this.gridDatas.length == 0) {
                        this.gridDatas.push(obj);
                    } else {
                        var flag = true;
                        for (var i = 0; i < this.gridDatas.length; i++) {
                            if (this.gridDatas[i].p_detail_id == obj.p_detail_id) {
                                flag = false;
                                break;
                            }
                        }
                        if (flag == true) {
                            this.gridDatas.push(obj);
                        } else {}
                    }
                } else {
                    this.delones(obj);
                }
            },
            handleSelectAllChange() {
                if (this.multipleSelections.length == 0) {
                    for (var i = 0; i < this.gridData.length; i++) {
                        this.delones(this.gridData[i]);
                    }
                } else {
                    for (var i = 0; i < this.multipleSelections.length; i++) {
                        this.addones(this.multipleSelections[i]);
                    }
                }
            },
            delones(row) {
                for (var i = 0; i < this.gridDatas.length; i++) {
                    if (row.p_detail_id == this.gridDatas[i].p_detail_id) {
                        this.gridDatas.splice(this.gridDatas.indexOf(this.gridDatas[i]), 1);
                    }
                }
            },
            addones(row) {
                var flag = true;
                for (var i = 0; i < this.gridDatas.length; i++) {
                    if (this.gridDatas[i].p_detail_id == row.p_detail_id) {
                        flag = false;
                        break;
                    }
                }
                if (flag == true) {
                    this.gridDatas.push(row);
                } else {}
            },
            show() {
                if (this.gridDatas.length == 0) {} else {
                    for (var i = 0; i < this.gridDatas.length; i++) {
                        for (var j = 0; j < this.gridData.length; j++) {
                            if (
                                this.gridDatas[i].p_detail_id == this.gridData[j].p_detail_id
                            ) {
                                this.$refs.gridDatastable.toggleRowSelection(
                                    this.gridData[j],
                                    true
                                );
                            }
                        }
                    }
                }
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
    .ddhz {
        padding: 20px;
        height: 100%;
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
        bottom: 5px;
        left: 0;

        .el-pagination {
            float: right;
            margin-right: 0px;
        }
    }
</style>