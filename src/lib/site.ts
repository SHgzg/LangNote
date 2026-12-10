const name = import.meta.env.BASE_URL.split('/').filter(Boolean)[0] || 'iNote';

const descriptions: Record<string, string> = {
  iNote: '记录生活、学习与专业成长。',
  LangNote: '整理语言学习中的词汇、表达与练习。',
  project: '记录项目的设计、实现与复盘。'
};

export const siteName = name;
export const siteDescription = descriptions[name] ?? descriptions.iNote;
export const siteRepo = `SHgzg/${name}`;
