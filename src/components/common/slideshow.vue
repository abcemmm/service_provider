<template>
    <div class="slides">
        <ul>
            <li>
                <img src="../../assets/img/1-1.png" alt="">
            </li>
        </ul>
    </div>
</template>

<script>
    export default {
        name: "z-slides",
        data () {
            return {}
        },
        methods: {

        }
    }
</script>

<style scoped lang="less">
.slides {
    width: 500px;
    height: 100%;
    position: fixed;
    left: 50%;
    transform: translate(-100%);
    z-index: 9999999999;
    ul {
        width: 1300px;
        height: 100%;
        li {
            list-style: none;
            img {
                width: 100%;
                height: 100%;
            }
        }
    }
}
</style>