Component({
  data: {
    selected: 0,
    list: [
      {
        pagePath: "/pages/home/home",
        iconPath: "/static/icons/nav-home-new.svg",
        selectedIconPath: "/static/icons/nav-home-new.svg",
        text: "首页"
      },
      {
        pagePath: "/pages/growth/growth",
        iconPath: "/static/icons/nav-record-new.svg",
        selectedIconPath: "/static/icons/nav-record-new.svg",
        text: "记录"
      },
      {
        pagePath: "/pages/plan/plan",
        iconPath: "/static/icons/nav-list-new.svg",
        selectedIconPath: "/static/icons/nav-list-new.svg",
        text: "计划"
      },
      {
        pagePath: "/pages/user/user",
        iconPath: "/static/icons/nav-user-new.svg",
        selectedIconPath: "/static/icons/nav-user-new.svg",
        text: "我的"
      }
    ]
  },
  methods: {
    switchTab(e) {
      const data = e.currentTarget.dataset
      const url = data.path
      
      // 注意：switchTab 只能跳转到 tab 页面
      wx.switchTab({
        url
      })
      
      // 更新 selected 状态
      // this.setData({
      //   selected: data.index
      // })
    },
    // 提供给外部调用的方法，用于更新 selected
    updateSelected(index) {
      this.setData({
        selected: index
      })
    }
  }
})