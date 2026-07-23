import { getPortfolioData } from "@/app/actions";
import PortfolioClient from "@/components/PortfolioClient";

// Disable build-time static generation to ensure fresh local json data reads
export const dynamic = "force-dynamic";

export default async function Home() {
  const initialData = await getPortfolioData();
  const showCustomize = process.env.NODE_ENV !== 'production';

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <PortfolioClient initialData={initialData} showCustomize={showCustomize} />
    </div>
  );
}
