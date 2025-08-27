<template>
  <div class="salesman">
    <div class="mains">
      <div class="top">
        <span>检索员工</span>
        <i class="el-icon-circle-close close" @click="close"></i>
        <i class="el-icon-refresh close" @click="resets"></i>
        <el-input placeholder="请输入姓名进行检索" class="input-with-select" style="width:200px;float:right;" size="mini"
          v-model="keyword" @keyup.enter.native="find"></el-input>
      </div>
      <div class="middle">
        <div class="lefts">
          <el-input size="mini" class="search1" style="width:100%;" placeholder="输入部门关键字进行过滤" v-model="filterText">
            <i slot="prefix" class="el-input__icon el-icon-search"></i>
          </el-input>
          <el-tree :data="type" :props="defaultPropss" @node-click="handleNodeClicks" highlight-current
            v-loading="loading1" :expand-on-click-node="false" node-key="wx_department_id" :default-expanded-keys="[0]"
            :accordion="true" :filter-node-method="filterNode" ref="tree2" v-bind:style="{ height: 470 + 'px' }"
            class="trees"></el-tree>
        </div>
        <div class="right">
          <el-table :data="tableDatass" :max-height="485" style="width: 100%" ref="multipleTables" highlight-current-row
            @current-change="handleCurrentChange" size="mini" v-loading="loading2">
            <el-table-column property="username" label="姓名" width="120"></el-table-column>
            <el-table-column property="position" label="部门">
              <template slot-scope="scope">
                <span v-html="showDepartment(scope.row.department_name)"></span>
              </template>
            </el-table-column>
            <el-table-column property="position" label="职位" width="120"></el-table-column>
            <el-table-column property="phone" label="电话" width="120"></el-table-column>
          </el-table>
          <div class="pagingss">
            <el-pagination @size-change="handleSizeChanges" @current-change="handleCurrentChanges"
              :current-page="currentPages" :page-sizes="[20]" :page-size="pagesizes"
              layout="total, sizes, prev, pager, next, jumper" :total="totals"></el-pagination>
          </div>
        </div>
      </div>
      <div class="bottom">
        <el-button size="mini" type="primary" @click="sureadds" class="sure">确认选择</el-button>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        tableDatass: [],
        totals: 0,
        currentPages: 1,
        pagesizes: 20,
        type: [],
        defaultPropss: {
          children: "children",
          label: "department_name"
        },
        wx_department_id: "",
        filterText: "",
        keyword: "",
        loading1: false,
        loading2: false,
        currentRow: null
      };
    },
    created() {
      this.loading1 = true;
      var list = {
        type: "part"
      };
      this.$post("/department-list", this.encode(list)).then(res => {
        if (res.success == "true") {
          var result = [
            {
              company_id: 1,
              department_id: '',
              department_name: this.TEXT.company_name_short,
              director_id: null,
              pid: 0,
              rank: 0,
              wx_department_id: 0,
              children:res.result
            }
          ]
          this.type = result
        } else {
          this.type = [];
        }
        this.loading1 = false;
      });
      this.search();
    },
    watch: {
      filterText(val) {
        this.$refs.tree2.filter(val);
      }
    },
    methods: {
      showDepartment(row){
        var html = ''
        for (let i = 0; i < row.length; i++) {
          const element = row[i];
          html += element + '<br>'
        }
        return html
      },
      handleNodeClicks(data) {
        this.currentPages = 1;
        this.keyword = "";
        this.wx_department_id = data.wx_department_id;
        this.search();
      },
      filterNode(value, data, node) {
        // 如果什么都没填就直接返回
        if (!value) return true;
        // 如果传入的value和data中的label相同说明是匹配到了
        if (data.department_name.indexOf(value) !== -1) {
          return true;
        }
        // 否则要去判断它是不是选中节点的子节点
        return this.checkBelongToChooseNode(value, data, node);
      },
      // 判断传入的节点是不是选中节点的子节点
      checkBelongToChooseNode(value, data, node) {
        const level = node.level;
        // 如果传入的节点本身就是一级节点就不用校验了
        if (level === 1) {
          return false;
        }
        // 先取当前节点的父节点
        let parentData = node.parent;
        // 遍历当前节点的父节点
        let index = 0;
        while (index < level - 1) {
          // 如果匹配到直接返回
          if (parentData.data.department_name.indexOf(value) !== -1) {
            return true;
          }
          // 否则的话再往上一层做匹配
          parentData = parentData.parent;
          index++;
        }
        // 没匹配到返回false
        return false;
      },
      close() {
        this.$emit("getSalesmanClose", false);
      },
      handleCurrentChange(val) {
        this.currentRow = val;
      },
      handleSizeChanges(val) {
        this.pagesizes = val;
        this.currentPages = 1;
        this.search();
      },
      handleCurrentChanges(val) {
        this.currentPages = val;
        this.search();
      },
      resets() {
        this.currentPages = 1;
        this.wx_department_id = ''
        this.keyword = "";
        this.search();
      },
      find() {
        this.currentPages = 1;
        this.search();
      },
      search() {
        this.loading2 = true;
        var find = {
          username: this.keyword,
          department_id: this.wx_department_id,
          // limit:this.pagesizes,
          page: this.currentPages
        };
        this.$fetchs("/api/service/admin/sellers/list?" + this.encode(find)).then(
          res => {
            if (res.data.data.length != 0) {
              (this.tableDatass = res.data.data),
              (this.totals = res.data.total);
            } else {
              this.tableDatass = [];
              this.totals = 0;
            }
            this.loading2 = false;
          }
        );
      },
      sureadds() {
        if (this.currentRow == null) {
          this.$notify.error({
            title: "提示",
            message: "请选择销售员"
          });
        } else {
          this.$emit("getSalesman", this.currentRow);
        }
      }
    }
  };
</script>

<style lang="less" scoped>
  .salesman {
    width: 100%;
    height: 100%;
    position: fixed;
    left: 0;
    top: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 100;

    .mains {
      width: 1200px;
      height: 600px;
      background: white;
      position: absolute;
      border-radius: 2px;
      top: 50%;
      left: 50%;
      transform: translateX(-50%) translateY(-50%);
      z-index: 100;

      .top {
        height: 40px;
        line-height: 40px;
        padding-left: 10px;

        >span {
          font-size: 16px;
          font-weight: bolder;
        }

        .close {
          font-size: 22px;
          float: right;
          margin: 9px;
          cursor: pointer;
        }

        .width150 {
          width: 150px;
          float: right;
          margin: 0 5px;
        }
      }

      .middle {
        height: 520px;

        .left {
          width: 200px;
          height: 100%;
          float: left;
          border: 1px solid #eaeaea;
          padding: 5px;

          .trees {
            overflow: auto;
            margin: 5px;
          }

          .trees::-webkit-scrollbar {
            display: none;
          }
        }

        .lefts {
          width: 250px;
          height: 100%;
          float: left;
          border: 1px solid #eaeaea;
          padding: 10px;

          .trees {
            overflow: auto;
            margin: 5px;
          }

          .trees::-webkit-scrollbar {
            display: none;
          }
        }

        .right {
          border: 1px solid #eaeaea;
          width: 940px;
          height: 100%;
          float: right;
          position: relative;
        }
      }

      .bottom {
        height: 40px;
        line-height: 40px;

        .sure {
          float: right;
          margin: 6px;
        }
      }

      .pagings {
        bottom: 0;
      }
    }
  }

</style>
<style lang='less'>
.el-tree-node__expand-icon + span::before {
  display: inline-block;
  height: 18px;
  width: 18px;
  vertical-align: text-bottom;
}
.el-tree-node__content {
  .el-tree-node__expand-icon + span::before {
    content: url(../../img/folder.png);
  }
}
.el-tree-node__children {
  .is-leaf + span::before {
    content: url(../../img/Paper.png);
  }
}
.el-tree-node__label {
  line-height: 20px;
}
</style>
