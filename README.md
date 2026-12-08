# 彩云天气 · 去广告 + SVIP 解锁（Loon / Quantumult X）

去广告、弹窗、亲友卡和悬浮推广，解锁 SVIP。

## 功能说明

- 广告净化直接生效：横幅、入口、亲友卡、试用卡、悬浮活动全清，另屏蔽统计上传域名
- 「会员」解锁本地校验，SVIP 身份和权益直接生效，不用填任何东西
- 只保留现行版真实接口，以下内容未收录：
  - 旧版 biz.caiyunapp.com 接口（现行 App 已不调用）
  - 卫星图/48 小时预报的请求头 token 替换（原公开脚本内置的是他人账号 token，且已于 2024-01 过期，不是真功能）
  - features 推广条目注入（原作者自留推广位，与去广告相悖）
- 说明：解锁的是客户端校验的会员功能；个别需要服务器二次校验的权益不保证

适配彩云天气 iOS 现行版本（cyapi 接口）。

## 地址

插件地址（Loon）：
https://cdn.jsdelivr.net/gh/wj8887la/CaiyunAd@main/caiyun.lpx

重写地址（Quantumult X）：
https://cdn.jsdelivr.net/gh/wj8887la/CaiyunAd@main/caiyun.quanx.conf

脚本没内置会员账号
请自行解决下载后 24 小时内删除

## 致谢

接口与字段逻辑整理自 chxm1023 的公开脚本 caiyuntianqi.js（2024-09），统计域名规则来源 @苍井灰灰；重新实现并加固了空值防护。

免费分享，禁止商用售卖。
