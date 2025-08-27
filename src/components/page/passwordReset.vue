<template>
    <div id="login" class="login_page fillcontain">
        <div class="bj_1"></div>
        <div>
            <div class="conters">
                <div class="personalInfo">
                    <div class="info shadow">
                        <div class="info_title">
                            <p class="color333">注意: </p>
                        </div>
                        <div>
                            <div class="info_content">
                                <p class="color666">
                                    为响应网络安全管理，保障信息安全，根据相关规定，需要您于2023年12月19日更新登录密码，密码必须符合以下条件：
                                </p>
                                <p class="colorRed">
                                    1、长度不少于8位；
                                </p>
                                <p class="colorRed">
                                    2、包含大小写英文字母、数字和特殊符号（!@#¥%^,.-=_)；
                                </p>
                                <p class="colorRed">
                                    3、密码最大使用时间为3个月，超过期限必须更换。
                                </p>
                                <p class="color666">
                                    如有问题可联系您对应的区域经理或者商务人员，也可致电：010-87868079
                                </p>
                                <p></p>
                            </div>
                            <div class="info_bottom">
                                <p class="color666">数据安全部</p>
                                <p class="color666">2023年12月19日</p>
                            </div>
                        </div>
                    </div>
                    <div class="pass-title"><span class="icon"></span>重置密码</div>
                    <div class="pass shadow">
                        <el-form ref="formData" :model="formData" :rules="rules" :label-position="labelPosition" label-width="100px">
                            <!-- <el-form-item label="" prop="oldPassword">
                                <el-input placeholder="必填项，请输入旧密码" v-model="formData.oldPassword" show-password size="mini">
                                    <template slot="prepend">旧登陆密码</template>
                                </el-input>
                            </el-form-item> -->
                            <el-form-item label="用户账号">
                                <p style="text-align: left;font-size: 15px;">{{userInfo.shx_id}}</p>
                            </el-form-item>
                            <el-form-item label="新登陆密码" prop="newPassword1">
                                <el-input placeholder="必填项，长度八位及以上，必须包含大小写字母/数字和符号" v-model="formData.newPassword1"
                                     show-password>
                                </el-input>
                            </el-form-item>
                            <el-form-item label="请再次输入" prop="newPassword2" style="margin-top: 30px;">
                                <el-input placeholder="必填项，请再次输入新密码，与第一次输入保持一致" v-model="formData.newPassword2"
                                    show-password>
                                </el-input>
                            </el-form-item>
                            <el-button type="primary" class="savebtn" @click="save('formData')">修改密码</el-button>
                        </el-form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
let Base64 = require("js-base64").Base64;
const { JSEncrypt } = require("encryptlong");
import http from "@/config/http";
// 引入阿里云图库
// import '../assets/iconfont6.js'

export default {
    data() {
        return {
            labelPosition: 'right',
            userInfo: {},
            formData: {
                oldPassword: "",
                newPassword1: "",
                newPassword2: "",
            },
            rules: {
                oldPassword: [
                    { required: true, message: "请输入旧密码", trigger: "blur" },
                ],
                newPassword1: [
                    { required: true, message: "请输入新密码", trigger: "blur" },
                    { min: 8, message: "密码长度不能小于8位", trigger: "blur" },
                    {
                        pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.+-/~#])[A-Za-z\d@$!%*?&.+-/~#]+$/,
                        message: "密码长度8-20位，至少包含大小写英文字母、数字和特殊符号（!@#¥%^,.-=_)中的三类，不得有3个连续或者相同字符",
                        trigger: "blur",
                    },
                ],
                newPassword2: [
                    { required: true, message: "请再次输入新密码", trigger: "blur" },
                    { validator: this.validateNewPassword2, trigger: "blur" },
                ],
            },
        };
    },

    methods: {
        save(formName) {
            this.$refs[formName].validate((valid) => {
                if (valid) {
                    var keywords = {
                        admin_id: this.userInfo.admin_id,
                        password: this.formData.newPassword2,
                    };
                    this.$posts(
                        "/api/service/admin/save_pwd",
                        this.encode(keywords)
                    ).then((res) => {
                        if (res.success == "true") {
                            this.$notify({
                                title: "成功",
                                message: res.message,
                                type: "success",
                                duration: 5000,
                            });
                            
                            sessionStorage.clear();
                            setTimeout(() => {
                                this.$router.push("/login");
                            }, 1000);
                        } else {
                            this.$notify.error({
                                title: "提示",
                                message: res.message,
                            });
                        }
                    });
                } else {
                    // this.$notify({
                    //     title: "提示",
                    //     message: "请完整填写正确信息",
                    //     type: "warning",
                    // });
                    return false;
                }
            });
        },
        validateNewPassword2(rule, value, callback) {
            if (value !== this.formData.newPassword1) {
                callback(new Error("两次输入的密码不一致"));
            } else {
                callback();
            }
        },
        goBack(){
            sessionStorage.clear();
            this.$router.replace({path: '/'})
        }
    },
    watch: {},
    computed: {
        // 当前账号mfa绑定信息
        mfaData() {
            return this.$store.state.mfaData;
        },
        // 当前登录用户信息
        mfaInfo() {
            return this.$store.state.mfaInfo;
        },
        publicKey() {
            return this.$store.state.publickey;
        },
    },
    created() {
        console.log(this.mfaData);
        console.log(this.mfaInfo);
    },
    mounted() {
        let payload = sessionStorage.tokens.split(".")[1],
            decodePayload = JSON.parse(Base64.decode(payload));
        this.userInfo = decodePayload;

        if (window.history && window.history.pushState) {
            history.pushState(null, null, document.URL); //这里有没有都无所谓，最好是有以防万一
            window.addEventListener('popstate', this.goBack, false);
            // 回退时执行goback方法
        }
        // sessionStorage.clear();
    },
    // 页面销毁时，取消监听。否则其他vue路由页面也会被监听
    destroyed(){
        window.removeEventListener('popstate', this.goBack, false);
    }
};
</script>

<style scoped lang="less">
.color666 {
    color: #666 !important;
}

.colorRed {
    color: #E90000 !important;
}
.savebtn {
    width: 100%;
}
.personalInfo {
    padding: 10px;

    .info {
        border-radius: 4px;
        background-color: #fdf7ed;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 10px;

        .info_title {
            margin-right: 12px;
            width: 50px;
            p {
                font-size: 13px;
                color: #333;
                font-weight: 600;
            }
        }

        .info_content {
            p {
                font-size: 13px;
                color: #666;
                text-align: left;
                line-height: 25px;
            }
        }

        .info_bottom {
            text-align: right;
            margin-top: 20px;
            line-height: 25px;
            font-size: 13px;
            color: #666;
        }
    }

    .pass-title {
        height: 36px;
        line-height: 36px;
        font-size: 16px;
        background-color: #F6F6F6;
        text-align: left;
        margin: 15px 0;

        .icon {
            display: inline-block;
            width: 4px;
            height: 14px;
            background-color: #409EFF;
            border-radius: 2px;
            margin: 0 4px 0 5px;
            vertical-align: middle;
        }
    }
}


.button {
    width: 396px;
    height: 54px;
    background: linear-gradient(90deg,
            rgba(20, 113, 243, 1) 5%,
            rgba(5, 145, 253, 1) 100%);
    border: none;
    border-radius: 4px;
    cursor: pointer;
    color: #fff;
    font-size: 18px;
    font-family: "MicrosoftYaHei";
    font-weight: 600;
    margin-top: 26px;
}

.login_page {
    width: 100%;
    height: 100%;
    background: url("../../img/bj_log.png") no-repeat;

    .bj_1 {
        width: 963px;
        height: 630px;
        position: absolute;
        top: 0;
        left: 0;
        background-image: url("../../img/log-(2).png");

        @media screen and (max-width: 1920px) {
            zoom: 80%;
        }

        @media screen and (max-width: 1700px) {
            zoom: 80%;
        }

        @media screen and (max-width: 1600px) {
            zoom: 70%;
        }

        @media screen and (max-width: 1400px) {
            zoom: 60%;
        }
    }

    #SAAS {
        font-family: "微软雅黑", cursive;
        font-size: 40px;
    }

    .conters {
        width: 600px;
        padding: 20px;
        text-align: center;
        position: absolute;
        border-radius: 10px;
        top: 50%;
        background-color: #fff;
        left: 50%;
        transform: translate(-50%, -50%);
        box-shadow: 0px 20px 80px 0px rgba(0, 0, 0, 0.3);
        z-index: 2;

        .conters-binding {
            text-align: center;
        }
    }
}
</style>
<style>
    #login .el-form-item__error {
        text-align: left;
    }
</style>
