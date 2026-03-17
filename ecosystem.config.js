module.exports = {
  apps: [
    {
      // 项目名称
      name: 'waline-server',
      // 执行入口
      script: './src/main.js',
      // 工作路径
      cwd: './',
      // 正常日志输出路径
      out_file: './logs/waline_info.log',
      // 报错日志输出路径
      error_file: './logs/waline_err.log',
      // 日志时间格式 会在每一行日志的前面加上该格式的时间戳
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      // 合并日志文件名称
      merge_logs: true,
      // 崩溃重启服务时间间隔
      restart_delay: 1000,
      // 崩溃后重启次数
      max_restarts: 3
    }
  ]
};
