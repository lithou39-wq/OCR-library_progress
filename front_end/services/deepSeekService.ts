import OpenAI from "openai";
import { BookInfo } from "../types";
import { bookService } from "./bookService";
import { utils } from "./utils"; // 导入你的工具类

export const recognizeBookInfo = async (base64Images: string[]): Promise<BookInfo> => {
  try {
    const deepseekApi = await bookService.getAPI(); 
    if (!deepseekApi) throw new Error("API Key is missing"); 

    const client = new OpenAI({
      apiKey: deepseekApi, 
      baseURL: "https://api.siliconflow.cn/v1", 
      dangerouslyAllowBrowser: true 
    });

    const messageContent: any[] = [
      { 
        type: "text", 
        text: "你是一个专业的图书管理助手。请识别图片中的图书信息，并严格以 JSON 格式返回，包含字段：title, author, publisher, price。注意：price 请只保留数字和货币符号（如 59.00元 或 ￥59.00）。不要输出任何解释性文字。" 
      }
    ];

    base64Images.forEach((base64) => {
      if (!base64) return; 
      const pureData = base64.includes(',') ? base64.split(',')[1] : base64;
      const cleanData = pureData.replace(/\s/g, ""); 
      messageContent.push({
        type: "image_url",
        image_url: { url: `data:image/jpeg;base64,${cleanData}` },
      });
    });

    const response = await client.chat.completions.create({
      model: "Pro/Qwen/Qwen2.5-VL-7B-Instruct", 
      messages: [{ role: "user", content: messageContent }],
      temperature: 0.1,
    });

    const resultText = response.choices[0]?.message?.content || "{}";
    const jsonMatch = resultText.match(/\{[\s\S]*\}/);
    let cleanedJson = jsonMatch ? jsonMatch[0] : resultText;
    cleanedJson = cleanedJson.replace(/”/g, '"').replace(/“/g, '"').replace(/，/g, ',');

    try {
      // ✅ 1. 正常解析路径
      const parsedData = JSON.parse(cleanedJson);
      return {
        ...parsedData,
        // 调用清洗函数，转为数字后再转为带两位小数的字符串（如 "59.00"）
        price: utils.formatPriceToNumber(parsedData.price),
        quantity: 1
      } as BookInfo;

    } catch (e) {
      console.log("AI 返回格式略有偏差，已通过备选方案成功提取数据");
      const extractField = (field: string) => {
        const reg = new RegExp(`"${field}"\\s*:\\s*"([^"]*)"`);
        const match = cleanedJson.match(reg);
        return match ? match[1] : "";
      };

      // ✅ 2. 保底提取路径
      const rawPrice = extractField("price");
      return {
        title: extractField("title") || "识别结果格式异常",
        author: extractField("author") || "请手动校对",
        publisher: extractField("publisher") || "",
        price: utils.formatPriceToNumber(rawPrice), 
        quantity: 1
      };
    }

  } catch (error: any) {
    console.error("识别错误详情:", error);
    return { 
      title: "识别失败", 
      author: error.message || "请检查网络或图片体积", 
      publisher: "" 
    };
  }
};