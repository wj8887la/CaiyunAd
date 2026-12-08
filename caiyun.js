// 彩云天气 · 去广告 + SVIP 解锁（Loon / QX script-response-body）
// 接口与字段来源：现行版 cyapi.cn 的公开脚本（chxm1023 caiyuntianqi.js，2024-09），重新整理实现并加固。
// 不收录（无真实功能/已失效）：
//  - features/homefeatures 推广条目注入（原作者自留推广位，与去广告相悖）
//  - satellite/nafp 请求头替换 SVIP token（他人账号 token，且已于 2024-01 过期）
//  - 旧版 biz.caiyunapp.com 接口（现行 App 已不调用）
try {
  var url = $request.url;
  var EXP = 4092599349; // 2099-09-09

  // —— 悬浮活动模块：直接清空 ——
  if (/activity\?app_name/.test(url)) {
    var h = $request.headers || {};
    var ver = h["app-version"] || h["App-Version"] || "";
    var old = !!ver && ver.localeCompare("7.20.0", undefined, { numeric: true }) < 0;
    $done({ body: old ? '{"status":"ok","activities":[{"items":[{}]}]}' : '{"status":"ok","activities":[]}' });
  }
  // —— 首页弹窗决策（cypage conditions）：保留结构、清空弹窗 ——
  else if (/cypage\/.+conditions/.test(url)) {
    $done({ body: '{"popups":[],"actions":[],"results":[]}' });
  }
  // —— 广告净化：横幅 / 入口 / 亲友卡 / 试用卡 / 聚合请求 ——
  else if (/banners|entries|friend_cards|trial_card\/info|req\?app_name=weather|conditions/.test(url)) {
    $done({ body: "{}" });
  }
  else {
    var obj = JSON.parse($response.body);
    var changed = false;

    // —— VIP 信息（user 接口，result 结构） ——
    if (/user\?app_name/.test(url) && obj.result) {
      var r = obj.result;
      r.is_vip = true;
      r.vip_type = "s";
      r.vip_expired_at = EXP;
      r.svip_expired_at = EXP;
      r.svip_given = 1;
      r.vip_take_effect = 1;
      r.svip_take_effect = 1;
      r.is_xy_vip = true;
      r.xy_vip_expire = EXP;
      r.xy_svip_expire = EXP;
      if (r.wt) {
        r.wt.vip = Object.assign({}, r.wt.vip, {
          expired_at: 0, enabled: true, svip_apple_expired_at: EXP,
          is_auto_renewal: true, svip_expired_at: EXP
        });
        r.wt.svip_given = 1;
      }
      changed = true;
    }

    // —— VIP 信息（user_detail 接口，vip_info 结构） ——
    if (/user_detail/.test(url) && obj.vip_info) {
      obj.vip_info.show_upcoming_renewal = false;
      obj.vip_info.svip = { is_auto_renewal: true, expires_time: EXP };
      changed = true;
    }

    // —— VIP 信息（vip_info 接口，顶层结构） ——
    if (/vip_info/.test(url) && obj && typeof obj === "object") {
      obj.show_upcoming_renewal = false;
      obj.svip = { is_auto_renewal: true, expires_time: EXP };
      changed = true;
    }

    // —— 全局配置：剔除降水图/地图页排版里的 AD 广告位 ——
    if (/\/v\d+\/config$/.test(url.split("?")[0])) {
      ["pic_page_card_orders", "map_page_card_orders"].forEach(function (k) {
        if (Array.isArray(obj[k])) {
          var before = obj[k].length;
          obj[k] = obj[k].filter(function (c) { return !/^AD/i.test(c.name || ""); });
          if (obj[k].length !== before) changed = true;
        }
      });
    }

    $done(changed ? { body: JSON.stringify(obj) } : {});
  }
} catch (e) {
  $done({});
}
