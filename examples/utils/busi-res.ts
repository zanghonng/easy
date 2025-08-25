export default {
  busiSuc(data: any) {
    this.json({ code: 100, data, msg: '成功', timestamp: this.timestamp })
  },
  busiPayFail(data: any) {
    this.json({ code: 1001, data, msg: '失败', timestamp: this.timestamp })
  },
}
