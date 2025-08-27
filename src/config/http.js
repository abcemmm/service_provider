import axios from "axios";
import store from "../store/store.js";
import md5 from "js-md5";
// import {type} from './type'
import { MessageBox, Alert } from "element-ui";
axios.defaults.timeout = 30000;
var href = window.location.href.split(".shenhexin.com");
//获取网络时间
function getServerTime(){
    let xmlHttp;
    try {
        //FF, Opera, Safari, Chrome
        xmlHttp = new XMLHttpRequest();
    }
    catch (err1) {
        //IE
        try {
            xmlHttp = new ActiveXObject('Msxml2.XMLHTTP');
        }
        catch (err2) {
            try {
                xmlHttp = new ActiveXObject('Microsoft.XMLHTTP');
            }
            catch (err3) {
                //AJAX not supported, use CPU time.
                alert("AJAX not supported");
            }
        }
    }
    xmlHttp.open('HEAD',window.location.href.toString(),false);
    xmlHttp.setRequestHeader("Content-Type", "text/html");
    xmlHttp.setRequestHeader("If-Modified-Since", "0");
    xmlHttp.setRequestHeader("Cache-Control","no-cache");
    xmlHttp.send('');
    return new Date(xmlHttp.getResponseHeader("Date"));
}

// console.log(getServerTime())
// console.log(getServerTime().getTime())

//http request 拦截器
axios.interceptors.request.use(
  (config) => {
    const token = sessionStorage.token;
    const tokens = sessionStorage.tokens;
    const tokenss = sessionStorage.tokenss;
    const baseUrl = store.state.baseUrl;
    const baseUrlss = store.state.baseUrlss;
    config.headers["Content-Type"] = "application/x-www-form-urlencoded";
    const baseURL = config.baseURL;
    if (tokens) {
      if (config.url.indexOf("api/wechat/approvalConfiguration") == 0) {
        config.headers["Authorization"] = "Bearer " + tokenss;
      } else if (config.url.indexOf("api/wechat/approval") == 0) {
        config.headers["Authorization"] = "Bearer " + tokenss;
      } else {
        if (baseURL == baseUrl) {
          config.headers["Authorization"] = "Bearer " + token;
        } else if (baseURL == baseUrlss) {
          var username = "shenhexin";
          var password = "BJSHX2008";
          // var timestamp = Math.round(new Date().getTime() / 1000).toString();
          // var timestamp = getServerTime().getTime() / 1000;
          // var tokensss = md5(username + password + timestamp + password + username);
          // config.headers["Authorization"] = "Bearer " + tokensss + "/" + timestamp;
          config.headers["Authorization"] = "Bearer " + localStorage.govertoken;
        } else {
          config.headers["Authorization"] = "Bearer " + tokens;
        }
      }
    }
    config.data = config.data;
    return config;
  },
  (error) => {
    return Promise.reject(err);
  }
);

//http response 拦截器
axios.interceptors.response.use(
  (response) => {
    if (response.data.errCode == 2) {
      router.push({
        path: "/login",
        querry: { redirect: router.currentRoute.fullPath }, //从哪个页面跳转
      });
    }
    if (response.data.resultCode == "5000") {
      sessionStorage.clear();
      MessageBox.alert("您的账号已在其他地方登陆，请重新登陆", "提示", {
        confirmButtonText: "确定",
        callback: (action) => {
          window.location.reload();
        },
      });
    } else if (response.data.resultCode == "1004") {
      sessionStorage.clear();
      MessageBox.alert("账号登录失效，请重新登陆", "提示", {
        confirmButtonText: "确定",
        callback: (action) => {
          window.location.reload();
        },
      });
    }
    if (response.data.extra == null) {
    } else if (response.data.extra.type == 1) {
      // type()
    } else {
    }
    return response;
  },
  (error) => {
    if (error && error.response) {
      switch (error.response.status) {
        case 400:
          error.message = "请求错误";
          alert("请求错误");
          break;

        case 401:
          error.message = "未授权，请登录";
          alert("未授权，请登录");
          sessionStorage.clear();
          window.location.reload();
          break;

        case 402:
          error.message = "拒绝访问";
          MessageBox.alert("拒绝访问,请联系管理员");
          break;
          
        case 403:
          error.message = "拒绝访问";
          alert("拒绝访问");
          break;

        case 404:
          error.message = `请求地址出错: ${error.response.config.url}`;
          alert("请求地址出错");
          break;

        case 408:
          error.message = "请求超时";
          alert("请求超时");
          break;

        case 422:
          error.message = "请求超时";
          var text = "";
          for (var key in error.response.data.errors) {
            text += error.response.data.errors[key] + " ";
          }
          MessageBox.alert(text);
          break;

        case 500:
          error.message = "服务器内部错误";
          alert("服务器内部错误");
          break;

        case 501:
          error.message = "服务未实现";
          alert("服务未实现");
          break;

        case 502:
          error.message = "网关错误";
          alert("网关错误");
          break;

        case 503:
          error.message = "服务不可用";
          alert("服务不可用");
          break;

        case 504:
          error.message = "网关超时";
          alert("网关超时");
          break;

        case 505:
          error.message = "HTTP版本不受支持";
          alert("HTTP版本不受支持");
          break;

        default:
      }
    }
    return Promise.reject(error);
  }
);

/**
 * 封装get方法
 * @param url
 * @param data
 * @returns {Promise}
 */

export function fetch(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrl;
    axios
      .get(url, data)
      .then((res) => {
        resolve(res.data);
      })
      .catch((err) => {
        reject(err);
      });
  });
}

/**
 * 封装post请求
 * @param url
 * @param data
 * @returns {Promise}
 */

export function post(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrl;
    axios.post(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

/**
 * 封装patch请求
 * @param url
 * @param data
 * @returns {Promise}
 */

export function patch(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrl;
    axios.patch(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

/**
 * 封装put请求
 * @param url
 * @param data
 * @returns {Promise}
 */

export function put(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrl;
    axios.put(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

/**
 * 封装delete请求
 * @param url
 * @param data
 * @returns {Promise}
 */

export function del(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrl;
    axios.delete(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

/**
 * 封装post请求
 * @param url
 * @param data
 * @returns {Promise}
 */

export function posts(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrls;
    axios.post(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

/**
 * 封装get方法
 * @param url
 * @param data
 * @returns {Promise}
 */

export function fetchs(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrls;
    axios
      .get(url, data)
      .then((res) => {
        resolve(res.data);
      })
      .catch((err) => {
        reject(err);
      });
  });
}

/**
 * 封装get方法
 * @param url
 * @param data
 * @returns {Promise}
 */

export function fetchss(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrlss;
    axios
      .get(url, data)
      .then((res) => {
        resolve(res.data);
      })
      .catch((err) => {
        reject(err);
      });
  });
}

/**
 * 封装delete请求
 * @param url
 * @param data
 * @returns {Promise}
 */

export function dels(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrls;
    axios.delete(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

/**
 * 封装patch请求
 * @param url
 * @param data
 * @returns {Promise}
 */

export function patchs(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrls;
    axios.patch(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

/**
 * 封装put请求
 * @param url
 * @param data
 * @returns {Promise}
 */

export function puts(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrls;
    axios.put(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

/**
 * 封装post请求
 * @param url
 * @param data
 * @returns {Promise}
 */

export function postss(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrlss;
    axios.post(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

/**
 * 封装post请求 物流信息
 * @param url
 * @param data
 * @returns {Promise}
 */

export function postsss(url, data) {
  return new Promise((resolve, reject) => {
    axios.defaults.baseURL = store.state.baseUrlsss;
    axios.post(url, data).then(
      (res) => {
        resolve(res.data);
      },
      (err) => {
        reject(err);
      }
    );
  });
}

