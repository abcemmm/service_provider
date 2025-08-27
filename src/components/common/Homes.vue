<template>
    <div class="wrapper">
        <v-head></v-head>
        <div class="alases_s" v-show="vuex.alases_show">
            <div class="showLeft">
            </div>
            <!-- v-over	 -->
            <div v-for="(item,index) in vuexPages" :key="index" class="pageOne">
                <router-link :to='item.u' active-class="active">{{ item.n }}</router-link>
                <span @click.stop="delPages(index,objs)"> × </span>
            </div>
            <div class="butGroup">
								<span v-if="is_show" class="username">
									<!--<i></i>-->
									<label>{{username}}</label>
								</span>
            </div>
            <div style="clear: both"></div>
        </div>

        <div class="content-box" :class="{'content-collapse':collapse}" v-bind:style="'height:'+(bodyHeights-88)+'px'">
            <div class="content" v-bind:style="'height:'+(bodyHeights-128)+'px'">
                <router-view></router-view>
            </div>
            
        </div>
    </div>
</template>
<script>
    import '../../config/iconfont.js'
    import vHead from './Header.vue';
    import vSidebar from './Sidebars.vue';
    import vTags from './Tags.vue';
    import bus from './bus';
    export default {
        data(){
            return {
                tagsList: [],
                collapse: false,
                flag:true,
                bodyHeights:0,
                open:true,
                opens:false,
                count:0
            }
        },
        computed: {
            vuex(){
                return this.$store.state
            },
            bodyHeight(){
                return this.$store.state.bodyHeight
            },
            // 获取vuex中的数据
            vuexPages () {
                return this.$store.state.pages
            },

            state () {
                return this.$store.state
            },

            vuexBread () {
                return this.$store.state.bread
            },
            vuexRoute () {
                return this.$store.state.route
            },
            sections () {
                return this.$store.state.sections
            }
        },
        watch: {
            vuexPages () {
                if (this.vuexPages.length === 0) {
                    this.$router.push("/menu");
                    this.$store.commit('addPage', {n: '竞价列表', u: '/menu', b: ['竞价列表', '竞价列表'], r: ['/menu']})
                    this.$store.commit('addincludePageNames', '/menu')
                }
            }
        },
        components:{
            vHead, vSidebar, vTags,
        },
        methods:{
            // hideMenu () {
            //     if (this.show == true) {
            //         this.rightFlag = false
            //         this.show = false
            //         var self = this
            //         document.querySelector('.darkBox').style.left = 0 + 'px'
            //         document.querySelector('.darkBox').style.top = 0 + 'px'
            //
            //         setTimeout(function () {
            //             self.screenWidth = document.body.offsetWidth
            //             document.querySelector('.darkBox').style.top = 42 + 'px'
            //             document.querySelector('.allpages').style.left = 0 + 'px'
            //             self.rightFlag = true
            //         }, 1000)
            //
            //     } else {
            //         this.show = true
            //
            //         this.screenWidth = document.body.offsetWidth - 141
            //         document.querySelector('.allpages').style.left = 140 + 'px'
            //         document.querySelector('.darkBox').style.left = 140 + 'px'
            //     }
            // },
            showNew () {
                var flag = false
                this.$store.commit('addarkBoxflag', false)
                this.$store.commit('clearBread', ['更新日志'])
                this.$store.commit('clearRoute', ['/manage'])

                this.$router.push({path: '/manage'})
            },
            clickRouter (item) {
                this.$store.commit('addialogVisible', false)
                this.$store.commit('addarkBoxflag', false)
                // var vuexPages = this.$store.state.pages
                var avb = item.r[0]
                var a = avb.split('/')[1]
                var status = []
                var result = []
                if (this.vuexPages.length != 0) {
                    for (let i = 0; i < this.vuexPages.length; i++) {
                        status.push(this.vuexPages[i].u.split('/')[1])
                    }
                    for (let j = 0; j < status.length; j++) {
                        var obj = status[j]
                        var isExist = false
                        if (this.sections == null) {
                            continue
                        } else if (this.sections.length != 0) {
                            for (var k = 0; k < this.sections.length; k++) {
                                var aj = this.sections[k]
                                if (obj == aj) {
                                    isExist = true
                                    break
                                }
                            }
                            if (!isExist) {
                                result.push(obj)
                            }
                        }
                    }
                    for (let l = 0; l < result.length; l++) {
                        if (a == result[l]) {
                            this.$store.commit('addialogVisible', true)
                            this.$store.commit('addarkBoxflag', true)
                            break
                        } else if (a != result[l]) {

                            this.$store.commit('addarkBoxflag', false)
                        }
                    }
                }
                this.$store.commit('clearBread', item.b)
                this.$store.commit('clearRoute', item.r)

            },
            delPages (index, objs) {
                // 剩最后一个跳回到初始页
                if (this.vuexPages.length == 1) {
//					this.is_show = true
                    this.$store.commit('addarkBoxflag', false)
                    this.$store.commit('delPage', index)

                    this.$store.commit('delincludePageNames', index)
                    this.$router.push('/menu')
                    this.$store.dispatch('clear', objs)
                    this.$store.commit('clearBread', ['竞价列表'])
                    this.$store.commit('clearRoute', ['/menu'])

                } else if (this.vuexPages.length < 6) {
//					this.is_show = true
                    this.$store.commit('addarkBoxflag', false)
                    this.$store.commit('delPage', index)
                    this.$store.commit('delincludePageNames', index)
                    this.$router.push(this.vuexPages[this.vuexPages.length - 1].u)
                    this.$store.commit('clearBread', this.vuexPages[this.vuexPages.length - 1].b)
                    this.$store.commit('clearRoute', this.vuexPages[this.vuexPages.length - 1].r)

                    this.$store.dispatch('clear', objs)
                } else {
//					this.is_show = false
                    this.$store.commit('addarkBoxflag', false)
                    this.$store.commit('delPage', index)
                    this.$store.commit('delincludePageNames', index)
                    this.$router.push(this.vuexPages[this.vuexPages.length - 1].u)
                    this.$store.commit('clearBread', this.vuexPages[this.vuexPages.length - 1].b)
                    this.$store.commit('clearRoute', this.vuexPages[this.vuexPages.length - 1].r)
                    this.$store.dispatch('clear', objs)
                }

            },
            iconftshow () {
                this.is_show = true
            },
            iconftclose () {
                this.is_show = false
            },
            logout () {
                localStorage.clear()
                this.$store.commit('clearPages', [])
                window.location.reload()
            },
            // 点击左侧导航，添加标签
            openNew (item1, item) {
                this.$store.commit('addarkBoxflag', false)
                this.$store.commit('clearBread', [])
                this.$store.commit('clearRoute', [])

                this.$store.commit('addBread', item1.name)
                this.$store.commit('addBread', item.name)
                this.$store.commit('addRoute', item.route)

                document.getElementsByClassName('allpages')[0].style.display = 'block'
                document.getElementById('shadow').style.display = 'none'
                if (document.getElementById('error')) {
                    document.getElementById('error').parentNode.removeChild(document.getElementById('error'))
                }
                this.groupFlag = false
                var flag = false
                if (this.vuexPages.length == 0) {
                    this.$store.commit('addPage', {n: item.name, u: item.route, b: [item1.name, item.name], r: [item.route]})
                    this.$store.commit('addincludePageNames', item.route)
                } else {
                    for (var i = 0; i < this.vuexPages.length; i++) {
                        if (item.name == this.vuexPages[i].n) {
                            flag = true
                        }
                    }
                    if (flag == false) {
                        if (this.vuexPages.length < 4) {
//	this.is_show = true
                            this.$store.commit('addPage', {n: item.name, u: item.route, b: [item1.name, item.name], r: [item.route]})
                            this.$store.commit('addincludePageNames', item.route)
                        } else if ((this.vuexPages.length > 3) && (this.vuexPages.length < 10)) {
//	this.is_show = false
                            this.$store.commit('addPage', {n: item.name, u: item.route, b: [item1.name, item.name], r: [item.route]})
                            this.$store.commit('addincludePageNames', item.route)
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
        },
        mounted () {
            // var widths = document.body.offsetWidth;
            // this.$store.commit('width',widths)
            // this.$store.commit('height',heights)    
            // if(document.body.offsetWidth < 1450){
            //     document.getElementsByTagName('body')[0].style.zoom = 0.8
            //     this.bodyHeights = document.documentElement.clientHeight + 155;
            //     var heights = document.documentElement.clientHeight;
            //     this.$store.commit('height',heights + 155)
            // }else{
                document.getElementsByTagName('body')[0].style.zoom = 1
                this.bodyHeights = document.documentElement.clientHeight;
                var heights = document.documentElement.clientHeight;
                this.$store.commit('height',heights)
            // } 
            var widths = document.body.offsetWidth;
			this.$store.commit('width',widths)
            const that = this;  
            window.onresize = () => {
                return (() => {
					window.screenWidth = document.body.offsetWidth;
					that.$store.commit('width',window.screenWidth)
                    window.screenHeight = document.documentElement.clientHeight;
                    // if(document.body.offsetWidth < 1450){
                    //     document.getElementsByTagName('body')[0].style.zoom = 0.8
                    //     that.bodyHeights = window.screenHeight + 155
                    //     that.$store.commit('height',window.screenHeight +155)
                    // }else{
                        document.getElementsByTagName('body')[0].style.zoom = 1
                        that.bodyHeights = window.screenHeight
                        that.$store.commit('height',window.screenHeight)
                    // }
                })()
            }
            window.onload = function () {
                that.$router.push('/menu')
            }
        },
        created(){
            bus.$on('collapse', msg => {
                this.collapse = msg;
            })

            // 只有在标签页列表里的页面才使用keep-alive，即关闭标签之后就不保存到内存中了。
            bus.$on('tags', msg => {
                let arr = [];
                for(let i = 0, len = msg.length; i < len; i ++){
                    msg[i].name && arr.push(msg[i].name);
                }
                this.tagsList = arr;
            })
            // var that = this
            // var notification = null
            //     setInterval(function(){
            //         if(that.open == true){
            //             var list = {
            //                 type:'get_message_list',
            //                 message_status: 0
            //             };
            //             var data = {
            //                 method: "service.message",
            //                 info: JSON.stringify(list)
            //             };
            //             that.$post("/v2/bidding", that.encode(data)).then(res => {
            //                 if (res.success == false) {
            //                 } else {
            //                     var options = {
            //                         dir: "auto", // 文字方向
            //                         body: "通知：你已收到"+ res.result.sum +"条新的通知", // 通知主体
            //                         requireInteraction: true, // 不自动关闭通知
            //                         // 通知图标 
            //                         icon: "http://head.jqueryfuns.com/noavatar_middle.gif",
            //                         renotify:true,
            //                         tag:10001
            //                     };
            //                     notifyMe('提示', options);
            //                     function notifyMe(title, options) {
            //                         // 先检查浏览器是否支持
            //                         if (!window.Notification) {
            //                         } else {
            //                             // 检查用户曾经是否同意接受通知
            //                             if (Notification.permission === 'granted') {
            //                                 if(that.opens == false){
            //                                     notification = new Notification(title, options); // 显示通知
            //                                     that.opens = true
            //                                 }else{
            //                                     notification.onclose = function() {
            //                                         that.open = false
            //                                         that.count = 60 * 6
            //                                     };
            //                                 }
            //                             } else if (Notification.permission === 'default') {
            //                             // 用户还未选择，可以询问用户是否同意发送通知
            //                                 Notification.requestPermission().then(permission => {
            //                                     if (permission === 'granted') {
            //                                         if(that.opens == false){
            //                                             notification = new Notification(title, options); // 显示通知
            //                                             that.opens = true
            //                                         }else{
            //                                             notification.onclose = function() {
            //                                                 that.open = false
            //                                                 that.count = 60 * 6
            //                                             };
            //                                         }
            //                                     } else if (permission === 'default') {
            //                                     } else {
            //                                         // denied
            //                                     }
            //                                 });
            //                             } else {
            //                                 // denied 用户拒绝
            //                             }
            //                         }
            //                     }
                                
            //                 }
            //             });
            //         }else{
            //             that.count = that.count - 1
            //             if(that.count == 0){
            //                 that.open = true
            //                 that.opens = false
            //             }
            //         }
            // },5000)
        },
    }
</script>

<style lang="less">
.icon {
  width: 24px;
  height: 24px;
  color: #007BFD;
  vertical-align: middle;
  fill: currentColor;
  overflow: hidden;
}
</style>
