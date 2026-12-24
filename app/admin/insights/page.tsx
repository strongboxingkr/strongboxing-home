import Dashboard from "./Dashboard";
import { getStats } from "./stats";
export const dynamic = "force-dynamic";
export const metadata = { title: "홍보 성과 관리", robots: { index: false, follow: false } };


export default async function Page() {
  return <Dashboard {...await getStats()} />;
}
