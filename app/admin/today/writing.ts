import branches from "../insights/branches.json";
import {copyFor, topicCount} from "./plan";

export type Search = Record<string, string | string[] | undefined>;
export type WritingPick = {name:string; term:string; title:string};
export type Selection = {slug:string; term:string; topic:number};
export function writingQuery({slug,term,topic}:Selection) {
  return new URLSearchParams({branch:slug, term, topic:String(topic)}).toString();
}

export function selection(search:Search): Selection | undefined {
  const {branch, term, topic} = search;
  if (typeof branch !== "string" || !Object.hasOwn(branches, branch) ||
      typeof term !== "string" || typeof topic !== "string" || !/^\d+$/.test(topic) ||
      Number(topic) >= topicCount || !branches[branch as keyof typeof branches].terms.includes(term)) return;
  return {slug:branch,term,topic:Number(topic)};
}

export function editorProps(search:Search, channel:"home"|"naver_blog") {
  const selected=selection(search);
  if (!selected) return {};
  const {slug,term,topic}=selected;
  const name=branches[slug as keyof typeof branches].name;
  return {pick:{name,term,title:copyFor(slug,name,term,topic,channel).title},
    back:"/admin?"+writingQuery(selected)};
}
