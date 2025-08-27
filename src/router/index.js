// import Vue from 'vue';
import Router from 'vue-router';

// Vue.use(Router);

export default new Router({
    routes: [{
            path: '/manage',
            component: resolve => require(['../components/page/manage.vue'], resolve),
            children: [{
                    path: '/',
                    component: resolve => require(['../components/page/workbench/index.vue'], resolve),
                },
                {
                    path: '/workbench',
                    component: resolve => require(['../components/page/workbench/index.vue'], resolve),
                },
				{
				    path: '/jwgoodlist',
				    component: resolve => require(['../components/page/military-net/newProduct/goodsListApprove.vue'], resolve)
				},
                {
                    path: '/PushProducts',
                    component: resolve => require(['../components/page/good/PushProducts/index.vue'], resolve),
                },
				{
					path: '/report',
					component: resolve => require(['../components/page/military-net/report-module'], resolve),
				},
				{
					path: '/jwshoplist',
					component: resolve => require(['../components/page/military-net/commodit-quotation'], resolve),
				},
				{
					path: '/jwshopapprovallist',
					component: resolve => require(['../components/page/military-net/commodity-approval'], resolve),
				},
				{
					path: '/newproduct',
					component: resolve => require(['../components/page/military-net/newProduct'], resolve),
				},
                {
					path: '/optionalGoods',
					component: resolve => require(['../components/page/military-net/optionalGoods'], resolve),
				},
                // 集采商品池
                {
					path: '/commoditypool',
					component: resolve => require(['../components/page/military-net/commoditypool'], resolve),
				},
                {
					path: '/shopdetail',
					component: resolve => require(['../components/page/military-net/commoditypool/shopdetail.vue'], resolve),
				},
                {
					path: '/buy',
					component: resolve => require(['../components/page/military-net/commoditypool/buy.vue'], resolve),
				},
                {
					path: '/myProcurement',
					component: resolve => require(['../components/page/military-net/commoditypool/myProcurement.vue'], resolve),
				},
                {
					path: '/movingGoods',
					component: resolve => require(['../components/page/military-net/commoditypool/movingGoods.vue'], resolve),
				},
				{
					path: '/invoicing',
					component: resolve => require(['../components/page/military-net/applyInvoicing'], resolve),
				},
                {
                    path: '/receipt',
                    component: resolve => require(['../components/page/finance/receipt.vue'], resolve),
                    name: 'receipt'
                },
                {
                    path: '/receipts',
                    component: resolve => require(['../components/page/finance/receipts.vue'], resolve),
                    name: 'receipts'
                },
                {
                    path: '/payment',
                    component: resolve => require(['../components/page/finance/payment.vue'], resolve),
                    name: 'payment'
                },
                {
                    path: '/invoiceList',
                    component: resolve => require(['../components/page/finance/invoiceList.vue'], resolve),
                    name: 'invoiceList'
                },
                {
                    path: '/applicationForm',
                    component: resolve => require(['../components/page/finance/applicationForm.vue'], resolve),
                    name: 'applicationForm'
                },
                {
                    path: '/drawBills/:id',
                    component: resolve => require(['../components/page/finance/drawBills.vue'], resolve),
                    name: 'drawBills'
                },
                {
                    path: '/receivable',
                    component: resolve => require(['../components/page/finance/receivable.vue'], resolve),
                    name: 'receivable'
                },
                {
                    path: '/requestAapproval',
                    component: resolve => require(['../components/page/finance/requestAapproval.vue'], resolve),
                    name: 'requestAapproval'
                },
                {
                    path: '/creatorder',
                    component: resolve => require(['../components/page/order/creatorder.vue'], resolve),
                },
                {
                    path: '/orderdetail/:id',
                    component: resolve => require(['../components/page/order/orderdetail.vue'], resolve),
                },
                {
                    path: '/orderdetails/:id',
                    component: resolve => require(['../components/page/order/orderdetails.vue'], resolve),
                },
                {
                    path: '/orderdetailss/:id',
                    component: resolve => require(['../components/page/order/orderdetailss.vue'], resolve),
                },
                {
                    path: '/delivery/:id',
                    component: resolve => require(['../components/page/order/delivery.vue'], resolve),
                },
                {
                    path: '/statisticaltable',
                    component: resolve => require(['../components/page/order/statisticaltable.vue'], resolve),
                    name: 'statisticaltable'
                },
                {
                    path: '/abolish',
                    component: resolve => require(['../components/page/order/abolish.vue'], resolve),
                    name: 'abolish'
                },
                {
                    path: '/confirmReceipt',
                    component: resolve => require(['../components/page/order/confirmReceipt.vue'], resolve),
                    name: 'confirmReceipt'
                },
                {
                    path: '/ddhz',
                    component: resolve => require(['../components/page/order/ddhz.vue'], resolve),
                    name: 'ddhz'
                },
                {
                    path: '/tablecompany',
                    component: resolve => require(['../components/page/order/tablecompany.vue'], resolve),
                    name: 'tablecompany'
                },
                {
                    path: '/productHt',
                    component: resolve => require(['../components/page/order/productHt.vue'], resolve),
                    name: 'productHt'
                },
                {
                    path: '/draftlist',
                    component: resolve => require(['../components/page/order/draftlist.vue'], resolve),
                    name: 'draftlist'
                },
                {
                    path: '/recycle',
                    component: resolve => require(['../components/page/order/recycle.vue'], resolve),
                    name: 'recycle'
                },
                {
                    path: '/receiptForm/:id',
                    component: resolve => require(['../components/page/order/receiptForm.vue'], resolve),
                    name: 'receiptForm'
                },
                {
                    path: '/purchaseForm/:id/:cid',
                    component: resolve => require(['../components/page/order/purchaseForm.vue'], resolve),
                    name: 'purchaseForm'
                },
                {
                    path: '/jwhetong/:id',
                    component: resolve => require(['../components/page/order/jwhetong.vue'], resolve),
                    name: 'jwhetong'
                },
                {
                    path: '/receiptDetails/:details_id',
                    component: resolve => require(['../components/page/finance/receiptDetails.vue'], resolve),
                },
                {
                    path: '/startinvoice/:order_checking_id/:type/:invoice_check_id',
                    component: resolve => require(['../components/page/finance/startinvoice.vue'], resolve),
                },
                {
                    path: '/startinvoicess/:order_id/:checking_num',
                    component: resolve => require(['../components/page/finance/startinvoicess.vue'], resolve),
                },
                {
                    path: '/startinvoices/:order_id/:customer_id',
                    component: resolve => require(['../components/page/finance/startinvoices.vue'], resolve),
                },
                {
                    path: '/collectionRecord/:order_checking_id',
                    component: resolve => require(['../components/page/finance/collectionRecord.vue'], resolve),
                },
                {
                    path: '/payDetails/:order_checking_id',
                    component: resolve => require(['../components/page/finance/payDetails.vue'], resolve),
                },
                {
                    path: '/invoiceDetails/:invoice_id',
                    component: resolve => require(['../components/page/finance/invoiceDetails.vue'], resolve),
                },
                {
                    path: '/createnquiry',
                    component: resolve => require(['../components/page/enquiry/createnquiry.vue'], resolve),
                },
                {
                    path: '/enquirylist',
                    component: resolve => require(['../components/page/enquiry/enquirylist.vue'], resolve),
                },
                {
                    path: '/username',
                    component: resolve => require(['../components/page/username/username.vue'], resolve),
                },
                {
                    path: '/customer',
                    component: resolve => require(['../components/page/customer/customer.vue'], resolve),
                },
                {
                    path: '/customerList',
                    component: resolve => require(['../components/page/customerList/customerList.vue'], resolve),
                },
                {
                    path: '/browseCustomer',
                    component: resolve => require(['../components/page/browseCustomer/browseCustomer.vue'], resolve),
                    children:[{
                        path:'/browseCustomer/browseInfor',
                        component: resolve => require(['../components/page/browseCustomer/browseInfor.vue'], resolve),
                    },{
                        path:'/browseCustomer/browseContact',
                        component: resolve => require(['../components/page/browseCustomer/browseContact.vue'], resolve),
                    },{
                        path:'/browseCustomer/browseDetails',
                        component: resolve => require(['../components/page/browseCustomer/browseDetails.vue'], resolve),
                    },
                ]
                },
                {
                    path: '/message',
                    component: resolve => require(['../components/page/workbench/message.vue'], resolve),
                },
                {
                    path: '/offerList',
                    component: resolve => require(['../components/page/offerList/index.vue'], resolve),
                },
                {
                    path: '/offerNew',
                    component: resolve => require(['../components/page/offerList/offerNew.vue'], resolve),
                },
                {
                    path: '/offerInfo/:id',
                    component: resolve => require(['../components/page/offerList/offerInfo.vue'], resolve),
                },
                {
                    path: '/offerDetail/:id/:type',
                    component: resolve => require(['../components/page/offerList/offerDetail.vue'], resolve),
                },
                {
                    path: '/goodlist',
                    component: resolve => require(['../components/page/good/index.vue'], resolve),
                    name:'goodlist'
                },
                {
                    path: '/checkGoods/:id/:type?',
                    component: resolve => require(['../components/page/good/checkGoods/index.vue'], resolve),
                    children: [{
                            path: '/',
                            component: resolve => require(['../components/page/good/checkGoods/checkInfor.vue'], resolve),
                        }, {
                            path: '/checkInfor/:id/:type?',
                            component: resolve => require(['../components/page/good/checkGoods/checkInfor.vue'], resolve),
                            name: 'checkInfor',
                        }, {
                            path: '/checkPic/:id/:type?',
                            component: resolve => require(['../components/page/good/checkGoods/checkPic.vue'], resolve),
                            name: 'checkPic',
                        }, {
                            path: '/checkAttribute/:id/:type?',
                            name: 'checkAttribute',
                            component: resolve => require(['../components/page/good/checkGoods/checkAttribute.vue'], resolve),
                        }, {
                            path: '/checkSKU/:id/:type?',
                            name: 'checkSKU',
                            component: resolve => require(['../components/page/good/checkGoods/checkSKU.vue'], resolve),
                        }, {
                            path: '/checkGover/:id/:type?',
                            name: 'checkGover',
                            component: resolve => require(['../components/page/good/checkGoods/checkGover.vue'], resolve),
                        }
                    ]
                },
                {
                    path: '/recordSigning',
                    component: resolve => require(['../components/page/signing/recordSigning.vue'], resolve),
                    name: 'recordSigning'
                },
                {
                    path: '/signingProgress',
                    component: resolve => require(['../components/page/signing/signingProgress.vue'], resolve),
                    name: 'signingProgress'
                },
                {
                    path: '/government',
                    component: resolve => require(['../components/page/good/government/index.vue'], resolve),
                    name: 'government'
                },
                {
                    path: '/PurchaseOrder',
                    component: resolve => require(['../components/page/PurchaseOrder/index.vue'], resolve),
                },
                {
                    path: '/PurchaseOrderDetail/:id',
                    component: resolve => require(['../components/page/PurchaseOrder/detail.vue'], resolve),
                    name: 'PurchaseOrderDetail'
                }
            ]
        },

        {
            path: '/',
            redirect: '/login'
        },
        {
            path: '/login',
            component: resolve => require(['../components/page/Logins.vue'], resolve)
        },
        {
            path: '/helpcontent/:id/:type',
            component: resolve => require(['../components/page/helpcontent.vue'], resolve)
        },
		{
		    path: '/newProduct',
		    component: resolve => require(['../components/page/military-net/newProduct'], resolve)
		},
        // 移动端报备
		{
		    path: '/reportmobile',
		    component: resolve => require(['../components/page/military-net/report-Mobile'], resolve),
		},
        // 密码重置
		{
		    path: '/passwordReset',
		    component: resolve => require(['../components/page/passwordReset'], resolve),
		}
		
		
		
    ]
})