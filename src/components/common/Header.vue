<template>
    <div class="header" @mouseleave="mouseout_flag">
        <!-- 折叠按钮 -->
        <div class="collapse-btn" @click="collapseChage">
            <i></i>
        </div>
        <div class="logo" @mouseover="mouseover_event">
<!--            <el-menu active-text-color="#fff" text-color="#fff" background-color="#242f42" :default-active="activeIndex"-->
<!--                     class="el-menu-demo" mode="horizontal" @select="handleSelect">-->
<!--                <el-submenu index="2">-->
<!--                    <template slot="title">导航</template>-->
<!--                    <el-menu-item index="2-1">竞价列表</el-menu-item>-->
<!--                    <el-submenu index="2-2">-->
<!--                        <template slot="title">对账管理</template>-->
<!--                        <el-menu-item index="2-2-1">商务开单</el-menu-item>-->
<!--                        <el-menu-item index="2-2-2">订单列表</el-menu-item>-->
<!--                        <el-menu-item index="2-2-3">草稿订单</el-menu-item>-->
<!--                        <el-menu-item index="2-2-4">对账收款</el-menu-item>-->
<!--                        <el-menu-item index="2-2-5">销售发票</el-menu-item>-->
<!--                        <el-menu-item index="2-2-6">销售明细</el-menu-item>-->
<!--                    </el-submenu>-->
<!--                    <el-menu-item index="2-3">个人中心</el-menu-item>-->
<!--                </el-submenu>-->
<!--            </el-menu>-->
            <span class="navigation_title">导航</span>
            <span class="triangle"></span>
            <div class="navigation_box shadow"  v-show="navigation_flag" @mouseleave="mouseout_flag">
                <ul class="left_url">
                    <li class="left_li"  @mouseover="bidding_ui_event">
                        <i class="bj_1"></i>
                        <br>
                        <span  class="title">竞价列表</span>
                        <ul class="bidding_ul box" v-show="bidding_flag" @mouseout="bidding_event">
                            <li>
                                <span @click="handleSelect('2-1')">竞价列表</span>
                              <div  style="padding-top: 5px;float: left">
                                  <img src="../../assets/img/star_hide.png" alt="" v-show="img_flag" @click="click_img($event,'2-1')">
                                  <img src="../../assets/img/star_show.png" alt="" v-show="!img_flag" @click="click_img($event,'2-1')">
                              </div>
                            </li>
                            <li>
                                <span @click="handleSelect('2-3-1')">消息通知</span>
                               <div style="padding-top: 5px;float: left">
                                   <img src="../../assets/img/star_hide.png" alt="" v-show="message_flag" @click="message_img($event,'2-3-1')">
                                   <img src="../../assets/img/star_show.png" alt="" v-show="!message_flag" @click="message_img($event,'2-3-1')">
                               </div>
                                <div style="clear: both"></div>
                            </li>
                        </ul>
                    </li>
                    <li class="left_li" @mouseover="right_ul_event">
                        <i class="bj_2"></i>
                        <br>
                        <span class="title">对账管理</span>
                        <ul class="right_ul box" v-show="right_ul_flag" @mouseout="mouseout_event">
                            <li>
                                <span @click="handleSelect('2-2-1')">商务开单</span>
                               <div style="padding-top: 5px;float: left">
                                   <img src="../../assets/img/star_hide.png" alt="" v-show="business_flag" @click="business_img($event,'2-2-1')">
                                   <img src="../../assets/img/star_show.png" alt="" v-show="!business_flag" @click="business_img($event,'2-2-1')">
                               </div>
                                <div style="clear: both"></div>
                            </li>
                            <li>
                                <span @click="handleSelect('2-2-2')">订单列表</span>
                                <div style="padding-top: 5px;float: left">
                                    <img src="../../assets/img/star_hide.png" alt="" v-show="list_flag" @click="list_img($event,'2-2-2')">
                                    <img src="../../assets/img/star_show.png" alt="" v-show="!list_flag" @click="list_img($event,'2-2-2')">
                                </div>
                                <span @click="handleSelect('2-2-3')">草稿订单</span>
                                <div style="padding-top: 5px;float: left">
                                    <img src="../../assets/img/star_hide.png" alt="" v-show="draft_flag" @click="draft_img($event,'2-2-3')">
                                    <img src="../../assets/img/star_show.png" alt="" v-show="!draft_flag" @click="draft_img($event,'2-2-3')">
                                </div>
                                <div style="clear: both"></div>
                            </li>
                            <li>
                                <span @click="handleSelect('2-2-4')">对账收款</span>
                               <div style="padding-top: 5px;float: left">
                                   <img src="../../assets/img/star_hide.png" alt="" v-show="reconciliation_flag" @click="reconciliation_img($event,'2-2-1')">
                                   <img src="../../assets/img/star_show.png" alt="" v-show="!reconciliation_flag" @click="reconciliation_img($event,'2-2-1')">
                               </div>
                                <span @click="handleSelect('2-2-5')">销售发票</span>
                                <div style="padding-top: 5px;float: left">
                                    <img src="../../assets/img/star_hide.png" alt="" v-show="market_flag" @click="market_img($event,'2-2-5')">
                                    <img src="../../assets/img/star_show.png" alt="" v-show="!market_flag" @click="market_img($event,'2-2-5')">
                                </div>
                                <span @click="handleSelect('2-2-6')">销售明细</span>
                               <div  style="padding-top: 5px;float: left">
                                   <img src="../../assets/img/star_hide.png" alt="" v-show="detail_flag" @click="detail_img($event,'2-2-6')">
                                   <img src="../../assets/img/star_show.png" alt="" v-show="!detail_flag" @click="detail_img($event,'2-2-6')">
                               </div>
                                <div style="clear: both"></div>
                            </li>
                        </ul>
                    </li>
                    <li class="left_li" @mouseover="personage_ul_event">
                        <i class="bj_3"></i>
                        <br>
                        <span  class="title">个人中心</span>
                        <ul class="personage_ul box" v-show="personage_flag" @mouseout="personage_event">
                            <li>
                                <span @click="handleSelect('2-3')">个人中心</span>
                               <div style="padding-top: 5px;float: left">
                                   <img src="../../assets/img/star_hide.png" alt="" v-show="my_flag" @click="my_img($event,'2-3')">
                                   <img src="../../assets/img/star_show.png" alt="" v-show="!my_flag" @click="my_img($event,'2-3')">
                               </div>
                                <div style="clear: both"></div>
                            </li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
        <div class="header-right">
            <div class="header-user-con">
                <!-- 全屏显示 -->
                <!-- <div class="btn-fullscreen" @click="handleFullScreen">
                    <el-tooltip effect="dark" :content="fullscreen?`取消全屏`:`全屏`" placement="bottom">
                        <i class="el-icon-rank"></i>
                    </el-tooltip>
                </div> -->
                <el-input style="width: 200px;" prefix-icon="el-icon-search"
                          placeholder="关键字搜索" v-show="search_flag"></el-input>
                <i class="el-icon-search search" @click="show_search"></i>
<!--                帮助中心-->
                <el-dropdown class="header_help" placement="bottom">
					  <span class="el-dropdown-link">
					  	<i type="primary" class=""></i>
					  </span>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item>
                            <router-link class="router_a" target="_blank" to="/helpcontent/1">操作手册</router-link>
                        </el-dropdown-item>
                        <el-dropdown-item >
                            <router-link class="router_a" target="_blank" to="/helpcontent/2">帮助问题</router-link>
                        </el-dropdown-item>
                        <el-dropdown-item>
                            <router-link class="router_a" target="_blank" to="/helpcontent/3">帮助视频</router-link>
                        </el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
                <!-- 消息中心 -->
                <div class="btn-bell">
                    <el-tooltip effect="dark" :content="message != 0 ?`有${message}条未读消息`:`消息中心`" placement="bottom">
                        <router-link to="/message">
                            <i class="btn-bell_message"></i>
                        </router-link>
                    </el-tooltip>
                    <span class="btn-bell-badge" v-if="message != 0 ? true : false"></span>
                </div>
                <el-dropdown class="user-name" @command="handleCommand">
					<span class="el-dropdown-link">
					    <el-button type="primary" class="butItem"></el-button>
					</span>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item>{{username}}</el-dropdown-item>
                        <el-dropdown-item @click.native="logout" divided command="loginout">退出登录</el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
            </div>
        </div>
        <div class="arrows" >
            <i @click="collect_flag"></i>
        </div>
        <div v-if="collect_s" class="collect_title">
            <ul>
                <li v-show="!img_flag">
                    <span @click="handleSelect('2-1')">竞价列表</span>
                    <img src="../../assets/img/star_hide.png" alt="" v-show="img_flag" @click="click_img($event,'2-1')">
                    <img src="../../assets/img/star_show.png" alt="" v-show="!img_flag" @click="click_img($event,'2-1')">
                </li>
                <li v-show="!business_flag">
                    <span @click="handleSelect('2-2-1')">商务开单</span>
                    <img src="../../assets/img/star_hide.png" alt="" v-show="business_flag" @click="business_img($event,'2-2-1')">
                    <img src="../../assets/img/star_show.png" alt="" v-show="!business_flag" @click="business_img($event,'2-2-1')">
                </li>
                <li v-show="!list_flag">
                    <span @click="handleSelect('2-2-2')">订单列表</span>
                    <img src="../../assets/img/star_hide.png" alt="" v-show="list_flag" @click="list_img($event,'2-2-2')">
                    <img src="../../assets/img/star_show.png" alt="" v-show="!list_flag" @click="list_img($event,'2-2-2')">
                </li>
                <li v-show="!draft_flag">
                    <span @click="handleSelect('2-2-3')">草稿订单</span>
                    <img src="../../assets/img/star_hide.png" alt="" v-show="draft_flag" @click="draft_img($event,'2-2-3')">
                    <img src="../../assets/img/star_show.png" alt="" v-show="!draft_flag" @click="draft_img($event,'2-2-3')">
                </li>
                <li v-show="!reconciliation_flag">
                    <span @click="handleSelect('2-2-4')">对账收款</span>
                    <img src="../../assets/img/star_hide.png" alt="" v-show="reconciliation_flag" @click="reconciliation_img($event,'2-2-3')">
                    <img src="../../assets/img/star_show.png" alt="" v-show="!reconciliation_flag" @click="reconciliation_img($event,'2-2-3')">
                </li>
                <li v-show="!market_flag">
                    <span @click="handleSelect('2-2-5')">销售发票</span>
                    <img src="../../assets/img/star_hide.png" alt="" v-show="market_flag" @click="market_img($event,'2-2-5')">
                    <img src="../../assets/img/star_show.png" alt="" v-show="!market_flag" @click="market_img($event,'2-2-5')">
                </li>
                <li v-show="!detail_flag">
                    <span @click="handleSelect('2-2-6')">销售明细</span>
                    <img src="../../assets/img/star_hide.png" alt="" v-show="detail_flag" @click="detail_img($event,'2-2-6')">
                    <img src="../../assets/img/star_show.png" alt="" v-show="!detail_flag" @click="detail_img($event,'2-2-6')">
                </li>
                <li v-show="!my_flag">
                    <span @click="handleSelect('2-3')">个人中心</span>
                    <img src="../../assets/img/star_hide.png" alt="" v-show="my_flag" @click="my_img($event,'2-2-3')">
                    <img src="../../assets/img/star_show.png" alt="" v-show="!my_flag" @click="my_img($event,'2-2-3')">
                </li>
                <li v-show="!message_flag">
                    <span @click="handleSelect('2-3-1')">消息通知</span>
                    <img src="../../assets/img/star_hide.png" alt="" v-show="message_flag" @click="message_img($event,'2-3-1')">
                    <img src="../../assets/img/star_show.png" alt="" v-show="!message_flag" @click="message_img($event,'2-3-1')">
                </li>
            </ul>
        </div>
    </div>

</template>
<script>
    import bus from '../common/bus';

    export default {
        data() {
            return {
                right_ul_flag: false,
                navigation_flag: false, // 导航
                collapse: true,
                fullscreen: false,
                activeIndex: '1',
                activeIndex2: '1',
                name: 'linxin',
                current: '竞价列表', // 当前页
                personage_flag: false,
                search_flag: false,
                bidding_flag: false,
                img_src: '../../assets/img/star_hide.png',
                img_flag: true,
                business_flag: true,
                list_flag: true,
                draft_flag: true,
                reconciliation_flag: true,
                market_flag: true,
                detail_flag: true,
                my_flag: true,
                message_flag: true,
                collect_s: true,
                router:''
            }
        },
        computed: {
            vuexPages () {
                return this.$store.state.pages
            },
            username() {
                let username = localStorage.getItem('ms_username');
                return username ? username : this.name;
            },
            message() {
                return this.$store.state.message
            }
        },
        methods: {
            // helpNew (type) {
            //     this.$router.push({path: '/helpcontent/' + type})
            //     // window.open('/helpcontent/' + type)
            // },
            collect_flag () {
                if (this.collect_s) {
                    this.collect_s = false
                } else {
                    this.collect_s = true
                }
            },
            logout(){
                sessionStorage.clear()
                window.location.reload()
            },
            message_img () {
                let storage = window.localStorage
                if (this.message_flag) {
                    this.message_flag = false
                    let data9 = {
                        message_flag: false
                    }
                    storage.data9 = JSON.stringify(data9)
                } else {
                    this.message_flag = true
                    let data9 = {
                        message_flag: true
                    }
                    storage.data9 = JSON.stringify(data9)
                }
            },
            my_img (e, key) {
                let storage = window.localStorage
                if (this.my_flag) {
                    this.my_flag = false
                    let data8 = {
                        my_flag: false
                    }
                    storage.data8 = JSON.stringify(data8)
                } else {
                    this.my_flag = true
                    let data8 = {
                        my_flag: true
                    }
                    storage.data8 = JSON.stringify(data8)
                }
            },
            detail_img (e, key) {
                let storage = window.localStorage
                if (this.detail_flag) {
                    this.detail_flag = false
                    let data7 = {
                        detail_flag: false
                    }
                    storage.data7 = JSON.stringify(data7)
                } else {
                    this.detail_flag = true
                    let data7 = {
                        detail_flag: true
                    }
                    storage.data7 = JSON.stringify(data7)
                }
            },
            market_img (e, key) {
                let storage = window.localStorage
                if (this.market_flag) {
                    this.market_flag = false
                    let data6 = {
                        market_flag: false
                    }
                    storage.data6 = JSON.stringify(data6)
                } else {
                    this.market_flag = true
                    let data6 = {
                        market_flag: true
                    }
                    storage.data6 = JSON.stringify(data6)
                }
            },
            reconciliation_img (e, key) {
                let storage = window.localStorage
                if (this.reconciliation_flag) {
                    this.reconciliation_flag = false
                    let data5 = {
                        reconciliation_flag: false
                    }
                    storage.data5 = JSON.stringify(data5)
                } else {
                    this.reconciliation_flag = true
                    let data5 = {
                        reconciliation_flag: true
                    }
                    storage.data5 = JSON.stringify(data5)
                }
            },
            draft_img (e, key) {
                let storage = window.localStorage
                if (this.draft_flag) {
                    this.draft_flag = false
                    let data4 = {
                        draft_flag: false
                    }
                    storage.data4 = JSON.stringify(data4)
                } else {
                    this.draft_flag = true
                    let data4 = {
                        draft_flag: true
                    }
                    storage.data4 = JSON.stringify(data4)
                }
            },
            list_img (e, key) {
                let storage = window.localStorage
                if (this.list_flag) {
                    this.list_flag = false
                    let data3 = {
                        list_flag: false
                    }
                    storage.data3 = JSON.stringify(data3)
                } else {
                    this.list_flag = true
                    let data3 = {
                        list_flag: true
                    }
                    storage.data3 = JSON.stringify(data3)
                }
            },
            business_img (e, key) {
                let storage = window.localStorage
                if (this.business_flag) {
                    this.business_flag = false
                    let data2 = {
                        business_flag: false
                    }
                    storage.data2 = JSON.stringify(data2)
                } else {
                    this.business_flag = true
                    let data2 = {
                        business_flag: true
                    }
                    storage.data2 = JSON.stringify(data2)
                }
            },
            click_img (e, key) {
                let storage = window.localStorage
                if (this.img_flag) {
                    this.img_flag = false
                    let data1 = {
                        img_flag: false
                    }
                    storage.data1 = JSON.stringify(data1)
                } else {
                    this.img_flag = true
                    let data1 = {
                        img_flag: true
                    }
                    storage.data1 = JSON.stringify(data1)
                }
            },
            show_search () {
                if (this.search_flag) {
                    this.search_flag = false
                } else {
                    this.search_flag = true
                }
            },
            mouseout_flag () {
                this.navigation_flag = false
            },
            personage_ul_event () {
                this.personage_flag  = true
                this.right_ul_flag = false
                this.bidding_flag = false
            },
            right_ul_event () {
                this.right_ul_flag  = true
                this.personage_flag  = false
                this.bidding_flag = false
            },
            bidding_ui_event () {
                this.right_ul_flag  = false
                this.personage_flag  = false
                this.bidding_flag = true
            },
            mouseover_event () {
                this.navigation_flag = true
            },
            mouseout_event () {
                this.right_ul_flag = false
            },
            personage_event () {
                this.personage_flag = false
            },
            bidding_event () {
                this.bidding_flag = false
            },
            handleSelect(key) {
                this.$store.commit('addarkBoxflag', false)
                this.$store.commit('clearBread', [])
                this.$store.commit('clearRoute', [])
                if (key === '2-1') {
                    this.current = '竞价列表'
                    this.router = '/menu'
                    this.$store.commit('addBread', '竞价列表')
                    this.$store.commit('addRoute', '/menu')
                } else if (key === '2-3') {
                    this.router = '/dialog'
                    this.current = '个人中心'
                    this.$store.commit('addBread', '个人中心')
                    this.$store.commit('addRoute', '/dialog')
                } else if (key === '2-2-1') {
                    this.router = '/salesOrders'
                    this.current = '商务开单'
                    this.$store.commit('addBread', '商务开单')
                    this.$store.commit('addRoute', '/salesOrders')
                } else if (key === '2-2-2') {
                    this.current = '订单列表'
                    this.router = '/checking'
                    this.$store.commit('addBread', '订单列表')
                    this.$store.commit('addRoute', '/checking')
                } else if (key === '2-2-3') {
                    this.current = '草稿订单'
                    this.router = '/orderMonitor'
                    this.$store.commit('addBread', '草稿订单')
                    this.$store.commit('addRoute', '/orderMonitor')
                } else if (key === '2-2-4') {
                    this.router = '/checkingGathering'
                    this.current = '客户未对账订单'
                    this.$store.commit('addBread', '对账收款')
                    this.$store.commit('addRoute', '/checkingGathering')
                } else if (key === '2-2-5') {
                    this.router = '/invoice'
                    this.current = '客户待开票列表'
                    this.$store.commit('addBread', '销售发票')
                    this.$store.commit('addRoute', '/invoice')
                } else if (key === '2-2-6') {
                    this.router = '/salesDetails'
                    this.current = '销售明细'
                    this.$store.commit('addBread', '销售明细')
                    this.$store.commit('addRoute', '/salesDetails')
                } else if (key === '2-3-1') {
                    this.router = '/message'
                    this.current = '消息通知'
                    this.$store.commit('addBread', '消息通知')
                    this.$store.commit('addRoute', '/message')
                }
                this.$router.push(this.router);
                this.navigation_flag = false
                this.$store.commit('alases_flag', true)
                // document.getElementsByClassName('alases_s')[0].style.display = 'block'
                this.groupFlag = false
                var flag = false
                if (this.vuexPages.length == 0) {
                    this.$store.commit('addPage', {n: this.current, u: this.router, b: [this.current, this.current], r: [this.router]})
                    this.$store.commit('addincludePageNames', this.router)
                } else {
                    for (var i = 0; i < this.vuexPages.length; i++) {
                        if (this.current == this.vuexPages[i].n) {
                            flag = true
                        }
                    }
                    if (flag == false) {
                        if (this.vuexPages.length < 4) {
//	this.is_show = true
                            this.$store.commit('addPage', {n: this.current, u: this.router, b: [this.current, this.current], r: [this.router]})
                            this.$store.commit('addincludePageNames', this.route)
                        } else if ((this.vuexPages.length > 3) && (this.vuexPages.length < 10)) {
//	this.is_show = false
                            this.$store.commit('addPage', {n: this.current, u: this.router, b: [this.current, this.curren], r: [this.router]})
                            this.$store.commit('addincludePageNames', this.route)
                        } else {
                            this.$notify({
                                title: '提示',
                                message: '当前已打开10个窗口',
                                type: 'warning'
                            })
                            this.$router.push(this.vuexPages[this.vuexPages.length - 1].u)
                            this.$store.commit('clearBread', this.vuexPages[this.vuexPages.length - 1].b)
                            this.$store.commit('clearRoute', this.vuexPages[this.vuexPages.length - 1].r)
                        }
                    }
                }
            },
            push(row) {
                this.$router.push(row)
            },
            // 用户名下拉菜单选择事件
            handleCommand(command) {
                if (command == 'loginout') {
                    localStorage.removeItem('ms_username')
                    this.$router.push('/login');
                }
            },
            // 侧边栏折叠
            collapseChage() {
                this.collapse = !this.collapse;
                bus.$emit('collapse', this.collapse);
                this.$router.push('/menu');
            },
            // 全屏事件
            handleFullScreen() {
                let element = document.documentElement;
                if (this.fullscreen) {
                    if (document.exitFullscreen) {
                        document.exitFullscreen();
                    } else if (document.webkitCancelFullScreen) {
                        document.webkitCancelFullScreen();
                    } else if (document.mozCancelFullScreen) {
                        document.mozCancelFullScreen();
                    } else if (document.msExitFullscreen) {
                        document.msExitFullscreen();
                    }
                } else {
                    if (element.requestFullscreen) {
                        element.requestFullscreen();
                    } else if (element.webkitRequestFullScreen) {
                        element.webkitRequestFullScreen();
                    } else if (element.mozRequestFullScreen) {
                        element.mozRequestFullScreen();
                    } else if (element.msRequestFullscreen) {
                        // IE11
                        element.msRequestFullscreen();
                    }
                }
                this.fullscreen = !this.fullscreen;
            }
        },
        mounted() {
            if (document.body.clientWidth < 1500) {
                this.collapseChage();
            }
            var token = sessionStorage.token,
                tokens = token.split("."),
                payload = tokens[1],
                decodePayload = JSON.parse(Base64.decode(payload));
            sessionStorage.setItem('admin_id', decodePayload.user_id)
            sessionStorage.setItem('is_admin', decodePayload.is_admin)
            sessionStorage.setItem('company_id', decodePayload.company_id)
            this.name = decodePayload.username
            this.$store.commit('saveName', this.username)
        },
        created() {
            this.$store.commit('addPage', {n: '竞价列表', u: '/menu', b: ['竞价列表', '竞价列表'], r: ['/menu']})
            this.$store.commit('addincludePageNames', '/menu')
            if (window.localStorage.hasOwnProperty('data1')) {
                let flag = JSON.parse(window.localStorage.data1)
                this.img_flag = flag.img_flag
            }
            if (window.localStorage.hasOwnProperty('data2')) {
                let flag1 = JSON.parse(window.localStorage.data2)
                this.business_flag = flag1.business_flag
            }
            if (window.localStorage.hasOwnProperty('data3')) {
                let flag2 = JSON.parse(window.localStorage.data3)
                this.list_flag = flag2.list_flag
            }
            if (window.localStorage.hasOwnProperty('data4')) {
                let flag3 = JSON.parse(window.localStorage.data4)
                this.draft_flag = flag3.draft_flag
            }
            if (window.localStorage.hasOwnProperty('data5')) {
                let flag4 = JSON.parse(window.localStorage.data5)
                this.reconciliation_flag = flag4.reconciliation_flag
            }
            if (window.localStorage.hasOwnProperty('data6')) {
                let flag5 = JSON.parse(window.localStorage.data6)
                this.market_flag = flag5.market_flag
            }
            if (window.localStorage.hasOwnProperty('data7')) {
                let flag6 = JSON.parse(window.localStorage.data7)
                this.detail_flag = flag6.detail_flag
            }
            if (window.localStorage.hasOwnProperty('data8')) {
                let flag7 = JSON.parse(window.localStorage.data8)
                this.my_flag = flag7.my_flag
            }
            if (window.localStorage.hasOwnProperty('data9')) {
                let flag8 = JSON.parse(window.localStorage.data9)
                this.message_flag = flag8.message_flag
            }
            var list = {
                type: 'get_message_list',
                message_status: 0
            };
            var data = {
                method: "service.message",
                info: JSON.stringify(list)
            };
            this.$post("/v2/bidding", this.encode(data)).then(res => {
                if (res.success == false) {
                    this.$store.commit('messages', 0)
                } else {
                    this.$store.commit('messages', res.result.sum)
                }
            });
        }
    }
</script>
<style lang="less" scoped>
    .arrows {
        float: right;
        line-height: 56px;
        margin-right: 15px;
        i {
            display: inline-block;
            width: 22px;
            height: 22px;
            background: url("../../assets/img/arrows_plas.png") no-repeat;
            cursor: pointer;
        }
    }
    .triangle {
        width: 16px;
        height: 16px;
        display: inline-block;
        background: url("../../assets/img/三角.png") no-repeat;
        background-size: 100% 100%;
        vertical-align: middle;
        margin-left: 10px;
    }
    .header {
        position: relative;
        box-sizing: border-box;
        width: 100%;
        height: 44px;
        font-size: 18px;
        color: #fff;
        background-color: #222735;
    }
    .navigation_title {
        font-size: 18px;
        margin-left: 10px;
        cursor: pointer;
    }
.navigation_box {
    z-index: 9999;
    position: absolute;
    left: 0;
    top:44px;
    font-size: 14px;
    color: #101010;
    font-family: 'Roboto';
    box-shadow:0px 10px 36px 4px rgba(0, 0, 0, 0.15);
    .left_url {
        width: 154px;
        height: 396px;
        background-color: #222;
        box-shadow:0px 10px 36px 4px rgba(0, 0, 0, 0.15);
        color: #fff;
        .left_li {
            height: 132px;
            box-sizing: border-box;
            cursor: pointer;
            list-style: none;
            position: relative;
            .bj_1 {
                margin-top: 31px;
                display: inline-block;
                width: 50px;
                height: 50px;
                background: url("../../assets/img/列表.png") no-repeat;
                position: absolute;
                top: 0;
                left: 50%;
                transform: translate(-50%,0);
            }
            .title {
                position: absolute;
                top: 76px;
                left: 50%;
                transform: translate(-50%,0);
            }
            .bj_2 {
                margin-top: 31px;
                display: inline-block;
                width: 50px;
                height: 50px;
                background: url("../../assets/img/18-供应商对账.png") no-repeat;
                position: absolute;
                top: 0;
                left: 50%;
                transform: translate(-50%,0);
            }
            .bj_3 {
                margin-top: 31px;
                display: inline-block;
                width: 50px;
                height: 50px;
                background: url("../../assets/img/admin.png") no-repeat;
                position: absolute;
                top: 0;
                left: 50%;
                transform: translate(-50%,0);
            }
            .box {
                position: absolute;
                width: 656px;
                height: 396px;
                background-color: #fff;
                left: 152px;
                box-shadow:0px 10px 36px 4px rgba(0, 0, 0, 0.15);
                li {
                    list-style: none;
                    padding-left: 28px;
                    box-sizing: border-box;
                    color: #4F4F4F;
                    font-family: 'Roboto-regular';
                    font-size: 16px;
                    height: 132px;
                    line-height: 120px;
                    span {
                        padding-right: 10px;
                        float: left;
                    }
                    span:hover {
                        color: #2585EB;
                        text-decoration:underline;
                    }
                    img {
                        margin-right: 48px;
                    }
                }

            }
            .right_ul {
                margin-top: -176px;
            }
            .personage_ul {
                margin-top: -308px;
            }
            .bidding_ul {
                margin-top: -44px;
            }
        }
        .left_li:hover {
            background-color: #3B485B;
        }
    }
}
    .collapse-btn {
        float: left;
        margin-top: 10px;
        margin-left: 20px;
        cursor: pointer;
        line-height: 50px;
        i {
            display: block;
            width: 22px;
            height: 22px;
            background: url("../../assets/img/transfer.png") no-repeat;
        }
    }
    .current_title {
        font-size: 14px;
        color: #FF9800;
        font-family: 'Roboto';
        position: absolute;
        left: 160px;
        line-height: 44px;
    }
.collect_title {
    /*position: absolute;*/
    /*left: 334px;*/
    float: right;
    line-height: 44px;
    ul {
        li {
            list-style: none;
            float: left;
            line-height: 44px;
            align-content: center;
            position: relative;
            margin-left: 30px;
            margin-right: 25px;
            cursor: pointer;
            span {
                margin-right: 5px;
                font-size: 14px;
                color: #D7D7D7;
            }
            img {
                position: absolute;
                top: 50%;
                transform: translate(0,-50%);
            }
        }
    }
}
    .header .logo {
        float: left;
        width: 200px;
        line-height: 44px;

        .el-menu-demo {
            margin-top: -5px;
            background-color: #242f42;
            height: 44px;
            color: #fff;
        }
    }

    .logos {
        float: left;
        cursor: pointer;
        /*width:250px;*/
        font-size: 16px;
        text-align: center;
        padding: 0 10px;
        line-height: 44px;

        ul {
            margin: 0;
            padding: 0;

            li {
                padding: 0 20px;
                display: inline-block;
                list-style: none;

            }
        }
    }

    .header-right {
        float: right;
        padding-right: 35px;
    }
.search {
    font-size: 24px;
    line-height: 42px;
    margin-right: 20px;
    color: white;
    cursor: pointer;
}
    .header-user-con {
        display: flex;
        height: 44px;
        line-height: 44px;
    }

    .butItem {
        width: 22px;
        height: 22px;
        background: url("../../assets/img/用户.png") no-repeat;
        border: none;
        padding: 10px 0 !important;
    }

    .btn-bell_message {
        display: inline-block;
        width: 22px;
        height: 22px;
        background: url("../../assets/img/消息.png") no-repeat;
        margin-top: 10px;
    }

    .header_help {
        margin-right: 20px;
        margin-top: 4px;
        cursor: pointer;
        i {
            display: inline-block;
            height: 22px;
            width: 22px;
            background: url("../../assets/img/帮助.png")no-repeat;
        }
    }

    .btn-fullscreen {
        transform: rotate(45deg);
        margin-right: 5px;
        font-size: 24px;
    }

    .btn-bell, .btn-fullscreen {
        position: relative;
        width: 22px;
        height: 22px;
        text-align: center;
        border-radius: 15px;
        cursor: pointer;
    }

    .btn-bell-badge {
        position: absolute;
        right: 0;
        top: 10px;
        width: 8px;
        height: 8px;
        border-radius: 4px;
        background: #f56c6c;
        color: #fff;
    }

    .btn-bell .el-icon-bell {
        color: #fff;
    }

    .user-name {
        margin-left: 20px;
        margin-top: -5px;
    }

    .user-avator {
        margin-left: 20px;
    }

    .user-avator img {
        display: block;
        width: 40px;
        height: 40px;
        border-radius: 50%;
    }

    .el-dropdown-link {
        color: #fff;
        cursor: pointer;
    }

    .el-dropdown-menu__item {
        text-align: center;
    }
    .router_a {
         color: #666;
        display: inline-block;
       padding: 10px;
    }

</style>
<style>
    .header .el-menu--horizontal > .el-submenu .el-submenu__title {
        color: #fff;
        font-size: 12px;
        font-family: 'Helvetica-bold';
        height: 40px;
        border: none;
        line-height: 44px;
    }
    .header[data-v-1f234af1] {
        height: 44px;
    }
    .header .el-menu.el-menu--horizontal {
        border: none;
    }
    .header .el-input--small .el-input__inner {
        height: 30px;
        line-height: 30px;
        padding-right: 23px;
    }
    .header .el-input {
        margin-right: 24px;
    }
</style>
