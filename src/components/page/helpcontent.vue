<template>
  <div class="helpcontent" v-bind:style="'height:'+(bodyHeight-100)+'px'">
    <el-container v-bind:style="'height:'+(bodyHeight-100)+'px'">
      <el-container>
        <el-aside width="15%" :height="bodyHeight-100">
          <el-input
            class="helpcontent_input"
            size="small"
            placeholder='请输入要搜索的内容'
            v-model="searchValue"
            @input="change"
            @blur="blur">
            <i slot="suffix" class="el-input__icon el-icon-search"
               @click="search"
            ></i>
          </el-input>
          <el-tree
            v-if="type === '1'"
            class="element"
            :data="treeData"
            :props="defaultProps"
            @node-click="handleNodeClick($event,1)"
          ></el-tree>
          <el-tree
            v-if="type === '2'"
            class="element"
            :data="treeData"
            :props="issueProps"
            @node-click="handleNodeClick($event,2)"
          ></el-tree>
          <el-tree
            v-if="type === '3'"
            class="element"
            :data="treeData"
            :props="videoProps"
            @node-click="handleNodeClick($event,3)"
          ></el-tree>
        </el-aside>
        <el-main v-bind:style="'height:'+(bodyHeight-100)+'px'">
          <!--                      <div class="title" @click="helpckick">-->
          <!--            <el-breadcrumb separator-class="el-icon-arrow-right">-->
          <!--              <el-breadcrumb-item-->
          <!--                class="cursor"-->
          <!--              >帮助中心-->
          <!--              </el-breadcrumb-item>-->
          <!--              <el-breadcrumb-item-->
          <!--                v-for="(item,index) in titleData"-->
          <!--                :key="index"-->
          <!--              >{{item}}-->
          <!--              </el-breadcrumb-item>-->
          <!--            </el-breadcrumb>-->
          <!--          </div>-->
          <div class="content_title" v-for="(item,index) in contentData" :key="index" v-if="type === '1'">
            <h3 @click="clickTitle">{{item.title}}</h3>
            <div class="content markdown-body element" ref="content" v-html="item.info">
            </div>
          </div>
          <div class="content_title" v-for="(item,index) in contentData" :key="index" v-if="type === '2'">
            <h3 @click="clickTitle">{{item.problem_title}}</h3>
            <div class="content markdown-body element" ref="content" v-html="item.info">
            </div>
          </div>
          <div class="content_title video_height" v-for="(item,index) in contentData" :key="index" v-if="type === '3'">
            <h3 @click="clickTitle">{{item.video_title}}</h3>
            <br>
            <video class="markdown-body element video" controls :src="item.video_path"></video>
          </div>
        </el-main>
      </el-container>
    </el-container>

  </div>
</template>
<script>
  import 'mavon-editor/dist/css/index.css'

  export default {
    name: '',
    data () {
      return {
        ulData: [],
        changeShow: false,
        arr: [],
        searchValue: '',
        contentData: [],
        data: [],
        id: '',
        titleData: [],
        content: {
          title: ''
        },
        treeData: [],
        defaultProps: {
          children: 'children',
          label: 'category_name'
        },
        issueProps: {
          children: 'children',
          label: 'category_name'
        },
        videoProps: {
          children: 'children',
          label: 'category_name'
        },
        type: '',
        id:''
      }
    },
    created () {
      this.id = this.$route.params.id
      this.type = this.$route.params.type
      // document.getElementById('dong').classList.remove('loader-inner')
      // document.getElementById('dong').classList.remove('ball-beat')
      this.getData()
    },
    components: {},
    computed: {
      bodyHeight () {
        return this.$store.state.bodyHeight
      },
      baseUrls () {
        return this.$store.state.baseUrls
      },
      site_id () {
        return this.$store.state.site_id
      }
    },
    beforeMount () {
    },
    mounted () {
    },
    methods: {
      helpckick () {
        this.getData()
      },
      async clickTitle (e) {
        var value = e.target.innerText
        const {data} = await this.$fetchs('api/service/help/sites/'+ this.id +'/articles?keywords=' + value)
        this.contentData = data
      },
      blur (e) {
        if (e.target._value === '') {
          this.changeShow = false
        }
      },
      async liSearch (e) {
        var value = e.srcElement.innerHTML
        const {data} = await this.$fetchs('api/service/help/articles?keywords=' + value)
        this.contentData = data
        this.ulData = []
        this.searchValue = ''
      },
      async change (e) {
        this.ulData = []
        var value = this.searchValue
        if (e === '') {
          this.changeShow = false
        }
        if (value !== '') {
          this.changeShow = true
          if (this.type === '1') {
            const {data} = await this.$fetchs('api/service/help/sites/'+ this.id +'/articles?keywords=' + value)
            this.contentData = data
            this.ulData = data
          } else if (this.type === '2') {
            const {data: content} = await this.$fetchs('api/service/help/sites/'+ this.id +'/problems?keywords=' + value)
            this.contentData = content
          } else if (this.type === '3') {
            const {data: content} = await this.$fetchs('api/service/help/sites/'+ this.id +'/videos?keywords=' + value)
            this.contentData = content
          }
        }
      },
      download: function () {
        this.axios({
          method: 'get',
          url: this.baseUrls + 'api/service/pdfDownload',
          responseType: 'blob'
        }).then(response => {
          const content = response.data
          const blob = new Blob([content])
          const fileName = 'help.pdf'
          if ('download' in document.createElement('a')) { // 非IE下载
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href) // 释放URL 对象
            document.body.removeChild(elink)
          } else { // IE10+下载
            navigator.msSaveBlob(blob, fileName)
          }
          // eslint-disable-next-line handle-callback-err
        }).catch(error => {
        })
      },
      async handleClick (row) {
        var value = row.label
        const {data} = await this.$fetchs('api/service/help/articles?keywords=' + value)
        this.contentData = data
      },
      async search () {
        this.changeShow = false
        var value = this.searchValue
        if (this.type === '1') {
          const {data} = await this.$fetchs('api/service/help/sites/'+ this.id +'/articles?keywords=' + value)
          this.contentData = data
          this.ulData = data
        } else if (this.type === '2') {
          const {data: content} = await this.$fetchs('api/service/help/sites/'+ this.id +'/problems?keywords=' + value)
          this.contentData = content
        } else if (this.type === '3') {
          const {data: content} = await this.$fetchs('api/service/help/sites/'+ this.id +'/videos?keywords=' + value)
          this.contentData = content
        }
      },
      async getData () {
        if (this.type === '1') {
          const {data} = await this.$fetchs('/api/service/help/categories?site_id='+ this.id +'&type=' + this.type)
          this.treeData = data
          var idData = ''
          var id = getId(data, idData)
        } else if (this.type === '2') {
          const {data} = await this.$fetchs('/api/service/help/categories?site_id='+ this.id +'&type=' + this.type)
          this.treeData = data
          var idData = ''
          var id = getId(data, idData)
        } else if (this.type === '3') {
          const {data} = await this.$fetchs('/api/service/help/categories?site_id='+ this.id +'&type=' + this.type)
          this.treeData = data
          var idData = ''
          var id = getId(data, idData)
        }

        function getId (data, idData) {
          // eslint-disable-next-line eqeqeq
          if (data.hasOwnProperty('children')) {
            getId(data[0], idData)
          } else {
            idData = data.id
          }
          return idData
        }
        if (this.type === '1') {
          const {data: content} = await this.$fetchs('/api/service/help/sites/'+ this.id +'/articles?category_id=' + idData)
          this.contentData = content
        } else if (this.type === '2') {
          const {data: content} = await this.$fetchs('api/service/help/sites/'+ this.id +'/problems?category_id=' + idData)
          this.contentData = content
        } else if (this.type === '3') {
          const {data: content} = await this.$fetchs('api/service/help/sites/'+ this.id +'/videos?category_id=' + idData)
          this.contentData = content
        }
      },
      async handleNodeClick (e, row) {
        if (row === 1) {
          var arr = []
          arr.push(row.category_name)
          this.titleData = [...new Set(arr)]
          const {data} = await this.$fetchs('api/service/help/sites/'+ this.id +'/articles?category_id=' + e.id)
          this.contentData = data
        } else if (row === 2) {
          var arr = []
          arr.push(row.category_name)
          this.titleData = [...new Set(arr)]
          const {data} = await this.$fetchs('api/service/help/sites/'+ this.id +'/problems?category_id=' + e.id)
          this.contentData = data
        } else if (row === 3) {
          var arr = []
          arr.push(row.category_name)
          this.titleData = [...new Set(arr)]
          const {data} = await this.$fetchs('api/service/help/sites/'+ this.id +'/videos?category_id=' + e.id)
          this.contentData = data
        }
      }
    },
    watch: {}
  }
</script>
<style>
  .element::-webkit-scrollbar {
    width: 0 !important
  }

  .element {
    -ms-overflow-style: none;
  }

  .element {
    overflow: -moz-scrollbars-none;
  }

  .helpcontent_input {
    margin-top: 20px;
    position: absolute;
    left: 50%;
    transform: translate(-50%, 0);
    width: 80%;
  }

  .title .el-breadcrumb__item:last-child .el-breadcrumb__inner {
    cursor: pointer;
  }

  .helpcontent .el-tree-node__content {
    height: 36px !important;
  }
</style>
<style scoped lang='less'>

  .title_router {
    position: absolute;
    top: 30px;
  }

  .helpcontent {
    width: 100%;
    height: 100%;
    background-color: #fff;
    font-family: "SF Pro SC", "SF Pro Display", "SF Pro Icons", "PingFang SC", "Helvetica Neue", "Helvetica", "Arial", sans-serif;
  }

  .el-container {
    /*width: 1200px;*/
    /*margin: 0 auto;*/
    height: 100%;
  }

  .box {
    width: 100px;
    margin-top: -46px;

    .top {
      text-align: center;
    }

    .left {
      float: left;
      width: 60px;
    }

    .right {
      float: right;
      width: 60px;
    }

    .bottom {
      clear: both;
      text-align: center;
    }

    .item {
      margin: 4px;
    }

    .left .el-tooltip__popper,
    .right .el-tooltip__popper {
      padding: 8px 10px;
    }
  }

  .el-header {
    background-color: #fff;
    color: #333;
    line-height: 60px;
    height: 200px;
    border-bottom: 1px solid #ccc;
    z-index: 1;
  }

  .el-aside {
    background-color: #fafafa;
    position: relative;
  }

  .el-main {
    width: 80%;
    background-color: #fff;
    color: #333;
    position: relative;
  }

  .el-main::-webkit-scrollbar {
    display: none
  }

  body > .el-container {
    margin-bottom: 40px;
  }

  .title {
    cursor: pointer;

    .title_title {
      color: #101010;
      font-size: 28px;
      font-family: "SourceHanSansSC-regular";
    }

    .title_bottom {
      margin-top: -33px;
      font-size: 13px;
      font-family: "SourceHanSansSC-regular";
      color: #737373;
      text-decoration: underline;
    }
  }

  .search {
    float: right;
    margin-top: -46px;
    margin-right: 120px;
  }

  .el-tree {
    width: 95%;
    margin-left: 10px;
    margin-top: 90px;
    background-color: #fafafa;
    box-sizing: border-box;
    direction: ltr;
    text-align: left;
    font-size: 17px;
    line-height: 1.47059;
    font-weight: 400;
    color: #333333;
    overflow-y: scroll;
  }

  .content_title {
    margin-left: 10px;
    background-color: #fff;
  }

  .content_title {
    text-align: center;

    h3 {
      margin: 40px auto;
      color: #333;
      font-size: 40px;
      line-height: 1.1;
      font-weight: 600;
      letter-spacing: 0em;
      display: inline-block;
    }

    h3:hover {
      cursor: pointer;
    }

    .content {
      width: 70%;
      margin: 17px auto;
      box-sizing: inherit;
      direction: ltr;
      text-align: left;
      font-size: 17px;
      line-height: 1.47059;
      font-weight: 400;
      color: #333333;
      overflow: scroll;
    }
  }

  .el-tabs {
    position: absolute;
    top: 0;
    right: 255px;
  }

  .el-breadcrumb__inner {
    cursor: pointer;
  }

  .down {
    float: right;
    cursor: pointer;

    i {
      font-size: 28px;
      margin-top: 26px;
      margin-left: 10px;
    }
  }

  .search {
    .search_ul {
      position: absolute;
      top: 75px;
      width: 300px;
      z-index: 99999999999;
      list-style: none;
      text-align: left;
      background-color: #fff;

      li {
        height: 30px;
        background-color: #fff;
        line-height: 30px;
        padding-left: 20px;
        border-radius: 2px;
      }

      li:hover {
        background-color: #86C1FF;
        cursor: pointer;
      }
    }
  }

  video {
    width: 55%;
    height: 490px;
  }

  video:last-child {
    margin-bottom: 400px;
  }
</style>
