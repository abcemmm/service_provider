<template>
  <el-dropdown @command="handleCommand" class="dropdown">
    <span class="el-dropdown-link" style="font-weight:border">
      {{is_isolation == 0 ? '默认' : '2020'}}<i class="el-icon-arrow-down el-icon--right"></i>
    </span>
    <el-dropdown-menu slot="dropdown">
      <el-dropdown-item :command="0">默认</el-dropdown-item>
      <el-dropdown-item :command="2020">2020</el-dropdown-item>
    </el-dropdown-menu>
  </el-dropdown>
</template>

<script>
  export default {
    data() {
      return {

      }
    },
    methods: {
      handleCommand(command){
        this.$store.commit('change_is_isolation', command)
        // this.$store.commit("clearPages", []);
        // this.$store.commit("clearincludePageNames", []);
        this.$router.push('/manage')
      }
    },
    computed: {
      is_isolation() {
        return this.$store.state.is_isolation
      }
    }
  }

</script>

<style lang="less" scoped>
.dropdown{
  margin: 0 10px;
  color:white;
  float: left;
  line-height: 45px;
}
</style>
