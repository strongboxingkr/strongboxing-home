import NaverEditor from "./NaverEditor";
import {editorProps,type Search} from "../today/writing";

export const metadata = {title:"네이버 블로그 글쓰기 · 스트롱복싱"};
export default async function NaverBlogPage({searchParams}:{searchParams:Promise<Search>}) {
  return <NaverEditor {...editorProps(await searchParams,"naver_blog")} />;
}
