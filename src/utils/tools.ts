/**
 * @description: 获取随机数
 * @return {string} 36进制的随机数小数点后的所有字符
 */
export const getRandom = () => {
    return Math.random().toString(36).slice(2);
};