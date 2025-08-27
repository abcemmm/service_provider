import Vue from 'vue'
import Vuex from 'vuex'

// Vue.use(Vuex)

var state = {
  workflag: [1, 0, 0, 0, 0, 0, 0, 0, 0],
  is_isolation: 0,
  serviceFlag: false,
  username: '',
  bodyWidth: 0,
  bodyHeight: 0,
  message: 0,
  baseUrl: process.env.VUE_APP_API_URL,
  baseUrls: process.env.VUE_APP_API_URLS,
  baseUrlss: process.env.VUE_APP_API_URLSS,
  baseUrlsss: process.env.VUE_APP_API_URLSSS,
  baseUrlpda: process.env.VUE_APP_API_URLPDA,
  publickey: 'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDeomHpxduiDPOlfs/FRv6Gi/d7ZnLWCfyS6eEf3ZVDO/1ibfRhb8ux2i+iIzk/erkUk7K0y5z7ttw+U2jWDdaj59z3AvZWWKUjxp34DYZ1bMYGwzrhFSIfUEeJIc2iKV0MdBzDp/H9cXT+B9mgfsbVYcmS8bgqkzo35FleZfqjxQIDAQAB',
  checkOrder: {
    currentPage: 1,
    pagesize: 20,
    value: '',
    add_time: '',
    edit_time: '',
    value0: '',
    value1: '',
    values: '',
    customer: '',
    statusvalue: '',
    remark: '',
    departvalue: '',
    card: '',
    old_card: '',
    client: '',
    date1: '',
    date2: '',
    is_open_gover_category: '',
    pattern: '',
    type: ''
  },
  tobeInvoiced: {
    name: "",
    number: "",
    rise: "",
    applicant: "",
    accountCounter: "",
    salesman: "",
    invoiceType: "",
    amount: "",
    cancel_status: ''
  },
  historicalRecord: {
    accountNumber: "",
    rise: '',
    code: '',
    invoiceNumber: '',
    amount: "",
    invoiceType: "",
    invoiceValue: '',
    cancel_status: '',
    pattern: 'gp',
    name: '',
    customer_id: ''
  },
  salesReconciliation: {
    timeType: "",
    date: "",
    department: "",
    orderRemarks: "",
    statementRemarks: "",
    keyword: '',
    customerId: '',
    customerNum: '',
    customers: '',
    start: '',
    is_checked: false,
    is_open_group: 0,
    admin_order_num: '',
  },
  salesOrders: {
    ruleForm: {
      mode: 'cp',
      company: '',
      type: 1,
      date: parseInt(new Date().getTime() + 3600 * 1000 * 24),
      customer: '',
      department: '',
      linkman: '',
      tel: '',
      pay1: '',
      pay2: '',
      address: '',
      textarea: '',
      checked: false,
      payment_type: '',
      seller: '',
      is_pay: false,
      invoice_title: '',
      duty: '',
      invoice_bank_account: ''
    }
  },
  orderInfor: {
    ruleForm: {
      mode: 'cp',
      company: '',
      type: 1,
      date: parseInt(new Date().getTime() + 3600 * 1000 * 24),
      customer: '',
      department: '',
      linkman: '',
      tel: '',
      pay1: '',
      pay2: '',
      address: '',
      textarea: '',
      checked: false,
      payment_type: '',
      seller: '',
      is_pay: false,
      invoice_title: '',
      duty: '',
      invoice_bank_account: ''
    }
  },
  orderDetailInfor: {
    number: 'all',
    text: '',
    from: 'self'
  },
  isLock: '',
  orderType: '',
  orderCustomerName: '',
  orderNum: '',
  orderCustomerId: '',
  orderPattern: '',
  checkingId: '',
  checkingNum: '',
  customerName: '',
  customerNum: '',
  customerId: '',
  fCustomerId: '',
  invoiceId: '',
  flag: false,
  invoiceType: '',
  salesOrderInfor: {
    ruleForm: {
      company: '',
      type: 1,
      date: parseInt(new Date().getTime() + 3600 * 1000 * 24),
      customer: '',
      customers: '',
      department: '',
      departmentName: '',
      linkman: '',
      tel: '',
      pay1: '',
      pay2: '',
      address: '',
      textarea: '',
      checked: false,
      is_pay1: false,
      is_pay2: false,
      mode: 'cp',
      payment_type: '',
      saleman: '',
      invoice_title: '',
      duty: '',
      bank_id: ''
    }
  },
  custom: {
    name: '',
    class_type: '',
    companyId: ''
  },
  returnSection: [],
  returnEmployee: [],
  customerIds: '',
  budding_num: '',
  darkBoxflag: false,
  bread: [],
  route: [],
  pages: [],
  includePageNames: [], // 缓存页面打开的名称
  alases_show: true,
  help_show: '',
  news_count: '',
  news_list: [],
  checkInfor: {
    ruleForm: {
      status: '1',
      visibles: '1',
      selectedOption: '',
      combination: 'child',
      brand: '',
      sn: '',
      goodStatus: 'public',
      name: '',
      characteristic: '',
      company: '',
      packageMiddle: '',
      packageBig: '',
      price: '',
      purchase: '',
      middleUnit: '',
      bigUnit: '',
      recommend: '3',
      ratio: '-1',
      long: '',
      width: '',
      high: '',
      weight: '',
      packing: '',
      service: '',
      smallId: '',
      middleId: '',
      bigId: '',
      tax_rate: '',
      duty: '',
      tag: [],
      smallprice: '',
      middleprice: '',
      bigprice: '',
      smallbarcode: '',
      centerbarcode: '',
      bigbarcode: '',
      is_put: '1',
      priceRatio: '1.2',
      is_stop_produce: false,
      mkt_price: '',
      ecurl: '',
      ecurl2: '',
      ecurl3: '',
      upc:''
    }
  },
  browseDetails: {
    ruleForm: {
      customer_id: '',
      // saleman: '',
      // service: '',
      // checking: '',
      level: 3,
      rate: 100,
      order_count: 2,
      pay_type: '',
      order_remark: '',
      tally_remark: '',
      credit: '',
      billing_cycle: '',
      pay_method: '',
      checking_remark: '',
      invoice_title: '',
      invoice_remark: '',
      invoice_duty: '',
      invoice_bank: '',
      invoice_bank_account: '',
      invoice_phone: '',
      invoice_email: '',
      invoice_address: '',
      more_account: '',
      vip_shoppe: '',
      invoice_type: '',
      review_level: '',
      status: '',
      out_shoppe: '',
      invoice_cate: '纸质发票',
      invoice_content: '',
      is_vip: '',
      fixed_pay_date: '',
      payment_type: '',
      department_name: '',
      department_id: '',
      finance_company: '',
      finance_company_contact: '',
      finance_company_phone: ''
    }
  },
  customerInfor: {
    ruleForm: {
      num: '',
      allName: '',
      shortName: '',
      perNum: '',
      type: '',
      status: '',
      selectedOptions: [],
      selected: '',
      address: '',
      zip: '',
      tel: '',
      fax: '',
      web: '',
      areaList: '',
      attribute: '',
      is_open_group: '0',
      pid: ''
    }
  },
  browseInfor: {
    ruleForm: {
      num: '',
      buildDate: '',
      allName: '',
      shortName: '',
      perNum: '',
      type: '',
      status: '',
      selectedOptions: [],
      selected: '',
      address: '',
      zip: '',
      tel: '',
      fax: '',
      web: '',
      areaList: '',
      attribute: '',
      is_open_group: '0',
      pid: ''
    }
  },

  goodAttribute: {
    value: '',
    url: ''
  },


  goodId: '',
  goodName: '',
  goodSKU: '',
  goodType: '',
  goodCate: '',


  platForm: {
    platmid: '',
    alias_name: '',
    plat_code: '',
    platName: '',
    keyWord: '',
    brandName: '',
    cateId: '',
    brandId: '',
    region: 'cate',
    pagesize: 20,
    currentPage: 1,
    platType: '',
    platOpen: '',
    tag_id: '',
    platModel: '',
    level: '',
    y_brand_id: '',
    company_id: '',
    is_put: '',
    state: '',
    platFlag: false
  },
  delivery: {},
  quality_order_id:'',
  quality_good:[],
  quality_type:'',
  address:'',
  phone:'',
  receiver:''
}
const getters = {
  ticketOpening: function (state) {
    return state.bodyWidth - 540;
  }
}
const mutations = {
  add_quality_order_id(state, item) {
    state.quality_order_id = item
  },
  add_quality_good(state, item) {
    state.quality_good = item
  },
  add_quality_type(state, item) {
    state.quality_type = item
  },
  add_address(state, item) {
    state.address = item
  },
  add_phone(state, item) {
    state.phone = item
  },
  add_receiver(state, item) {
    state.receiver = item
  },
  add_workflag(state, item) {
    state.workflag = item
  },
  add_delivery(state, item) {
    state.delivery = item
  },
  change_is_isolation(state, item) {
    state.is_isolation = item
  },
  addnews_count(state, item) {
    state.news_count = item
  },
  addnews_list(state, item) {
    state.news_list = item
  },
  clearCusInfor(state, item) {
    state.customerInfor.ruleForm = item
  },
  show_serviceFlag(state, item) {
    state.serviceFlag = item
  },
  saveName(state, item) {
    state.username = item
  },
  helpShow(state, item) {
    state.help_show = item
  },
  delPage(state, index) {
    state.pages.splice(index, 1)
  },
  alases_flag(state, item) {
    state.alases_show = item
  },
  clearPages(state, item) {
    state.pages = item
  },
  addincludePageNames(state, item) {
    state.includePageNames.push(item)
  },
  addPage(state, item) {
    state.pages.push(item)
  },
  addCustomerId(state, item) {
    state.customerId = item
  },
  addCustomerName(state, item) {
    state.customerName = item
  },
  addCustomerNum(state, item) {
    state.customerNum = item
  },
  addRoute(state, item) {
    state.route.push(item)
  },
  addBread(state, item) {
    state.bread.push(item)
  },
  clearRoute(state, item) {
    state.route = item
  },
  clearBread(state, item) {
    state.bread = item
  },
  addarkBoxflag(state, item) {
    state.darkBoxflag = item
  },
  width(state, n) {
    state.bodyWidth = n;
  },
  height(state, n) {
    state.bodyHeight = n + 7;
  },
  messages(state, item) {
    state.message = item
  },
  addLock(state, item) {
    state.isLock = item
  },
  addOrderType(state, item) {
    state.orderType = item
  },
  addOrderCustomerName(state, item) {
    state.orderCustomerName = item
  },
  addOrderNum(state, item) {
    state.orderNum = item
  },
  addOrderCustomerId(state, item) {
    state.orderCustomerId = item
  },
  addOrderPattern(state, item) {
    state.orderPattern = item
  },
  addCheckingId(state, item) {
    state.checkingId = item
  },
  addCheckingNum(state, item) {
    state.checkingNum = item
  },
  addFCustomerId(state, item) {
    state.fCustomerId = item
  },
  addInvoiceId(state, item) {
    state.invoiceId = item
  },
  changeflag(state, n) {
    state.flag = n;
  },
  addInvoiceType(state, item) {
    state.invoiceType = item
  },
  addReturnSection(state, item) {
    state.returnSection = item
  },
  addCustomerIds(state, item) {
    state.customerIds = item
  },
  addReturnEmployee(state, item) {
    state.returnEmployee = item
  },
  addBudding_num(state, item) {
    state.budding_num = item
  },
  clearSalesOrderInfor(state, item) {
    state.salesOrderInfor.ruleForm = item
  },
  clearSalesOrders(state, item) {
    state.salesOrders.ruleForm = item
  },
  clearOrderInfor(state, item) {
    state.orderInfor.ruleForm = item
  },
  addGoodId(state, item) {
    state.goodId = item
  },
  addGoodName(state, item) {
    state.goodName = item
  },
  addGoodSKU(state, item) {
    state.goodSKU = item
  },
  addGoodType(state, item) {
    state.goodType = item
  },
  addGoodCate(state, item) {
    state.goodCate = item
  },
  addgridData(state,item) {
    state.gridData = item
  },
  changeshopdetail(state,item) {
    state.shopdetail = item
  }
}

export default new Vuex.Store({
  state,
  getters,
  mutations
});