// 每篇文章底部的「Related guides」。
//
// 为什么要一份代码而不是各篇手写：
//   2026-11-29 审计发现每篇的 Related 列表是手工维护的，结果是 13 篇有列表、
//   13 篇没有，而 6 篇中文文章一次都没被英文文章链到（零入链孤岛）。手工列表
//   还有一个隐蔽后果：越早写的文章被链得越多，越晚的长尾文章永远吃不到内链投票。
//
// 现在的规则是**同语种环形邻接**：严格按精确 lang（en / zh-Hans / zh-Hant）分组，
// 在组内取当前文章之后的 N 篇，绕过末尾回到开头（若同语种不足 N 篇如简/繁各有 3 篇，
// 则返回全部同语种兄弟篇，不混推繁简异体或跨回英文）。

import { POSTS, type Post } from "./posts";

const exactLang = (post: Post) => post.lang ?? "en";

export function relatedGuides(href: string, count = 3): Post[] {
  const selfIndex = POSTS.findIndex((post) => post.href === href);
  if (selfIndex < 0) return [];

  const lang = exactLang(POSTS[selfIndex]);
  const pool = POSTS.filter(
    (post) => post.href !== href && exactLang(post) === lang,
  );
  if (pool.length === 0) return [];

  // 起点 = 全站顺序里紧随当前文章的第一篇同语种文章（没有就回到开头）。
  const next = pool.findIndex(
    (post) => POSTS.findIndex((p) => p.href === post.href) > selfIndex,
  );
  const from = next < 0 ? 0 : next;

  return Array.from(
    { length: Math.min(count, pool.length) },
    (_, k) => pool[(from + k) % pool.length],
  );
}
