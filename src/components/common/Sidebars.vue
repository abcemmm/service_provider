<template>
  <div class="sidebar">
    <div class="avatar gray-box">
      <div class="box-inner">
        <ul class="account-nav">
          <li
            v-for="(subItem,i) in subs"
            :key="i"
            :class="{current:subItem.title===title}"
            @click="tab(subItem)"
          >
            <a href="javascript:;">{{subItem.title}}</a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import bus from "../common/bus";
export default {
  data() {
    return {
      collapse: false,
      title: "竞价列表",
      subs: [
        {
          index: "salesOrder",
          title: "商务开单"
        },
        {
          index: "checking",
          title: "订单列表"
        },
        {
          index: "orderMonitor",
          title: "草稿订单"
        },
        {
          index: "checkingGathering",
          title: "对账收款"
        },
        {
          index: "invoice",
          title: "销售发票"
        },
        {
          index: "salesDetails",
          title: "销售明细"
        }
      ]
    };
  },
  computed: {
    onRoutes() {
      return this.$route.path.replace("/", "");
    }
  },
  watch: {
    $route(to) {
      let path = to.path.split("/")[1];
      this.subs.forEach(item => {
        if (item.index === path) {
          this.title = item.title;
        }
      });
    }
  },
  methods: {
    tab(e) {
      this.$router.push({ path: "/" + e.index });
    }
  },

  created() {
    // 通过 Event Bus 进行组件间通信，来折叠侧边栏
    bus.$on("collapse", msg => {
      this.collapse = msg;
    });
    let path = this.$route.path.split("/")[1];
    this.subs.forEach(item => {
      if (item.index === path) {
        this.title = item.title;
      }
    });
  }
};
</script>

<style lang="less" scoped>
.sidebar {
  float: left;
  display: inline-block;
  width: 160px;
  border: 1px solid #ccc;
  height: 700px;
  border-radius: 10px;
  overflow-y: auto;
  .avatar {
    text-align: center;
    .account-nav {
      padding-top: 15px;
      li {
        position: relative;
        height: 48px;
        border-top: 1px solid #ebebeb;
        line-height: 48px;
        &:hover {
          a {
            position: relative;
            z-index: 1;
            height: 50px;
            background-color: #98afee;
            line-height: 50px;
            color: #fff;
          }
        }
        a {
          display: block;
        }
        &.current {
          a {
            position: relative;
            z-index: 1;
            height: 50px;
            background-color: #98afee;
            line-height: 50px;
            color: #fff;
          }
        }
      }
    }
  }
}
</style>
