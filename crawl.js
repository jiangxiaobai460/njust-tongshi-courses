// ===== 南京理工大学通识选修课 爬虫脚本 =====
// 使用方法：
//   1. 把新网页地址替换下面的 PAGE_URL
//   2. 终端运行：npm install puppeteer-extra puppeteer-extra-plugin-stealth puppeteer && node crawl.js
//   3. 等待约30秒，课程数据会输出到 page_full.txt
//   4. 把 page_full.txt 发给我，我帮你更新到网页

const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

const PAGE_URL = 'https://jwc.njust.edu.cn/b1/7f/c1189a307583/page.htm';
// ↑ 更新时把上面这行替换成新网页地址

(async () => {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox','--disable-setuid-sandbox','--disable-blink-features=AutomationControlled']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.setExtraHTTPHeaders({ 'Accept-Language': 'zh-CN,zh;q=0.9' });

    console.log('正在加载页面...');
    await page.goto(PAGE_URL, { waitUntil: 'networkidle0', timeout: 60000 }).catch(() => {});
    await new Promise(r => setTimeout(r, 12000));

    const text = await page.evaluate(() => document.body.innerText);
    console.log('提取到', text.length, '字');
    require('fs').writeFileSync('page_full.txt', text, 'utf-8');
    console.log('已保存到 page_full.txt');
    await browser.close();
})();
