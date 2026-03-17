// 引入dotenv
const dotenv = require('dotenv');
// 调用config方法合并.env环境变量
dotenv.config(); 
// 引入并执行该文件
require('@waline/vercel/vanilla.js');
