import HomeEditor from "../HomeEditor";
import {editorProps,type Search} from "../today/writing";

export const metadata = {title:"홈페이지 글쓰기 · 스트롱복싱"};
export default async function HomeBlogPage({searchParams}:{searchParams:Promise<Search>}) {
  const search = await searchParams;
  return <HomeEditor {...(search.edit ? {} : editorProps(search,"home"))} />;
}
