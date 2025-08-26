/*
 * @Description: 请输入....
 * @Author: Gavin
 * @Date: 2022-01-11 15:24:49
 * @LastEditTime: 2022-06-21 18:34:34
 * @LastEditors: Gavin
 */
const test = [
  ["000016", "佐助", "技术部"]
  , ["000022", "赵云", "技术部"]
  , ["000019", "金角大王", "技术部"]
  , ["000021", "行者孙", "技术部"]
  , ["000004", "杨幂", "技术部"]
  , ["000023", "金克丝", "技术部"]
  , ["000017", "白骨精", "技术部"]
  , ["000024", "蔚", "技术部"]
  , ["000002", "柯镇恶", "技术部"]
  , ["000008", "欧阳锋", "技术部"]
  , ["000009", "周楠", "技术部"]
  , ["000015", "卢本伟", "技术部"]
  , ["000013", "鸣人", "技术部"]
  , ["000003", "黄药师", "技术部"]
  , ["000010", "艾薇儿", "技术部"]
  , ["000011", "贾斯丁比伯", "技术部"]
  , ["000020", "银角大王", "技术部"]
  , ["000001", "周芷若", "技术部"]
  , ["000005", "张无忌", "技术部"]

  ,
    ["000052", "边倩", "销售部"],
    ["000053", "卞杰", "市场部"],
    ["000054", "卜婷", "财务部"],
    ["000055", "步超", "人力资源部"],
    ["000056", "岑娟", "行政部"],
    ["000057", "常鹏", "生产部"],
    ["000058", "车莉", "研发部"],
    ["000059", "成浩", "客服部"],
    ["000060", "池艳", "质量部"],
    ["000061", "迟宇", "技术部"],
    ["000062", "充敏", "销售部"],
    ["000063", "褚锋", "市场部"],
    ["000064", "崔静", "财务部"],
    ["000065", "戴平", "人力资源部"],
    ["000066", "狄丽", "行政部"],
    ["000067", "段刚", "生产部"],
    ["000068", "樊娜", "研发部"],
    ["000069", "范健", "客服部"],
    ["000070", "方颖", "质量部"],
    ["000071", "房明", "技术部"],
    ["000072", "费慧", "销售部"],
    ["000073", "符亮", "市场部"],
    ["000074", "傅琳", "财务部"],
    ["000075", "甘涛", "人力资源部"],
    ["000076", "葛雪", "行政部"],
    ["000077", "耿斌", "生产部"],
    ["000078", "龚怡", "研发部"],
    ["000079", "巩飞", "客服部"],
    ["000080", "古洁", "质量部"],
    ["000081", "关达", "技术部"],
    ["000082", "官梅", "销售部"],
    ["000083", "管林", "市场部"],
    ["000084", "国莹", "财务部"],
    ["000085", "海阳", "人力资源部"],
    ["000086", "郝丹", "行政部"],
    ["000087", "贺辉", "生产部"],
    ["000088", "洪萍", "研发部"],
    ["000089", "侯龙", "客服部"],
    ["000090", "华兰", "质量部"],
    ["000091", "霍鑫", "技术部"],
    ["000092", "姬琴", "销售部"],
    ["000093", "吉勇", "市场部"],
    ["000094", "纪淑", "财务部"],
    ["000095", "季磊", "人力资源部"],
    ["000096", "贾珍", "行政部"],
    ["000097", "简军", "生产部"],
    ["000098", "江珠", "研发部"],
    ["000099", "姜波", "客服部"],
    ["000100", "焦翠", "质量部"]
]

function randomsort(a, b) {
  return Math.random() > .5 ? -1 : 1;
  //用Math.random()函数生成0~1之间的随机数与0.5比较，返回-1或1
}



const user = test.sort(randomsort)
/**
 * 卡片公司名称标识
 */
const COMPANY = "业聚";
/**
 * 奖品设置
 * type: 唯一标识，0是默认特别奖的占位符，其它奖品不可使用
 * count: 奖品数量
 * title: 奖品描述
 * text: 奖品标题
 * img: 图片地址
 * ROTATE_TIME:转的球速度越大越慢
 * circle:旋转圈数最好8*x倍数
 * enter: //抽奖进行时音乐
 * awards: //颁奖音乐
 */
const prizes = [
  {
    type: 0,
    count: 1000,
    title: "抽奖结束",
    text: "需要重新抽奖请配置后重置"
  },
  {
    type: 1,
    count: 100, // 设置一个较大的数量，支持多次抽奖
    text: "奖品",
    title: "精美礼品",
    img: "./img/huawei.png",
    enter: "other-lottery",//抽奖进行时音乐
    awards: "other-BJ-BGM",//颁奖音乐
    ROTATE_TIME: 15000,
    circle: 8 * 4
  }
];
let luckyData = JSON.parse(localStorage.getItem("luckyData")) || {};

let leftUsers = JSON.parse(localStorage.getItem("leftUsers")) || user;

let awardList = JSON.parse(localStorage.getItem("awardList")) || {}


//不能说的秘密
const excludeUser = [["000005", "张无忌", "技术部"]]
/**
 * @description: 不能说的秘密
 * @param {*} nowItem 当前奖品
 * @param {*} basicData 当前奖池人员
 * @return {*}
 * @Date: 2022-01-13 15:13:31
 */
function setSecret(nowItem, basicData) {
  // 简化逻辑，不再区分奖品类型
  const excludeId = excludeUser.map(item => item[0])
  basicData.leftUsers = basicData.leftUsers.filter(human => !excludeId.includes(human[0]))
}
//颜色
const rgba = "0,0,0"
//透明度
const opacity = () => 0.3 || Math.random() * 0.7 + 0.25
//气氛组卡片
const atmosphereGroupCard = () => `rgba(${rgba},${opacity()})`
//背景色
const background = "url(https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fimg.zcool.cn%2Fcommunity%2F01ef5e59c878d5a8012053f8c53ab7.jpg%401280w_1l_2o_100sh.jpg&refer=http%3A%2F%2Fimg.zcool.cn&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=jpeg?sec=1645253836&t=e6413ccc6469632cf5476f5f6067e13b)"
//背景动态壁纸模式 不用时可以设置为null或者注释
// const bgVideo="//game.gtimg.cn/images/lol/act/a20220121lunarpass/bg.mp4"
const width = window.innerWidth * .75
const height = window.innerWidth * .75 * .75
/**
 * 一次抽取的奖品个数与prizes对应
 */
const EACH_COUNT = [10, 10]; // 每次抽10个奖品

/**
 * 每次抽奖的奖品组合配置
 * 可以自定义每次抽奖的具体奖品
 */
const lotteryRounds = [
  {
    round: 1,
    name: "第一轮抽奖",
    prizes: [
      { name: "华为手机", count: 1, img: "./img/huawei.png" },
      { name: "小米平板", count: 2, img: "./img/ipad.jpg" },
      { name: "小米手环", count: 3, img: "./img/kindle.jpg" },
      { name: "无线鼠标", count: 4, img: "./img/edifier.jpg" }
    ]
  },
  {
    round: 2,
    name: "第二轮抽奖", 
    prizes: [
      { name: "MacBook Pro", count: 2, img: "./img/mbp.jpg" },
      { name: "iPad", count: 3, img: "./img/ipad.jpg" },
      { name: "蓝牙耳机", count: 5, img: "./img/edifier.jpg" }
    ]
  },
  {
    round: 3,
    name: "第三轮抽奖",
    prizes: [
      { name: "华为手机", count: 3, img: "./img/huawei.png" },
      { name: "小米平板", count: 4, img: "./img/ipad.jpg" },
      { name: "机械键盘", count: 3, img: "./img/edifier.jpg" }
    ]
  }
  // 可以继续添加更多轮次
];

export default { EACH_COUNT, prizes, COMPANY, user, luckyData, leftUsers, awardList, excludeUser, atmosphereGroupCard, background, setSecret, width, height, bgVideo, lotteryRounds }