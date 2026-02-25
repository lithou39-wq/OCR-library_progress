//工具栏

//将 AI 返回的杂乱价格字符串转换为纯数字
export const utils = {
   formatPriceToNumber: (priceStr: string)=> {
    if (!priceStr) return 0;
      // [^0-9.] 表示匹配除了数字和小数点以外的所有字符，并将其替换为空
      const cleaned = priceStr.replace(/[^0-9.]/g, '');

      // 2. 转换为浮点数
      const price = parseFloat(cleaned);

      // 3. 处理转换失败的情况（比如 AI 没识别到价格返回了空）
      return isNaN(price) ? 0 : price;
    }
}