// 每篇文章底部的「Related guides」。
//
// 为什么要一份代码而不是各篇手写：
//   2026-11-29 审计发现每篇的 Related 列表是手工维护的，结果是 13 篇有列表、
//   13 篇没有，而 6 篇中文文章一次都没被英文文章链到（零入链孤岛）。手工列表
//   还有一个隐蔽后果：越早写的文章被链得越多，越晚的长尾文章永远吃不到内链投票。
//
// 现在的规则是**环形邻接**：在同语言组（简繁算一组）里，取当前文章之后的 N 篇，
// 绕过末尾回到开头。这样每篇文章恰好被引用 N 次，新写的和老的权重一样。
// 同语言不足 N 篇时回落到全站池，中文文章因此也能拿到英文主线的导流。

import { POSTS, type Post } from "./posts";

/** zh-Hans 与 zh-Hant 互为最近亲，算同一组；其余按主语言码分组。 */
const languageGroup = (post: Post) => (post.lang ?? "en").split("-")[0];

export function relatedGuides(href: string, count = 3): Post[] {
  const selfIndex = POSTS.findIndex((post) => post.href === href);
  if (selfIndex < 0) return [];

  const group = languageGroup(POSTS[selfIndex]);
  const siblings = POSTS.filter(
    (post) => post.href !== href && languageGroup(post) === group,
  );
  const pool =
    siblings.length >= count ? siblings : POSTS.filter((post) => post.href !== href);
  if (pool.length === 0) return [];

  // 起点 = 全站顺序里紧随当前文章的第一篇池内文章（没有就回到开头）。
  const next = pool.findIndex(
    (post) => POSTS.findIndex((p) => p.href === post.href) > selfIndex,
  );
  const from = next < 0 ? 0 : next;

  return Array.from({ length: Math.min(count, pool.length) }, (_, k) => pool[(from + k) % pool.length]);
}
