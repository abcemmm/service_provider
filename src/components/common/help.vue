<template>
    <div>
        <div class="header_help" v-if="helpShow === 1">
            <div class="help_box">
                <div class="serial">2.</div>
                <div class="help_content">
                    <p>勾选单条待开票明细，点击上方操作区”开票“按钮，进入完善销售发票信息页面
                        您也可以点击'查看开票记录”跳转开票记录页面

                    </p>
                </div>
                <div class="close">×</div>
                <div style="clear: both"></div>
            </div>
            <div class="triangle"></div>
        </div>
        <div class="header_help help_two" v-if="helpShow === 2">
            <div class="help_box">
                <div class="serial">3.</div>
                <div class="help_content">
                    <p>点击竞价编号可以查看竞价标客户的具体需求；
                        <br>
                        勾选您想要报价的竞价标明细（只能勾选单条明细），再点击上方“报价”按钮；
                        <br>
                        您还可以在页面下方操作翻页寻找您感兴趣的竞价标喔！</p>
                </div>
                <div class="close">×</div>
                <div style="clear: both"></div>
                <div class="button">
                    <button @click="open_help2">下一步</button>
                    <button @click="up_help">上一步</button>
                </div>
            </div>
            <div class="triangle"></div>
        </div>
    </div>
</template>

<script>
    export default {
        name: "v-help",
        data () {
            return {}
        },
        computed: {
            helpShow() {
                return this.$store.state.help_show;
            }
        },
        methods: {
            open_help () {
                this.$store.commit('helpShow', 2)
            },
            up_help () {
                this.$store.commit('helpShow', 1)
            },
            open_help2 () {
                this.$store.commit('helpShow', 3)
            }
        }
    }
</script>

<style scoped lang="less">
.header_help {
    position: fixed;
    z-index: 999999999999999999999999999;
    top: 60px;
    left: 42%;
    box-shadow: 0px 19px 38px 0px rgba(0, 0, 0, 0.3);
    .help_box {
        width: 360px;
        height: 176px;
        background-color: #FFFFFF;
        z-index: 1111111;
        .serial {
            width: 30px;
            height: 30px;
            box-sizing: border-box;
            font-size: 28px;
            font-family: 'SourceHanSansSC-regular';
            color: #101010;
            padding-top: 9px;
            padding-left: 23px;
            float: left;
        }
        .help_content {
            float: left;
            padding-top: 26px;
            margin-left: 30px;
            width: 244px;
            color: #060606;
            font-size: 14px;
            font-family: 'SourceHanSansSC-regular';

        }
        .close {
            float: right;
            font-size: 30px;
            color: #BFBFBF;
            padding-top: 4px;
            padding-right: 10px;
        }
        .button {
            height: 110px;
            width: 100%;
            background-color: #fff;
            button {
                margin-bottom: 20px;
                border: none;
                width: 80px;
                height: 30px;
                border-radius: 4px;
                background-color: #2585EB;
                color: #fff;
                font-size: 14px;
                text-align: center;
                line-height: 30px;
                float: right;
                margin-top: 60px;
                margin-right: 38px;
                cursor: pointer;
            }
            button:nth-child(2) {
                background-color: #fff;
                border: 1px solid #2585EB;
                color: #2585EB;
                line-height: 28px;
            }
        }
    }
.triangle {
    position: absolute;
    top: 22px;
    left: -60px;
    width: 0;
    height: 0;
    z-index: -1;
    border-width: 40px;
    border-style: solid;
    border-color:#FFFFFF transparent transparent transparent;
    transform: rotate(90deg);
}
}
    .help_two {
        top: 230px;
        left: 21%;
    }
</style>